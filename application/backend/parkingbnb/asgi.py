"""
ASGI config for parkingbnb project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/
"""

import os
from django.core.asgi import get_asgi_application
from channels.routing import ProtocolTypeRouter, URLRouter 
from channels.auth import AuthMiddlewareStack 
import marketplace.middleware
import marketplace.messaging.chat.routing
import marketplace.messaging.notifications.routing

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "parkingbnb.settings")

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": marketplace.middleware(
        AuthMiddlewareStack(
        URLRouter(
            marketplace.messaging.chat.routing.websocket_urlpatterns +
            marketplace.messaging.notifications.routing.websocket_urlpatterns
        )
    ),
    ),
})


# import os
# import django
# from channels.routing import ProtocolTypeRouter, URLRouter

# from django.core.asgi import get_asgi_application
# from channels.auth import AuthMiddlewareStack
# import notifications.routing

# os.environ.setdefault("DJANGO_SETTINGS_MODULE", "parkingbnb.settings")
# django.setup()

# application = ProtocolTypeRouter({
#     "http": get_asgi_application(),
#     "websocket": AuthMiddlewareStack(
#         URLRouter(
#             notifications.routing.websocket_urlpatterns
#         )
#     ),
# })


#original

# import os

# from django.core.asgi import get_asgi_application

# os.environ.setdefault("DJANGO_SETTINGS_MODULE", "parkingbnb.settings")

# application = get_asgi_application()
