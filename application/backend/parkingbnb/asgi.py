"""
ASGI config for parkingbnb project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/
"""

import os
import django
#from channels.routing import get_asgi_application
from django.core.asgi import get_asgi_application
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "parkingbnb.settings")
django.setup() 

from marketplace.middleware import JWTAuthMiddleware 
from channels.routing import ProtocolTypeRouter, URLRouter
from marketplace.messaging.chat.routing import websocket_urlpatterns as chat_ws_patterns
from marketplace.messaging.notifications.routing import websocket_urlpatterns as notifications_ws_patterns

combined_patterns = chat_ws_patterns + notifications_ws_patterns

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": JWTAuthMiddleware(
        URLRouter(
            combined_patterns
        )
    ),
})

