import React from 'react';
import { formatEthAmount, formatAddress, formatRelativeTime } from '@/lib/utils';
import type { BidData } from '@/types';

interface BidHistoryProps {
  bids: BidData[];
  maxDisplay?: number;
  showTitle?: boolean;
}

export function BidHistory({ bids, maxDisplay = 5, showTitle = true }: BidHistoryProps) {
  // 过滤掉 0.00 ETH 的污染数据
  const filteredBids = bids.filter(bid => {
    const ethAmount = Number(bid.amount) / Math.pow(10, 18);
    return ethAmount > 0; // 只保留大于 0 的出价
  });
  
  const displayBids = filteredBids.slice(0, maxDisplay);
  
  if (displayBids.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <div className="text-4xl mb-2">💭</div>
        <div>No bid records</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {showTitle && (
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <span className="text-xl">📜</span>
          Bid History
          <span className="text-sm font-normal text-gray-500">
            ({filteredBids.length} bids)
          </span>
        </h3>
      )}
      
      <div className="space-y-2">
        {displayBids.map((bid, index) => (
          <div
            key={bid.id}
            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold
                ${index === 0 
                  ? 'bg-nouns-yellow text-black' 
                  : 'bg-gray-200 text-gray-600'
                }
              `}>
                {index + 1}
              </div>
              
              <div>
                <div className="font-semibold text-gray-800">
                  {formatEthAmount(bid.amount)} ETH
                </div>
                <div className="text-sm text-gray-500">
                  by {formatAddress(bid.bidder.id)}
                </div>
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-sm text-gray-500">
                {formatRelativeTime(bid.blockTimestamp)}
              </div>
              <div className="text-xs text-gray-400">
                Block #{parseInt(bid.blockNumber).toLocaleString()}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredBids.length > maxDisplay && (
        <div className="text-center pt-2">
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            View all {filteredBids.length} bids →
          </button>
        </div>
      )}
    </div>
  );
}