import { SUPPORTED_ASSETS } from '@fideswallet/shared';
import { WalletConnectCard } from '../wallet/WalletConnectCard';

export function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">FidesWallet</p>
        <h1>Trading wallet for tokenized stocks</h1>
        <p className="lede">
          Connect a Web3 wallet, discover supported tokenized equities, preview orders,
          and route compliant trades through backend policy checks.
        </p>
        <WalletConnectCard />
      </section>

      <section className="asset-grid" aria-label="Supported tokenized stocks">
        {SUPPORTED_ASSETS.map((asset) => (
          <article className="asset-card" key={asset.symbol}>
            <span>{asset.exchange}</span>
            <h2>{asset.symbol}</h2>
            <p>{asset.name}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
