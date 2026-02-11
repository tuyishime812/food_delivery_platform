"""
Copyright (c) 2026 Food Delivery Platform. All rights reserved.
Automatically updated for the current year.
"""
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Import routers
from api.routers import auth, restaurants, menus, orders, users

# Initialize FastAPI app
app = FastAPI(
    title="Food Delivery Platform API",
    description="API for food delivery platform",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with specific origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(restaurants.router, prefix="/api/restaurants", tags=["Restaurants"])
app.include_router(menus.router, prefix="/api/menus", tags=["Menus"])
app.include_router(orders.router, prefix="/api/orders", tags=["Orders"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Food Delivery Platform API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}