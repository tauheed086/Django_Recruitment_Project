# recruiting/models.py
from django.db import models
from django.contrib.auth.models import User

class FollowUp(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('done', 'Done'),
        ('snoozed', 'Snoozed'),
    ]

    candidate_id = models.IntegerField()
    owner_user = models.ForeignKey(User, on_delete=models.CASCADE)
    type = models.CharField(max_length=50, default='email')
    note = models.TextField(blank=True, null=True)
    due_at = models.DateTimeField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')

    def __str__(self):
        return f"{self.candidate_id} - {self.status}"
