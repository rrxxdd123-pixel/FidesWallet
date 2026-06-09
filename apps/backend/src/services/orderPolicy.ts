import type { OrderSide } from '@fideswallet/shared';

export interface OrderPolicyInput {
  walletAddress: string;
  assetSymbol: string;
  side: OrderSide;
  quantity: string;
}

export function evaluateOrderPolicy(input: OrderPolicyInput) {
  return {
    approved: Boolean(input.walletAddress && input.assetSymbol && input.quantity),
    checks: ['wallet-present', 'asset-supported-placeholder', `side-${input.side}`],
  };
}
