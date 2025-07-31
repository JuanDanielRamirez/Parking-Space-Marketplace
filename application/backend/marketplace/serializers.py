from rest_framework.exceptions import PermissionDenied
from rest_framework import serializers

from . import admin

from .models import *

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('user_id', 'email', 'first_name', 'last_name', 'phone_number',
                  'role', 'mfa_enabled', 'is_active', 'profile_image_url',
                  'address', 'vehicle_license', 'accessibility_needs', 'notification_prefs')
        read_only_fields = ('user_id', 'email', 'is_active', 'is_staff', 'is_superuser', 'created_at', 'role')
        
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
    
class ParkingSpaceSerializer(serializers.ModelSerializer):
    owner_email = serializers.ReadOnlyField(source='owner.email')
    owner_id = serializers.ReadOnlyField(source='owner.user_id')

    class Meta:
        model = ParkingSpace
        fields = ('space_id', 'owner', 'owner_email', 'owner_id', 'address', 'latitude', 'longitude',
                  'description', 'price_per_hour', 'price_per_day', 'is_accessible',
                  'features', 'images', 'status', 'rules', 'created_at', 'updated_at',
                  'availability_schedule')
        read_only_fields = ('space_id', 'owner_email', 'owner_id', 'created_at', 'updated_at')
        extra_kwargs = {
            'owner': {'write_only': True, 'required': False} 
        }


class BookingSerializer(serializers.ModelSerializer):
    renter = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(), 
        required=False
    )
    space = ParkingSpaceSerializer(read_only=True)
    

    space_id = serializers.UUIDField(write_only=True, required=False)

    
    user = UserSerializer(read_only=True)


    payment_status = serializers.CharField(read_only=True)

    duration_hours = serializers.ReadOnlyField() 


    def validate(self, data):

        start_time = data.get('start_time')


        end_time = data.get('end_time')
        
        if start_time and end_time:


            if start_time >= end_time:


                raise serializers.ValidationError("End time must be after start time.")

            
            
            from datetime import timedelta


            if end_time - start_time < timedelta(hours=1):



                raise serializers.ValidationError("Booking must be at least 1 hour long.")
        
        return data

    class Meta:
        model = Booking
        fields = [

            'booking_id', 'space', 'space_id', 'user', 'start_time', 'end_time',
            


            'amount_total', 'status', 'payment_status', 'renter', 'duration_hours'
        ]
        read_only_fields = ('renter',)

class MessageSerializer(serializers.ModelSerializer):
    sender_email = serializers.ReadOnlyField(source='sender.email')
    recipient_email = serializers.ReadOnlyField(source='recipient.email')
    booking_id = serializers.ReadOnlyField(source='booking.booking_id')
    file_url = serializers.SerializerMethodField()
    
    recipient = serializers.UUIDField(write_only=True)

    def validate_recipient(self, value):
        try:
            user = User.objects.get(user_id=value)
            return user
        except User.DoesNotExist:
            if str(value) == 'admin':
                return admin.get_admin_user()
        except User.DoesNotExist:
            raise serializers.ValidationError("Admin user not found.")
        raise serializers.ValidationError("Recipient user not found.")

    def get_file_url(self, obj):
        if obj.file and hasattr(obj.file, 'url'):
            request = self.context.get("request")
            url = obj.file.url
            if request is not None:
                return request.build_absolute_uri(url)
            return url
        return None

    class Meta:
        model = Message
        fields = (
            'message_id', 'sender', 'sender_email', 'recipient', 'recipient_email',
            'booking', 'booking_id', 'content', 'sent_at', 'is_support',
            'is_flagged', 'flagged_reason', 'file', 'file_url'
        )
        read_only_fields = ('message_id', 'sender', 'sender_email', 'sent_at', 'file_url')
        extra_kwargs = {
            'file': {'required': False, 'allow_null': True},
            'booking': {'required': False, 'allow_null': True}
            
        }
        
class PaymentMethodSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentMethod
        fields = ['id', 'user', 'card_brand', 'last4', 'expiry_month', 'expiry_year', 'is_default']

    def create(self, validated_data):
        print("[DEBUG] Creating payment method for:", validated_data.get("user", "Unknown User"))
        return PaymentMethod.objects.create(**validated_data)

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'
        read_only_fields = [
            'payment_id', 'user', 'amount', 'payment_date', 
            'status', 'transaction_ref', 'payment_method'
        ]

    def create(self, validated_data):
        booking = validated_data.get('booking')
        requesting_user = self.context['request'].user

        if not booking:
            raise serializers.ValidationError("A booking is required to create a payment.")

        if booking.renter != requesting_user and booking.space.owner != requesting_user:
             raise PermissionDenied("You are not authorized to pay for this booking.")

        if Payment.objects.filter(booking=booking).exists():
            raise serializers.ValidationError("A payment for this booking already exists.")

        validated_data['user'] = requesting_user
        validated_data['amount'] = booking.amount_total
        validated_data['status'] = 'completed'  
        
        payment_method = PaymentMethod.objects.filter(user=requesting_user, is_default=True).first()
        if not payment_method:
            payment_method = PaymentMethod.objects.filter(user=requesting_user).first()
        
        if not payment_method:
            raise serializers.ValidationError("No payment method found for this user. Please add one.")
            
        validated_data['payment_method'] = payment_method
        
        validated_data['transaction_ref'] = f"txn_{booking.booking_id}"

        return super().create(validated_data)

                
class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        write_only=True
    )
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


class AdminActionSerializer(serializers.ModelSerializer):
    admin_email = serializers.ReadOnlyField(source='admin.email')
    user_email = serializers.ReadOnlyField(source='user.email') 

    class Meta:
        model = AdminAction
        fields = ('action_id', 'admin', 'admin_email', 'user', 'user_email', 'action_type', 'reason', 'created_at')
        read_only_fields = ('action_id', 'admin', 'admin_email', 'created_at')
        extra_kwargs = {
            'admin': {'write_only': True, 'required': False}, 
        }
        
class SupportTicketSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        write_only=True
    )

    class Meta:
        model = SupportTicket
        fields = ('ticket_id', 'user', 'user_email', 'subject', 'description',
                  'status', 'created_at', 'resolved_at')
        read_only_fields = ('ticket_id', 'user', 'user_email', 'created_at', 'resolved_at')
        extra_kwargs = {
            'status': {'read_only': True}, 
        }
        
class ServiceRequestSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')


    booking_id_display = serializers.ReadOnlyField(source='booking.booking_id')
    
    

    booking_id = serializers.CharField(write_only=True, required=False)

    location = serializers.CharField(write_only=True, required=False)

    vehicle_info = serializers.CharField(write_only=True, required=False)
    description = serializers.CharField(write_only=True, required=False)


    urgency = serializers.CharField(write_only=True, required=False)

    contact_number = serializers.CharField(write_only=True, required=False)


    preferred_provider = serializers.CharField(write_only=True, required=False)

    
    def to_representation(self, instance):


        data = super().to_representation(instance)
        
        
        notes = instance.notes or ''


        if notes:
            

            lines = notes.split('\n')
            for line in lines:


                if line.startswith('Location: '):

                    data['location'] = line.replace('Location: ', '')

                elif line.startswith('Vehicle: '):

                    data['vehicle_info'] = line.replace('Vehicle: ', '')



                elif line.startswith('Description: '):

                    data['description'] = line.replace('Description: ', '')


                elif line.startswith('Urgency: '):

                    data['urgency'] = line.replace('Urgency: ', '')

                elif line.startswith('Contact: '):


                    data['contact_number'] = line.replace('Contact: ', '')
                elif line.startswith('Provider: '):

                    data['preferred_provider'] = line.replace('Provider: ', '')

        
        return data
    
    class Meta:
        model = ServiceRequest


        fields = ('request_id', 'booking', 'booking_id_display', 'booking_id', 'user', 'user_email',
        

                  'service_type', 'status', 'created_at', 'resolved_at', 'notes',

                  'location', 'vehicle_info', 'description', 'urgency', 'contact_number', 'preferred_provider')

        read_only_fields = ('request_id', 'user', 'user_email', 'booking_id_display', 'created_at', 'resolved_at', 'status')

        extra_kwargs = {



            'booking': {'write_only': True, 'required': False, 'allow_null': True}, 


        }
        
class NotificationSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        write_only=True
    )

    class Meta:
        model = Notification
        fields = ('notification_id', 'user', 'user_email', 'type', 'content', 'is_read', 'sent_at')
        read_only_fields = ('notification_id', 'user', 'user_email', 'sent_at', 'is_read')
        # extra_kwargs = {
        #     'user': {'write_only': True, 'required': False},
        # }