from rest_framework.views import APIView
from rest_framework.response import Response
<<<<<<< Updated upstream
from rest_framework import status, permissions
from django.contrib.auth import authenticate
#from rest_framework.authtoken.models import Token
from rest_framework import viewsets
from .models import User, ParkingSpace, Booking, PaymentMethod, Payment, Message, Review, AdminAction, SupportTicket, ServiceRequest, Notification
=======
from rest_framework.decorators import action
from rest_framework.exceptions import PermissionDenied, ValidationError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import NotAuthenticated
from django.utils import timezone



from .models import (
    User, ParkingSpace, Booking, PaymentMethod, Payment,
    Message, Review, AdminAction, SupportTicket, ServiceRequest, Notification
)

>>>>>>> Stashed changes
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
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                "token": str(refresh.access_token),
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
            refresh = RefreshToken.for_user(user)
            return Response({
                "token": str(refresh.access_token),
                "user": UserSerializer(user).data,
            })
        return Response({"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        return Response(UserSerializer(request.user).data)
                                                   #these corrospond with the tables in M2 and the models
class ParkingSpaceViewSet(viewsets.ModelViewSet):  #Owner  Creates a parking space | Renter(user) looks for parking spaces
    queryset = ParkingSpace.objects.all()           #only admin and owner can edit/delete
    serializer_class = ParkingSpaceSerializer
    permission_classes = [permissions.AllowAny]
    
    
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

class PaymentViewSet(viewsets.ModelViewSet):  #Pay (Renter) for parking OR GET PAID (owner)
    queryset = Payment.objects.all()        #Juan + Nathan
    serializer_class = PaymentSerializer

class MessageViewSet(viewsets.ModelViewSet):  #message data Stella
    queryset = Message.objects.all()
    serializer_class = MessageSerializer

class ReviewViewSet(viewsets.ModelViewSet):  #review a space/ human Juliana + Fatma
    queryset = Review.objects.all()
    serializer_class = ReviewSerializer

class AdminActionViewSet(viewsets.ModelViewSet):  #amin acttion recipts
    queryset = AdminAction.objects.all()
    serializer_class = AdminActionSerializer

class SupportTicketViewSet(viewsets.ModelViewSet): #suport request
    queryset = SupportTicket.objects.all()
    serializer_class = SupportTicketSerializer

class ServiceRequestViewSet(viewsets.ModelViewSet):
    queryset = ServiceRequest.objects.all()            #service request
    serializer_class = ServiceRequestSerializer

class NotificationViewSet(viewsets.ModelViewSet):
    queryset = Notification.objects.all()             #notifications/metadata Stella
    serializer_class = NotificationSerializer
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
    
    @action(detail=False, methods=['post'], permission_classes=[IsAdminUser])
    def create_notification(self, request):
        serializer = NotificationSerializer(data=request.data)
        if serializer.is_valid(raise_exception=True):
            serializer.save(user=request.data.get('user'), sent_at=timezone.now())
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['patch'], permission_classes=[IsSelfOrAdmin])
    def resolve_request(self, request, pk=None):
        service_request = self.get_object()
        serializer = ServiceRequestSerializer(service_request, data=request.data, partial = True)
        if serializer.is_valid(raise_exception=True):
            serializer.save(status='resolved', resolved_at=timezone.now())
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    