# @corsair-dev/tiingo

Tiingo prices, company and fund fundamentals, financial news, and corporate actions (40 operations).

## Install

```bash
pnpm add @corsair-dev/tiingo
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.test` | `tiingo.api.account.test` | `read` | Test the account token. |
| `boats.getPrices` | `tiingo.api.boats.getPrices` | `read` | Get historical BOATS overnight intraday bars. |
| `boats.getQuote` | `tiingo.api.boats.getQuote` | `read` | Get the latest BOATS overnight stock quote. |
| `boats.listQuotes` | `tiingo.api.boats.listQuotes` | `read` | List BOATS overnight stock quotes. |
| `crypto.getPrices` | `tiingo.api.crypto.getPrices` | `read` | Get recent or historical cryptocurrency prices. |
| `crypto.listTickers` | `tiingo.api.crypto.listTickers` | `read` | List cryptocurrency pair metadata. |
| `cryptoYield.getMetrics` | `tiingo.api.cryptoYield.getMetrics` | `read` | Read historical lending pool metrics. |
| `cryptoYield.getTicks` | `tiingo.api.cryptoYield.getTicks` | `read` | Read the latest lending pool metrics. |
| `cryptoYield.listPlatforms` | `tiingo.api.cryptoYield.listPlatforms` | `read` | List supported cryptocurrency lending platforms. |
| `cryptoYield.listPools` | `tiingo.api.cryptoYield.listPools` | `read` | List supported cryptocurrency lending pools. |
| `daily.getPrices` | `tiingo.api.daily.getPrices` | `read` | Get current or historical end-of-day prices. |
| `daily.getTicker` | `tiingo.api.daily.getTicker` | `read` | Get end-of-day ticker metadata. |
| `distributions.getHistory` | `tiingo.api.distributions.getHistory` | `read` | Read a ticker’s distribution history. |
| `distributions.getYield` | `tiingo.api.distributions.getYield` | `read` | Read the trailing dividend yield. |
| `distributions.list` | `tiingo.api.distributions.list` | `read` | List distributions across tickers by ex-date. |
| `equity.getPrices` | `tiingo.api.equity.getPrices` | `read` | Get historical 24x5 equity intraday bars. |
| `equity.getQuote` | `tiingo.api.equity.getQuote` | `read` | Get the latest 24x5 equity stock quote. |
| `equity.listQuotes` | `tiingo.api.equity.listQuotes` | `read` | List 24x5 equity stock quotes. |
| `forex.getPrices` | `tiingo.api.forex.getPrices` | `read` | Read historical prices for a currency pair. |
| `forex.getQuote` | `tiingo.api.forex.getQuote` | `read` | Read the latest quote for one currency pair. |
| `forex.listQuotes` | `tiingo.api.forex.listQuotes` | `read` | Read quotes for multiple currency pairs. |
| `fundamentals.getDaily` | `tiingo.api.fundamentals.getDaily` | `read` | Read historical daily fundamental metrics. |
| `fundamentals.getStatements` | `tiingo.api.fundamentals.getStatements` | `read` | Read historical financial statements. |
| `fundamentals.listDefinitions` | `tiingo.api.fundamentals.listDefinitions` | `read` | List available fundamental metrics. |
| `fundamentals.listMetadata` | `tiingo.api.fundamentals.listMetadata` | `read` | List tickers covered by the fundamentals feed. |
| `funds.getMetadata` | `tiingo.api.funds.getMetadata` | `read` | Get current fund fee and share class metadata. |
| `funds.getMetrics` | `tiingo.api.funds.getMetrics` | `read` | Read historical fund fee metrics. |
| `iex.getPrices` | `tiingo.api.iex.getPrices` | `read` | Get historical IEX intraday bars. |
| `iex.getQuote` | `tiingo.api.iex.getQuote` | `read` | Get the latest IEX stock quote. |
| `iex.listQuotes` | `tiingo.api.iex.listQuotes` | `read` | List IEX stock quotes. |
| `news.list` | `tiingo.api.news.list` | `read` | List financial news articles. |
| `smallExchange.getDaily` | `tiingo.api.smallExchange.getDaily` | `read` | Read official Small Exchange end-of-day prices. |
| `smallExchange.getIntraday` | `tiingo.api.smallExchange.getIntraday` | `read` | Read Small Exchange historical intraday bars. |
| `smallExchange.getQuote` | `tiingo.api.smallExchange.getQuote` | `read` | Read a Small Exchange futures quote. |
| `smallExchange.listContracts` | `tiingo.api.smallExchange.listContracts` | `read` | List Small Exchange futures contracts. |
| `smallExchange.listQuotes` | `tiingo.api.smallExchange.listQuotes` | `read` | Read Small Exchange futures quotes. |
| `splits.getHistory` | `tiingo.api.splits.getHistory` | `read` | Read a ticker’s split history. |
| `splits.list` | `tiingo.api.splits.list` | `read` | List share splits across tickers by ex-date. |
| `symbols.search` | `tiingo.api.symbols.search` | `read` | Search assets by ticker or name. |
| `symbols.searchByPath` | `tiingo.api.symbols.searchByPath` | `read` | Search assets using a path query. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/tiingo

## License

Apache-2.0
