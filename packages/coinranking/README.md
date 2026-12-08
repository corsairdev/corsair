# @corsair-dev/coinranking

Look up cryptocurrency prices, asset metadata, markets, exchanges, and historical data.

## Install

```bash
pnpm add @corsair-dev/coinranking
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assets.list` | `coinranking.api.assets.list` | `read` | Get List of Assets from Coinranking. |
| `blockchains.get` | `coinranking.api.blockchains.get` | `read` | Get Blockchain Details. |
| `blockchains.list` | `coinranking.api.blockchains.list` | `read` | Get Blockchains from Coinranking. |
| `blockchains.lookupContract` | `coinranking.api.blockchains.lookupContract` | `read` | Get Blockchain Contract Address Lookup. |
| `coins.blockchains` | `coinranking.api.coins.blockchains` | `read` | Get Coin Blockchains. |
| `coins.bulk` | `coinranking.api.coins.bulk` | `read` | Get Bulk Coins Data from Coinranking. |
| `coins.exchanges` | `coinranking.api.coins.exchanges` | `read` | Get Coin Exchange Listings. |
| `coins.fiatPrices` | `coinranking.api.coins.fiatPrices` | `read` | Get Coin Fiat Prices. |
| `coins.gainsAndLosses` | `coinranking.api.coins.gainsAndLosses` | `read` | Get Coin Gains and Losses. |
| `coins.get` | `coinranking.api.coins.get` | `read` | Get Coin Details from Coinranking. |
| `coins.list` | `coinranking.api.coins.list` | `read` | Get List of Coins from Coinranking. |
| `coins.marketCapHistory` | `coinranking.api.coins.marketCapHistory` | `read` | Get Coin Market Cap History. |
| `coins.markets` | `coinranking.api.coins.markets` | `read` | Get Coin Market Listings. |
| `coins.ohlcv` | `coinranking.api.coins.ohlcv` | `read` | Get Coin OHLCV from Coinranking. |
| `coins.price` | `coinranking.api.coins.price` | `read` | Get Coin Price from Coinranking. |
| `coins.priceHistory` | `coinranking.api.coins.priceHistory` | `read` | Get Coin Price History. |
| `coins.rankHistory` | `coinranking.api.coins.rankHistory` | `read` | Get Coin Rank History. |
| `coins.supplyHistory` | `coinranking.api.coins.supplyHistory` | `read` | Get Coin Supply History. |
| `coins.supplyModifiers` | `coinranking.api.coins.supplyModifiers` | `read` | Get Coin Supply Modifiers. |
| `coins.tradingVolumeHistory` | `coinranking.api.coins.tradingVolumeHistory` | `read` | Get Coin Trading Volume History. |
| `coins.trending` | `coinranking.api.coins.trending` | `read` | Get Trending Coins from Coinranking. |
| `currencies.list` | `coinranking.api.currencies.list` | `read` | Get Reference Currencies. |
| `dexs.coins` | `coinranking.api.dexs.coins` | `read` | Get DEX Coin Listings. |
| `dexs.get` | `coinranking.api.dexs.get` | `read` | Get DEX Details from Coinranking. |
| `dexs.list` | `coinranking.api.dexs.list` | `read` | Get DEXs from Coinranking. |
| `dexs.listProtocols` | `coinranking.api.dexs.listProtocols` | `read` | Get DEX Protocols from Coinranking. |
| `dexs.markets` | `coinranking.api.dexs.markets` | `read` | Get DEX List of Markets. |
| `dexs.newCoins` | `coinranking.api.dexs.newCoins` | `read` | Get DEX New Coin Listings. |
| `exchanges.coins` | `coinranking.api.exchanges.coins` | `read` | Get Exchange Coin Listings. |
| `exchanges.get` | `coinranking.api.exchanges.get` | `read` | Get Exchange Details. |
| `exchanges.list` | `coinranking.api.exchanges.list` | `read` | Get Exchanges from Coinranking. |
| `exchanges.markets` | `coinranking.api.exchanges.markets` | `read` | Get Exchange List of Markets. |
| `exchanges.newCoins` | `coinranking.api.exchanges.newCoins` | `read` | Get Exchange New Coin Listings. |
| `futuresCoins.exchanges` | `coinranking.api.futuresCoins.exchanges` | `read` | Get Futures Coin Exchanges. |
| `futuresCoins.get` | `coinranking.api.futuresCoins.get` | `read` | Get Futures Coin Details. |
| `futuresCoins.list` | `coinranking.api.futuresCoins.list` | `read` | Get Futures Coins from Coinranking. |
| `futuresCoins.markets` | `coinranking.api.futuresCoins.markets` | `read` | Get Futures Coin Markets. |
| `futuresCoins.ohlcv` | `coinranking.api.futuresCoins.ohlcv` | `read` | Get Futures Coin OHLCV. |
| `futuresExchanges.coins` | `coinranking.api.futuresExchanges.coins` | `read` | Get Futures Exchange Coins. |
| `futuresExchanges.list` | `coinranking.api.futuresExchanges.list` | `read` | Get Futures Exchanges. |
| `futuresExchanges.markets` | `coinranking.api.futuresExchanges.markets` | `read` | Get Futures Exchange Markets. |
| `futuresMarkets.get` | `coinranking.api.futuresMarkets.get` | `read` | Get Futures Market Details. |
| `futuresMarkets.list` | `coinranking.api.futuresMarkets.list` | `read` | Get Futures Markets from Coinranking. |
| `indicators.atr` | `coinranking.api.indicators.atr` | `read` | Get Coin ATR from Coinranking. |
| `indicators.fearAndGreed` | `coinranking.api.indicators.fearAndGreed` | `read` | Get Fear and Greed Index. |
| `indicators.macd` | `coinranking.api.indicators.macd` | `read` | Get Coin MACD from Coinranking. |
| `indicators.movingAverages` | `coinranking.api.indicators.movingAverages` | `read` | Get Coin Moving Averages. |
| `indicators.rsi` | `coinranking.api.indicators.rsi` | `read` | Get Coin RSI from Coinranking. |
| `indicators.supertrend` | `coinranking.api.indicators.supertrend` | `read` | Get Coin Supertrend from Coinranking. |
| `mappings.findCoin` | `coinranking.api.mappings.findCoin` | `read` | Get Coin by External Provider ID. |
| `markets.get` | `coinranking.api.markets.get` | `read` | Get Market Details from Coinranking. |
| `markets.list` | `coinranking.api.markets.list` | `read` | Get Markets from Coinranking. |
| `search.suggest` | `coinranking.api.search.suggest` | `read` | Get Search Suggestions. |
| `stats.bitcoinDominanceHistory` | `coinranking.api.stats.bitcoinDominanceHistory` | `read` | Get Bitcoin Dominance History. |
| `stats.forCoins` | `coinranking.api.stats.forCoins` | `read` | Get Stats for Selection of Coins. |
| `stats.get` | `coinranking.api.stats.get` | `read` | Get Global Stats from Coinranking. |
| `stats.globalMarketCaps` | `coinranking.api.stats.globalMarketCaps` | `read` | Get Global Market Cap History. |
| `stats.globalTradingVolumes` | `coinranking.api.stats.globalTradingVolumes` | `read` | Get Global Trading Volume History. |
| `tags.get` | `coinranking.api.tags.get` | `read` | Get Tag Details from Coinranking. |
| `tags.list` | `coinranking.api.tags.list` | `read` | Get Tags from Coinranking. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/coinranking

## License

Apache-2.0
