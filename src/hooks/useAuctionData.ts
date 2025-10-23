import { useQuery } from '@apollo/client';
import { useState, useEffect, useMemo } from 'react';
import { GET_CURRENT_AUCTION, GET_RECENT_SETTLED_AUCTIONS } from '@/lib/graphql';
import { generateMockAuction } from '@/lib/utils';
import { UI } from '@/lib/constants';
import type { AuctionData, AuctionsResponse } from '@/types';

// 获取当前拍卖
export function useCurrentAuction() {
  // 实际的GraphQL查询
  const { data, loading, error, refetch } = useQuery<AuctionsResponse>(GET_CURRENT_AUCTION, {
    pollInterval: UI.AUCTION_QUERY_INTERVAL,
    errorPolicy: 'all',
    notifyOnNetworkStatusChange: true,
  });

  // 处理查询结果
  const auction = useMemo(() => {
    if (data?.auctions && data.auctions.length > 0) {
      const rawAuction = data.auctions[0];
      // 添加 nounId 字段，从 noun.id 映射
      return {
        ...rawAuction,
        nounId: rawAuction.noun.id,
      };
    }
    return null;
  }, [data]);

  // 如果GraphQL查询失败，使用模拟数据作为后备
  const [fallbackData, setFallbackData] = useState<AuctionData | null>(null);
  
  useEffect(() => {
    if (error && !auction) {
      console.warn('GraphQL query failed, using mock data:', error.message);
      const currentNounId = 1000 + Math.floor(Date.now() / 86400000);
      setFallbackData(generateMockAuction(currentNounId, true));
    }
  }, [error, auction]);

  return {
    auction: auction || fallbackData,
    isLoading: loading && !auction && !fallbackData,
    error: error && !fallbackData ? error : null,
    refetch,
    isRealData: !!auction, // 标识是否为真实数据
  };
}

// 获取历史拍卖
export function useHistoricalAuctions(count: number = UI.GALLERY_SIZE) {
  // 实际的GraphQL查询
  const { data, loading, error } = useQuery<AuctionsResponse>(GET_RECENT_SETTLED_AUCTIONS, {
    variables: { first: count },
    pollInterval: UI.AUCTION_QUERY_INTERVAL * 2, // 历史数据更新频率较低
    errorPolicy: 'all',
    notifyOnNetworkStatusChange: true,
  });

  // 处理查询结果
  const auctions = useMemo(() => {
    if (data?.auctions) {
      // 为每个拍卖添加 nounId 字段，从 noun.id 映射
      return data.auctions.map(auction => ({
        ...auction,
        nounId: auction.noun.id,
      }));
    }
    return [];
  }, [data]);

  // 如果GraphQL查询失败，使用模拟数据作为后备
  const [fallbackData, setFallbackData] = useState<AuctionData[]>([]);
  
  useEffect(() => {
    if (error && auctions.length === 0) {
      console.warn('Historical data GraphQL query failed, using mock data:', error.message);
      const baseNounId = 1000 + Math.floor(Date.now() / 86400000) - 1;
      const mockAuctions = Array.from({ length: count }, (_, i) => 
        generateMockAuction(baseNounId - i, false)
      );
      setFallbackData(mockAuctions);
    }
  }, [error, auctions.length, count]);

  return {
    auctions: auctions.length > 0 ? auctions : fallbackData,
    isLoading: loading && auctions.length === 0 && fallbackData.length === 0,
    error: error && auctions.length === 0 && fallbackData.length === 0 ? error : null,
    isRealData: auctions.length > 0, // 标识是否为真实数据
  };
}

// 拍卖倒计时Hook
export function useAuctionCountdown(endTime: number) {
  const [timeLeft, setTimeLeft] = useState(0);
  const [isEnded, setIsEnded] = useState(false);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Math.floor(Date.now() / 1000);
      const remaining = endTime - now;
      
      if (remaining <= 0) {
        setTimeLeft(0);
        setIsEnded(true);
      } else {
        setTimeLeft(remaining);
        setIsEnded(false);
      }
    };

    // 立即更新一次
    updateCountdown();

    // 设置定时器
    const interval = setInterval(updateCountdown, UI.COUNTDOWN_UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [endTime]);

  return {
    timeLeft,
    isEnded
  };
}

// 实时出价更新Hook（模拟WebSocket）
export function useRealTimeBids(nounId: string) {
  const [bids, setBids] = useState<any[]>([]);

  useEffect(() => {
    // 模拟实时出价更新
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30%概率有新出价
        const newBid = {
          id: `${nounId}-${Date.now()}`,
          amount: (Math.random() * 10 + 20).toFixed(2) + '000000000000000000',
          bidder: {
            id: '0x' + Math.random().toString(16).substr(2, 40)
          },
          blockTimestamp: Math.floor(Date.now() / 1000).toString(),
          blockNumber: (18000000 + Math.floor(Math.random() * 1000)).toString(),
        };
        
        setBids(prev => [newBid, ...prev.slice(0, 9)]); // 保持最新10个出价
      }
    }, 10000); // 每10秒检查一次

    return () => clearInterval(interval);
  }, [nounId]);

  return bids;
}