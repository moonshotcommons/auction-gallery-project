import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { CURRENT_NETWORK } from './constants';

// 创建HTTP链接
const httpLink = createHttpLink({
  uri: CURRENT_NETWORK.subgraphUrl,
  // 添加 CORS 和请求配置
  fetchOptions: {
    mode: 'cors',
  },
  headers: {
    'Content-Type': 'application/json',
  },
});

// 创建Apollo客户端
export const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          auctions: {
            merge(existing = [], incoming) {
              return incoming;
            },
          },
        },
      },
    },
  }),
  defaultOptions: {
    watchQuery: {
      errorPolicy: 'all',
      fetchPolicy: 'cache-and-network',
    },
    query: {
      errorPolicy: 'all',
      fetchPolicy: 'cache-first',
    },
  },
});

// BigInt序列化处理
export const serializeBigInt = (obj: any): any => {
  return JSON.parse(
    JSON.stringify(obj, (key, value) =>
      typeof value === 'bigint' ? value.toString() : value
    )
  );
};