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
        model = Booking
        fields = '__all__'

class PaymentMethodSerializer(serializers.ModelSerializer): #add payment method OR account information (to get paid)
    class Meta:                                             #Juan + Nathan
        model = PaymentMethod
        fields = ('user', 'card_brand', 'last4', 'expiry_month', 'expiry_year', 'is_default', 'token', 'created_at')

        def create(self, validated_data):
            paymentMethod = PaymentMethod.objects.create_paymentMethod(
                user=validated_data['user'],
                card_brand=validated_data['card_brand'],
                last4=validated_data['last4'],
                expiry_month=validated_data['expiry_month'],
                expiry_year=validated_data['expiry_year'],
                is_default=validated_data['is_default'],
                token=validated_data['token'],
                created_at=validated_data.get('created_at', None),
            )
            return paymentMethod

class PaymentSerializer(serializers.ModelSerializer):   #Pay (Renter) for parking OR GET PAID (owner)
    class Meta:                                             #Juan + Nathan
        model = Payment
        fields = ('booking', 'user', 'amount', 'status', 'payment_method', 'created_at', 'refunded_at', 'transaction_ref')

        def create(self, validated_data):
            payment = Payment.objects.create_payment(
                booking=validated_data['booking'],
                user=validated_data['user'],
                amount=validated_data['amount'],
                status=validated_data['status'],
                payment_method=validated_data['payment_method'],
                created_at=validated_data.get('created_at', None),
                refunded_at=validated_data.get('refunded_at', None),
                transaction_ref=validated_data['transaction_ref'],
            )
            return payment


class MessageSerializer(serializers.ModelSerializer):   #message data Stella
    class Meta:
        model = Message
        fields = '__all__'

class ReviewSerializer(serializers.ModelSerializer):    #review a space/ human Juliana + Fatma
    class Meta:
        model = Review
        fields = '__all__'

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
