from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum
import uuid

# Enums
class OrderStatus(str, Enum):
    pending = "pending"
    confirmed = "confirmed"
    preparing = "preparing"
    ready_for_pickup = "ready_for_pickup"
    picked_up = "picked_up"
    delivered = "delivered"
    cancelled = "cancelled"

class PaymentStatus(str, Enum):
    pending = "pending"
    processing = "processing"
    paid = "paid"
    failed = "failed"
    refunded = "refunded"

class DietaryRestriction(str, Enum):
    vegetarian = "vegetarian"
    vegan = "vegan"
    gluten_free = "gluten_free"
    dairy_free = "dairy_free"
    nut_free = "nut_free"

# User Models
class UserBase(BaseModel):
    email: str
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone_number: Optional[str] = None
    address: Optional[str] = None

class UserCreate(UserBase):
    password: str
    is_social_login: Optional[bool] = False

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    phone_number: Optional[str] = None
    address: Optional[str] = None
    is_social_login: Optional[bool] = None

class UserResponse(UserBase):
    id: str
    is_social_login: Optional[bool] = False
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Authentication Models
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    user_id: str

class LoginRequest(BaseModel):
    email: str
    password: str

# Restaurant Models
class RestaurantBase(BaseModel):
    name: str
    description: Optional[str] = None
    address: str
    city: str
    state: str
    zip_code: str
    phone_number: Optional[str] = None
    email: Optional[str] = None
    cuisine_type: List[str] = []
    opening_hours: Optional[Dict[str, Any]] = None
    delivery_radius: Optional[int] = None
    delivery_fee: Optional[float] = None
    minimum_order_amount: Optional[float] = None
    logo_url: Optional[str] = None
    cover_image_url: Optional[str] = None

class RestaurantCreate(RestaurantBase):
    owner_id: str

class RestaurantUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    phone_number: Optional[str] = None
    email: Optional[str] = None
    cuisine_type: Optional[List[str]] = None
    opening_hours: Optional[Dict[str, Any]] = None
    delivery_radius: Optional[int] = None
    delivery_fee: Optional[float] = None
    minimum_order_amount: Optional[float] = None
    is_active: Optional[bool] = None
    logo_url: Optional[str] = None
    cover_image_url: Optional[str] = None

class RestaurantResponse(RestaurantBase):
    id: str
    owner_id: str
    rating: float = 0.0
    total_reviews: int = 0
    is_active: bool = True
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Menu Category Models
class MenuCategoryBase(BaseModel):
    name: str
    description: Optional[str] = None
    position: int = 0
    is_active: bool = True

class MenuCategoryCreate(MenuCategoryBase):
    restaurant_id: str

class MenuCategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    position: Optional[int] = None
    is_active: Optional[bool] = None

class MenuCategoryResponse(MenuCategoryBase):
    id: str
    restaurant_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Menu Item Models
class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    image_url: Optional[str] = None
    ingredients: List[str] = []
    dietary_restrictions: List[DietaryRestriction] = []
    is_available: bool = True
    preparation_time: Optional[int] = None
    is_featured: bool = False

class MenuItemCreate(MenuItemBase):
    category_id: str
    restaurant_id: str

class MenuItemUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image_url: Optional[str] = None
    ingredients: Optional[List[str]] = None
    dietary_restrictions: Optional[List[DietaryRestriction]] = None
    is_available: Optional[bool] = None
    preparation_time: Optional[int] = None
    is_featured: Optional[bool] = None

class MenuItemResponse(MenuItemBase):
    id: str
    category_id: str
    restaurant_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Order Models
class OrderBase(BaseModel):
    restaurant_id: str
    delivery_address: str
    delivery_instructions: Optional[str] = None
    payment_method: str
    notes: Optional[str] = None

class OrderCreate(OrderBase):
    pass

class OrderUpdate(BaseModel):
    status: Optional[OrderStatus] = None
    delivery_instructions: Optional[str] = None
    notes: Optional[str] = None

class OrderResponse(BaseModel):
    id: str
    user_id: str
    restaurant_id: str
    status: OrderStatus
    total_amount: float
    delivery_fee: Optional[float] = None
    tax_amount: Optional[float] = None
    tip_amount: Optional[float] = 0
    discount_amount: Optional[float] = 0
    final_amount: float
    delivery_address: str
    delivery_instructions: Optional[str] = None
    estimated_delivery_time: Optional[datetime] = None
    actual_delivery_time: Optional[datetime] = None
    payment_method: str
    payment_status: PaymentStatus
    notes: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Order Item Models
class OrderItemBase(BaseModel):
    menu_item_id: str
    quantity: int
    special_instructions: Optional[str] = None

class OrderItemCreate(OrderItemBase):
    pass

class OrderItemUpdate(BaseModel):
    quantity: Optional[int] = None
    special_instructions: Optional[str] = None

class OrderItemResponse(OrderItemBase):
    id: str
    order_id: str
    unit_price: float
    total_price: float
    created_at: datetime

    class Config:
        from_attributes = True

# Shopping Cart Models
class ShoppingCartBase(BaseModel):
    restaurant_id: str
    menu_item_id: str
    quantity: int
    special_instructions: Optional[str] = None

class ShoppingCartCreate(ShoppingCartBase):
    pass

class ShoppingCartUpdate(BaseModel):
    quantity: Optional[int] = None
    special_instructions: Optional[str] = None

class ShoppingCartResponse(ShoppingCartBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Review Models
class ReviewBase(BaseModel):
    restaurant_id: str
    order_id: Optional[str] = None
    rating: int = Field(ge=1, le=5)
    title: Optional[str] = None
    comment: Optional[str] = None

class ReviewCreate(ReviewBase):
    pass

class ReviewUpdate(BaseModel):
    rating: Optional[int] = Field(None, ge=1, le=5)
    title: Optional[str] = None
    comment: Optional[str] = None

class ReviewResponse(ReviewBase):
    id: str
    user_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Response Models
class PaginatedResponse(BaseModel):
    data: List[Any]
    total: int
    page: int
    size: int
    total_pages: int