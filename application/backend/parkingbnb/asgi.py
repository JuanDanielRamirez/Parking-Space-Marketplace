"""
ASGI config for parkingbnb project.

It exposes the ASGI callable as a module-level variable named ``application``.

For more information on this file, see
https://docs.djangoproject.com/en/5.2/howto/deployment/asgi/
"""

import os
from channels.routing import ProtocolTypeRouter, URLRouter
from django.core.asgi import get_asgi_application
from channels.auth import AuthMiddlewareStack
from marketplace.middleware import JWTAuthMiddleware
from marketplace.messaging.chat.routing import websocket_urlpatterns

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "parkingbnb.settings")

application = ProtocolTypeRouter({
    "http": get_asgi_application(),
    "websocket": JWTAuthMiddleware(
        AuthMiddlewareStack(
        URLRouter(
            websocket_urlpatterns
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
