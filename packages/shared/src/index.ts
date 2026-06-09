export type OrderSide = 'buy' | 'sell';

export interface TokenizedStockAsset {
  symbol: string;
  name: string;
  exchange: string;
  chainId: number;
  tokenAddress?: `0x${string}`;
}

export const SUPPORTED_ASSETS: TokenizedStockAsset[] = [
  {
    symbol: 'AAPLx',
    name: 'Apple tokenized stock',
    exchange: 'NASDAQ',
    chainId: 1,
  },
  {
    symbol: 'TSLAx',
    name: 'Tesla tokenized stock',
    exchange: 'NASDAQ',
    chainId: 1,
  },
  {
    symbol: 'SPYx',
    name: 'SPDR S&P 500 ETF tokenized share',
    exchange: 'NYSE Arca',
    chainId: 1,
  },
];
