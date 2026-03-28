import os
import socketio
from django.core.wsgi import get_wsgi_application

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'mnemonic_api.settings')
django_app = get_wsgi_application()

# Import sio after django setup to avoid apps not ready error
from core.socket_server import sio, start_scheduler

application = socketio.WSGIApp(sio, django_app)

# Start background scheduler
start_scheduler()
