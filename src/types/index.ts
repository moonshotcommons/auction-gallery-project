// Noun相关类型定义
export interface NounSeed {
  background: number;
  body: number;
  accessory: number;
  head: number;
  glasses: number;
}

export interface NounData {
  id: string;
  seed: NounSeed;
  owner?: {
    id: string;
  };
}

// 拍卖相关类型
export interface AuctionData {
  id: string;
  nounId: string;
  amount: string;
  settled: boolean;
  startTime: string;
  endTime: string;
  bidder?: {
    id: string;
  };
  noun: NounData;
  bids: BidData[];
}

export interface BidData {
  id: string;
  amount: string;
  bidder: {
    id: string;
  };
  blockTimestamp: string;
  blockNumber: string;
  txHash?: string;
}

// 当前拍卖状态
export interface CurrentAuction {
  nounId: number;
  amount: bigint;
  startTime: number;
  endTime: number;
  bidder: string;
  settled: boolean;
}

// GraphQL查询响应类型
export interface AuctionsResponse {
  auctions: AuctionData[];
}

export interface AuctionResponse {
  auction: AuctionData;
}

// 组件Props类型
export interface NounImageProps {
  seed: NounSeed;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export interface AuctionCardProps {
  auction: AuctionData;
  showBidHistory?: boolean;
}

export interface CountdownProps {
  endTime: number;
  onAuctionEnd?: () => void;
}