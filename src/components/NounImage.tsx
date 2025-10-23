import React from 'react';
import { generateNounImageUrl, normalizeNounSeed } from '@/lib/nounImage';
import { cn } from '@/lib/utils';
import type { NounImageProps } from '@/types';

const sizeClasses = {
  small: 'w-16 h-16',
  medium: 'w-32 h-32', 
  large: 'w-64 h-64'
};

export function NounImage({ seed, size = 'medium', className }: NounImageProps) {
  const normalizedSeed = normalizeNounSeed(seed);
  const imageUrl = generateNounImageUrl(normalizedSeed);
  
  return (
    <div className={cn(
      'pixel-art rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center',
      sizeClasses[size],
      className
    )}>
      <img
        src={imageUrl}
        alt={`Noun with traits: BG:${normalizedSeed.background} B:${normalizedSeed.body} A:${normalizedSeed.accessory} H:${normalizedSeed.head} G:${normalizedSeed.glasses}`}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}