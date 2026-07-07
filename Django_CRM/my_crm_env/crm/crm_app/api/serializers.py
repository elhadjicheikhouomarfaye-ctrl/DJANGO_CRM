from django.contrib.auth.models import User
from rest_framework import serializers
from rest_framework.validators import UniqueValidator
from crm_app.models import Member, Document, Filiere


class FilierePrimaryKeyRelatedField(serializers.PrimaryKeyRelatedField):
    def to_internal_value(self, data):
        if isinstance(data, str) and not data.isdigit():
            try:
                return Filiere.objects.get(nom__iexact=data)
            except Filiere.DoesNotExist:
                raise serializers.ValidationError('Filière introuvable.')
        return super().to_internal_value(data)


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)
    prenom = serializers.CharField(write_only=True)
    nom = serializers.CharField(write_only=True)
    telephone = serializers.CharField(write_only=True, required=False, allow_blank=True)
    adresse = serializers.CharField(write_only=True, required=False, allow_blank=True)
    username = serializers.CharField(
        write_only=True,
        validators=[UniqueValidator(queryset=User.objects.all(), message='Ce nom d’utilisateur existe déjà.')]
    )
    email = serializers.EmailField(write_only=True, required=False, allow_blank=True)
    filiere_id = FilierePrimaryKeyRelatedField(
        queryset=Filiere.objects.all(), source='filiere', write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'password2', 'prenom', 'nom', 'telephone', 'adresse', 'filiere_id']

    def validate(self, data):
        if data.get('password') != data.get('password2'):
            raise serializers.ValidationError({'password2': 'Les mots de passe ne correspondent pas.'})
        return data

    def create(self, validated_data):
        prenom = validated_data.pop('prenom')
        nom = validated_data.pop('nom')
        telephone = validated_data.pop('telephone', '')
        adresse = validated_data.pop('adresse', '')
        filiere = validated_data.pop('filiere', None)
        validated_data.pop('password2', None)
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.first_name = prenom
        user.last_name = nom
        user.set_password(password)
        user.save()
        Member.objects.create(
            user=user,
            prenom=prenom,
            nom=nom,
            telephone=telephone,
            adresse=adresse,
            email=user.email,
            filiere=filiere,
        )
        return user

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'is_staff']

class FiliereSerializer(serializers.ModelSerializer):
    class Meta:
        model = Filiere
        fields = ['id', 'nom', 'description']

class MemberSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    username = serializers.CharField(
        write_only=True,
        required=False,
        allow_blank=True,
        validators=[UniqueValidator(queryset=User.objects.all(), message='Ce nom d’utilisateur existe déjà.')]
    )
    password = serializers.CharField(write_only=True, required=False, allow_blank=True)
    password2 = serializers.CharField(write_only=True, required=False, allow_blank=True)
    filiere = FiliereSerializer(read_only=True)
    filiere_id = FilierePrimaryKeyRelatedField(
        source='filiere', queryset=Filiere.objects.all(), write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Member
        fields = [
            'id', 'prenom', 'nom', 'telephone', 'adresse', 'email',
            'statut', 'date_naiss', 'image_profile', 'filiere', 'filiere_id',
            'user', 'username', 'password', 'password2'
        ]
        extra_kwargs = {
            'prenom': {'required': True},
            'nom': {'required': True},
            'email': {'required': True},
            'adresse': {'required': True},
            'statut': {'required': False},
            'date_naiss': {'required': False, 'allow_null': True},
            'image_profile': {'required': False, 'allow_null': True},
        }

    def validate(self, attrs):
        password = attrs.get('password')
        password2 = attrs.get('password2')
        username = attrs.get('username')
        if username or password or password2:
            if not username:
                raise serializers.ValidationError({'username': 'Le nom d’utilisateur est requis pour créer un compte utilisateur.'})
            if password != password2:
                raise serializers.ValidationError({'password2': 'Les mots de passe ne correspondent pas.'})
        return attrs

    def create(self, validated_data):
        username = validated_data.pop('username', None)
        password = validated_data.pop('password', None)
        validated_data.pop('password2', None)

        user = None
        if username and password:
            if User.objects.filter(username=username).exists():
                raise serializers.ValidationError({'username': 'Ce nom d’utilisateur existe déjà.'})
            user = User(username=username, email=validated_data.get('email', ''))
            user.set_password(password)
            user.save()

        member = Member.objects.create(user=user, **validated_data)
        return member

    def update(self, instance, validated_data):
        username = validated_data.pop('username', None)
        password = validated_data.pop('password', None)
        validated_data.pop('password2', None)

        if username and instance.user:
            instance.user.username = username
            instance.user.save()
        elif username and not instance.user:
            user = User(username=username, email=validated_data.get('email', instance.email))
            if password:
                user.set_password(password)
            user.save()
            instance.user = user

        if password and instance.user:
            instance.user.set_password(password)
            instance.user.save()

        return super().update(instance, validated_data)

class UserDetailSerializer(serializers.ModelSerializer):
    member = MemberSerializer(read_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'is_staff', 'member']

class DocumentSerializer(serializers.ModelSerializer):
    filiere = FiliereSerializer(read_only=True)
    filiere_id = serializers.PrimaryKeyRelatedField(
        source='filiere', queryset=Filiere.objects.all(), write_only=True, required=False, allow_null=True
    )

    class Meta:
        model = Document
        fields = ['id', 'titre', 'fichier', 'filiere', 'filiere_id', 'shared_with', 'uploaded_at']
        read_only_fields = ['uploaded_at']
