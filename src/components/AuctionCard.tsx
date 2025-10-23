import React from 'react';
import { NounImage } from './NounImage';
import { BidHistory } from './BidHistory';
import { formatEthAmount, formatAddress, formatTime } from '@/lib/utils';
import type { AuctionCardProps } from '@/types';

export function AuctionCard({ auction, showBidHistory = false }: AuctionCardProps) {
  const isSettled = auction.settled;
  
  // 过滤掉 0.00 ETH 的污染数据
  const filteredBids = auction.bids.filter(bid => {
    const ethAmount = Number(bid.amount) / Math.pow(10, 18);
    return ethAmount > 0;
  });
  
  const winningBid = filteredBids[0]; // 假设出价已按金额排序
  
  return (
    <div className="card p-6 hover:shadow-xl transition-shadow duration-300">
      {/* 头部信息 */}
      <div className="flex items-start gap-4 mb-4">
        <NounImage 
          seed={auction.noun.seed} 
          size="medium"
          className="flex-shrink-0"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-gray-800">
              Noun #{auction.nounId}
            </h3>
            <span className={`
              px-2 py-1 rounded-full text-xs font-medium
              ${isSettled 
                ? 'bg-green-100 text-green-700' 
                : 'bg-blue-100 text-blue-700'
              }
            `}>
              {isSettled ? 'Settled' : 'Active'}
            </span>
          </div>
          
          {/* Price Information */}
          <div className="mb-3">
            {isSettled ? (
              <div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {formatEthAmount(auction.amount)} ETH
                </div>
                <div className="text-sm text-gray-600">
                  Winner: {formatAddress(auction.bidder?.id || '')}
                </div>
              </div>
            ) : (
              <div>
                <div className="text-lg text-gray-600">Current Bid</div>
                <div className="text-2xl font-bold text-gray-900">
                  {formatEthAmount(auction.amount)} ETH
                </div>
              </div>
            )}
          </div>
          
          {/* Time Information */}
          <div className="text-sm text-gray-500">
            <div>Started: {formatTime(auction.startTime)}</div>
            <div>Ended: {formatTime(auction.endTime)}</div>
          </div>
        </div>
      </div>
      
      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 py-3 border-t border-gray-100">
        <div className="text-center">
          <div className="text-lg font-bold text-gray-900">
            {filteredBids.length}
          </div>
          <div className="text-xs text-gray-500">Bids</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-bold text-gray-900">
            {new Set(filteredBids.map(bid => bid.bidder.id)).size}
          </div>
          <div className="text-xs text-gray-500">Bidders</div>
        </div>
        
        <div className="text-center">
          <div className="text-lg font-bold text-gray-900">
            {winningBid ? formatEthAmount(winningBid.amount) : '0'}
          </div>
          <div className="text-xs text-gray-500">Top Bid</div>
        </div>
      </div>
      
      {/* Bid History */}
      {showBidHistory && filteredBids.length > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-100">
          <BidHistory 
            bids={filteredBids} 
            maxDisplay={3} 
            showTitle={false}
          />
        </div>
      )}
    </div>
  );
}