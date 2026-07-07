from django.db import models
from django.contrib.auth.models import User

class Filiere(models.Model):
  nom = models.CharField(max_length=255)
  description = models.TextField(blank=True, null=True)

  def __str__(self):
    return self.nom

class Member(models.Model):
  user = models.OneToOneField(User, null=True, blank=True, on_delete=models.CASCADE)
  prenom = models.CharField(max_length=255)
  nom = models.CharField(max_length=255)
  telephone = models.CharField(max_length=30, blank=True, null=True)
  adresse = models.CharField(max_length=255)
  email = models.EmailField(max_length=255)
  statut = models.CharField(max_length=50, default='Actif')
  date_naiss = models.DateField(null=True)
  image_profile = models.ImageField(default='profile1.png', blank=True, null=True)
  filiere = models.ForeignKey(Filiere, null=True, blank=True, on_delete=models.SET_NULL)

  def __str__(self):
    return f"{self.prenom} {self.nom}"

class Document(models.Model):
  titre = models.CharField(max_length=255)
  fichier = models.FileField(upload_to='fichiers/')
  filiere = models.ForeignKey(Filiere, null=True, blank=True, on_delete=models.CASCADE, related_name='documents')
  shared_with = models.ManyToManyField(Member, blank=True, related_name='shared_documents')
  uploaded_at = models.DateTimeField(auto_now_add=True)

  def __str__(self):
    return f"{self.titre}"
