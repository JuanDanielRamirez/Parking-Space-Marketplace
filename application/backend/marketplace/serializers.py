from rest_framework import serializers
from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('email', 'first_name', 'last_name', 'role')

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    class Meta:
        model = User
        fields = ('email', 'first_name', 'last_name', 'password', 'role')

    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            role=validated_data.get('role', 'renter'),
        )
        return user                                            #these corrospond with the tables in M2 and the models
    
class ParkingSpaceSerializer(serializers.ModelSerializer):  #Owner  Creates a parking space | Renter(user) looks for parking spaces
    class Meta:                                             #only admin and owner can edit/delete (this may involve google maps API)
        model = ParkingSpace
        fields = ('owner', 'address', 'latitude', 'longitude', 'description', 'price_per_hour', 'price_per_day',
                  'features', 'status', 'rules', 'created_at', 'updated_at')
        
        def create(self, validated_data):
            return ParkingSpace.objects.create_parkingspace(
                role=validated_data.get('role', 'owner'),
                status=validated_data['status'],
                address=validated_data['address'],
                latitude=validated_data['latitude'],
                longitude=validated_data['longitude'],
                description=validated_data['description'],
                price_per_hour=validated_data['price_per_hour'],
                price_per_day=validated_data['price_per_day'],
                features=validated_data.get('features', []),
                created_at=validated_data.get('created_at', None),
                updated_at=validated_data.get('updated_at', None),
            )
            return ParkingSpace
            

class BookingSerializer(serializers.ModelSerializer):   #User Books a space Juliana + Fatma
    class Meta:
        renter = serializers.PrimaryKeyRelatedField(read_only=True)
        model = Booking
        fields = ('id', 'user', 'parking_space', 'start_time', 'end_time', 'total_price', 'status', 'updated_at')

        def validate(self, data):
            #Validate booking time and availability
            if data[' start_time'] >= data['end_time']:
                raise serializers.ValidationError({"end_time": "End time must be after start time."})
            
            #checking overlapping bookings
            overlapping_bookings = Booking.objects.filter(
                parkig_space=data['parking_space'],
                start_time__lt=data[' end_time'],
                end_time__gt=data[' start_time'],
                status__in=['confirmed', 'pending']
            ).exists()
            if overlapping_bookings:
                raise serializers.ValidationError({"parking_space": "This parking space is already booked for the requested time."})
            
            if data['user'].role != 'renter':
                raise serializers.ValidationError({"user": "Only renters can book parking spaces."})
            return data
        
        def create(self, validated_data):
            #create a booking and calculated price
            parking_space = validated_data['parking_space']
            start_time = validated_data['start_time']
            end_time = validated_data['end_time']

            #calculated total price while parked
            duration_hours = (end_time - start_time).total_seconds() / 3600
            total_price = (
                duration_hours * parking_space.price_per_hour
                if duration_hours <= 24 else
                (duration_hours / 24) * parking_space.price_per_day
            )

            return Booking.objects.create(
                user=validated_data['user'],
                parking_space=parking_space,
                start_time=start_time,
                end_time=end_time,
                total_price=total_price,
                status=validated_data.get('status', 'pending')
            )


class PaymentMethodSerializer(serializers.ModelSerializer): #add payment method OR account information (to get paid)
    class Meta:                                             #Juan + Nathan
        model = PaymentMethod
        fields = '__all__'

class PaymentSerializer(serializers.ModelSerializer):   #Pay (Renter) for parking OR GET PAID (owner)
    class Meta:                                             #Juan + Nathan
        model = Payment
        fields = '__all__'

class MessageSerializer(serializers.ModelSerializer):   #message data Stella
    class Meta:
        model = Message
        fields = '__all__'

class ReviewSerializer(serializers.ModelSerializer):    #review a space/ human Juliana + Fatma
    class Meta:
        model = Review
        fields = ('id', 'user', 'parking_space', 'rating', 'comment', 'created_at', 'updated_at')

        def validate(self, data):
            if not (1 <= data['rating'] <= 5):
                raise serializers.ValidationError({"rating": "Rating must be between 1 and 5."})
            if not Booking.objects.filter(
                user=data['user'],
                parking_space=data['parking_space'],
                status='confirmed'
            ).exists():
                raise serializers.ValidationError({"user": "You can only review parking spaces you have booked"})
            return data


class AdminActionSerializer(serializers.ModelSerializer):   #amin acttion recipts
    class Meta:
        model = AdminAction
        fields = '__all__'

class SupportTicketSerializer(serializers.ModelSerializer): #suport request
    class Meta:
        model = SupportTicket
        fields = '__all__'

class ServiceRequestSerializer(serializers.ModelSerializer):    #service request 
    class Meta:
        model = ServiceRequest
        fields = '__all__'

class NotificationSerializer(serializers.ModelSerializer):  #notifications/metadata Stella
    class Meta:
        model = Notification
        fields = '__all__'
