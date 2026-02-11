from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List, Optional

from models import MenuItemResponse, MenuItemCreate, MenuItemUpdate, MenuCategoryResponse, MenuCategoryCreate, MenuCategoryUpdate
from database import get_supabase_client

router = APIRouter()

# Menu Categories Routes
@router.get("/categories/{restaurant_id}", response_model=List[MenuCategoryResponse])
async def get_menu_categories(restaurant_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("menu_categories").select("*").eq("restaurant_id", restaurant_id).order("position").execute()
        
        categories = []
        for category in response.data:
            categories.append(
                MenuCategoryResponse(
                    id=str(category["id"]),
                    restaurant_id=str(category["restaurant_id"]),
                    name=category["name"],
                    description=category["description"],
                    position=category["position"],
                    is_active=category["is_active"],
                    created_at=category["created_at"],
                    updated_at=category["updated_at"]
                )
            )
        
        return categories
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving menu categories: {str(e)}"
        )


@router.post("/categories/", response_model=MenuCategoryResponse)
async def create_menu_category(category_data: MenuCategoryCreate):
    supabase = get_supabase_client()
    
    try:
        category_dict = category_data.model_dump()
        response = supabase.table("menu_categories").insert(category_dict).execute()
        
        category = response.data[0]
        
        return MenuCategoryResponse(
            id=str(category["id"]),
            restaurant_id=str(category["restaurant_id"]),
            name=category["name"],
            description=category["description"],
            position=category["position"],
            is_active=category["is_active"],
            created_at=category["created_at"],
            updated_at=category["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating menu category: {str(e)}"
        )


@router.put("/categories/{category_id}", response_model=MenuCategoryResponse)
async def update_menu_category(category_id: str, category_data: MenuCategoryUpdate):
    supabase = get_supabase_client()
    
    try:
        update_data = category_data.model_dump(exclude_unset=True)
        response = supabase.table("menu_categories").update(update_data).eq("id", category_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Menu category not found"
            )
        
        category = response.data[0]
        
        return MenuCategoryResponse(
            id=str(category["id"]),
            restaurant_id=str(category["restaurant_id"]),
            name=category["name"],
            description=category["description"],
            position=category["position"],
            is_active=category["is_active"],
            created_at=category["created_at"],
            updated_at=category["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating menu category: {str(e)}"
        )


@router.delete("/categories/{category_id}")
async def delete_menu_category(category_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("menu_categories").delete().eq("id", category_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Menu category not found"
            )
        
        return {"message": "Menu category deleted successfully"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting menu category: {str(e)}"
        )


# Menu Items Routes
@router.get("/items/{category_id}", response_model=List[MenuItemResponse])
async def get_menu_items(category_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("menu_items").select("*").eq("category_id", category_id).execute()
        
        items = []
        for item in response.data:
            items.append(
                MenuItemResponse(
                    id=str(item["id"]),
                    category_id=str(item["category_id"]),
                    restaurant_id=str(item["restaurant_id"]),
                    name=item["name"],
                    description=item["description"],
                    price=item["price"],
                    image_url=item["image_url"],
                    ingredients=item["ingredients"],
                    dietary_restrictions=item["dietary_restrictions"],
                    is_available=item["is_available"],
                    preparation_time=item["preparation_time"],
                    is_featured=item["is_featured"],
                    created_at=item["created_at"],
                    updated_at=item["updated_at"]
                )
            )
        
        return items
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving menu items: {str(e)}"
        )


@router.get("/items/restaurant/{restaurant_id}", response_model=List[MenuItemResponse])
async def get_menu_items_by_restaurant(restaurant_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("menu_items").select("*").eq("restaurant_id", restaurant_id).execute()
        
        items = []
        for item in response.data:
            items.append(
                MenuItemResponse(
                    id=str(item["id"]),
                    category_id=str(item["category_id"]),
                    restaurant_id=str(item["restaurant_id"]),
                    name=item["name"],
                    description=item["description"],
                    price=item["price"],
                    image_url=item["image_url"],
                    ingredients=item["ingredients"],
                    dietary_restrictions=item["dietary_restrictions"],
                    is_available=item["is_available"],
                    preparation_time=item["preparation_time"],
                    is_featured=item["is_featured"],
                    created_at=item["created_at"],
                    updated_at=item["updated_at"]
                )
            )
        
        return items
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving menu items: {str(e)}"
        )


@router.post("/items/", response_model=MenuItemResponse)
async def create_menu_item(item_data: MenuItemCreate):
    supabase = get_supabase_client()
    
    try:
        item_dict = item_data.model_dump()
        response = supabase.table("menu_items").insert(item_dict).execute()
        
        item = response.data[0]
        
        return MenuItemResponse(
            id=str(item["id"]),
            category_id=str(item["category_id"]),
            restaurant_id=str(item["restaurant_id"]),
            name=item["name"],
            description=item["description"],
            price=item["price"],
            image_url=item["image_url"],
            ingredients=item["ingredients"],
            dietary_restrictions=item["dietary_restrictions"],
            is_available=item["is_available"],
            preparation_time=item["preparation_time"],
            is_featured=item["is_featured"],
            created_at=item["created_at"],
            updated_at=item["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating menu item: {str(e)}"
        )


@router.put("/items/{item_id}", response_model=MenuItemResponse)
async def update_menu_item(item_id: str, item_data: MenuItemUpdate):
    supabase = get_supabase_client()
    
    try:
        update_data = item_data.model_dump(exclude_unset=True)
        response = supabase.table("menu_items").update(update_data).eq("id", item_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Menu item not found"
            )
        
        item = response.data[0]
        
        return MenuItemResponse(
            id=str(item["id"]),
            category_id=str(item["category_id"]),
            restaurant_id=str(item["restaurant_id"]),
            name=item["name"],
            description=item["description"],
            price=item["price"],
            image_url=item["image_url"],
            ingredients=item["ingredients"],
            dietary_restrictions=item["dietary_restrictions"],
            is_available=item["is_available"],
            preparation_time=item["preparation_time"],
            is_featured=item["is_featured"],
            created_at=item["created_at"],
            updated_at=item["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating menu item: {str(e)}"
        )


@router.delete("/items/{item_id}")
async def delete_menu_item(item_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("menu_items").delete().eq("id", item_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Menu item not found"
            )
        
        return {"message": "Menu item deleted successfully"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting menu item: {str(e)}"
        )