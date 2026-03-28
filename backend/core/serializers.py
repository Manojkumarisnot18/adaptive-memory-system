from rest_framework import serializers
from .models import Lesson

class LessonSerializer(serializers.ModelSerializer):
    _id = serializers.IntegerField(source='id', read_only=True)

    class Meta:
        model = Lesson
        fields = ('id', '_id', 'topic', 'description', 'file', 'strength', 'createdAt', 'nextReview', 'notified')
