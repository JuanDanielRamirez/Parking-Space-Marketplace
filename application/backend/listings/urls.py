from django.urls import path
from . import views

urlpatterns = [
    path('spaces/', views.ParkingSpaceListCreate.as_view(), name='space-list-create'),
    path('bookings/', views.BookingListCreate.as_view(), name='booking-list-create'),
]


#url patterns