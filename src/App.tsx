import React from 'react';
import { ApolloProvider } from '@apollo/client';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CurrentAuction } from './components/CurrentAuction';
import { HistoricalGallery } from './components/HistoricalGallery';
import { LoadingSpinner, SkeletonCard } from './components/LoadingSpinner';
import { useCurrentAuction, useHistoricalAuctions } from './hooks/useAuctionData';
import { apolloClient } from './lib/apollo';
import { UI, CURRENT_NETWORK } from './lib/constants';

function AuctionGalleryApp() {
  const { 
    auction: currentAuction, 
    isLoading: currentLoading, 
    error: currentError,
    refetch: refetchCurrent,
    isRealData: currentIsReal
  } = useCurrentAuction();
  
  const { 
    auctions: historicalAuctions, 
    isLoading: historicalLoading,
    error: historicalError,
    isRealData: historicalIsReal
  } = useHistoricalAuctions(UI.GALLERY_SIZE);

  return (
    <div className="min-h-screen bg-gradient-to-br from-nouns-cool to-nouns-warm">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🏛️</div>
              <h1 className="text-2xl font-bold text-gray-900">
                Nouns Auction Gallery
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                Data Source: {CURRENT_NETWORK.name}
              </div>
              {(currentIsReal || historicalIsReal) && (
                <div className="flex items-center gap-1 text-sm text-green-600 font-medium">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  Live Data
                </div>
              )}
              {(!currentIsReal && !historicalIsReal) && (
                <div className="flex items-center gap-1 text-sm text-yellow-600 font-medium">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  Mock Data
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Current Auction Section */}
        <section>
          {currentLoading ? (
            <div className="card p-8">
              <LoadingSpinner 
                size="large" 
                message="Loading current auction data..." 
              />
            </div>
          ) : currentError ? (
            <div className="card p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">⚠️</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Unable to load current auction
                </h2>
                <p className="text-gray-600 mb-6">
                  Network issue or data source temporarily unavailable
                </p>
                <button 
                  onClick={refetchCurrent}
                  className="btn-primary"
                >
                  Retry
                </button>
              </div>
            </div>
          ) : currentAuction ? (
            <CurrentAuction 
              auction={currentAuction}
              onRefresh={refetchCurrent}
            />
          ) : (
            <div className="card p-8 text-center">
              <div className="text-6xl mb-4">😴</div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                No Active Auction
              </h2>
              <p className="text-gray-600">
                The next auction will start soon, please check back later
              </p>
            </div>
          )}
        </section>

        {/* Historical Auction Gallery Section */}
        <section>
          {historicalError ? (
            <div className="card p-8">
              <div className="text-center">
                <div className="text-6xl mb-4">📱</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">
                  Failed to load historical data
                </h2>
                <p className="text-gray-600 mb-6">
                  Unable to fetch historical auction data, please check your network connection
                </p>
                <button 
                  onClick={() => window.location.reload()}
                  className="btn-secondary"
                >
                  Refresh Page
                </button>
              </div>
            </div>
          ) : (
            <HistoricalGallery 
              auctions={historicalAuctions}
              isLoading={historicalLoading}
            />
          )}
        </section>

        {/* About Section */}
        <section className="text-center py-12 border-t border-white/20">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              About Nouns Auction Gallery
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              This is a real-time gallery application showcasing NounsDAO auction data. 
              A new Noun auction automatically starts every 24 hours, and community members can participate in bidding. 
              Winners receive unique Noun NFTs along with DAO governance voting rights. 
              All auction proceeds go to the DAO treasury to support community projects and development.
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white/60 rounded-lg p-6">
                <div className="text-3xl mb-3">⏰</div>
                <h4 className="font-semibold mb-2">Perpetual Auctions</h4>
                <p className="text-sm text-gray-600">
                  24/7 continuous auction mechanism
                </p>
              </div>
              
              <div className="bg-white/60 rounded-lg p-6">
                <div className="text-3xl mb-3">🎨</div>
                <h4 className="font-semibold mb-2">Generative Art</h4>
                <p className="text-sm text-gray-600">
                  Each Noun is unique algorithmic pixel art
                </p>
              </div>
              
              <div className="bg-white/60 rounded-lg p-6">
                <div className="text-3xl mb-3">🗳️</div>
                <h4 className="font-semibold mb-2">Governance Rights</h4>
                <p className="text-sm text-gray-600">
                  Owning a Noun grants DAO governance voting power
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Built on NounsDAO open-source protocol • Data sourced from Ethereum on-chain records
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Course 3 Practical Project - Nouns Auction Data Query & Display
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ApolloProvider client={apolloClient}>
        <AuctionGalleryApp />
      </ApolloProvider>
    </ErrorBoundary>
  );
}

export default App;