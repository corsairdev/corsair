# Tradier for Corsair

Trade US stocks, ETFs and options in a Tradier brokerage account: check and place orders, watch positions, balances and gains, and read quotes, option chains and price history.

## Connect

People sign in with Tradier through your own app. Tradier gives apps only to partners: write to sales@tradier.com, then register the redirect URL and copy the client ID and client secret from the partner portal. Corsair stores each sign-in, so `createCorsair` also needs a `database` and a `kek`, and each person connects before the first call: see the [quick start](https://docs.corsair.dev/quick-start) and the [OAuth guide](https://docs.corsair.dev/concepts/oauth-process).

Install `@corsair-dev/tradier` next to `corsair`. Keep credentials on your server.

```ts
import { createCorsair } from 'corsair';
import { tradier } from '@corsair-dev/tradier';

const corsair = createCorsair({
  // database and kek: see the quick start
  plugins: [
    tradier({
      authType: 'oauth_2',
    }),
  ],
});

const result = await corsair.tradier.api.orders.previewEquity({"account_id": "VA000001", "symbol": "AAPL", "side": "buy", "quantity": 1, "type": "limit", "duration": "day", "price": 129.5});
```

## Good to know

Every order here is real and uses real money. The sign-in works only for live accounts, so there is no paper trading. Each place operation has a preview operation that checks the same order and gives its cost without placing it.

An answer with an order ID means that Tradier received the order. It can still be rejected, so read `orders.get` afterwards. After a lost answer look in `orders.list` before you try again: nothing in Tradier's reference stops the same order from going in twice. A `tag` of your own helps to find it.

Tradier gives market data to its customers for trading at Tradier. It does not allow other uses, such as showing it to other people or research without trading.

An access token lasts 24 hours. Only partners that Tradier approved for it get a refresh token. Without one, people sign in again each day. Limits are 120 calls a minute, and 60 for orders.

[Tradier API reference](https://docs.tradier.com/brokerage-api/overview)
