from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from django.shortcuts import get_object_or_404
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import UserRegisterSerializer, MyTokenObtainPairSerializer  # ← Importer depuis serializers
from .models import CustomUser


# ------------------------------
# User Registration
# ------------------------------
class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = UserRegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Utilisateur créé avec succès"}, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

# ------------------------------
# Activate User
# ------------------------------
class ActivateUserView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, email):
        user = get_object_or_404(CustomUser, email=email)
        user.is_verified = True
        user.save()
        return Response({"message": "Compte activé avec succès"})

# ------------------------------
# Custom JWT Token View
# ------------------------------
class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer  # ← Utilise celui de serializers.py

# ------------------------------
# API Root
# ------------------------------
class ApiRootView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, format=None):
        return Response({
            "register": "/api/users/register/",
            "activate_user": "/api/users/activate/<email>/",
            "login": "/api/users/login/",
            "refresh_token": "/api/users/refresh/",
            "protected_example": "GET /api/users/protected/ (JWT required)"
        })


class ApiRootJsonView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        """
        Retourne la liste des endpoints avec nom, URL et description
        """
        apis = [
            {
                "name": "Register",
                "url": "/api/users/register/",
                "method": "POST",
                "description": "Créer un nouvel utilisateur"
            },
            {
                "name": "Activate User",
                "url": "/api/users/activate/<email>/",
                "method": "GET",
                "description": "Activer un compte utilisateur existant"
            },
            {
                "name": "Login (JWT)",
                "url": "/api/users/login/",
                "method": "POST",
                "description": "Connexion utilisateur pour récupérer token JWT"
            },
            {
                "name": "Refresh Token",
                "url": "/api/users/refresh/",
                "method": "POST",
                "description": "Rafraîchir le token JWT"
            },
            {
                "name": "Protected Example",
                "url": "/api/users/protected/",
                "method": "GET",
                "description": "Endpoint protégé, nécessite JWT"
            }
        ]
        return Response(apis)