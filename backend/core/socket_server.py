import socketio
import threading
import time
import asyncio
from .models import Lesson

sio = socketio.AsyncServer(
    async_mode='asgi', 
    cors_allowed_origins='*',
    logger=True,
    engineio_logger=True
)

@sio.event
async def connect(sid, environ):
    print(f"[Socket.io] Client connected: {sid}")

@sio.event
async def disconnect(sid):
    print(f"[Socket.io] Client disconnected: {sid}")

async def scheduler_loop():
    print("[Scheduler] Running every 10 seconds...")
    while True:
        try:
            from asgiref.sync import sync_to_async
            now = int(time.time() * 1000)
            
            @sync_to_async
            def get_due_lessons():
                return list(Lesson.objects.filter(nextReview__lte=now, notified=False))

            due_lessons = await get_due_lessons()
            
            for lesson in due_lessons:
                print(f"[Notification Engine] Topic ready for revision: {lesson.topic}")
                
                @sync_to_async
                def update_lesson(l):
                    l.notified = True
                    l.save()
                
                await update_lesson(lesson)
                
                await sio.emit('reminder', {
                    '_id': lesson.id,
                    'topic': lesson.topic,
                    'message': f"It's time to review your knowledge on: {lesson.topic}"
                })
        except Exception as e:
            print(f"[Scheduler Error]: {e}")
        
        await asyncio.sleep(10)

def start_scheduler():
    def run_loop():
        loop = asyncio.new_event_loop()
        asyncio.set_event_loop(loop)
        loop.run_until_complete(scheduler_loop())
    
    thread = threading.Thread(target=run_loop, daemon=True)
    thread.start()
