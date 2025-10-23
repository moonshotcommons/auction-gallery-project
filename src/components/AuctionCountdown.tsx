import React from 'react';
import { useAuctionCountdown } from '@/hooks/useAuctionData';
import { formatCountdown, getUrgencyLevel } from '@/lib/utils';
import { cn } from '@/lib/utils';
import type { CountdownProps } from '@/types';

export function AuctionCountdown({ endTime, onAuctionEnd }: CountdownProps) {
  const { timeLeft, isEnded } = useAuctionCountdown(endTime);
  
  React.useEffect(() => {
    if (isEnded && onAuctionEnd) {
      onAuctionEnd();
    }
  }, [isEnded, onAuctionEnd]);

  const urgencyLevel = getUrgencyLevel(timeLeft);
  
  const urgencyStyles = {
    normal: 'bg-green-50 text-green-700 border-green-200',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    critical: 'bg-red-50 text-red-700 border-red-200 animate-pulse'
  };

  if (isEnded) {
    return (
      <div className="text-center p-6 bg-gray-50 rounded-xl border border-gray-200">
        <div className="text-2xl font-bold text-gray-600 mb-2">🏁</div>
        <div className="text-lg font-semibold text-gray-600">Auction Ended</div>
        <div className="text-sm text-gray-500 mt-1">Awaiting settlement...</div>
      </div>
    );
  }

  return (
    <div className={cn(
      'text-center p-6 rounded-xl border-2 transition-all duration-1000',
      urgencyStyles[urgencyLevel]
    )}>
      <div className="text-sm font-medium opacity-75 mb-2">
        Time until auction ends
      </div>
      <div className="text-3xl font-bold font-mono mb-2">
        {formatCountdown(timeLeft)}
      </div>
      {urgencyLevel === 'critical' && (
        <div className="text-xs mt-2 font-medium">
          ⚠️ Final moments! New bids extend auction time
        </div>
      )}
      {urgencyLevel === 'warning' && (
        <div className="text-xs mt-2 opacity-75">
          ⏰ Auction ending soon
        </div>
      )}
    </div>
  );
}