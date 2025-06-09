from django.shortcuts import render
from rest_framework import generics
from .models import ParkingSpace, Booking
from .serializers import ParkingSpaceSerializer, BookingSerializer

class ParkingSpaceListCreate(generics.ListCreateAPIView):
    queryset = ParkingSpace.objects.all()
    serializer_class = ParkingSpaceSerializer

class BookingListCreate(generics.ListCreateAPIView):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
