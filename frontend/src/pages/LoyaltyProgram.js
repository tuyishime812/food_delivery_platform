/*
 * Copyright (c) 2026 Food Delivery Platform. All rights reserved.
 * Automatically updated for the current year.
 */
import React from 'react';
import { formatCurrency } from '../utils/currency';

const LoyaltyProgram = () => {
  const userPoints = 1250;
  const level = 'Gold';
  const progress = 65; // Progress to next level
  const recentActivity = [
    { id: 1, action: 'Order placed', points: 50, date: '2023-06-15', order: '#ORD-001' },
    { id: 2, action: 'Review submitted', points: 25, date: '2023-06-14', order: '#ORD-002' },
    { id: 3, action: 'Friend referred', points: 100, date: '2023-06-12', order: 'Referral' },
    { id: 4, action: 'Special promotion', points: 75, date: '2023-06-10', order: 'Promo' }
  ];

  const rewards = [
    { id: 1, name: 'Free Dessert', points: 200, image: '🍰', description: 'Get a free dessert with any order' },
    { id: 2, name: '10% Off Coupon', points: 300, image: '🏷️', description: '10% discount on your next order' },
    { id: 3, name: 'Free Delivery', points: 150, image: '🚚', description: 'Free delivery on your next order' },
    { id: 4, name: 'Free Appetizer', points: 250, image: '🥗', description: 'Get a free appetizer with any order' }
  ];

  const redeemReward = (rewardId) => {
    // In a real app, this would process the reward redemption
    alert(`Reward redeemed! You've claimed: ${rewards.find(r => r.id === rewardId).name}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="container mx-auto px-4 py-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Loyalty Program</h1>
          <p className="text-gray-600">Earn points with every order and unlock rewards</p>
        </div>

        {/* Loyalty Status Card */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-6 text-white mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div>
              <h2 className="text-xl font-bold mb-2">Your Loyalty Status</h2>
              <p className="text-orange-100 mb-4">Level: <span className="font-bold">{level}</span></p>
              <div className="flex items-center">
                <span className="text-3xl font-bold mr-2">{userPoints}</span>
                <span className="text-orange-200">points</span>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 text-center">
              <div className="text-5xl mb-2">🏆</div>
              <p className="text-orange-100">Next Level: Platinum</p>
              <p className="text-sm text-orange-200">at 2000 points</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-1">
              <span>Gold Level</span>
              <span>{progress}% to Platinum</span>
            </div>
            <div className="w-full bg-orange-400 rounded-full h-2.5">
              <div 
                className="bg-white h-2.5 rounded-full" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛒</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Earn Points</h3>
              <p className="text-gray-600 text-sm">Get 1 point for every {formatCurrency(1)} spent</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎁</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Redeem Rewards</h3>
              <p className="text-gray-600 text-sm">Exchange points for discounts and free items</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⭐</span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Unlock Levels</h3>
              <p className="text-gray-600 text-sm">Reach higher levels for exclusive benefits</p>
            </div>
          </div>
        </div>

        {/* Rewards Catalog */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Available Rewards</h2>
            <span className="text-sm text-gray-500">{rewards.length} rewards available</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map(reward => (
              <div key={reward.id} className="border border-gray-200 rounded-xl p-4 flex">
                <div className="text-3xl mr-4">{reward.image}</div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{reward.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{reward.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-orange-500">{reward.points} pts</span>
                    <button
                      onClick={() => redeemReward(reward.id)}
                      disabled={userPoints < reward.points}
                      className={`px-4 py-2 rounded-lg text-sm font-medium ${
                        userPoints >= reward.points
                          ? 'bg-orange-500 text-white hover:bg-orange-600'
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {userPoints >= reward.points ? 'Redeem' : 'Insufficient Points'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          
          <div className="space-y-4">
            {recentActivity.map(activity => (
              <div key={activity.id} className="flex justify-between items-center pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                <div>
                  <h3 className="font-medium text-gray-900">{activity.action}</h3>
                  <p className="text-gray-600 text-sm">{activity.order}</p>
                  <p className="text-gray-500 text-xs">{activity.date}</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-green-500">+{activity.points} pts</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Referral Program */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h2 className="text-xl font-bold mb-2">Refer Friends & Earn</h2>
              <p className="text-blue-100">Get 100 points for each friend who joins</p>
            </div>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100">
              Copy Referral Link
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;