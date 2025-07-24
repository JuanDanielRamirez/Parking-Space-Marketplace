import redis
from django.conf import settings
from asgiref.sync import async_to_sync
from channels.layers import get_channel_layer

redis_client = redis.StrictRedis(
    host=getattr(settings, "REDIS_HOST", "localhost"),
    port=getattr(settings, "REDIS_PORT", 6379),
    db=0,
)

def set_user_online(user_id):
    redis_client.set(f"online:{user_id}", 1, ex=60) 

def set_user_offline(user_id):
    redis_client.delete(f"online:{user_id}")

def is_user_online(user_id):
    return redis_client.exists(f"online:{user_id}")

def get_users_online_status(user_ids):
    pipe = redis_client.pipeline()
    for user_id in user_ids:
        pipe.exists(f"online:{user_id}")
    results = pipe.execute()
    return {uid: bool(res) for uid, res in zip(user_ids, results)}

def notify_user_ws(user_id, message):
    channel_layer = get_channel_layer()
    group_name = f"user_{user_id}"
    async_to_sync(channel_layer.group_send)(
        group_name,
        {
            "type": "user.notify",
            "message": message,
        }
    )