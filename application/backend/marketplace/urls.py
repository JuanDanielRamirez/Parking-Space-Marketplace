from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (MeView, LoginView, RegisterView, UserViewSet, ParkingSpaceViewSet,
                    BookingViewSet, PaymentMethodViewSet, PaymentViewSet, MessageViewSet, ReviewViewSet,
                    AdminActionViewSet, SupportTicketViewSet, ServiceRequestViewSet, NotificationViewSet)
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
#from .serializers import PaymentMethodSerializer
#from .models import PaymentMethod
 #Note: Litterally everything is tied to 'users' so 
 #there is no specific person assigned this to this endpoint.
#If you see a broken componant associated with 'users' then just fix it.
# You will learn how to use websockets to be able to
#work on messages, notifications, and service requests.
# router = DefaultRouter()
# router.register(r'users', views.UserViewSet) #everyone  DONE-ISH
# router.register(r'spaces', views.ParkingSpaceViewSet) #juan  DONE
# router.register(r'bookings', views.BookingViewSet) # juan DONE
# router.register(r'payment-methods', views.PaymentMethodViewSet) # nathan  DONE
# router.register(r'payments', views.PaymentViewSet)  # nathan
# router.register(r'messages', views.MessageViewSet)  # stella
# router.register(r'reviews', views.ReviewViewSet) # el juliana
# router.register(r'admin-actions', views.AdminActionViewSet) # fatma
# router.register(r'support-tickets', views.SupportTicketViewSet) # krish   DONE
# router.register(r'service-requests', views.ServiceRequestViewSet) # krish  DONE
# router.register(r'notifications', views.NotificationViewSet)  # stella DONE

router = DefaultRouter()
router.register(r'users', UserViewSet)
router.register(r'spaces', ParkingSpaceViewSet)
router.register(r'bookings', BookingViewSet)
router.register(r'payment-methods', PaymentMethodViewSet)
router.register(r'payments', PaymentViewSet)
router.register(r'messages', MessageViewSet)
router.register(r'reviews', ReviewViewSet)
router.register(r'admin-actions', AdminActionViewSet)
router.register(r'support-tickets', SupportTicketViewSet)
router.register(r'service-requests', ServiceRequestViewSet)
router.register(r'notifications', NotificationViewSet)

urlpatterns = [
    path('api/', include(router.urls)),
    path('', include(router.urls)),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('me/', MeView.as_view(), name='me'),
    # path('api/', include(router.urls)),
    #path('users/status/', UserStatusView.as_view(), name='user-status'),
    #path('payment-methods/default/', default_payment_method, name='default-payment-method'),
]


