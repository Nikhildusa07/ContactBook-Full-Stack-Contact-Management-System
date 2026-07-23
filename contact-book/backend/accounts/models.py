from django.db import models
from django.contrib.auth.models import AbstractUser


# Custom User Model
class User(AbstractUser):

    # Store user's email
    email = models.EmailField(unique=True)

    # Email verification status
    is_verified = models.BooleanField(default=False)

    # Created date
    created_at = models.DateTimeField(auto_now_add=True)

    # Updated date
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.username