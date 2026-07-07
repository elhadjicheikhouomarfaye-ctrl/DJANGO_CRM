from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from django.forms import ModelForm
from .models import Member, Document, Filiere

class UserEtudiantForm(UserCreationForm):
    class Meta:
        model = User
        fields = ['username', 'email', 'password1', 'password2']

class AdminMemberCreateForm(UserCreationForm):
    username = forms.CharField(
        required=True,
        label="Nom d'utilisateur",
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': "Nom d'utilisateur"})
    )
    email = forms.EmailField(
        required=True,
        label='E-mail',
        widget=forms.EmailInput(attrs={'class': 'form-control', 'placeholder': 'E-mail'})
    )
    password1 = forms.CharField(
        label='Mot de passe',
        strip=False,
        widget=forms.PasswordInput(attrs={'autocomplete': 'new-password', 'class': 'form-control', 'placeholder': 'Mot de passe'})
    )
    password2 = forms.CharField(
        label='Confirmation du mot de passe',
        widget=forms.PasswordInput(attrs={'autocomplete': 'new-password', 'class': 'form-control', 'placeholder': 'Confirmation du mot de passe'})
    )
    prenom = forms.CharField(
        max_length=255,
        required=True,
        label='Prénom',
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Prénom'})
    )
    nom = forms.CharField(
        max_length=255,
        required=True,
        label='Nom',
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Nom'})
    )
    telephone = forms.CharField(
        max_length=30,
        required=False,
        label='Téléphone',
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Téléphone'})
    )
    adresse = forms.CharField(
        max_length=255,
        required=True,
        label='Adresse',
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Adresse'})
    )
    statut = forms.CharField(
        max_length=50,
        required=False,
        initial='Actif',
        label='Statut',
        widget=forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Statut'})
    )
    date_naiss = forms.DateField(
        required=False,
        label='Date de naissance',
        widget=forms.DateInput(attrs={'type': 'date', 'class': 'form-control'})
    )
    image_profile = forms.ImageField(
        required=False,
        label="Profil d'image",
        widget=forms.ClearableFileInput(attrs={'class': 'form-control'})
    )
    filiere = forms.ModelChoiceField(
        queryset=Filiere.objects.all(),
        required=False,
        label='Filière',
        empty_label='Choisir une filière',
        widget=forms.Select(attrs={'class': 'form-select'})
    )

    class Meta:
        model = User
        fields = ['username', 'email', 'password1', 'password2', 'prenom', 'nom', 'telephone', 'adresse', 'statut', 'date_naiss', 'image_profile', 'filiere']
        widgets = {
            'username': forms.TextInput(attrs={'class': 'form-control', 'placeholder': "Nom d'utilisateur"}),
            'password1': forms.PasswordInput(attrs={'class': 'form-control', 'placeholder': 'Mot de passe'}),
            'password2': forms.PasswordInput(attrs={'class': 'form-control', 'placeholder': 'Confirmation du mot de passe'}),
        }
        labels = {
            'username': "Nom d'utilisateur",
            'password1': 'Mot de passe',
            'password2': 'Confirmation du mot de passe',
        }

    def save(self, commit=True):
        user = super().save(commit=False)
        user.email = self.cleaned_data['email']
        user.first_name = self.cleaned_data['prenom']
        user.last_name = self.cleaned_data['nom']
        if commit:
            user.save()
            Member.objects.create(
                user=user,
                prenom=self.cleaned_data['prenom'],
                nom=self.cleaned_data['nom'],
                telephone=self.cleaned_data.get('telephone', ''),
                adresse=self.cleaned_data['adresse'],
                email=self.cleaned_data['email'],
                statut=self.cleaned_data.get('statut', 'Actif'),
                date_naiss=self.cleaned_data.get('date_naiss'),
                image_profile=self.cleaned_data.get('image_profile'),
                filiere=self.cleaned_data.get('filiere'),
            )
        return user

class MemberForm(ModelForm):
    class Meta:
        model = Member
        fields = ['prenom', 'nom', 'telephone', 'adresse', 'date_naiss', 'image_profile', 'filiere']
        labels = {
            'prenom': 'Prénom',
            'nom': 'Nom',
            'telephone': 'Téléphone',
            'adresse': 'Adresse',
            'date_naiss': 'Date de naissance',
            'image_profile': "Profil d'image",
            'filiere': 'Filière',
        }
        widgets = {
            'prenom': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Prénom'}),
            'nom': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Nom'}),
            'telephone': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Téléphone'}),
            'adresse': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Adresse'}),
            'date_naiss': forms.DateInput(attrs={'type': 'date', 'class': 'form-control'}),
            'image_profile': forms.ClearableFileInput(attrs={'class': 'form-control'}),
            'filiere': forms.Select(attrs={'class': 'form-select'}),
        }

class DocumentForm(ModelForm):
    class Meta:
        model = Document
        fields = ['titre', 'fichier', 'filiere']
        labels = {
            'titre': 'Titre',
            'fichier': 'Fichier',
            'filiere': 'Filière',
        }
        widgets = {
            'titre': forms.TextInput(attrs={'class': 'form-control', 'placeholder': 'Titre du document'}),
            'filiere': forms.Select(attrs={'class': 'form-select'}),
        }

class FiliereForm(ModelForm):
    class Meta:
        model = Filiere
        fields = ['nom', 'description']
