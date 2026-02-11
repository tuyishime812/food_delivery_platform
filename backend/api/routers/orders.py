from fastapi import APIRouter, Depends, HTTPException, status
from typing import List

from models import OrderResponse, OrderCreate, OrderUpdate, OrderItemResponse, OrderItemCreate
from database import get_supabase_client
from utils import calculate_order_total

router = APIRouter()

@router.get("/", response_model=List[OrderResponse])
async def get_orders(user_id: str = None):
    supabase = get_supabase_client()
    
    try:
        query = supabase.table("orders").select("*")
        
        if user_id:
            query = query.eq("user_id", user_id)
        
        response = query.execute()
        
        orders = []
        for order in response.data:
            orders.append(
                OrderResponse(
                    id=str(order["id"]),
                    user_id=str(order["user_id"]),
                    restaurant_id=str(order["restaurant_id"]),
                    status=order["status"],
                    total_amount=order["total_amount"],
                    delivery_fee=order["delivery_fee"],
                    tax_amount=order["tax_amount"],
                    tip_amount=order["tip_amount"],
                    discount_amount=order["discount_amount"],
                    final_amount=order["final_amount"],
                    delivery_address=order["delivery_address"],
                    delivery_instructions=order["delivery_instructions"],
                    estimated_delivery_time=order["estimated_delivery_time"],
                    actual_delivery_time=order["actual_delivery_time"],
                    payment_method=order["payment_method"],
                    payment_status=order["payment_status"],
                    notes=order["notes"],
                    created_at=order["created_at"],
                    updated_at=order["updated_at"]
                )
            )
        
        return orders
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving orders: {str(e)}"
        )


@router.get("/{order_id}", response_model=OrderResponse)
async def get_order(order_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("orders").select("*").eq("id", order_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Order not found"
            )
        
        order = response.data[0]
        
        return OrderResponse(
            id=str(order["id"]),
            user_id=str(order["user_id"]),
            restaurant_id=str(order["restaurant_id"]),
            status=order["status"],
            total_amount=order["total_amount"],
            delivery_fee=order["delivery_fee"],
            tax_amount=order["tax_amount"],
            tip_amount=order["tip_amount"],
            discount_amount=order["discount_amount"],
            final_amount=order["final_amount"],
            delivery_address=order["delivery_address"],
            delivery_instructions=order["delivery_instructions"],
            estimated_delivery_time=order["estimated_delivery_time"],
            actual_delivery_time=order["actual_delivery_time"],
            payment_method=order["payment_method"],
            payment_status=order["payment_status"],
            notes=order["notes"],
            created_at=order["created_at"],
            updated_at=order["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving order: {str(e)}"
        )


@router.post("/", response_model=OrderResponse)
async def create_order(order_data: OrderCreate):
    supabase = get_supabase_client()
    
    try:
        # Calculate order total based on items in cart
        # First, get items from the user's cart for this restaurant
        cart_response = supabase.table("shopping_cart").select("*").eq("user_id", order_data.user_id).eq("restaurant_id", order_data.restaurant_id).execute()
        
        if not cart_response.data:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No items in cart for this restaurant"
            )
        
        # Calculate total from cart items
        cart_items = cart_response.data
        order_items_data = []
        
        for cart_item in cart_items:
            # Get menu item details
            menu_item_response = supabase.table("menu_items").select("*").eq("id", cart_item["menu_item_id"]).execute()
            
            if not menu_item_response.data:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail=f"Menu item {cart_item['menu_item_id']} not found"
                )
            
            menu_item = menu_item_response.data[0]
            
            # Calculate item total
            unit_price = menu_item["price"]
            total_price = unit_price * cart_item["quantity"]
            
            # Add to order items data
            order_items_data.append({
                "menu_item_id": cart_item["menu_item_id"],
                "quantity": cart_item["quantity"],
                "unit_price": unit_price,
                "total_price": total_price,
                "special_instructions": cart_item.get("special_instructions", ""),
                "order_id": ""  # Will be filled after order creation
            })
        
        # Calculate order totals
        order_totals = calculate_order_total(order_items_data)
        
        # Prepare order data
        order_dict = {
            "user_id": order_data.user_id,
            "restaurant_id": order_data.restaurant_id,
            "status": "pending",
            "total_amount": order_totals["total"],
            "delivery_fee": order_data.delivery_fee or 0,
            "tax_amount": order_totals["tax_amount"],
            "final_amount": order_totals["total"] + (order_data.delivery_fee or 0),
            "delivery_address": order_data.delivery_address,
            "delivery_instructions": order_data.delivery_instructions,
            "payment_method": order_data.payment_method,
            "payment_status": "pending",
            "notes": order_data.notes
        }
        
        # Create the order
        order_response = supabase.table("orders").insert(order_dict).execute()
        order = order_response.data[0]
        
        # Create order items
        for item_data in order_items_data:
            item_data["order_id"] = order["id"]
            supabase.table("order_items").insert({
                "order_id": item_data["order_id"],
                "menu_item_id": item_data["menu_item_id"],
                "quantity": item_data["quantity"],
                "unit_price": item_data["unit_price"],
                "total_price": item_data["total_price"],
                "special_instructions": item_data["special_instructions"]
            }).execute()
        
        # Clear the user's cart for this restaurant
        supabase.table("shopping_cart").delete().eq("user_id", order_data.user_id).eq("restaurant_id", order_data.restaurant_id).execute()
        
        return OrderResponse(
            id=str(order["id"]),
            user_id=str(order["user_id"]),
            restaurant_id=str(order["restaurant_id"]),
            status=order["status"],
            total_amount=order["total_amount"],
            delivery_fee=order["delivery_fee"],
            tax_amount=order["tax_amount"],
            tip_amount=order["tip_amount"],
            discount_amount=order["discount_amount"],
            final_amount=order["final_amount"],
            delivery_address=order["delivery_address"],
            delivery_instructions=order["delivery_instructions"],
            estimated_delivery_time=order["estimated_delivery_time"],
            actual_delivery_time=order["actual_delivery_time"],
            payment_method=order["payment_method"],
            payment_status=order["payment_status"],
            notes=order["notes"],
            created_at=order["created_at"],
            updated_at=order["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error creating order: {str(e)}"
        )


@router.put("/{order_id}", response_model=OrderResponse)
async def update_order(order_id: str, order_data: OrderUpdate):
    supabase = get_supabase_client()
    
    try:
        update_data = order_data.model_dump(exclude_unset=True)
        response = supabase.table("orders").update(update_data).eq("id", order_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Order not found"
            )
        
        order = response.data[0]
        
        return OrderResponse(
            id=str(order["id"]),
            user_id=str(order["user_id"]),
            restaurant_id=str(order["restaurant_id"]),
            status=order["status"],
            total_amount=order["total_amount"],
            delivery_fee=order["delivery_fee"],
            tax_amount=order["tax_amount"],
            tip_amount=order["tip_amount"],
            discount_amount=order["discount_amount"],
            final_amount=order["final_amount"],
            delivery_address=order["delivery_address"],
            delivery_instructions=order["delivery_instructions"],
            estimated_delivery_time=order["estimated_delivery_time"],
            actual_delivery_time=order["actual_delivery_time"],
            payment_method=order["payment_method"],
            payment_status=order["payment_status"],
            notes=order["notes"],
            created_at=order["created_at"],
            updated_at=order["updated_at"]
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error updating order: {str(e)}"
        )


@router.delete("/{order_id}")
async def delete_order(order_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("orders").delete().eq("id", order_id).execute()
        
        if not response.data:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Order not found"
            )
        
        return {"message": "Order deleted successfully"}
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error deleting order: {str(e)}"
        )


# Order Items Routes
@router.get("/{order_id}/items", response_model=List[OrderItemResponse])
async def get_order_items(order_id: str):
    supabase = get_supabase_client()
    
    try:
        response = supabase.table("order_items").select("*").eq("order_id", order_id).execute()
        
        items = []
        for item in response.data:
            items.append(
                OrderItemResponse(
                    id=str(item["id"]),
                    order_id=str(item["order_id"]),
                    menu_item_id=str(item["menu_item_id"]),
                    quantity=item["quantity"],
                    unit_price=item["unit_price"],
                    total_price=item["total_price"],
                    special_instructions=item["special_instructions"],
                    created_at=item["created_at"]
                )
            )
        
        return items
        
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error retrieving order items: {str(e)}"
        )