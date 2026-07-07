from django.urls import path
from .views import (
    RegisterView,
    LoginView,
    LogoutView,
    CurrentUserView,
    MemberListView,
    MemberDetailView,
    FiliereListView,
    DocumentListView,
    DocumentsByFiliereView,
    SharedDocumentsView,
)

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='api-register'),
    path('auth/login/', LoginView.as_view(), name='api-login'),
    path('auth/logout/', LogoutView.as_view(), name='api-logout'),
    path('auth/me/', CurrentUserView.as_view(), name='api-current-user'),
    path('members/', MemberListView.as_view(), name='api-members'),
    path('members/<int:pk>/', MemberDetailView.as_view(), name='api-member-detail'),
    path('filieres/', FiliereListView.as_view(), name='api-filieres'),
    path('documents/', DocumentListView.as_view(), name='api-documents'),
    path('filieres/<int:filiere_id>/documents/', DocumentsByFiliereView.as_view(), name='api-documents-by-filiere'),
    path('documents/shared/', SharedDocumentsView.as_view(), name='api-shared-documents'),
    path('documents-utilisateur/', SharedDocumentsView.as_view(), name='api-user-documents'),
]
