from django.urls import re_path
from . import consumers

websocket_urlpatterns = [
    #re_path(r'^api/ws/chat/(?P<room_name>[\w-]+)/$', consumers.ChatConsumer.as_asgi()),
    re_path(r'^api/ws/chat/(?P<room_name>[\w\-.]+)/$', consumers.ChatConsumer.as_asgi()),
    re_path(r'^api/ws/chat/$', consumers.ChatConsumer.as_asgi()),
]
#re_path(r'^api/ws/chat/(?P<room_name>[^/]+)/$', consumers.ChatConsumer.as_asgi()),