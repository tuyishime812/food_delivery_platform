from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List, Optional
from datetime import datetime

from models import RestaurantResponse, RestaurantCreate, RestaurantUpdate
from database import get_supabase_client
from utils import format_phone_number

router = APIRouter()

@router.get("/", response_model=List[RestaurantResponse])
async def get_restaurants(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100),
    search: Optional[str] = Query(None),
    cuisine_type: Optional[str] = Query(None),
    city: Optional[str] = Query(None),
    is_active: bool = Query(True)
):
    supabase = get_supabase_client()
    
    try:
        query = supabase.table("restaurants").select("*").eq("is_active", is_active).range(skip, skip + limit - 1)
        
        if search:
            query = query.ilike("name", f"%{search}%")
        
        if cuisine_type:
            query = query.contains("cuisine_type", [cuisine_type])
            
        if city:
            query = query.ilike("city", city)
        
        response = query.execute()
        
        restaurants = []
        for restaurant in response.data:
            # Format phone number if exists
            if restaurant.get("phone_number"):
                restaurant["phone_number"] = format_phone_number(restaurant["phone_number"])
                
            restaurants.append(
                RestaurantResponse(
                    id=str(restaurant["id"]),
                    owner_id=str(restaurant["owner_id"]),
                    name=restaurant["name"],
                    description=restaurant["description"],
                    address=restaurant["address"],
                    city=restaurant["city"],
                    state=restaurant["state"],
                    zip_code=restaurant["zip_code"],
                    phone_number=restaurant["phone_number"],
                    email=restaurant["email"],
                    cuisine_type=restaurant["cuisine_type"],
                    opening_hours=restaurant["opening_hours"],
                    delivery_radius=restaurant["delivery_radius"],
                    delivery_fee=restaurant["delivery_fee"],
                    minimum_order_amount=restaurant["minimum_order_amount"],
                    rating=restaurant["rating"] or 0.0,
                    total_reviews=restaurant["total_reviews"] or 0,
                    is_active=restaurant["is_active"],
                    logo_url=restaurant["logo_url"],
                    cover_image_url=restaurant["cover_image_url"],
                    created_at=restaurant["created_at"],
                    updated_at=restaurant["updated_at"]
                )
            )
        
        return restaurants
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving restaurants: {str(e)}"
        )


@router.get("/{restaurant_id}", response_model=RestaurantResponse)
async def get_restaurant(restaurant_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("restaurants").select("*").eq("id", restaurant_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Restaurant not found"
            )
        
        restaurant = response.data[0]
        
        # Format phone number if exists
        if restaurant.get("phone_number"):
            restaurant["phone_number"] = format_phone_number(restaurant["phone_number"])
        
        return RestaurantResponse(
            id=str(restaurant["id"]),
            owner_id=str(restaurant["owner_id"]),
            name=restaurant["name"],
            description=restaurant["description"],
            address=restaurant["address"],
            city=restaurant["city"],
            state=restaurant["state"],
            zip_code=restaurant["zip_code"],
            phone_number=restaurant["phone_number"],
            email=restaurant["email"],
            cuisine_type=restaurant["cuisine_type"],
            opening_hours=restaurant["opening_hours"],
            delivery_radius=restaurant["delivery_radius"],
            delivery_fee=restaurant["delivery_fee"],
            minimum_order_amount=restaurant["minimum_order_amount"],
            rating=restaurant["rating"] or 0.0,
            total_reviews=restaurant["total_reviews"] or 0,
            is_active=restaurant["is_active"],
            logo_url=restaurant["logo_url"],
            cover_image_url=restaurant["cover_image_url"],
            created_at=restaurant["created_at"],
            updated_at=restaurant["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving restaurant: {str(e)}"
        )


@router.post("/", response_model=RestaurantResponse)
async def create_restaurant(restaurant_data: RestaurantCreate):
    supabase = get_supabase_client()
    
    try:
        # Prepare data for insertion
        restaurant_dict = restaurant_data.model_dump()
        
        # Format phone number if provided
        if restaurant_dict.get("phone_number"):
            restaurant_dict["phone_number"] = format_phone_number(restaurant_dict["phone_number"])
        
        response = supabase.table("restaurants").insert(restaurant_dict).execute()
        
        restaurant = response.data[0]
        
        return RestaurantResponse(
            id=str(restaurant["id"]),
            owner_id=str(restaurant["owner_id"]),
            name=restaurant["name"],
            description=restaurant["description"],
            address=restaurant["address"],
            city=restaurant["city"],
            state=restaurant["state"],
            zip_code=restaurant["zip_code"],
            phone_number=restaurant["phone_number"],
            email=restaurant["email"],
            cuisine_type=restaurant["cuisine_type"],
            opening_hours=restaurant["opening_hours"],
            delivery_radius=restaurant["delivery_radius"],
            delivery_fee=restaurant["delivery_fee"],
            minimum_order_amount=restaurant["minimum_order_amount"],
            rating=restaurant["rating"] or 0.0,
            total_reviews=restaurant["total_reviews"] or 0,
            is_active=restaurant["is_active"],
            logo_url=restaurant["logo_url"],
            cover_image_url=restaurant["cover_image_url"],
            created_at=restaurant["created_at"],
            updated_at=restaurant["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating restaurant: {str(e)}"
        )


@router.put("/{restaurant_id}", response_model=RestaurantResponse)
async def update_restaurant(restaurant_id: str, restaurant_data: RestaurantUpdate):
    supabase = get_supabase_client()
    
    try:
        # Convert model to dict
        update_data = restaurant_data.model_dump(exclude_unset=True)
        
        # Format phone number if provided
        if update_data.get("phone_number"):
            update_data["phone_number"] = format_phone_number(update_data["phone_number"])
        
        response = supabase.table("restaurants").update(update_data).eq("id", restaurant_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Restaurant not found"
            )
        
        restaurant = response.data[0]
        
        return RestaurantResponse(
            id=str(restaurant["id"]),
            owner_id=str(restaurant["owner_id"]),
            name=restaurant["name"],
            description=restaurant["description"],
            address=restaurant["address"],
            city=restaurant["city"],
            state=restaurant["state"],
            zip_code=restaurant["zip_code"],
            phone_number=restaurant["phone_number"],
            email=restaurant["email"],
            cuisine_type=restaurant["cuisine_type"],
            opening_hours=restaurant["opening_hours"],
            delivery_radius=restaurant["delivery_radius"],
            delivery_fee=restaurant["delivery_fee"],
            minimum_order_amount=restaurant["minimum_order_amount"],
            rating=restaurant["rating"] or 0.0,
            total_reviews=restaurant["total_reviews"] or 0,
            is_active=restaurant["is_active"],
            logo_url=restaurant["logo_url"],
            cover_image_url=restaurant["cover_image_url"],
            created_at=restaurant["created_at"],
            updated_at=restaurant["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating restaurant: {str(e)}"
        )


@router.delete("/{restaurant_id}")
async def delete_restaurant(restaurant_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("restaurants").delete().eq("id", restaurant_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Restaurant not found"
            )
        
        return {"message": "Restaurant deleted successfully"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting restaurant: {str(e)}"
        )