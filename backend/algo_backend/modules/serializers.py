# modules/serializers.py
from rest_framework import serializers
from .models import Module, Lesson, Quiz, Question, Answer, Enrollment

class ModuleSerializer(serializers.ModelSerializer):
    total_lessons = serializers.SerializerMethodField()
    total_students = serializers.IntegerField(read_only=True, source='enrollments.count')
    completion_rate = serializers.IntegerField(read_only=True)
    
    class Meta:
        model = Module
        fields = [
            'id', 'title', 'description', 'difficulty', 'xp_points',
            'status', 'order', 'total_lessons', 'total_students',
            'completion_rate', 'created_at', 'updated_at'
        ]
    
    def get_total_lessons(self, obj):
        return obj.lessons.count()


class LessonSerializer(serializers.ModelSerializer):
    module_title = serializers.CharField(source='module.title', read_only=True)
    
    class Meta:
        model = Lesson
        fields = '__all__'


class AnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = ['id', 'answer_text', 'is_correct']


class QuestionSerializer(serializers.ModelSerializer):
    answers = AnswerSerializer(many=True, read_only=True)
    
    class Meta:
        model = Question
        fields = ['id', 'question_text', 'question_type', 'points', 'order', 'answers']


class QuizSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, read_only=True)
    lesson_title = serializers.CharField(source='lesson.title', read_only=True)
    
    class Meta:
        model = Quiz
        fields = '__all__'


class EnrollmentSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True)
    user_name = serializers.CharField(source='user.name', read_only=True)
    module_title = serializers.CharField(source='module.title', read_only=True)
    
    class Meta:
        model = Enrollment
        fields = '__all__'