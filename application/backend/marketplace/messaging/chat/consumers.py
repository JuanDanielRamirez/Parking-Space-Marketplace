# consumers.py bare bones for Django channels WebSocket communcations marshaling logic
from channels.generic.websocket import AsyncWebsocketConsumer
from ...utils.online import set_user_online, set_user_offline
import json

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        user = self.scope["user"]
        room_param = self.scope["url_route"]["kwargs"].get("room_name")

        if user.is_authenticated:
            if user.role == "admin" and room_param:
                self.room_name = room_param 
            else:
                self.room_name = str(user.user_id)
            self.room_group_name = f"chat_{self.room_name}"

            print(f"{user.email} connected to room: {self.room_group_name}")
            await self.channel_layer.group_add(
                self.room_group_name,
                self.channel_name
            )
            await self.accept()
        else:
            print("Unauthenticated user tried to connect")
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
                message = data.get("message", "")
                await self.channel_layer.group_send(
                    self.room_group_name,
                    {
                        "type": "chat_message",
                        "message": f"[Echo] {message}"
                    }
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


# from channels.generic.websocket import AsyncWebsocketConsumer
# from ...utils.online import set_user_online, set_user_offline
# import json

# class ChatConsumer(AsyncWebsocketConsumer):
#     async def connect(self):
#         print("WebSocket connected to room:", self.scope["url_route"]["kwargs"]) 
#         self.room_name = self.scope['url_route']['kwargs']['room_name']
#         # self.user = self.scope["user"]
#         # if self.user.is_authenticated:
#         #     set_user_online(str(self.user.user_id))
#         self.room_group_name = f'chat_{self.room_name}'
#         await self.channel_layer.group_add(
#             self.room_group_name,
#             self.channel_name
#         )
#         await self.accept()
        
#     async def disconnect(self, close_code):
#         await self.channel_layer.group_discard(
#             self.room_group_name,
#             self.channel_name
#         )
#         # if self.user.is_authenticated:
#         #     set_user_offline(str(self.user.user_id))
            
#     async def receive(self, text_data):
#         data = json.loads(text_data)
#         if data.get("type") == "typing":
#             await self.channel_layer.group_send(
#                 self.room_group_name,
#                 {
#                     "type": "user_typing",
#                     "user_id": self.scope["user"].user_id,
#                     "username": self.scope["user"].first_name,
#                 },
#             )
#         else:
#             message = data.get("message", "")
#             await self.channel_layer.group_send(
#                 self.room_group_name, {"type": "chat_message", "message": message}
#             )

#     async def chat_message(self, event):
#         await self.send(text_data=json.dumps({'message': event['message']}))
        
#         pass
    
#     async def user_typing(self, event):
#         await self.send(text_data=json.dumps({
#             "type": "typing",
#             "user_id": event["user_id"],
#             "username": event["username"],
#         }))

#     async def user_notify(self, event):
#         await self.send_json({
#             "type": "notification",
#             "message": event["message"],
#         })