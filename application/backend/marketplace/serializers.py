from rest_framework import serializers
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
    class Meta:
        model = Booking
        fields = '__all__'
        read_only_fields = ('renter',)

class PaymentMethodSerializer(serializers.ModelSerializer):
    class Meta:
        model = PaymentMethod
        fields = [
            "payment_method_id",
            "user",        
            "card_brand",
            "last4",
            "expiry_month",
            "expiry_year",
            "is_default",
            "token",
            "name_on_card",
            "created_at",
        ]
        read_only_fields = ["user", "payment_method_id", "created_at"]

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:                                             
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


class MessageSerializer(serializers.ModelSerializer):
    sender_email = serializers.ReadOnlyField(source='sender.email')
    recipient_email = serializers.ReadOnlyField(source='recipient.email')
    booking_id = serializers.ReadOnlyField(source='booking.booking_id')
    file_url = serializers.SerializerMethodField()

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
        }
                
class ReviewSerializer(serializers.ModelSerializer):
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        write_only=True
    )
    class Meta:
        model = Review
        fields = '__all__'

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
            # 'user': {'write_only': True, 'required': False}, 
            'status': {'read_only': True}, 
        }
        
class ServiceRequestSerializer(serializers.ModelSerializer):
    user_email = serializers.ReadOnlyField(source='user.email')
    booking_id = serializers.ReadOnlyField(source='booking.booking_id')
    user = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        write_only=True
    )
    
    class Meta:
        model = ServiceRequest
        fields = ('request_id', 'booking', 'booking_id', 'user', 'user_email',
                  'service_type', 'status', 'created_at', 'resolved_at', 'notes')
        read_only_fields = ('request_id', 'user', 'user_email', 'created_at', 'resolved_at')
        extra_kwargs = {
            # 'user': {'write_only': True, 'required': False}, 
            'booking': {'write_only': True, 'required': True}, 
            'status': {'read_only': True},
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