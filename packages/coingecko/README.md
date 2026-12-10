# @corsair-dev/coingecko

Read prices, market charts, exchanges, NFT collections, and onchain pool data from the CoinGecko Demo API.

## Install

```bash
pnpm add @corsair-dev/coingecko
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `categories.list` | `coingecko.api.categories.list` | `read` | Query all the supported coins categories on CoinGecko. |
| `categories.markets` | `coingecko.api.categories.markets` | `read` | Query all the coins categories with market data (market cap, volume, etc.) on CoinGecko. |
| `coins.get` | `coingecko.api.coins.get` | `read` | Query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on a particular coin ID. |
| `coins.history` | `coingecko.api.coins.history` | `read` | Query the historical data (price, market cap, 24hrs volume, etc.) at a given date for a coin based on a particular coin ID. |
| `coins.list` | `coingecko.api.coins.list` | `read` | Query all the supported coins on CoinGecko with coin ID, name and symbol. |
| `coins.marketChart` | `coingecko.api.coins.marketChart` | `read` | Get the historical chart data of a coin including time in UNIX, price, market cap and 24hrs volume based on particular coin ID. |
| `coins.marketChartRange` | `coingecko.api.coins.marketChartRange` | `read` | Get the historical chart data of a coin within certain time range in UNIX along with price, market cap and 24hrs volume based on particular coin ID. |
| `coins.markets` | `coingecko.api.coins.markets` | `read` | Query all the supported coins with price, market cap, volume and market related data. |
| `coins.ohlc` | `coingecko.api.coins.ohlc` | `read` | Get the OHLC chart (Open, High, Low, Close) of a coin based on particular coin ID. |
| `coins.tickers` | `coingecko.api.coins.tickers` | `read` | Query the coin tickers on both centralized exchange (CEX) and decentralized exchange (DEX) based on a particular coin ID. |
| `contracts.get` | `coingecko.api.contracts.get` | `read` | Query all the metadata (image, websites, socials, description, contract address, etc.) and market data (price, ATH, exchange tickers, etc.) of a coin based on an asset platform and a particular token contract address. |
| `contracts.marketChart` | `coingecko.api.contracts.marketChart` | `read` | Get the historical chart data including time in UNIX, price, market cap and 24hrs volume based on asset platform and particular token contract address. |
| `contracts.marketChartRange` | `coingecko.api.contracts.marketChartRange` | `read` | Get the historical chart data within certain time range in UNIX along with price, market cap and 24hrs volume based on asset platform and particular token contract address. |
| `derivatives.exchangeIds` | `coingecko.api.derivatives.exchangeIds` | `read` | Query all the supported derivatives exchanges with ID and name on CoinGecko. |
| `derivatives.exchanges` | `coingecko.api.derivatives.exchanges` | `read` | Query all the derivatives exchanges with related data (ID, name, open interest, ...) on CoinGecko. |
| `derivatives.getExchange` | `coingecko.api.derivatives.getExchange` | `read` | Query the derivatives exchange's related data (name, open interest, trade volume, ...) based on the exchange's ID. |
| `derivatives.tickers` | `coingecko.api.derivatives.tickers` | `read` | Query all the tickers from derivatives exchanges on CoinGecko. |
| `derivatives.underlyings` | `coingecko.api.derivatives.underlyings` | `read` | Query all the supported derivatives underlying assets with ID, name, symbol and underlying type. |
| `exchanges.get` | `coingecko.api.exchanges.get` | `read` | Query exchange's data (name, year established, country, etc.), exchange volume in BTC and top 100 tickers based on exchange's ID. |
| `exchanges.ids` | `coingecko.api.exchanges.ids` | `read` | Query all the supported exchanges with ID and name. |
| `exchanges.list` | `coingecko.api.exchanges.list` | `read` | Query all the supported exchanges with exchanges' data (ID, name, country, etc.) that have active trading volumes on CoinGecko. |
| `exchanges.tickers` | `coingecko.api.exchanges.tickers` | `read` | Query exchange's tickers based on exchange's ID. |
| `exchanges.volumeChart` | `coingecko.api.exchanges.volumeChart` | `read` | Query the historical volume chart data with time in UNIX and trading volume data in BTC based on exchange's ID. |
| `markets.defi` | `coingecko.api.markets.defi` | `read` | Query top 100 cryptocurrency global decentralized finance (DeFi) data including DeFi market cap, trading volume. |
| `markets.exchangeRates` | `coingecko.api.markets.exchangeRates` | `read` | Query BTC exchange rates with other currencies. |
| `markets.global` | `coingecko.api.markets.global` | `read` | Query cryptocurrency global data including active cryptocurrencies, markets, total crypto market cap and etc. |
| `nfts.byContract` | `coingecko.api.nfts.byContract` | `read` | Query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection contract address and respective asset platform. |
| `nfts.get` | `coingecko.api.nfts.get` | `read` | Query all the NFT data (name, floor price, 24hr volume, ...) based on the NFT collection ID. |
| `nfts.list` | `coingecko.api.nfts.list` | `read` | Query all supported NFTs with ID, contract address, name, asset platform ID and symbol on CoinGecko. |
| `onchain.dexes` | `coingecko.api.onchain.dexes` | `read` | Query all the supported decentralized exchanges (DEXs) based on the provided network on GeckoTerminal. |
| `onchain.getPool` | `coingecko.api.onchain.getPool` | `read` | Query the specific pool based on the provided network and pool address. |
| `onchain.getPools` | `coingecko.api.onchain.getPools` | `read` | Query multiple pools based on the provided network and pool addresses. |
| `onchain.getToken` | `coingecko.api.onchain.getToken` | `read` | Query specific token data based on the provided token contract address on a network. |
| `onchain.getTokens` | `coingecko.api.onchain.getTokens` | `read` | Query multiple tokens data based on the provided token contract addresses on a network. |
| `onchain.networks` | `coingecko.api.onchain.networks` | `read` | Retrieve a list of all supported networks on GeckoTerminal. |
| `onchain.newNetworkPools` | `coingecko.api.onchain.newNetworkPools` | `read` | Query all the latest pools based on the provided network. |
| `onchain.newPools` | `coingecko.api.onchain.newPools` | `read` | Query all the latest pools across all networks on GeckoTerminal. |
| `onchain.ohlcv` | `coingecko.api.onchain.ohlcv` | `read` | Get the OHLCV chart (Open, High, Low, Close, Volume) of a pool based on the provided pool address on a network. |
| `onchain.poolTokenInfo` | `coingecko.api.onchain.poolTokenInfo` | `read` | Query pool metadata (base and quote token details, image, socials, websites, description, contract address, etc.) based on a provided pool contract address on a network. |
| `onchain.recentTokenUpdates` | `coingecko.api.onchain.recentTokenUpdates` | `read` | Query 100 most recently updated tokens info of a specific network or across all networks on GeckoTerminal. |
| `onchain.searchPools` | `coingecko.api.onchain.searchPools` | `read` | Search for pools across all networks by pool address, token name, token symbol, or token contract address. |
| `onchain.tokenInfo` | `coingecko.api.onchain.tokenInfo` | `read` | Query token metadata (name, symbol, CoinGecko ID, image, socials, websites, description, etc.) based on a provided token contract address on a network. |
| `onchain.tokenPools` | `coingecko.api.onchain.tokenPools` | `read` | Query top pools based on the provided token contract address on a network. |
| `onchain.tokenPrices` | `coingecko.api.onchain.tokenPrices` | `read` | Get token price based on the provided token contract address on a network. |
| `onchain.topDexPools` | `coingecko.api.onchain.topDexPools` | `read` | Query all the top pools based on the provided network and decentralized exchange (DEX). |
| `onchain.topNetworkPools` | `coingecko.api.onchain.topNetworkPools` | `read` | Query all the top pools based on the provided network. |
| `onchain.trades` | `coingecko.api.onchain.trades` | `read` | Query the trades based on the provided pool address. |
| `onchain.trendingNetworkPools` | `coingecko.api.onchain.trendingNetworkPools` | `read` | Query the trending pools based on the provided network. |
| `onchain.trendingPools` | `coingecko.api.onchain.trendingPools` | `read` | Query all the trending pools across all networks on GeckoTerminal. |
| `platforms.list` | `coingecko.api.platforms.list` | `read` | Query all the supported asset platforms (blockchain networks) on CoinGecko. |
| `platforms.tokenList` | `coingecko.api.platforms.tokenList` | `read` | Get full list of tokens of a blockchain network (asset platform) that is supported by Ethereum token list standard. |
| `prices.currencies` | `coingecko.api.prices.currencies` | `read` | Query all the supported currencies on CoinGecko. |
| `prices.simple` | `coingecko.api.prices.simple` | `read` | Query the prices of one or more coins by using their unique Coin API IDs, symbols, or names. |
| `prices.tokens` | `coingecko.api.prices.tokens` | `read` | Query one or more token prices by using their token contract addresses. |
| `realWorldAssets.get` | `coingecko.api.realWorldAssets.get` | `read` | Query all the metadata, market data and tokens of a RWA based on a particular RWA ID. |
| `realWorldAssets.getIssuer` | `coingecko.api.realWorldAssets.getIssuer` | `read` | Query the market data (market cap, volume, etc.) and tokens of an issuer based on a particular issuer ID. |
| `realWorldAssets.issuers` | `coingecko.api.realWorldAssets.issuers` | `read` | Query all the supported RWA issuers on CoinGecko. |
| `realWorldAssets.list` | `coingecko.api.realWorldAssets.list` | `read` | Query all the supported real world assets (RWAs) on CoinGecko with RWA ID, name and symbol. |
| `realWorldAssets.markets` | `coingecko.api.realWorldAssets.markets` | `read` | Query all the supported RWAs with price, market cap, volume and market related data. |
| `search.all` | `coingecko.api.search.all` | `read` | Search for coins, categories and markets listed on CoinGecko. |
| `search.trending` | `coingecko.api.search.trending` | `read` | Query trending search coins, NFTs and categories on CoinGecko in the last 24 hours. |
| `server.ping` | `coingecko.api.server.ping` | `read` | Check whether the CoinGecko API is responding. |
| `treasury.entities` | `coingecko.api.treasury.entities` | `read` | Query all the supported entities on CoinGecko with entity ID, name, symbol, country, and FIGI. |
| `treasury.get` | `coingecko.api.treasury.get` | `read` | Query public companies' and governments' cryptocurrency holdings by entity ID. |
| `treasury.holders` | `coingecko.api.treasury.holders` | `read` | Query public companies' and governments' cryptocurrency holdings by coin ID. |
| `treasury.holdingChart` | `coingecko.api.treasury.holdingChart` | `read` | Query historical cryptocurrency holdings chart of public companies and governments by entity ID and coin ID. |
| `treasury.transactions` | `coingecko.api.treasury.transactions` | `read` | Query public companies' and governments' cryptocurrency transaction history by entity ID. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/coingecko

## License

Apache-2.0
