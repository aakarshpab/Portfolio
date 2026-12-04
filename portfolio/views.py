import json
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_POST

from .data import (
    ACHIEVEMENTS,
    CERTIFICATIONS,
    EDUCATION,
    EXPERIENCES,
    PROFILE,
    PROJECTS,
    SKILL_GROUPS,
)
from.models import contactMessage

def home(request):
    context = {
        "profile": PROFILE,
        "experiences": EXPERIENCES,
        "projects": PROJECTS,
        "skill_groups": SKILL_GROUPS,
        "education": EDUCATION,
        "certifications": CERTIFICATIONS,
        "achievements": ACHIEVEMENTS,
    }
    return render(request, "portfolio/index.html", context)
@require_POST
def contact_submit(request):
    try:
        payload = json.loads(request.body.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError):
        return JsonResponse({"ok": False, "error": "Invalid JSON payload."}, status=400)

    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    message = (payload.get("message") or "").strip()

    if not name or not email or not message:
        return JsonResponse(
            {"ok": False, "error": "Name, email, and message are all required."},
            status=400,
        )

    try:
        validate_email(email)
    except ValidationError:
        return JsonResponse({"ok": False, "error": "Please enter a valid email address."}, status=400)

    contactMessage.objects.create(name=name, email=email, message=message)
    return JsonResponse(
        {"ok": True, "message": "Inquiry saved to database! I will get back to you soon."},
        status=201,
    )