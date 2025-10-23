// 简化的Noun图像生成器（基于真实的种子数据）
// 在真实项目中，这里会使用 @nouns/assets 和 @nouns/sdk

interface NounSeed {
  background: number;
  body: number;
  accessory: number;
  head: number;
  glasses: number;
}

// 颜色调色板（简化版）
const PALETTE = {
  backgrounds: ['#d5d7e1', '#e1d7d5'], // Cool & Warm
  bodies: [
    '#ffcc02', '#ff6900', '#ff0040', '#7b68ee', '#00d084',
    '#8b4513', '#deb887', '#40e0d0', '#ff1493', '#9acd32'
  ],
  accessories: [
    '#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff',
    '#00ffff', '#ffa500', '#800080', '#ffc0cb', '#a0522d'
  ],
  heads: [
    '#8b0000', '#006400', '#000080', '#8b008b', '#ff8c00',
    '#9932cc', '#e9967a', '#00ced1', '#ff69b4', '#32cd32'
  ],
  glasses: [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff', '#808080', '#800000'
  ]
};

// 特征名称映射
const TRAIT_NAMES = {
  backgrounds: ['Cool', 'Warm'],
  bodies: [
    'Golden Yellow', 'Orange', 'Red', 'Purple', 'Green',
    'Brown', 'Tan', 'Turquoise', 'Pink', 'Light Green'
  ],
  accessories: [
    'Red Cap', 'Green Scarf', 'Blue Bow', 'Yellow Tie', 'Purple Hat',
    'Cyan Glasses', 'Orange Bag', 'Purple Necklace', 'Pink Flower', 'Brown Belt'
  ],
  heads: [
    'Dark Red', 'Dark Green', 'Navy Blue', 'Dark Purple', 'Dark Orange',
    'Dark Violet', 'Sandy Brown', 'Dark Turquoise', 'Hot Pink', 'Lime Green'
  ],
  glasses: [
    'Black Frames', 'White Frames', 'Red Frames', 'Green Frames', 'Blue Frames',
    'Yellow Frames', 'Purple Frames', 'Cyan Frames', 'Gray Frames', 'Maroon Frames'
  ]
};

export function generateNounSVG(seed: NounSeed): string {
  const bgColor = PALETTE.backgrounds[seed.background] || PALETTE.backgrounds[0];
  const bodyColor = PALETTE.bodies[seed.body % PALETTE.bodies.length];
  const accessoryColor = PALETTE.accessories[seed.accessory % PALETTE.accessories.length];
  const headColor = PALETTE.heads[seed.head % PALETTE.heads.length];
  const glassesColor = PALETTE.glasses[seed.glasses % PALETTE.glasses.length];

  return `
    <svg width="320" height="320" viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" style="image-rendering: pixelated;">
      <!-- 背景 -->
      <rect width="100%" height="100%" fill="${bgColor}" />
      
      <!-- 身体 (像素化风格) -->
      <rect x="80" y="180" width="160" height="120" fill="${bodyColor}" stroke="#000" stroke-width="2"/>
      
      <!-- 头部 -->
      <rect x="90" y="60" width="140" height="140" fill="${headColor}" stroke="#000" stroke-width="2"/>
      
      <!-- 眼镜 -->
      <rect x="100" y="100" width="40" height="30" fill="none" stroke="${glassesColor}" stroke-width="4"/>
      <rect x="180" y="100" width="40" height="30" fill="none" stroke="${glassesColor}" stroke-width="4"/>
      <rect x="140" y="110" width="40" height="4" fill="${glassesColor}"/>
      
      <!-- 配饰 (帽子/头饰) -->
      <rect x="95" y="40" width="130" height="30" fill="${accessoryColor}" stroke="#000" stroke-width="2"/>
      
      <!-- 特征标识 -->
      <text x="160" y="280" text-anchor="middle" fill="#666" font-size="10" font-family="monospace">
        BG:${seed.background} B:${seed.body} A:${seed.accessory} H:${seed.head} G:${seed.glasses}
      </text>
    </svg>
  `.trim();
}

export function generateNounImageUrl(seed: NounSeed): string {
  const svg = generateNounSVG(seed);
  // 使用encodeURIComponent代替btoa来避免字符编码问题
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function getTraitNames(seed: NounSeed): Record<string, string> {
  return {
    background: TRAIT_NAMES.backgrounds[seed.background] || `Background #${seed.background}`,
    body: TRAIT_NAMES.bodies[seed.body % TRAIT_NAMES.bodies.length] || `Body #${seed.body}`,
    accessory: TRAIT_NAMES.accessories[seed.accessory % TRAIT_NAMES.accessories.length] || `Accessory #${seed.accessory}`,
    head: TRAIT_NAMES.heads[seed.head % TRAIT_NAMES.heads.length] || `Head #${seed.head}`,
    glasses: TRAIT_NAMES.glasses[seed.glasses % TRAIT_NAMES.glasses.length] || `Glasses #${seed.glasses}`,
  };
}

// 处理来自GraphQL的种子数据
export function normalizeNounSeed(seedData: any): NounSeed {
  // 如果是字符串形式的种子数据，需要解析
  if (typeof seedData === 'string') {
    try {
      const parsed = JSON.parse(seedData);
      return {
        background: parseInt(parsed.background || '0'),
        body: parseInt(parsed.body || '0'),
        accessory: parseInt(parsed.accessory || '0'),
        head: parseInt(parsed.head || '0'),
        glasses: parseInt(parsed.glasses || '0'),
      };
    } catch (e) {
      console.warn('Failed to parse seed data:', seedData);
      return { background: 0, body: 0, accessory: 0, head: 0, glasses: 0 };
    }
  }
  
  // 如果已经是对象形式
  return {
    background: parseInt(seedData?.background || '0'),
    body: parseInt(seedData?.body || '0'),
    accessory: parseInt(seedData?.accessory || '0'),
    head: parseInt(seedData?.head || '0'),
    glasses: parseInt(seedData?.glasses || '0'),
  };
}