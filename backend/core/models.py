from django.db import models
import time

class Lesson(models.Model):
    topic = models.CharField(max_length=255)
    description = models.TextField(null=True, blank=True)
    file = models.FileField(upload_to='lessons/files/', null=True, blank=True)
    strength = models.IntegerField(default=1)
    createdAt = models.BigIntegerField()
    nextReview = models.BigIntegerField()
    notified = models.BooleanField(default=False)

    def save(self, *args, **kwargs):
        if not self.createdAt:
            self.createdAt = int(time.time() * 1000)
        super().save(*args, **kwargs)

    def __str__(self):
        return self.topic
