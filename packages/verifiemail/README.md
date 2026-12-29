# @corsair-dev/verifiemail

Validate single addresses and bulk email lists with verifi.email.

## Install

```bash
pnpm add @corsair-dev/verifiemail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `email.verify` | `verifiemail.api.email.verify` | `read` | Validate one address against the account quota |
| `email.verifyBulk` | `verifiemail.api.email.verifyBulk` | `destructive` | Validate multiple candidates and spend quota for the batch |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/verifiemail

## License

Apache-2.0
