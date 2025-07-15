from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions, viewsets, filters
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied, ValidationError
from django.contrib.auth import authenticate
#from rest_framework.authtoken.models import Token

from .permissions import (
    IsAdminUser,
    IsOwnerOrAdmin,
    IsRenterOrOwnerOrAdmin,
    IsSelfOrAdmin,
    # If you have IsBookingOwnerRenterOrAdmin, add it here too:
    # IsBookingOwnerRenterOrAdmin
)

from .models import User, ParkingSpace, Booking, PaymentMethod, Payment, Message, Review, AdminAction, SupportTicket, ServiceRequest, Notification
from .serializers import (
    UserSerializer, RegisterSerializer, ParkingSpaceSerializer, BookingSerializer, PaymentMethodSerializer,
    PaymentSerializer, MessageSerializer, ReviewSerializer, AdminActionSerializer,
    SupportTicketSerializer, ServiceRequestSerializer, NotificationSerializer

)
from rest_framework_simplejwt.tokens import RefreshToken

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.AllowAny]  #IsAuthenticated for deployment

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        serializer = RegisterSerializer(data=request.data, context={'request': request})
        if serializer.is_valid(raise_exception=True):
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                "access": str(refresh.access_token), 
                "refresh": str(refresh),             
                "user": UserSerializer(user).data,        
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]
    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        user = authenticate(request, email=email, password=password)
        if user is not None:
            if not user.is_active:
                return Response({"detail": "Account is inactive/banned."}, status=status.HTTP_403_FORBIDDEN)
            refresh = RefreshToken.for_user(user)
            return Response({
                "access_token": str(refresh.access_token), 
                "refresh_token": str(refresh),             
                "user": UserSerializer(user).data,         
            })
        return Response({"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)
class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        return Response(UserSerializer(request.user).data)
                                                   #these corrospond with the tables in M2 and the models
class ParkingSpaceViewSet(viewsets.ModelViewSet):
    queryset = ParkingSpace.objects.all()
    serializer_class = ParkingSpaceSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['address', 'description']
    ordering_fields = ['price_per_hour', 'created_at', 'status']

    def get_permissions(self):
        if self.action == 'list':
            self.permission_classes = [permissions.AllowAny] 
        elif self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action == 'retrieve':
            self.permission_classes = [permissions.AllowAny] 
        elif self.action in ['update', 'partial_update', 'destroy']:
            self.permission_classes = [IsOwnerOrAdmin] 
        else:
            self.permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        if self.request.user.is_authenticated and self.request.user.role == 'owner':
            serializer.save(owner=self.request.user)
        else:
            raise PermissionDenied("Only owners can create parking spaces.")

    def get_queryset(self):
        user = self.request.user
        if self.action == 'list':
            if user.is_authenticated and user.role in ['renter', 'owner', 'admin']:
                return ParkingSpace.objects.all() 
            return ParkingSpace.objects.filter(status='active')
        elif self.action == 'retrieve':
            return ParkingSpace.objects.all()
        elif self.action in ['update', 'partial_update', 'destroy']:
            return ParkingSpace.objects.all() 
        return super().get_queryset()    
    
class BookingViewSet(viewsets.ModelViewSet): #User Books a space Juliana + Fatma
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer

    def get_queryset(self):
        user = self.request.user
        if user.role =='renter':
            return Booking.objects.filter(renter=user)
        elif user.role =='owner':
            return Booking.objects.filter(space__owner=user)
        elif user.role=='admin':
            return Booking.objects.all()
        return Booking.objects.none()
    
    def perform_create(self, serializer):
        serializer.save(renter=self.request.user)



class PaymentMethodViewSet(viewsets.ModelViewSet): #add payment method OR account information (to get paid)
    queryset = PaymentMethod.objects.all()          #Juan + Nathan
    serializer_class = PaymentMethodSerializer
    permission_classes = [permissions.IsAuthenticated]

class PaymentViewSet(viewsets.ModelViewSet):  #Pay (Renter) for parking OR GET PAID (owner)
    queryset = Payment.objects.all()        #Juan + Nathan
    serializer_class = PaymentSerializer

class MessageViewSet(viewsets.ModelViewSet):
    queryset = Message.objects.all()
    serializer_class = MessageSerializer
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['content', 'sender__email', 'recipient__email']
    ordering_fields = ['sent_at']

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
            self.permission_classes = [IsSelfOrAdmin]
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated:
            if user.role in ['renter', 'owner']:
                return Message.objects.filter(
                    models.Q(sender=user) | models.Q(recipient=user)
                ).distinct()
            elif user.role == 'admin':
                return Message.objects.all()
        return Message.objects.none()

    @action(detail=True, methods=['post'], permission_classes=[IsAdminUser])
    def flag_message(self, request, pk=None):
        message = self.get_object()
        reason = request.data.get('reason', 'Message flagged for review by admin.')
        message.is_flagged = True
        message.flagged_reason = reason
        message.save()
        AdminAction.objects.create(
            admin=request.user,
            action_type='warn',
            reason=f"Message {message.message_id} flagged: {reason}"
        )
        return Response({"status": "message flagged", "message_id": message.message_id}, status=status.HTTP_200_OK)
    
class ReviewViewSet(viewsets.ModelViewSet):  #review a space/ human Juliana + Fatma
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

class AdminActionViewSet(viewsets.ReadOnlyModelViewSet): 
    queryset = AdminAction.objects.all()
    serializer_class = AdminActionSerializer
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['action_type', 'reason', 'user__email', 'admin__email']
    ordering_fields = ['created_at']
    permission_classes = [IsAdminUser]

    def perform_create(self, serializer):
        serializer.save(admin=self.request.user)

class SupportTicketViewSet(viewsets.ModelViewSet):
    queryset = SupportTicket.objects.all()
    serializer_class = SupportTicketSerializer
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['subject', 'description', 'user__email']
    ordering_fields = ['created_at', 'status']

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
            self.permission_classes = [IsSelfOrAdmin] 
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status='open') # Default status to open

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in ['renter', 'owner']:
            return SupportTicket.objects.filter(user=user)
        elif user.is_authenticated and user.role == 'admin':
            return SupportTicket.objects.all()
        return SupportTicket.objects.none()


class ServiceRequestViewSet(viewsets.ModelViewSet):
    queryset = ServiceRequest.objects.all()
    serializer_class = ServiceRequestSerializer
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['service_type', 'notes', 'user__email']
    ordering_fields = ['created_at', 'status']

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
            self.permission_classes = [IsSelfOrAdmin]
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user, status='pending') # Default status

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in ['renter', 'owner']:
            return ServiceRequest.objects.filter(user=user)
        elif user.is_authenticated and user.role == 'admin':
            return ServiceRequest.objects.all()
        return ServiceRequest.objects.none()


class NotificationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Notification.objects.all()
    serializer_class = NotificationSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['sent_at', 'is_read']

    def get_permissions(self):
        self.permission_classes = [IsSelfOrAdmin]
        return [permission() for permission in self.permission_classes]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in ['renter', 'owner']:
            return Notification.objects.filter(user=user)
        elif user.is_authenticated and user.role == 'admin':
            return Notification.objects.all()
        return Notification.objects.none()

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def mark_read(self, request, pk=None):
        notification = self.get_object()
        if notification.user != request.user and not request.user.is_admin: 
            raise PermissionDenied("You do not have permission to mark this notification as read.")
        notification.is_read = True
        notification.save()
        serializer = self.get_serializer(notification)
        return Response(serializer.data)