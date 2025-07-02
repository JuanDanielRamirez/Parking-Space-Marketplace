  GNU nano 7.2                                  urls.py                                            
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views
from .views import RegisterView, LoginView, MeView


router = DefaultRouter()
router.register(r'users', views.UserViewSet)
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

urlpatterns = [
    path('', include(router.urls)),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', MeView.as_view(), name='me'),
]


