import React from 'react';
import { NounImage } from './NounImage';
import { AuctionCountdown } from './AuctionCountdown';
import { BidHistory } from './BidHistory';
import { useRealTimeBids } from '@/hooks/useAuctionData';
import { formatEthAmount, formatAddress } from '@/lib/utils';
import type { AuctionData } from '@/types';

interface CurrentAuctionProps {
  auction: AuctionData;
  onRefresh?: () => void;
}

export function CurrentAuction({ auction, onRefresh }: CurrentAuctionProps) {
  const realTimeBids = useRealTimeBids(auction.nounId);
  const allBids = [...realTimeBids, ...auction.bids];
  
  // 过滤掉 0.00 ETH 的污染数据
  const filteredBids = allBids.filter(bid => {
    const ethAmount = Number(bid.amount) / Math.pow(10, 18);
    return ethAmount > 0;
  });
  
  return (
    <div className="card p-8">
      {/* Title */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          🔥 Current Auction
        </h1>
        <p className="text-gray-600">
          New Noun auction automatically starts every 24 hours
        </p>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left: Noun Display and Basic Info */}
        <div className="space-y-6">
          {/* Noun Image */}
          <div className="text-center">
            <NounImage 
              seed={auction.noun.seed} 
              size="large"
              className="mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Noun #{auction.nounId}
            </h2>
            <div className="flex justify-center gap-4 text-sm text-gray-600">
              <span>Background: {auction.noun.seed.background === 0 ? 'Cool' : 'Warm'}</span>
              <span>Body: #{auction.noun.seed.body}</span>
              <span>Accessory: #{auction.noun.seed.accessory}</span>
            </div>
          </div>
          
          {/* Current Price */}
          <div className="text-center p-6 bg-gradient-to-r from-nouns-yellow/20 to-nouns-red/20 rounded-xl">
            <div className="text-lg text-gray-600 mb-1">Current Bid</div>
            <div className="text-4xl font-bold text-gray-900 mb-2">
              {formatEthAmount(auction.amount)} ETH
            </div>
            {auction.bidder && (
              <div className="text-sm text-gray-600">
                Leading Bidder: {formatAddress(auction.bidder.id)}
              </div>
            )}
          </div>
          
          {/* Countdown */}
          <AuctionCountdown 
            endTime={parseInt(auction.endTime)}
            onAuctionEnd={onRefresh}
          />
        </div>
        
        {/* Right: Bid History */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-800">
              Live Bid Activity
            </h3>
            {realTimeBids.length > 0 && (
              <span className="animate-pulse text-green-600 text-sm font-medium">
                🟢 Live Updates
              </span>
            )}
          </div>
          
          {/* Statistics Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">
                {filteredBids.length}
              </div>
              <div className="text-sm text-blue-600">Total Bids</div>
            </div>
            <div className="bg-green-50 p-4 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                {new Set(filteredBids.map(bid => bid.bidder.id)).size}
              </div>
              <div className="text-sm text-green-600">Bidders</div>
            </div>
          </div>
          
          {/* Bid History List */}
          <div className="max-h-96 overflow-y-auto">
            <BidHistory bids={filteredBids} maxDisplay={10} />
          </div>
          
          {/* Refresh Button */}
          <div className="text-center pt-4">
            <button 
              onClick={onRefresh}
              className="btn-secondary"
            >
              🔄 Refresh Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}