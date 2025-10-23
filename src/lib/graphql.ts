import { gql } from '@apollo/client';

// 获取当前拍卖
export const GET_CURRENT_AUCTION = gql`
  query GetCurrentAuction {
    auctions(
      orderBy: startTime
      orderDirection: desc
      first: 1
      where: { settled: false }
    ) {
      id
      amount
      settled
      startTime
      endTime
      bidder {
        id
      }
      noun {
        id
        seed {
          background
          body
          accessory
          head
          glasses
        }
        owner {
          id
        }
      }
      bids(orderBy: blockNumber, orderDirection: desc, first: 10) {
        id
        amount
        bidder {
          id
        }
        blockTimestamp
        blockNumber
        txHash
      }
    }
  }
`;

// 获取最近的已结算拍卖
export const GET_RECENT_SETTLED_AUCTIONS = gql`
  query GetRecentSettledAuctions($first: Int!) {
    auctions(
      orderBy: startTime
      orderDirection: desc
      first: $first
      where: { settled: true }
    ) {
      id
      amount
      settled
      startTime
      endTime
      bidder {
        id
      }
      noun {
        id
        seed {
          background
          body
          accessory
          head
          glasses
        }
        owner {
          id
        }
      }
      bids(orderBy: amount, orderDirection: desc, first: 5) {
        id
        amount
        bidder {
          id
        }
        blockTimestamp
        blockNumber
      }
    }
  }
`;

// 获取特定拍卖详情
export const GET_AUCTION_DETAILS = gql`
  query GetAuctionDetails($id: ID!) {
    auction(id: $id) {
      id
      amount
      settled
      startTime
      endTime
      bidder {
        id
      }
      noun {
        id
        seed {
          background
          body
          accessory
          head
          glasses
        }
        owner {
          id
        }
      }
      bids(orderBy: blockNumber, orderDirection: desc) {
        id
        amount
        bidder {
          id
        }
        blockTimestamp
        blockNumber
        txHash
      }
    }
  }
`;