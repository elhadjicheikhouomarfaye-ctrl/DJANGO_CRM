from django.contrib import admin
from .models import Member, Document, Filiere

# Register your models here.
class MemberAdmin(admin.ModelAdmin):
  list_display = ("prenom", "nom", "email", "date_naiss")

class DocumentAdmin(admin.ModelAdmin):
  list_display = ("titre", "fichier")

class FiliereAdmin(admin.ModelAdmin):
  list_display = ("nom", "description")
  
admin.site.register(Member, MemberAdmin)
admin.site.register(Document, DocumentAdmin)
admin.site.register(Filiere, FiliereAdmin)
