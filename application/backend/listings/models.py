from django.db import models
from django.contrib.auth.models import User

class ParkingSpace(models.Model):
    owner = models.ForeignKey(User, on_delete=models.CASCADE)
    address = models.CharField(max_length=255)
    latitude = models.FloatField()
    longitude = models.FloatField()
    description = models.TextField(blank=True)
    price_per_hour = models.DecimalField(max_digits=7, decimal_places=2)
    available_from = models.DateTimeField()
    available_to = models.DateTimeField()

    def __str__(self):
        return f"{self.address} ({self.owner.username})"

class Booking(models.Model):
    space = models.ForeignKey(ParkingSpace, on_delete=models.CASCADE)
    renter = models.ForeignKey(User, on_delete=models.CASCADE)
    start_time = models.DateTimeField()
    end_time = models.DateTimeField()
    status = models.CharField(max_length=20, default='pending')

    def __str__(self):
        return f"Booking by {self.renter.username} for {self.space.address}"

# Create your models here.
