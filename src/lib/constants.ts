// 网络配置
export const NETWORKS = {
  MAINNET: {
    id: 1,
    name: 'Ethereum Mainnet',
    // 暂时直接使用 Goldsky，如果有 CORS 问题，会回退到模拟数据
    subgraphUrl: 'https://api.goldsky.com/api/public/project_cldf2o9pqagp43svvbk5u3kmo/subgraphs/nouns/prod/gn',
    rpcUrl: 'https://ethereum-rpc.publicnode.com',
  },
  SEPOLIA: {
    id: 11155111,
    name: 'Sepolia Testnet', 
    subgraphUrl: 'https://api.goldsky.com/api/public/project_cldf2o9pqagp43svvbk5u3kmo/subgraphs/nouns-sepolia/0.1.0/gn',
    rpcUrl: 'https://ethereum-sepolia-rpc.publicnode.com',
  }
} as const;

// 当前使用的网络 - 先尝试主网
export const CURRENT_NETWORK = NETWORKS.MAINNET;

// 合约地址 
export const CONTRACTS = {
  NOUNS_TOKEN: '0x4C4674bb72a096855496a7204962297bd7e12b85', // Sepolia
  AUCTION_HOUSE: '0x488609b7113FCf3B761A05956E52D86611Db0Aec', // Sepolia
} as const;

// UI常量
export const UI = {
  GALLERY_SIZE: 5, // 显示5个历史Noun
  COUNTDOWN_UPDATE_INTERVAL: 1000, // 1秒更新倒计时
  AUCTION_QUERY_INTERVAL: 30000, // 30秒查询一次拍卖数据
} as const;

// 格式化常量
export const FORMAT = {
  ETH_DECIMALS: 18,
  DISPLAY_DECIMALS: 2,
} as const;