# @corsair-dev/mailmanapi

Mail one letter or postcard by USPS with MailmanAPI - get the exact price, make a draft that a person checks, approves and pays for on a private page, then follow tracking, delivery and the signed return receipt.

## Install

```bash
pnpm add @corsair-dev/mailmanapi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `mail.create` | `mailmanapi.api.mail.create` | `write` | Make a free draft of a letter or postcard for USPS, with its exact price and a private approval_url. Nothing prints until the person opens approval_url, approves and pays, so hand them that link exactly as it is. With notify_email, MailmanAPI also emails that link to the address you give |
| `mail.get` | `mailmanapi.api.mail.get` | `read` | Read where a letter or postcard is now: draft, paid, printed, mailed or delivered, with the USPS tracking number and the signed return receipt once there is one |
| `quotes.create` | `mailmanapi.api.quotes.create` | `read` | Get the exact price of a letter or postcard, split into USPS postage and printing. Makes no draft and charges nothing |

## Auth

Prices and drafts work without credentials. With a MailmanAPI key you can also read each letter by its ID, and test letters are free.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailmanapi

## License

Apache-2.0
