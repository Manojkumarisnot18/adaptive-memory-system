import time
from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Lesson
from .serializers import LessonSerializer

def get_next_interval(strength):
    if strength == 1: return 60000     # 1 minute
    if strength == 2: return 180000    # 3 minutes
    if strength == 3: return 600000    # 10 minutes
    return 900000                     # 15 minutes (strength 4+)

class LessonViewSet(viewsets.ModelViewSet):
    queryset = Lesson.objects.all().order_by('nextReview')
    serializer_class = LessonSerializer

    def create(self, request, *args, **kwargs):
        topic = request.data.get('topic')
        description = request.data.get('description', '')
        file = request.FILES.get('file')
        if not topic:
            return Response({'error': 'Topic is required'}, status=status.HTTP_400_BAD_REQUEST)

        now = int(time.time() * 1000)
        nextReview = now + 60000
        lesson = Lesson.objects.create(topic=topic, description=description, file=file, nextReview=nextReview, createdAt=now)
        serializer = self.get_serializer(lesson)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    @action(detail=True, methods=['put'])
    def revise(self, request, pk=None):
        lesson = self.get_object()
        new_strength = lesson.strength + 1
        interval = get_next_interval(new_strength)
        nextReview = int(time.time() * 1000) + interval

        lesson.strength = new_strength
        lesson.nextReview = nextReview
        lesson.notified = False
        lesson.save()

        serializer = self.get_serializer(lesson)
        return Response(serializer.data)
