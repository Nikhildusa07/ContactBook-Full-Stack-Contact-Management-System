from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.authentication import JWTAuthentication

from django.utils.http import urlsafe_base64_decode
from django.utils.encoding import force_str
from .models import User

from .serializers import ChangePasswordSerializer

from .serializers import ResetPasswordSerializer

from django.core.mail import send_mail
from django.conf import settings

from django.urls import reverse
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes

from .tokens import email_verification_token
from .serializers import ForgotPasswordSerializer
from .utils import send_email

from .serializers import (
    RegisterSerializer,
    LoginSerializer,
    LogoutSerializer,
    UserSerializer,
)


# Read JWT from HttpOnly cookie
class CookieJWTAuthentication(JWTAuthentication):

    def authenticate(self, request):

        access_token = request.COOKIES.get("access_token")

        if not access_token:
            return None

        validated_token = self.get_validated_token(access_token)

        return self.get_user(validated_token), validated_token


# Register new user
# Register new user
class RegisterView(APIView):

    def post(self, request):

        serializer = RegisterSerializer(data=request.data)

        # Check if data is valid
        if serializer.is_valid():

            # Save user
            user = serializer.save()

            # Create verification token
            uid = urlsafe_base64_encode(force_bytes(user.pk))
            token = email_verification_token.make_token(user)

            verification_link = request.build_absolute_uri(
                reverse(
                    "verify-email",
                    kwargs={
                        "uidb64": uid,
                        "token": token,
                    },
                )
            )

            # Send verification email
            send_mail(
                subject="Verify Your Email",
                message=(
                    f"Hello {user.first_name},\n\n"
                    "Welcome to Contact Book.\n\n"
                    "Click the link below to verify your email:\n\n"
                    f"{verification_link}\n\n"
                    "Thank you."
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[user.email],
                fail_silently=False,
            )

            return Response(
                {
                    "message": "User registered successfully."
                },
                status=status.HTTP_201_CREATED,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )
# Verify email
class VerifyEmailView(APIView):

    def get(self, request, uidb64, token):

        try:
            user_id = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=user_id)

        except (TypeError, ValueError, OverflowError, User.DoesNotExist):

            return Response(
                {
                    "message": "Invalid verification link."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if email_verification_token.check_token(user, token):

            user.is_verified = True
            user.save()

            return Response(
                {
                    "message": "Email verified successfully."
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            {
                "message": "Verification link is invalid or expired."
            },
            status=status.HTTP_400_BAD_REQUEST,
        )
# Forgot Password
class ForgotPasswordView(APIView):

    def post(self, request):

        serializer = ForgotPasswordSerializer(data=request.data)

        if serializer.is_valid():

            email = serializer.validated_data["email"]

            user = User.objects.get(email=email)

            uid = urlsafe_base64_encode(force_bytes(user.pk))

            token = email_verification_token.make_token(user)

            reset_link = request.build_absolute_uri(
                reverse(
                    "reset-password",
                    kwargs={
                        "uidb64": uid,
                        "token": token,
                    },
                )
            )

            send_email(
                subject="Reset Password",
                message=(
                    f"Hello {user.first_name},\n\n"
                    "Click the link below to reset your password.\n\n"
                    f"{reset_link}"
                ),
                recipient=user.email,
            )

            return Response(
                {
                    "message": "Password reset email sent."
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )
# Reset Password
class ResetPasswordView(APIView):

    def post(self, request, uidb64, token):

        try:
            user_id = force_str(urlsafe_base64_decode(uidb64))
            user = User.objects.get(pk=user_id)

        except (TypeError, ValueError, OverflowError, User.DoesNotExist):

            return Response(
                {
                    "message": "Invalid reset link."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not email_verification_token.check_token(user, token):

            return Response(
                {
                    "message": "Reset link is invalid or expired."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = ResetPasswordSerializer(data=request.data)

        if serializer.is_valid():

            user.set_password(serializer.validated_data["password"])
            user.save()

            return Response(
                {
                    "message": "Password reset successful."
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )
# Change Password
class ChangePasswordView(APIView):

    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):

        serializer = ChangePasswordSerializer(data=request.data)

        if serializer.is_valid():

            user = request.user

            # Check old password
            if not user.check_password(
                serializer.validated_data["old_password"]
            ):
                return Response(
                    {
                        "error": "Old password is incorrect."
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            # Set new password
            user.set_password(
                serializer.validated_data["new_password"]
            )

            user.save()

            return Response(
                {
                    "message": "Password changed successfully."
                },
                status=status.HTTP_200_OK,
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST,
        )
# Login user
class LoginView(APIView):

    def post(self, request):

        serializer = LoginSerializer(data=request.data)

        if serializer.is_valid():

            user = serializer.validated_data["user"]

            refresh = RefreshToken.for_user(user)

            response = Response(
                {
                    "message": "Login successful."
                },
                status=status.HTTP_200_OK,
            )

            # Save access token
            response.set_cookie(
                key="access_token",
                value=str(refresh.access_token),
                httponly=True,
                secure=False,
                samesite="Lax",
            )

            # Save refresh token
            response.set_cookie(
                key="refresh_token",
                value=str(refresh),
                httponly=True,
                secure=False,
                samesite="Lax",
            )

            return response

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# Get logged in user
class ProfileView(APIView):

    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):

        serializer = UserSerializer(request.user)

        return Response(serializer.data)


# Logout user
class LogoutView(APIView):

    def post(self, request):

        refresh_token = request.COOKIES.get("refresh_token")

        if not refresh_token:
            return Response(
                {
                    "error": "Refresh token not found."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        serializer = LogoutSerializer(
            data={
                "refresh": refresh_token
            }
        )

        if serializer.is_valid():

            serializer.save()

            response = Response(
                {
                    "message": "Logout successful."
                },
                status=status.HTTP_200_OK,
            )

            # Remove cookies
            response.delete_cookie("access_token")
            response.delete_cookie("refresh_token")

            return response

        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)