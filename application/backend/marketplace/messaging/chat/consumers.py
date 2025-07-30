# consumers.py bare bones for Django channels WebSocket communcations marshaling logic
from channels.generic.websocket import AsyncWebsocketConsumer
from ...utils.online import set_user_online, set_user_offline
import json

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        user = self.scope["user"]
        if user.is_anonymous:
            print("Unauthenticated user tried to connect")
            await self.close()
        else:
            self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
            if user.is_superuser or self.room_name.endswith(str(user.user_id)):
                self.room_group_name = f"chat_{self.room_name}"

                await self.channel_layer.group_add(
                    self.room_group_name,
                    self.channel_name
                )
                await self.accept()
            else:
                await self.close()

    async def disconnect(self, close_code):
        try:
            await self.channel_layer.group_discard(
                    getattr(self, "room_group_name", ""),
                    self.channel_name
            )
        except Exception as e:
            print("Disconnect error:", e)
            # if self.user.is_authenticated:
            #     set_user_offline(str(self.user.user_id))
                
    async def receive(self, text_data):
        print("Raw WebSocket message received:", text_data)
        try:
            data = json.loads(text_data)
            msg_type = data.get("type")

            if msg_type == "typing":
                await self.channel_layer.group_send(
                    self.room_group_name,
                    {
                        "type": "user_typing",
                        "user_id": getattr(getattr(self.scope.get("user", {}), "user_id", None), "__str__", lambda: "anonymous")(),
                            "username": getattr(self.scope.get("user", {}), "first_name", "guest"),
                        },
                    )
            else:
                await self.channel_layer.group_send(
                    self.room_group_name,
                    {
                        "type": "chat.message", 
                        "message": data,
                    },
                )

        except Exception as e:
            await self.send(text_data=json.dumps({
                "type": "error",
                "message": str(e)
            }))

    async def user_notify(self, event):
        await self.send_json({
            "type": "notification",
            "message": event["message"],
        })

    async def chat_message(self, event):
        await self.send(text_data=json.dumps(event["message"]))

    async def user_typing(self, event):
        await self.send(text_data=json.dumps({
            "type": "typing",
            "user_id": event["user_id"],
            "username": event["username"],
        }))