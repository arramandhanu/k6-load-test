"""
Create a load test user in the database.

Run inside the backend pod:
  kubectl cp scripts/create_user.py <namespace>/<pod>:/tmp/create_user.py
  kubectl exec -n <namespace> <pod> -- python /tmp/create_user.py

╔══════════════════════════════════════════════════════╗
║  CUSTOMIZE: Adapt imports, models, and fields for    ║
║  your ORM. This example uses Django ORM (Python).    ║
╚══════════════════════════════════════════════════════╝
"""
import os, sys

# CUSTOMIZE: Set your Django project path and settings module
sys.path.insert(0, os.environ.get("APP_DIR", "/app"))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "myproject.settings")

import django
django.setup()

# CUSTOMIZE: Import your User model
# from django.contrib.auth import get_user_model
# User = get_user_model()

EMAIL = os.environ.get("TEST_EMAIL", "loadtest@example.com")
PASSWORD = os.environ.get("TEST_PASSWORD", "LoadTest2025!")

print("")
print("╔═══════════════════════════════════════════════════╗")
print("║   Create Load Test User                           ║")
print("╠═══════════════════════════════════════════════════╣")
print(f"║   Email: {EMAIL.ljust(40)}║")
print("╚═══════════════════════════════════════════════════╝")
print("")

# CUSTOMIZE: Replace with your user creation logic
# try:
#     user = User.objects.get(email=EMAIL)
#     print(f"  User already exists: {user.email}")
# except User.DoesNotExist:
#     user = User.objects.create_user(
#         email=EMAIL,
#         password=PASSWORD,
#         name="Load Test User",
#         is_active=True,
#     )
#     print(f"  ✅ Created user: {user.email}")

print("")
print("✅ Done")
print("")
