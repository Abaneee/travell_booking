import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LoyaltyProgramSection = ({ loyaltyData, rewards, onRedeemReward, onViewHistory }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Award' },
    { id: 'rewards', label: 'Rewards Catalog', icon: 'Gift' },
    { id: 'history', label: 'Points History', icon: 'History' }
  ];

  const tierBenefits = {
    bronze: [
      'Earn 1 point per $1 spent',
      'Birthday bonus points',
      'Member-only promotions'
    ],
    silver: [
      'Earn 1.5 points per $1 spent',
      'Priority customer support',
      'Free seat selection',
      'Quarterly bonus points'
    ],
    gold: [
      'Earn 2 points per $1 spent',
      'Priority boarding',
      'Free cancellations',
      'Exclusive route access',
      'Dedicated support line'
    ],
    platinum: [
      'Earn 3 points per $1 spent',
      'Complimentary upgrades',
      'VIP lounge access',
      'Personal travel concierge',
      'Unlimited free changes'
    ]
  };

  const getTierColor = (tier) => {
    switch (tier?.toLowerCase()) {
      case 'bronze': return 'text-amber-600 bg-amber-50';
      case 'silver': return 'text-gray-600 bg-gray-50';
      case 'gold': return 'text-yellow-600 bg-yellow-50';
      case 'platinum': return 'text-purple-600 bg-purple-50';
      default: return 'text-primary bg-primary/10';
    }
  };

  const getTierProgress = () => {
    const currentPoints = loyaltyData?.currentTierPoints;
    const nextTierPoints = loyaltyData?.nextTierRequirement;
    return (currentPoints / nextTierPoints) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-brand rounded-brand-lg p-6 text-white relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 flex items-center">
                <Icon name="Crown" size={28} className="mr-3" />
                TravelTracker Rewards
              </h2>
              <p className="text-white/90 mb-4">Earn points with every journey and unlock exclusive benefits</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{loyaltyData?.totalPoints?.toLocaleString()}</div>
              <div className="text-white/90">Total Points</div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-16 -translate-x-16"></div>
      </motion.div>
      {/* Tab Navigation */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-brand-lg p-6 border border-border"
      >
        <div className="flex space-x-1 bg-muted p-1 rounded-brand">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-brand text-sm font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-card text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </motion.div>
      {/* Content */}
      {activeTab === 'overview' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {/* Current Tier Status */}
          <div className="bg-card rounded-brand-lg p-6 border border-border">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold mb-2">Current Status</h3>
                <div className="flex items-center space-x-3">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getTierColor(loyaltyData?.currentTier)}`}>
                    <Icon name="Award" size={16} className="mr-2" />
                    {loyaltyData?.currentTier} Member
                  </span>
                  <span className="text-muted-foreground">Since {loyaltyData?.memberSince}</span>
                </div>
              </div>
              <div className="mt-4 lg:mt-0">
                <div className="text-2xl font-bold text-primary">{loyaltyData?.availablePoints?.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Available Points</div>
              </div>
            </div>

            {/* Progress to Next Tier */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Progress to {loyaltyData?.nextTier}</span>
                <span className="text-sm text-muted-foreground">
                  {loyaltyData?.currentTierPoints} / {loyaltyData?.nextTierRequirement} points
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getTierProgress()}%` }}
                ></div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {loyaltyData?.nextTierRequirement - loyaltyData?.currentTierPoints} more points to reach {loyaltyData?.nextTier}
              </p>
            </div>

            {/* Current Tier Benefits */}
            <div>
              <h4 className="font-medium mb-3">Your {loyaltyData?.currentTier} Benefits</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tierBenefits?.[loyaltyData?.currentTier?.toLowerCase()]?.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <Icon name="Check" size={16} className="text-success" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-brand-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-brand flex items-center justify-center mx-auto mb-3">
                <Icon name="MapPin" size={24} className="text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">{loyaltyData?.totalTrips}</div>
              <div className="text-sm text-muted-foreground">Total Trips</div>
            </div>
            <div className="bg-card rounded-brand-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-success/10 rounded-brand flex items-center justify-center mx-auto mb-3">
                <Icon name="DollarSign" size={24} className="text-success" />
              </div>
              <div className="text-2xl font-bold text-foreground">${loyaltyData?.totalSpent?.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Spent</div>
            </div>
            <div className="bg-card rounded-brand-lg p-6 border border-border text-center">
              <div className="w-12 h-12 bg-conversion/10 rounded-brand flex items-center justify-center mx-auto mb-3">
                <Icon name="Gift" size={24} className="text-conversion" />
              </div>
              <div className="text-2xl font-bold text-foreground">{loyaltyData?.rewardsRedeemed}</div>
              <div className="text-sm text-muted-foreground">Rewards Redeemed</div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-card rounded-brand-lg p-6 border border-border">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <Icon name="Activity" size={20} className="mr-2 text-primary" />
              Recent Points Activity
            </h3>
            <div className="space-y-3">
              {loyaltyData?.recentActivity?.map((activity, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-brand">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity?.type === 'earned' ? 'bg-success/10' : 'bg-primary/10'
                    }`}>
                      <Icon 
                        name={activity?.type === 'earned' ? 'Plus' : 'Minus'} 
                        size={14} 
                        className={activity?.type === 'earned' ? 'text-success' : 'text-primary'}
                      />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity?.description}</p>
                      <p className="text-sm text-muted-foreground">{activity?.date}</p>
                    </div>
                  </div>
                  <div className={`font-medium ${
                    activity?.type === 'earned' ? 'text-success' : 'text-primary'
                  }`}>
                    {activity?.type === 'earned' ? '+' : '-'}{activity?.points}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
      {activeTab === 'rewards' && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards?.map((reward, index) => (
              <motion.div
                key={reward?.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-brand-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={reward?.image}
                    alt={reward?.imageAlt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-sm font-medium">
                      {reward?.points} pts
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{reward?.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{reward?.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <Icon name="Clock" size={14} className="text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">Expires {reward?.expiryDate}</span>
                    </div>
                    {reward?.category && (
                      <span className="bg-muted text-muted-foreground px-2 py-1 rounded-full text-xs">
                        {reward?.category}
                      </span>
                    )}
                  </div>

                  <Button
                    variant={loyaltyData?.availablePoints >= reward?.points ? 'default' : 'outline'}
                    fullWidth
                    disabled={loyaltyData?.availablePoints < reward?.points}
                    onClick={() => onRedeemReward(reward?.id)}
                  >
                    {loyaltyData?.availablePoints >= reward?.points ? 'Redeem Now' : 'Insufficient Points'}
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
      {activeTab === 'history' && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="bg-card rounded-brand-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Points History</h3>
              <Button variant="outline" size="sm" iconName="Download">
                Export History
              </Button>
            </div>

            <div className="space-y-4">
              {loyaltyData?.pointsHistory?.map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-border rounded-brand hover:bg-muted/30 transition-colors duration-200">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-brand flex items-center justify-center ${
                      entry?.type === 'earned' ? 'bg-success/10' :
                      entry?.type === 'redeemed' ? 'bg-primary/10' :
                      entry?.type === 'expired'? 'bg-error/10' : 'bg-muted'
                    }`}>
                      <Icon 
                        name={
                          entry?.type === 'earned' ? 'TrendingUp' :
                          entry?.type === 'redeemed' ? 'Gift' :
                          entry?.type === 'expired'? 'Clock' : 'Info'
                        } 
                        size={18} 
                        className={
                          entry?.type === 'earned' ? 'text-success' :
                          entry?.type === 'redeemed' ? 'text-primary' :
                          entry?.type === 'expired'? 'text-error' : 'text-muted-foreground'
                        }
                      />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{entry?.description}</p>
                      <p className="text-sm text-muted-foreground">{entry?.date} • {entry?.reference}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-semibold ${
                      entry?.type === 'earned' ? 'text-success' :
                      entry?.type === 'redeemed' ? 'text-primary' :
                      entry?.type === 'expired'? 'text-error' : 'text-foreground'
                    }`}>
                      {entry?.type === 'earned' ? '+' : '-'}{entry?.points}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Balance: {entry?.balance}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default LoyaltyProgramSection;