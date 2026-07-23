from django.urls import path
from .views import (
    RegisterView,
    VerifyEmailView,
    LoginView,
    ProfileView,
    LogoutView,
    ForgotPasswordView,
    ResetPasswordView,
    ChangePasswordView,
)

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),

    path(
        "verify-email/<uidb64>/<token>/",
        VerifyEmailView.as_view(),
        name="verify-email",
    ),

    path("login/", LoginView.as_view(), name="login"),

    path("profile/", ProfileView.as_view(), name="profile"),

    path("logout/", LogoutView.as_view(), name="logout"),

    path("forgot-password/",ForgotPasswordView.as_view(),name="forgot-password",),

    path("reset-password/<uidb64>/<token>/",ResetPasswordView.as_view(),name="reset-password",),
    
    path("change-password/",ChangePasswordView.as_view(),name="change-password",),
]