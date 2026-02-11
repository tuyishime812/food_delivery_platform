from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List

from models import UserResponse, UserUpdate
from database import get_supabase_client

router = APIRouter()

@router.get("/", response_model=List[UserResponse])
async def get_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100)
):
    supabase = get_supabase_client()

    try:
        response = supabase.table("profiles").select("*").range(skip, skip + limit - 1).execute()

        users = []
        for user in response.data:
            users.append(
                UserResponse(
                    id=str(user["id"]),
                    email=user["email"],
                    first_name=user["first_name"],
                    last_name=user["last_name"],
                    phone_number=user["phone_number"],
                    address=user["address"],
                    created_at=user["created_at"],
                    updated_at=user["updated_at"]
                )
            )

        return users

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving users: {str(e)}"
        )


@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    supabase = get_supabase_client()

    try:
        response = supabase.table("profiles").select("*").eq("id", user_id).execute()

        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        user = response.data[0]

        return UserResponse(
            id=str(user["id"]),
            email=user["email"],
            first_name=user["first_name"],
            last_name=user["last_name"],
            phone_number=user["phone_number"],
            address=user["address"],
            created_at=user["created_at"],
            updated_at=user["updated_at"]
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving user: {str(e)}"
        )


@router.put("/{user_id}", response_model=UserResponse)
async def update_user(user_id: str, user_data: UserUpdate):
    supabase = get_supabase_client()

    try:
        update_data = user_data.model_dump(exclude_unset=True)
        response = supabase.table("profiles").update(update_data).eq("id", user_id).execute()

        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="User not found"
            )

        user = response.data[0]

        return UserResponse(
            id=str(user["id"]),
            email=user["email"],
            first_name=user["first_name"],
            last_name=user["last_name"],
            phone_number=user["phone_number"],
            address=user["address"],
            created_at=user["created_at"],
            updated_at=user["updated_at"]
        )

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating user: {str(e)}"
        )