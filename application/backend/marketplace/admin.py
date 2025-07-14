from django.contrib import admin
from .models import ParkingSpace, Booking, PaymentMethod, Payment, User

admin.site.register(ParkingSpace)
admin.site.register(Booking)
admin.site.register(PaymentMethod)
admin.site.register(Payment)
admin.site.register(User)

# Register your models here.
