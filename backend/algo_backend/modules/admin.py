# modules/admin.py
from django.contrib import admin
from .models import Module, Lesson, Quiz, Question, Answer, Enrollment, UserProgress

@admin.register(Module)
class ModuleAdmin(admin.ModelAdmin):
    list_display = ['title', 'difficulty', 'status', 'order', 'created_at']
    list_filter = ['status', 'difficulty']
    search_fields = ['title', 'description']

@admin.register(Lesson)
class LessonAdmin(admin.ModelAdmin):
    list_display = ['title', 'module', 'order', 'duration_minutes']
    list_filter = ['module']
    search_fields = ['title', 'content']

@admin.register(Quiz)
class QuizAdmin(admin.ModelAdmin):
    list_display = ['title', 'lesson', 'passing_score']

@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ['user', 'module', 'enrolled_at', 'completed', 'progress_percentage']
    list_filter = ['completed', 'module']