from django.db import models 
from django.contrib.auth import authenticate
from rest_framework import status, permissions, viewsets, filters
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticatedOrReadOnly 
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import NotAuthenticated



from .models import (
    User, ParkingSpace, Booking, PaymentMethod, Payment,
    Message, Review, AdminAction, SupportTicket, ServiceRequest, Notification
)

from .serializers import (
    UserSerializer, RegisterSerializer, ParkingSpaceSerializer, BookingSerializer, PaymentMethodSerializer,
    PaymentSerializer, MessageSerializer, ReviewSerializer, AdminActionSerializer,
    SupportTicketSerializer, ServiceRequestSerializer, NotificationSerializer
)

from .permissions import (
    IsAdminUser,
    IsOwnerOrAdmin,
    IsRenterOrOwnerOrAdmin,
    IsSelfOrAdmin,
)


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
                "access": str(refresh.access_token), 
                "refresh": str(refresh),             
                "user": UserSerializer(user).data,
            })
        return Response({"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

    def patch(self, request): 
        serializer = UserSerializer(request.user, data=request.data, partial=True)
        if serializer.is_valid(raise_exception=True):
            serializer.save()
            return Response(serializer.data)

class UserViewSet(viewsets.ReadOnlyModelViewSet): 
    queryset = User.objects.all()
    serializer_class = UserSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['email', 'first_name', 'last_name', 'address']
    ordering_fields = ['created_at', 'email', 'role']

    def get_permissions(self):
        self.permission_classes = [IsAdminUser] 
        return [permission() for permission in self.permission_classes]

    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def flag(self, request, pk=None):
        user_to_flag = self.get_object()
        if request.user == user_to_flag:
            raise ValidationError("You cannot flag your own account.")

        AdminAction.objects.create(
            admin=request.user,
            user=user_to_flag,
            action_type='warn', 
            reason=request.data.get('reason', 'User flagged for review.')
        )
        return Response({"status": "user flagged for review"}, status=status.HTTP_200_OK)


class ParkingSpaceViewSet(viewsets.ModelViewSet):
    queryset = ParkingSpace.objects.all() 
    serializer_class = ParkingSpaceSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['address', 'description']
    ordering_fields = ['price_per_hour', 'created_at', 'status']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            self.permission_classes = [permissions.AllowAny] 
        elif self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated, IsOwnerOrAdmin]
        elif self.action in ['update', 'partial_update', 'destroy']:
            self.permission_classes = [IsOwnerOrAdmin]
        else:
            self.permission_classes = [permissions.IsAuthenticated] 
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        if self.request.user.role != 'owner' and not self.request.user.role == 'admin':
            raise PermissionDenied("Only users with the 'owner' or 'admin' role can create parking spaces.")
        serializer.save(owner=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if self.action == 'list':
            if user.is_authenticated and user.role == 'admin':
                return ParkingSpace.objects.all() 
            elif user.is_authenticated and user.role == 'owner':
                return ParkingSpace.objects.filter(owner=user)
            return ParkingSpace.objects.filter(status='active')
        elif self.action == 'retrieve':
            return ParkingSpace.objects.all()
        return super().get_queryset()

from .permissions import IsRenterOrOwnerOrAdmin
class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all() 
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated, IsRenterOrOwnerOrAdmin]
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['space__address', 'renter__email']
    ordering_fields = ['start_time', 'created_at', 'status']

    def get_queryset(self):
        user = self.request.user
        if not user.is_authenticated:
            raise NotAuthenticated("Authentication required.")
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
    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated] 
        elif self.action in ['list', 'retrieve']:
            self.permission_classes = [IsRenterOrOwnerOrAdmin] 
        elif self.action in ['update', 'partial_update', 'destroy']:
            self.permission_classes = [IsRenterOrOwnerOrAdmin] 
        else:
            self.permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        if not self.request.user.is_authenticated:
            raise PermissionDenied("Authentication is required to create bookings.")
        if self.request.user.role != 'renter' and not self.request.user.role == 'admin':
            raise PermissionDenied("Only renters or admins can create bookings.")
        serializer.save(renter=self.request.user, status='pending') 

    def perform_update(self, serializer):
        if 'status' in serializer.validated_data:
            new_status = serializer.validated_data['status']
            if self.request.user.role == 'admin':
                pass 
            elif serializer.instance.status == 'pending' and new_status == 'canceled' and serializer.instance.renter == self.request.user:
                pass 
            elif serializer.instance.status == 'pending' and new_status == 'confirmed' and serializer.instance.space.owner == self.request.user:
                pass 
            else:
                raise ValidationError("You do not have permission to change this booking status.")
        super().perform_update(serializer)

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated:
            if user.role == 'admin':
                return Booking.objects.all()
            elif user.role == 'renter':
                return Booking.objects.filter(renter=user)
            elif user.role == 'owner':
                return Booking.objects.filter(space__owner=user)
        return Booking.objects.none() 


class PaymentMethodViewSet(viewsets.ModelViewSet):
    queryset = PaymentMethod.objects.all()
    serializer_class = PaymentMethodSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['created_at', 'is_default']

    def get_permissions(self):
        if self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated] 
        elif self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
            self.permission_classes = [IsSelfOrAdmin] 
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user) 

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated and user.role in ['renter', 'owner']:
            return PaymentMethod.objects.filter(user=user)
        elif user.is_authenticated and user.role == 'admin':
            return PaymentMethod.objects.all()
        return PaymentMethod.objects.none()


class PaymentViewSet(viewsets.ReadOnlyModelViewSet): 
    queryset = Payment.objects.all()
    serializer_class = PaymentSerializer
    filter_backends = [filters.OrderingFilter, filters.SearchFilter]
    search_fields = ['transaction_ref', 'user__email', 'booking__booking_id']
    ordering_fields = ['created_at', 'amount', 'status']

    def get_permissions(self):
        self.permission_classes = [permissions.IsAuthenticated, IsSelfOrAdmin] 
        return [permission() for permission in self.permission_classes]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated:
            if user.role in ['renter', 'owner']:
                return Payment.objects.filter(user=user)
            elif user.role == 'admin':
                return Payment.objects.all()
        return Payment.objects.none()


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


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        space_id = self.request.query_params.get('parking_space')
        if space_id:
            return Review.objects.filter(space_id=space_id)
        return super().get_queryset()
    def perform_create(self, serializer):
        serializer.save(reviewer=self.request.user)
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['created_at', 'rating']

    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            self.permission_classes = [permissions.AllowAny] 
        elif self.action == 'create':
            self.permission_classes = [permissions.IsAuthenticated]
        elif self.action in ['update', 'partial_update', 'destroy']:
            self.permission_classes = [IsSelfOrAdmin] 
        return [permission() for permission in self.permission_classes]

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    def get_queryset(self):
        user = self.request.user
        if self.action in ['list', 'retrieve']:
            if user.is_authenticated and user.role == 'admin':
                return Review.objects.all() 
            return Review.objects.filter(is_visible=True) 
        return super().get_queryset()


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
        serializer.save(user=self.request.user, status='open')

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
        serializer.save(user=self.request.user, status='pending') 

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
        self.permission_classes = [permissions.IsAuthenticated, IsSelfOrAdmin] 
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
        if notification.user != request.user and not (request.user.is_authenticated and request.user.role == 'admin'):
            raise PermissionDenied("You do not have permission to mark this notification as read.")
        notification.is_read = True
        notification.save()
        serializer = self.get_serializer(notification)
        return Response(serializer.data)