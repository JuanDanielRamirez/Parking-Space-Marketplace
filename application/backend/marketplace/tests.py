from django.test import TestCase

# Create your tests here.
import redis
try:
    redis.StrictRedis(host='redis', port=6379).ping()
except redis.exceptions.ConnectionError:
    print("Redis not available")
    raise Exception("Redis is not running. Please start Redis server.")