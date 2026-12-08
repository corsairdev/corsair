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
| `coins.get` | `coinranking.api.coins.get` | `read` | Get Coin Details from Coinranking. |
| `coins.getGainsAndLosses` | `coinranking.api.coins.getGainsAndLosses` | `read` | Get Coin Gains and Losses. |
| `coins.getMany` | `coinranking.api.coins.getMany` | `read` | Get Bulk Coins Data from Coinranking. |
| `coins.getPrice` | `coinranking.api.coins.getPrice` | `read` | Get Coin Price from Coinranking. |
| `coins.list` | `coinranking.api.coins.list` | `read` | Get List of Coins from Coinranking. |
| `coins.listBlockchains` | `coinranking.api.coins.listBlockchains` | `read` | Get Coin Blockchains. |
| `coins.listExchanges` | `coinranking.api.coins.listExchanges` | `read` | Get Coin Exchange Listings. |
| `coins.listFiatPrices` | `coinranking.api.coins.listFiatPrices` | `read` | Get Coin Fiat Prices. |
| `coins.listMarketCapHistory` | `coinranking.api.coins.listMarketCapHistory` | `read` | Get Coin Market Cap History. |
| `coins.listMarkets` | `coinranking.api.coins.listMarkets` | `read` | Get Coin Market Listings. |
| `coins.listOhlcv` | `coinranking.api.coins.listOhlcv` | `read` | Get Coin OHLCV from Coinranking. |
| `coins.listPriceHistory` | `coinranking.api.coins.listPriceHistory` | `read` | Get Coin Price History. |
| `coins.listRankHistory` | `coinranking.api.coins.listRankHistory` | `read` | Get Coin Rank History. |
| `coins.listSupplyHistory` | `coinranking.api.coins.listSupplyHistory` | `read` | Get Coin Supply History. |
| `coins.listSupplyModifiers` | `coinranking.api.coins.listSupplyModifiers` | `read` | Get Coin Supply Modifiers. |
| `coins.listTradingVolumeHistory` | `coinranking.api.coins.listTradingVolumeHistory` | `read` | Get Coin Trading Volume History. |
| `coins.listTrending` | `coinranking.api.coins.listTrending` | `read` | Get Trending Coins from Coinranking. |
| `currencies.list` | `coinranking.api.currencies.list` | `read` | Get Reference Currencies. |
| `dexs.get` | `coinranking.api.dexs.get` | `read` | Get DEX Details from Coinranking. |
| `dexs.list` | `coinranking.api.dexs.list` | `read` | Get DEXs from Coinranking. |
| `dexs.listCoins` | `coinranking.api.dexs.listCoins` | `read` | Get DEX Coin Listings. |
| `dexs.listMarkets` | `coinranking.api.dexs.listMarkets` | `read` | Get DEX List of Markets. |
| `dexs.listNewCoins` | `coinranking.api.dexs.listNewCoins` | `read` | Get DEX New Coin Listings. |
| `dexs.listProtocols` | `coinranking.api.dexs.listProtocols` | `read` | Get DEX Protocols from Coinranking. |
| `exchanges.get` | `coinranking.api.exchanges.get` | `read` | Get Exchange Details. |
| `exchanges.list` | `coinranking.api.exchanges.list` | `read` | Get Exchanges from Coinranking. |
| `exchanges.listCoins` | `coinranking.api.exchanges.listCoins` | `read` | Get Exchange Coin Listings. |
| `exchanges.listMarkets` | `coinranking.api.exchanges.listMarkets` | `read` | Get Exchange List of Markets. |
| `exchanges.listNewCoins` | `coinranking.api.exchanges.listNewCoins` | `read` | Get Exchange New Coin Listings. |
| `futuresCoins.get` | `coinranking.api.futuresCoins.get` | `read` | Get Futures Coin Details. |
| `futuresCoins.list` | `coinranking.api.futuresCoins.list` | `read` | Get Futures Coins from Coinranking. |
| `futuresCoins.listExchanges` | `coinranking.api.futuresCoins.listExchanges` | `read` | Get Futures Coin Exchanges. |
| `futuresCoins.listMarkets` | `coinranking.api.futuresCoins.listMarkets` | `read` | Get Futures Coin Markets. |
| `futuresCoins.listOhlcv` | `coinranking.api.futuresCoins.listOhlcv` | `read` | Get Futures Coin OHLCV. |
| `futuresExchanges.list` | `coinranking.api.futuresExchanges.list` | `read` | Get Futures Exchanges. |
| `futuresExchanges.listCoins` | `coinranking.api.futuresExchanges.listCoins` | `read` | Get Futures Exchange Coins. |
| `futuresExchanges.listMarkets` | `coinranking.api.futuresExchanges.listMarkets` | `read` | Get Futures Exchange Markets. |
| `futuresMarkets.get` | `coinranking.api.futuresMarkets.get` | `read` | Get Futures Market Details. |
| `futuresMarkets.list` | `coinranking.api.futuresMarkets.list` | `read` | Get Futures Markets from Coinranking. |
| `indicators.getAtr` | `coinranking.api.indicators.getAtr` | `read` | Get Coin ATR from Coinranking. |
| `indicators.getFearAndGreed` | `coinranking.api.indicators.getFearAndGreed` | `read` | Get Fear and Greed Index. |
| `indicators.getMacd` | `coinranking.api.indicators.getMacd` | `read` | Get Coin MACD from Coinranking. |
| `indicators.getMovingAverages` | `coinranking.api.indicators.getMovingAverages` | `read` | Get Coin Moving Averages. |
| `indicators.getRsi` | `coinranking.api.indicators.getRsi` | `read` | Get Coin RSI from Coinranking. |
| `indicators.getSupertrend` | `coinranking.api.indicators.getSupertrend` | `read` | Get Coin Supertrend from Coinranking. |
| `mappings.findCoin` | `coinranking.api.mappings.findCoin` | `read` | Get Coin by External Provider ID. |
| `markets.get` | `coinranking.api.markets.get` | `read` | Get Market Details from Coinranking. |
| `markets.list` | `coinranking.api.markets.list` | `read` | Get Markets from Coinranking. |
| `search.suggest` | `coinranking.api.search.suggest` | `read` | Get Search Suggestions. |
| `stats.get` | `coinranking.api.stats.get` | `read` | Get Global Stats from Coinranking. |
| `stats.getForCoins` | `coinranking.api.stats.getForCoins` | `read` | Get Stats for Selection of Coins. |
| `stats.listBitcoinDominanceHistory` | `coinranking.api.stats.listBitcoinDominanceHistory` | `read` | Get Bitcoin Dominance History. |
| `stats.listGlobalMarketCaps` | `coinranking.api.stats.listGlobalMarketCaps` | `read` | Get Global Market Cap History. |
| `stats.listGlobalTradingVolumes` | `coinranking.api.stats.listGlobalTradingVolumes` | `read` | Get Global Trading Volume History. |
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
