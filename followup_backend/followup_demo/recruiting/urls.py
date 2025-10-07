# recruiting/urls.py
from django.urls import path
from .views import FollowUpListCreateView, FollowUpUpdateView

urlpatterns = [
    path('', FollowUpListCreateView.as_view(), name='followup_list_create'),
    path('<int:pk>/', FollowUpUpdateView.as_view(), name='followup_update'),
]
