from django.urls import path, include
from . import views

urlpatterns = [
    path('crm_app/', views.home, name='home'),
    path('inscription/', views.inscription, name='inscription'),
    path('login/', views.redirect_to_react_login, name='login'),
    path('logout/', views.logout, name='logout'),
    path('crm_app/memberProfile/', views.userProfile, name='profile'),
    path('crm_app/admin_dashboard/', views.admin_dashboard, name='admin_dashboard'),
    path('crm_app/ajouter_membre/', views.ajouter_membre, name='ajouter_membre'),
    path('crm_app/details/<int:id>/', views.details, name='details'),
    path('crm_app/supprimer/<int:id>/', views.supprimer, name='supprimer'),
    path('crm_app/modifier/<int:id>/', views.modifier, name='modifier'),
    path('crm_app/upload_fichier/', views.upload_fichier, name='upload_fichier'),
    path('crm_app/filieres/', views.filieres_list, name='filieres'),
    path('success_message/', views.success_message, name='success_message'),
    path('api/', include('crm_app.api.urls')),
]