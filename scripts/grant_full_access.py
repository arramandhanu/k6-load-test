"""
Grant full RBAC access to the load test user.

This script:
1. Ensures the admin role has ALL permissions
2. Assigns the load test user the admin role
3. Assigns the user a work_unit (if your app requires it)
4. Ensures the user is active

Run inside the backend pod:
  kubectl cp scripts/grant_full_access.py <namespace>/<pod>:/tmp/grant_full_access.py
  kubectl exec -n <namespace> <pod> -- python /tmp/grant_full_access.py

╔══════════════════════════════════════════════════════╗
║  CUSTOMIZE: Adapt imports and models for your ORM    ║
║  This example uses Django ORM (Python)               ║
╚══════════════════════════════════════════════════════╝
"""
import os, sys

# CUSTOMIZE: Set your Django project path and settings module
sys.path.insert(0, os.environ.get("APP_DIR", "/app"))
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "myproject.settings")

import django
django.setup()

# CUSTOMIZE: Import your models
# from myapp.models import User, Role, Permission, WorkUnit

EMAIL = os.environ.get("TEST_EMAIL", "loadtest@example.com")
ADMIN_ROLE_ID = 1  # CUSTOMIZE: Your admin role ID

print("")
print("╔═══════════════════════════════════════════════════╗")
print("║   Grant Full RBAC Access — Load Test User         ║")
print("╠═══════════════════════════════════════════════════╣")
print(f"║   User: {EMAIL.ljust(41)}║")
print("╚═══════════════════════════════════════════════════╝")
print("")

# ─────────────────────────────────────────────────────
# CUSTOMIZE: Replace the logic below with your ORM
# ─────────────────────────────────────────────────────

# Step 1: Ensure admin role has ALL permissions
# role = Role.objects.get(id=ADMIN_ROLE_ID)
# all_perms = Permission.objects.all()
# role.permissions.set(all_perms)
# print(f"✅ Admin role now has {all_perms.count()} permissions")

# Step 2: Set user role to admin
# user = User.objects.get(email=EMAIL)
# user.role = role
# user.is_active = True
# user.save()
# print(f"✅ User {EMAIL} → role: admin")

# Step 3: Assign work unit (if required by your app)
# work_unit = WorkUnit.objects.first()
# if work_unit:
#     user.work_unit = work_unit
#     user.save()
#     print(f"✅ Assigned work_unit: {work_unit.name}")

print("")
print("✅ Full access granted — ready for load testing")
print("")
