from rest_framework import serializers
from .models import FollowUp

class FollowUpSerializer(serializers.ModelSerializer):
    class Meta:
        model = FollowUp
        fields = ['id', 'candidate_id', 'owner_user_id', 'type', 'note', 'due_at', 'status']
        
