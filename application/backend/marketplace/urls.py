from django.urls import path
from . import views

from rest_framework.routers import DefaultRouter
from . import views

from django.urls import path
from .views import RegisterView, LoginView

router = DefaultRouter()
router.register(r'users', views.UserViewSet)
router.register(r'register', RegisterView, basename='register')
router.register(r'login', LoginView, basename='login')
router.register(r'me', views.MeView, basename='me')
router.register(r'spaces', views.ParkingSpaceViewSet)
router.register(r'bookings', views.BookingViewSet)
router.register(r'payment-methods', views.PaymentMethodViewSet)
router.register(r'payments', views.PaymentViewSet)
router.register(r'messages', views.MessageViewSet)
router.register(r'reviews', views.ReviewViewSet)
router.register(r'admin-actions', views.AdminActionViewSet)
router.register(r'support-tickets', views.SupportTicketViewSet)
router.register(r'service-requests', views.ServiceRequestViewSet)
router.register(r'notifications', views.NotificationViewSet)

urlpatterns = router.urls

