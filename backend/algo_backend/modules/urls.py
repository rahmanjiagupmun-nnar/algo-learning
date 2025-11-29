# modules/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ModuleViewSet, LessonViewSet, QuizViewSet, AdminDashboardViewSet

router = DefaultRouter()
router.register('modules', ModuleViewSet, basename='module')
router.register('lessons', LessonViewSet, basename='lesson')
router.register('quizzes', QuizViewSet, basename='quiz')
router.register('admin/dashboard', AdminDashboardViewSet, basename='admin-dashboard')

urlpatterns = [
    path('', include(router.urls)),
]