from django.urls import path
from . import views

from rest_framework.routers import DefaultRouter
from . import views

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

urlpatterns = router.urls

