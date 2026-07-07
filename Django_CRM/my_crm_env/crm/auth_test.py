import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'crm.settings')
django.setup()
from django.test import Client
c = Client()
r = c.post('/api/auth/login/', data='{"username":"admin","password":"admin123"}', content_type='application/json')
print('login status', r.status_code)
print('login content', r.content.decode('utf-8'))
print('login cookies', {k: v.value for k, v in r.cookies.items()})
r2 = c.get('/api/auth/me/')
print('me status', r2.status_code)
print('me content', r2.content.decode('utf-8'))
