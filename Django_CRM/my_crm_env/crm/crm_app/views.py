from django.http import HttpResponse
from django.template import loader
from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.templatetags.static import static
from django.core.files.storage import default_storage
from .forms import UserEtudiantForm, MemberForm, DocumentForm, FiliereForm
from .models import Member, Document, Filiere
from django.contrib.auth import authenticate, login as login_user, logout as logout_user


def ensure_default_filieres():
    for nom in ['DFE', 'DBE']:
        Filiere.objects.get_or_create(nom=nom)


def home(request):
  context = {}
  return render(request, 'accounts/home.html', context)

def inscription(request):    
  userForm = UserEtudiantForm()

  if request.method == 'POST':
    userForm = UserEtudiantForm(request.POST)
    if userForm.is_valid():
      newMember = userForm.save()

      Member.objects.create(
        user=newMember
      )

      return redirect('login')
    
  context = {
    'formulaire' : userForm
  }
  return render(request, 'accounts/inscription.html', context)

def login(request):
  if request.method == 'POST': 

    login_name = request.POST.get('username') 
    motDePasse = request.POST.get('password')
    utilisateurTier = authenticate(request, username=login_name, password=motDePasse)

    if utilisateurTier is not None :
      login_user(request, utilisateurTier)
      if utilisateurTier.is_staff:
        return redirect('admin_dashboard')
      else:
        return redirect('profile')
  context = {}
  return render(request, 'accounts/login.html', context)

def redirect_to_react_login(request):
  return redirect('http://localhost:5173/login')


def logout(request):
  logout_user(request)
  return redirect('home')

@login_required
def userProfile(request):
  ensure_default_filieres()
  memberProfile = request.user.member
  memberForm = MemberForm(instance=memberProfile) 

  if request.method == 'POST' :
    memberForm = MemberForm(request.POST, request.FILES, instance=memberProfile)
    if memberForm.is_valid():
      memberForm.save()

  context = {
    'formulaire' : memberForm
  }
  return render(request, 'accounts/userProfile.html', context)

@login_required
def admin_dashboard(request):
  ensure_default_filieres()
  mymembers = Member.objects.select_related('filiere').all()
  filieres = Filiere.objects.all()

  context = {
    'mymembers': mymembers,
    'filieres': filieres,
  }

  return render(request, 'accounts/admin_dashboard.html', context)


@login_required
def ajouter_membre(request):
  ensure_default_filieres()
  memberForm = MemberForm()

  if request.method == 'POST':
    memberForm = MemberForm(request.POST, request.FILES)
    if memberForm.is_valid():
      memberForm.save()
      return redirect('admin_dashboard')

  context = {
    'formulaire': memberForm
  }
  return render(request, 'accounts/ajouter_membre.html', context)

def details(request, id):
  mymember = get_object_or_404(Member, id=id)
  context = {
    'mymember': mymember,
  }
  return render(request, 'accounts/details.html', context)

def supprimer(request, id):
  mymember = get_object_or_404(Member, id=id)
  mymember.delete()
  return redirect('admin_dashboard')

def modifier(request, id):
  ensure_default_filieres()
  mymember = get_object_or_404(Member, id=id)
  memberForm = MemberForm(instance=mymember)

  if request.method == 'POST':
    memberForm = MemberForm(request.POST, request.FILES, instance=mymember)
    if memberForm.is_valid():
      memberForm.save()
      return redirect('admin_dashboard')

  context = {
    'formulaire': memberForm,
    'mymember': mymember
  }
  return render(request, 'accounts/modifier.html', context)

def upload_fichier(request):
  form = DocumentForm()
  if request.method == 'POST':
    form = DocumentForm(request.POST, request.FILES)
    if form.is_valid():
      document = form.save()
      return redirect('success_message')

  context = {
    'form': form
  }
  return render(request, 'accounts/upload.html', context)

def filieres_list(request):
  filieres = Filiere.objects.all()
  context = {
    'filieres': filieres
  }
  return render(request, 'accounts/filieres.html', context)

def success_message(request):
  return render(request, 'accounts/success_message.html')
