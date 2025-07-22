# consumers.py bare bones for Django channels WebSocket communcations marshaling logic
from channels.generic.websocket import AsyncWebsocketConsumer
from .utils.online import set_user_online, set_user_offline
import json

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope['url_route']['kwargs']['room_name']
        self.user = self.scope["user"]
        if self.user.is_authenticated:
            set_user_online(str(self.user.user_id))
        self.room_group_name = f'chat_{self.room_name}'
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()
        
    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )
        if self.user.is_authenticated:
            set_user_offline(str(self.user.user_id))

    async def receive(self, text_data):
        data = json.loads(text_data)
        message = data['message']
        await self.channel_layer.group_send(
            self.room_group_name,
            {'type': 'chat_message', 'message': message}
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({'message': event['message']}))
