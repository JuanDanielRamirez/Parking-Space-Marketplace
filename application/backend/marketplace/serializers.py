from rest_framework import serializers
from .models import ParkingSpace, Booking

class ParkingSpaceSerializer(serializers.ModelSerializer):
    owner = serializers.StringRelatedField()
    class Meta:
        model = ParkingSpace
        fields = '__all__'

class BookingSerializer(serializers.ModelSerializer):
    renter = serializers.StringRelatedField()
    space = serializers.StringRelatedField()
    class Meta:
        model = Booking
        fields = '__all__'
