from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from django.http import JsonResponse
from rest_framework import generics, permissions
from rest_framework import status
from .models import FollowUp
from .serializers import FollowUpSerializer
from datetime import timedelta


class ProtectedView(APIView):
    permission_classes = [IsAuthenticated]  # Only authenticated users can access

    def get(self, request):
        return Response({'message': 'You are authenticated'})

def home(request):
    return JsonResponse({"message": "Follow-Up Tracking API is running"})
    
class FollowUpListCreateView(generics.ListCreateAPIView):
    serializer_class = FollowUpSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        filter_param = self.request.query_params.get('filter', 'today')
        queryset = FollowUp.objects.filter(owner_user=user)

        from django.utils.timezone import now
        today = now().date()

        if filter_param == 'today':
            queryset = queryset.filter(due_at__date=today, status='pending')
        elif filter_param == 'overdue':
            queryset = queryset.filter(due_at__date__lt=today, status='pending')
        elif filter_param == 'upcoming':
            queryset = queryset.filter(due_at__date__gt=today, status='pending')
        return queryset

class FollowUpUpdateView(generics.UpdateAPIView):
    serializer_class = FollowUpSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = FollowUp.objects.all()
    lookup_field = 'pk'

    def patch(self, request, *args, **kwargs):
        followup = self.get_object()
        action = request.data.get('action')

        if action == 'done':
            followup.status = 'done'
        elif action == 'snooze':
            minutes = request.data.get('minutes', 10)
            followup.due_at += timedelta(minutes=int(minutes))
            followup.status = 'snoozed'
        elif action == 'reschedule':
            new_due_at = request.data.get('new_due_at')
            if not new_due_at:
                return Response({"error": "new_due_at required"}, status=status.HTTP_400_BAD_REQUEST)
            from django.utils.dateparse import parse_datetime
            followup.due_at = parse_datetime(new_due_at)
            followup.status = 'pending'
        else:
            return Response({"error": "Invalid action"}, status=status.HTTP_400_BAD_REQUEST)

        followup.save()
        serializer = self.get_serializer(followup)
        return Response(serializer.data)    