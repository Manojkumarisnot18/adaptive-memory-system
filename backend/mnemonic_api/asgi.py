import os
import socketio
from django.core.asgi import get_asgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mnemonic_api.settings')
django_asgi_app = get_asgi_application()

# Import sio after django setup to avoid apps not ready error
from core.socket_server import sio, start_scheduler

application = socketio.ASGIApp(sio, django_asgi_app)

# Start background scheduler
start_scheduler()
