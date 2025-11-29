# modules/views.py
from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, IsAdminUser
from django.db.models import Count, Q
from django.utils import timezone
from datetime import timedelta
from .models import Module, Lesson, Quiz, Enrollment
from .serializers import (
    ModuleSerializer, LessonSerializer, QuizSerializer, EnrollmentSerializer
)
from users.models import CustomUser


class ModuleViewSet(viewsets.ModelViewSet):
    queryset = Module.objects.all()
    serializer_class = ModuleSerializer
    
    def get_permissions(self):
        # Seuls les admins peuvent créer/modifier/supprimer
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        # Tous les utilisateurs authentifiés peuvent lire
        return [IsAuthenticated()]
    
    def get_queryset(self):
        # Les admins voient tous les modules
        if self.request.user.is_staff:
            return Module.objects.all()
        # Les users ne voient que les modules publiés
        return Module.objects.filter(status='published')


class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all()
    serializer_class = LessonSerializer
    
    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [IsAuthenticated()]


class QuizViewSet(viewsets.ModelViewSet):
    queryset = Quiz.objects.all()
    serializer_class = QuizSerializer
    
    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminUser()]
        return [IsAuthenticated()]


class AdminDashboardViewSet(viewsets.ViewSet):
    """
    API pour toutes les statistiques du dashboard admin
    """
    permission_classes = [IsAdminUser]

    def list(self, request):
        # ================= Current Admin =================
        current_admin = request.user
        current_admin_data = {
            'id': current_admin.id,
            'name': current_admin.name,
            'email': current_admin.email,
            'lastLogin': current_admin.last_login.isoformat() if current_admin.last_login else None,
        }

        # ================= Statistiques utilisateurs =================
        total_users = CustomUser.objects.filter(is_staff=False, is_superuser=False).count()
        active_users = CustomUser.objects.filter(is_staff=False, is_superuser=False, is_active=True).count()
        
        week_ago = timezone.now() - timedelta(days=7)
        new_users_this_week = CustomUser.objects.filter(is_staff=False, is_superuser=False, created_at__gte=week_ago).count()
        
        today = timezone.now().date()
        active_today = CustomUser.objects.filter(is_staff=False, is_superuser=False, last_login__date=today).count()

        recent_users = CustomUser.objects.filter(is_staff=False, is_superuser=False).order_by('-created_at')[:4]
        recent_users_data = [{
            'id': user.id,
            'name': user.name,
            'email': user.email,
            'joined': user.created_at.isoformat(),
            'status': 'Actif' if user.is_active else 'Inactif',
            'level': 5,  # adapter selon ta logique
        } for user in recent_users]

        # Admins récents (staff uniquement)
        recent_admins = CustomUser.objects.filter(is_staff=True).order_by('-created_at')[:5]
        recent_admins_data = [{
            'id': admin.id,
            'name': admin.name,
            'email': admin.email,
            'joined': admin.created_at.isoformat(),
            'last_login': admin.last_login.isoformat() if admin.last_login else None,
            'status': 'Actif' if admin.is_active else 'Inactif',
            'role': 'Super Admin' if admin.is_superuser else 'Admin',
        } for admin in recent_admins]

        # ================= Modules =================
        total_modules = Module.objects.count()
        total_lessons = Lesson.objects.count()
        total_quizzes = Quiz.objects.count()
        total_exercises = 85  # à adapter

        modules_data = []
        for module in Module.objects.all():
            modules_data.append({
                'id': module.id,
                'title': module.title,
                'lessons': module.lessons.count(),
                'students': module.total_students,
                'completion': module.completion_rate,
                'status': 'Publié' if module.status == 'published' else 'Brouillon',
            })

        # ================= Taux de complétion =================
        total_enrollments = Enrollment.objects.count()
        completed_enrollments = Enrollment.objects.filter(completed=True).count()
        completion_rate = int((completed_enrollments / total_enrollments * 100)) if total_enrollments > 0 else 0

        avg_score = 78  # à calculer si besoin

        # ================= Activité récente =================
        recent_activity = [
            {'action': 'Nouveau module créé', 'user': 'Admin', 'time': 'Il y a 1h', 'type': 'module'},
            {'action': f'{new_users_this_week} nouveaux utilisateurs', 'user': 'Système', 'time': 'Cette semaine', 'type': 'user'},
        ]

        return Response({
            'currentAdmin': current_admin_data,  # admin connecté
            'stats': {
                'totalUsers': total_users,
                'activeUsers': active_users,
                'newUsersThisWeek': new_users_this_week,
                'activeToday': active_today,
                'totalModules': total_modules,
                'totalLessons': total_lessons,
                'totalQuizzes': total_quizzes,
                'totalExercises': total_exercises,
                'completionRate': completion_rate,
                'avgScore': avg_score,
            },
            'modules': modules_data,
            'recentUsers': recent_users_data,
            'recentAdmins': recent_admins_data,
            'recentActivity': recent_activity,
        })