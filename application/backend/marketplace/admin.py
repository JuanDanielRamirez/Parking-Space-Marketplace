from django.contrib import admin
<<<<<<< HEAD
from .models import User, ParkingSpace, Booking, PaymentMethod, Payment,
Message, Review, SupportTicket, ServiceRequest, Notification
=======
from .models import (
    User, ParkingSpace, Booking, PaymentMethod, Payment,
    Message, Review, SupportTicket, ServiceRequest, Notification
)
>>>>>>> 8168abfd52821fbed612f4b64f88baa9f173a34b

admin.site.register(User)
admin.site.register(ParkingSpace)
admin.site.register(Booking)
admin.site.register(PaymentMethod)
admin.site.register(Payment)
admin.site.register(Message)
admin.site.register(Review)
admin.site.register(SupportTicket)
admin.site.register(ServiceRequest)
admin.site.register(Notification)
<<<<<<< HEAD



=======
>>>>>>> 8168abfd52821fbed612f4b64f88baa9f173a34b
# Register your models here.
