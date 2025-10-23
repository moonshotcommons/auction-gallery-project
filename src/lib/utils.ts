import { clsx, type ClassValue } from 'clsx';
import { formatDistanceToNow, format } from 'date-fns';
import { FORMAT } from './constants';

// 样式合并工具
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// ETH金额格式化
export function formatEthAmount(wei: string | bigint): string {
  const ethValue = Number(wei) / Math.pow(10, FORMAT.ETH_DECIMALS);
  return ethValue.toFixed(FORMAT.DISPLAY_DECIMALS);
}

// 地址格式化
export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// 时间格式化
export function formatTime(timestamp: string | number): string {
  const date = new Date(Number(timestamp) * 1000);
  return format(date, 'MMM dd, yyyy HH:mm');
}

// 相对时间
export function formatRelativeTime(timestamp: string | number): string {
  const date = new Date(Number(timestamp) * 1000);
  return formatDistanceToNow(date, { addSuffix: true });
}

// Countdown formatting
export function formatCountdown(seconds: number): string {
  if (seconds <= 0) return 'Auction Ended';
  
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${secs}s`;
  } else {
    return `${secs}s`;
  }
}

// 生成Noun的SVG图像
export function generateNounSVG(seed: {
  background: number;
  body: number;
  accessory: number;
  head: number;
  glasses: number;
}): string {
  // 简化的SVG生成（实际项目中会使用nouns-sdk）
  const bgColor = seed.background === 0 ? '#d5d7e1' : '#e1d7d5';
  
  return `
    <svg width="320" height="320" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="${bgColor}" />
      <text x="160" y="160" text-anchor="middle" fill="#333" font-size="24" font-family="monospace">
        Noun #${seed.body}
      </text>
      <text x="160" y="200" text-anchor="middle" fill="#666" font-size="14" font-family="monospace">
        BG:${seed.background} B:${seed.body} A:${seed.accessory}
      </text>
      <text x="160" y="220" text-anchor="middle" fill="#666" font-size="14" font-family="monospace">
        H:${seed.head} G:${seed.glasses}
      </text>
    </svg>
  `;
}

// 生成Noun图像数据URL
export function generateNounImageUrl(seed: {
  background: number;
  body: number;
  accessory: number;
  head: number;
  glasses: number;
}): string {
  const svg = generateNounSVG(seed);
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

// 获取紧急程度
export function getUrgencyLevel(timeLeft: number): 'normal' | 'warning' | 'critical' {
  if (timeLeft > 3600) return 'normal';   // 超过1小时
  if (timeLeft > 300) return 'warning';   // 超过5分钟
  return 'critical';                      // 5分钟内
}

// 模拟数据生成（用于演示）
export function generateMockAuction(nounId: number, isActive = false) {
  const now = Date.now() / 1000;
  const startTime = now - 3600; // 1小时前开始
  const endTime = isActive ? now + 1800 : now - 300; // 活跃拍卖30分钟后结束，已结束拍卖5分钟前结束
  
  return {
    id: nounId.toString(),
    nounId: nounId.toString(),
    amount: (Math.random() * 50 + 5).toFixed(2) + '000000000000000000', // 5-55 ETH in wei
    settled: !isActive,
    startTime: startTime.toString(),
    endTime: endTime.toString(),
    bidder: {
      id: '0x' + Math.random().toString(16).substr(2, 40)
    },
    noun: {
      id: nounId.toString(),
      seed: {
        background: Math.floor(Math.random() * 2),
        body: Math.floor(Math.random() * 30),
        accessory: Math.floor(Math.random() * 140),
        head: Math.floor(Math.random() * 234),
        glasses: Math.floor(Math.random() * 21),
      }
    },
    bids: Array.from({ length: Math.floor(Math.random() * 10) + 1 }, (_, i) => ({
      id: `${nounId}-${i}`,
      amount: ((Math.random() * 30 + 1) * Math.pow(10, 18)).toString(),
      bidder: {
        id: '0x' + Math.random().toString(16).substr(2, 40)
      },
      blockTimestamp: (now - Math.random() * 3600).toString(),
      blockNumber: (18000000 + Math.floor(Math.random() * 1000)).toString(),
    }))
  };
}