import React from 'react';
import { AuctionCard } from './AuctionCard';
import type { AuctionData } from '@/types';

interface HistoricalGalleryProps {
  auctions: AuctionData[];
  isLoading?: boolean;
}

export function HistoricalGallery({ auctions, isLoading }: HistoricalGalleryProps) {
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            🖼️ Historical Auction Gallery
          </h2>
          <p className="text-gray-600">Loading historical auction data...</p>
        </div>
        
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="card p-6 animate-pulse">
              <div className="flex gap-4 mb-4">
                <div className="w-32 h-32 bg-gray-200 rounded-lg"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-8 bg-gray-200 rounded w-2/3"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
                <div className="h-12 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (auctions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🎨</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          No Historical Auction Data
        </h2>
        <p className="text-gray-600">
          Please try again later or check your network connection
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Title Section */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          🖼️ Historical Auction Gallery
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Explore recently completed Noun auctions, each representing unique on-chain artwork
          that showcases community participation and creative value.
        </p>
        
        {/* Statistics */}
        <div className="flex justify-center gap-8 mt-6 text-sm">
          <div className="text-center">
            <div className="text-2xl font-bold text-nouns-blue">
              {auctions.length}
            </div>
            <div className="text-gray-600">Recent Auctions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-nouns-green">
              {auctions.reduce((sum, auction) => sum + auction.bids.length, 0)}
            </div>
            <div className="text-gray-600">Total Bids</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-nouns-red">
              {auctions.reduce((sum, auction) => 
                sum + parseFloat(auction.amount) / 1e18, 0
              ).toFixed(1)}
            </div>
            <div className="text-gray-600">Total Volume (ETH)</div>
          </div>
        </div>
      </div>
      
      {/* Auction Grid */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {auctions.map((auction, index) => (
          <div
            key={auction.id}
            className="transform hover:scale-105 transition-transform duration-300"
            style={{
              animationDelay: `${index * 100}ms`
            }}
          >
            <AuctionCard 
              auction={auction} 
              showBidHistory={true}
            />
          </div>
        ))}
      </div>
      
      {/* Footer Description */}
      <div className="text-center py-8 border-t border-gray-200">
        <p className="text-gray-500 text-sm max-w-md mx-auto">
          All data sourced from Ethereum on-chain records, ensuring transparency and authenticity.
          Each Noun represents the collective creativity of a decentralized community.
        </p>
      </div>
    </div>
  );
}