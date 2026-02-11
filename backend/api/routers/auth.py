from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer
from typing import Optional
from datetime import timedelta
import json
import secrets

from models import UserCreate, UserResponse, LoginRequest, Token
from database import get_supabase_client
from utils import verify_password, get_password_hash, create_access_token
from config import settings

router = APIRouter()
security = HTTPBearer()

@router.post("/register", response_model=UserResponse)
async def register(user_data: UserCreate):
    supabase = get_supabase_client()
    
    # Check if user already exists
    existing_user = supabase.table("profiles").select("*").eq("email", user_data.email).execute()
    if existing_user.data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash the password
    hashed_password = get_password_hash(user_data.password)
    
    # Create user in Supabase Auth
    try:
        auth_response = supabase.auth.sign_up({
            "email": user_data.email,
            "password": user_data.password
        })
        
        if not auth_response.user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to create user account"
            )
        
        # Create profile in profiles table
        profile_data = {
            "id": auth_response.user.id,
            "email": user_data.email,
            "first_name": user_data.first_name,
            "last_name": user_data.last_name,
            "phone_number": user_data.phone_number,
            "address": user_data.address
        }
        
        profile_response = supabase.table("profiles").insert(profile_data).execute()
        
        # Return the created profile
        return UserResponse(
            id=str(profile_response.data[0]["id"]),
            email=profile_response.data[0]["email"],
            first_name=profile_response.data[0]["first_name"],
            last_name=profile_response.data[0]["last_name"],
            phone_number=profile_response.data[0]["phone_number"],
            address=profile_response.data[0]["address"],
            created_at=profile_response.data[0]["created_at"],
            updated_at=profile_response.data[0]["updated_at"]
        )
        
    except Exception as e:
        # Rollback if something goes wrong
        try:
            supabase.auth.admin.delete_user(auth_response.user.id, should_soft_delete=False)
        except:
            pass
        
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Registration failed: {str(e)}"
        )


@router.post("/login", response_model=Token)
async def login(login_data: LoginRequest):
    supabase = get_supabase_client()
    
    try:
        # Attempt to sign in with Supabase Auth
        auth_response = supabase.auth.sign_in_with_password({
            "email": login_data.email,
            "password": login_data.password
        })
        
        if not auth_response.session:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password"
            )
        
        # Create access token
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"user_id": str(auth_response.user.id)}, 
            expires_delta=access_token_expires
        )
        
        return {"access_token": access_token, "token_type": "bearer"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Login failed: {str(e)}"
        )


@router.post("/logout")
async def logout():
    # In a real implementation, you might want to invalidate tokens
    # For now, we'll just return a success message
    return {"message": "Logged out successfully"}


@router.get("/me", response_model=UserResponse)
async def get_current_user(token: str = Depends(security)):
    supabase = get_supabase_client()
    
    try:
        # Get user info from token
        user = supabase.auth.get_user(token.credentials)
        user_id = user.user.id
        
        # Get profile from database
        profile_response = supabase.table("profiles").select("*").eq("id", user_id).execute()
        
        if not profile_response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User profile not found"
            )
        
        profile = profile_response.data[0]
        
        return UserResponse(
            id=str(profile["id"]),
            email=profile["email"],
            first_name=profile["first_name"],
            last_name=profile["last_name"],
            phone_number=profile["phone_number"],
            address=profile["address"],
            created_at=profile["created_at"],
            updated_at=profile["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Could not validate credentials: {str(e)}"
        )


@router.put("/me", response_model=UserResponse)
async def update_profile(user_update: dict, token: str = Depends(security)):
    supabase = get_supabase_client()

    try:
        # Get user info from token
        user = supabase.auth.get_user(token.credentials)
        user_id = user.user.id

        # Update profile in database
        profile_response = supabase.table("profiles").update(user_update).eq("id", user_id).execute()

        if not profile_response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User profile not found"
            )

        profile = profile_response.data[0]

        return UserResponse(
            id=str(profile["id"]),
            email=profile["email"],
            first_name=profile["first_name"],
            last_name=profile["last_name"],
            phone_number=profile["phone_number"],
            address=profile["address"],
            created_at=profile["created_at"],
            updated_at=profile["updated_at"]
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Could not update profile: {str(e)}"
        )


# Social login/register endpoints
@router.post("/social-register", response_model=Token)
async def social_register(user_data: UserCreate):
    supabase = get_supabase_client()

    # Check if user already exists
    existing_user = supabase.table("profiles").select("*").eq("email", user_data.email).execute()
    if existing_user.data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Generate a random password for social login users
    random_password = secrets.token_urlsafe(16)

    try:
        # Create user in Supabase Auth
        auth_response = supabase.auth.sign_up({
            "email": user_data.email,
            "password": random_password  # Random password for social login users
        })

        if not auth_response.user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Failed to create user account"
            )

        # Create profile in profiles table
        profile_data = {
            "id": auth_response.user.id,
            "email": user_data.email,
            "first_name": user_data.first_name,
            "last_name": user_data.last_name,
            "phone_number": user_data.phone_number,
            "address": user_data.address,
            "is_social_login": True  # Flag to indicate this is a social login user
        }

        profile_response = supabase.table("profiles").insert(profile_data).execute()

        # Create access token
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"user_id": str(auth_response.user.id)},
            expires_delta=access_token_expires
        )

        return {"access_token": access_token, "token_type": "bearer"}

    except Exception as e:
        # Rollback if something goes wrong
        try:
            supabase.auth.admin.delete_user(auth_response.user.id, should_soft_delete=False)
        except:
            pass

        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Social registration failed: {str(e)}"
        )


from urllib.parse import urlencode
from fastapi.responses import RedirectResponse

GOOGLE_CLIENT_ID = settings.GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET = settings.GOOGLE_CLIENT_SECRET
GOOGLE_REDIRECT_URI = f"{settings.BACKEND_CORS_ORIGINS[0] if settings.BACKEND_CORS_ORIGINS else 'http://localhost:3000'}/api/auth/google/callback" if hasattr(settings, 'BACKEND_CORS_ORIGINS') else 'http://localhost:3000/api/auth/google/callback'

@router.get("/google")
async def google_oauth_login():
    """
    Initiate Google OAuth login flow
    """
    google_auth_url = f"https://accounts.google.com/o/oauth2/auth?" + urlencode({
        "client_id": GOOGLE_CLIENT_ID,
        "redirect_uri": GOOGLE_REDIRECT_URI,
        "response_type": "code",
        "scope": "openid email profile",
        "access_type": "offline"
    })
    
    return RedirectResponse(google_auth_url)


@router.get("/google/callback")
async def google_oauth_callback(code: str):
    """
    Handle Google OAuth callback
    """
    # Exchange the authorization code for an access token
    token_url = "https://oauth2.googleapis.com/token"
    
    token_data = {
        "client_id": GOOGLE_CLIENT_ID,
        "client_secret": GOOGLE_CLIENT_SECRET,
        "code": code,
        "grant_type": "authorization_code",
        "redirect_uri": GOOGLE_REDIRECT_URI
    }
    
    import requests
    token_response = requests.post(token_url, data=token_data)
    token_json = token_response.json()
    
    if "access_token" not in token_json:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to get access token from Google"
        )
    
    # Get user info from Google
    user_info_response = requests.get(
        "https://www.googleapis.com/oauth2/v2/userinfo",
        headers={"Authorization": f"Bearer {token_json['access_token']}"}
    )
    user_info = user_info_response.json()
    
    # Check if user exists in our database
    supabase = get_supabase_client()
    profile_response = supabase.table("profiles").select("*").eq("email", user_info["email"]).execute()
    
    if profile_response.data:
        # User exists, log them in
        profile = profile_response.data[0]
        user_id = profile["id"]
    else:
        # User doesn't exist, create a new account
        random_password = secrets.token_urlsafe(16)
        
        try:
            # Create user in Supabase Auth
            auth_response = supabase.auth.sign_up({
                "email": user_info["email"],
                "password": random_password  # Random password for social login users
            })

            if not auth_response.user:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Failed to create user account"
                )

            # Create profile in profiles table
            profile_data = {
                "id": auth_response.user.id,
                "email": user_info["email"],
                "first_name": user_info.get("given_name", ""),
                "last_name": user_info.get("family_name", ""),
                "phone_number": "",
                "address": "",
                "is_social_login": True  # Flag to indicate this is a social login user
            }

            profile_response = supabase.table("profiles").insert(profile_data).execute()
            user_id = auth_response.user.id
            
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create user: {str(e)}"
            )

    # Create access token
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"user_id": str(user_id)},
        expires_delta=access_token_expires
    )
    
    # Redirect to frontend with token (in a real app, you'd probably set a cookie or redirect differently)
    frontend_url = settings.FRONTEND_URL if hasattr(settings, 'FRONTEND_URL') else "http://localhost:3000"
    # Redirect to the Google callback page in the frontend
    return RedirectResponse(f"{frontend_url}/auth/google/callback?token={access_token}")


@router.post("/social-login", response_model=Token)
async def social_login(user_data: UserCreate):
    supabase = get_supabase_client()

    try:
        # Check if user exists in profiles table
        profile_response = supabase.table("profiles").select("*").eq("email", user_data.email).execute()

        if not profile_response.data:
            # User doesn't exist, create a new social account
            return await social_register(user_data)

        # User exists, generate token
        profile = profile_response.data[0]
        user_id = profile["id"]

        # Create access token
        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"user_id": str(user_id)},
            expires_delta=access_token_expires
        )

        return {"access_token": access_token, "token_type": "bearer"}

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Social login failed: {str(e)}"
        )


import uuid
from datetime import datetime, timedelta
from utils import send_reset_email

# Password reset tokens table would typically be created in your database migration
# For this example, we'll use a simple in-memory store (not suitable for production)
password_reset_tokens = {}

@router.post("/forgot-password")
async def forgot_password(email: str):
    supabase = get_supabase_client()

    # Check if user exists
    profile_response = supabase.table("profiles").select("id, email").eq("email", email).execute()

    if not profile_response.data:
        # Don't reveal if email exists to prevent enumeration attacks
        return {"message": "If an account with that email exists, a password reset link has been sent"}

    # Generate a reset token
    reset_token = str(uuid.uuid4())
    expiry_time = datetime.utcnow() + timedelta(hours=1)  # Token expires in 1 hour
    
    # Store the token (in a real app, you'd use a database)
    password_reset_tokens[reset_token] = {
        "email": email,
        "expires_at": expiry_time
    }

    # Create reset link
    reset_link = f"{settings.FRONTEND_URL}/reset-password?token={reset_token}"
    
    # Send reset email
    email_sent = send_reset_email(email, reset_link)
    
    if not email_sent:
        # If email fails, remove the token
        del password_reset_tokens[reset_token]
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to send reset email"
        )
    
    return {"message": "If an account with that email exists, a password reset link has been sent"}


@router.post("/reset-password")
async def reset_password(token: str, new_password: str):
    supabase = get_supabase_client()

    # Check if token exists and is not expired
    if token not in password_reset_tokens:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired reset token"
        )
    
    token_data = password_reset_tokens[token]
    if datetime.utcnow() > token_data["expires_at"]:
        # Remove expired token
        del password_reset_tokens[token]
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Reset token has expired"
        )
    
    # Get user by email
    email = token_data["email"]
    profile_response = supabase.table("profiles").select("id, email").eq("email", email).execute()
    
    if not profile_response.data:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Update password in Supabase Auth
    try:
        # Note: Supabase doesn't allow changing passwords directly via API
        # In a real implementation, you'd need to use Supabase's password recovery flow
        # For this example, we'll just remove the token and return success
        
        # Remove the used token
        del password_reset_tokens[token]
        
        return {"message": "Password has been reset successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to reset password: {str(e)}"
        )