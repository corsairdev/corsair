# @corsair-dev/googleadsense

Read publisher accounts, payments, policy issues, and reports, and manage AdSense ad units and custom channels.

## Install

```bash
pnpm add @corsair-dev/googleadsense
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `googleadsense.api.accounts.get` | `read` | Gets information about the selected AdSense account. |
| `accounts.getAdBlockingRecoveryTag` | `googleadsense.api.accounts.getAdBlockingRecoveryTag` | `read` | Gets the ad blocking recovery tag of an account. |
| `accounts.list` | `googleadsense.api.accounts.list` | `read` | Lists all accounts available to this user. |
| `accounts.listChildAccounts` | `googleadsense.api.accounts.listChildAccounts` | `read` | Lists all accounts directly managed by the given AdSense account. |
| `adClients.get` | `googleadsense.api.adClients.get` | `read` | Gets the ad client from the given resource name. |
| `adClients.getAdCode` | `googleadsense.api.adClients.getAdCode` | `read` | Gets the AdSense code for a given ad client. This returns what was previously known as the 'auto ad code'. This is only supported for ad clients with a product_code of AFC. For more information, see [About the AdSense code](https://support.google.com/adsense/answer/9274634). |
| `adClients.list` | `googleadsense.api.adClients.list` | `read` | Lists all the ad clients available in an account. |
| `adUnits.create` | `googleadsense.api.adUnits.create` | `write` | Creates an ad unit. This method can be called only by a restricted set of projects, which are usually owned by [AdSense for Platforms](https://developers.google.com/adsense/platforms/) publishers. Contact your account manager if you need to use this method. Note that ad units can only be created for ad clients with an "AFC" product code. For more info see the [AdClient resource](/adsense/management/reference/rest/v2/accounts.adclients). For now, this method can only be used to create `DISPLAY` ad units. See: https://support.google.com/adsense/answer/9183566 |
| `adUnits.get` | `googleadsense.api.adUnits.get` | `read` | Gets an ad unit from a specified account and ad client. |
| `adUnits.getAdCode` | `googleadsense.api.adUnits.getAdCode` | `read` | Gets the ad unit code for a given ad unit. For more information, see [About the AdSense code](https://support.google.com/adsense/answer/9274634) and [Where to place the ad code in your HTML](https://support.google.com/adsense/answer/9190028). |
| `adUnits.list` | `googleadsense.api.adUnits.list` | `read` | Lists all ad units under a specified account and ad client. |
| `adUnits.listLinkedCustomChannels` | `googleadsense.api.adUnits.listLinkedCustomChannels` | `read` | Lists all the custom channels available for an ad unit. |
| `adUnits.patch` | `googleadsense.api.adUnits.patch` | `write` | Updates an ad unit. This method can be called only by a restricted set of projects, which are usually owned by [AdSense for Platforms](https://developers.google.com/adsense/platforms/) publishers. Contact your account manager if you need to use this method. For now, this method can only be used to update `DISPLAY` ad units. See: https://support.google.com/adsense/answer/9183566 |
| `alerts.list` | `googleadsense.api.alerts.list` | `read` | Lists all the alerts available in an account. |
| `customChannels.create` | `googleadsense.api.customChannels.create` | `write` | Creates a custom channel. This method can be called only by a restricted set of projects, which are usually owned by [AdSense for Platforms](https://developers.google.com/adsense/platforms/) publishers. Contact your account manager if you need to use this method. |
| `customChannels.delete` | `googleadsense.api.customChannels.delete` | `destructive` | Deletes a custom channel. This method can be called only by a restricted set of projects, which are usually owned by [AdSense for Platforms](https://developers.google.com/adsense/platforms/) publishers. Contact your account manager if you need to use this method. |
| `customChannels.get` | `googleadsense.api.customChannels.get` | `read` | Gets information about the selected custom channel. |
| `customChannels.list` | `googleadsense.api.customChannels.list` | `read` | Lists all the custom channels available in an ad client. |
| `customChannels.listLinkedAdUnits` | `googleadsense.api.customChannels.listLinkedAdUnits` | `read` | Lists all the ad units available for a custom channel. |
| `customChannels.patch` | `googleadsense.api.customChannels.patch` | `write` | Updates a custom channel. This method can be called only by a restricted set of projects, which are usually owned by [AdSense for Platforms](https://developers.google.com/adsense/platforms/) publishers. Contact your account manager if you need to use this method. |
| `payments.list` | `googleadsense.api.payments.list` | `read` | Lists all the payments available for an account. |
| `policyIssues.get` | `googleadsense.api.policyIssues.get` | `read` | Gets information about the selected policy issue. |
| `policyIssues.list` | `googleadsense.api.policyIssues.list` | `read` | Lists all the policy issues where the specified account is involved, both directly and through any AFP child accounts. |
| `reports.generate` | `googleadsense.api.reports.generate` | `read` | Generates an ad hoc report. |
| `reports.generateCsv` | `googleadsense.api.reports.generateCsv` | `read` | Generates a csv formatted ad hoc report. |
| `reports.getSaved` | `googleadsense.api.reports.getSaved` | `read` | Gets the saved report from the given resource name. |
| `savedReports.generate` | `googleadsense.api.savedReports.generate` | `read` | Generates a saved report. |
| `savedReports.generateCsv` | `googleadsense.api.savedReports.generateCsv` | `read` | Generates a csv formatted saved report. |
| `savedReports.list` | `googleadsense.api.savedReports.list` | `read` | Lists saved reports. |
| `sites.get` | `googleadsense.api.sites.get` | `read` | Gets information about the selected site. |
| `sites.list` | `googleadsense.api.sites.list` | `read` | Lists all the sites available in an account. |
| `urlChannels.get` | `googleadsense.api.urlChannels.get` | `read` | Gets information about the selected url channel. |
| `urlChannels.list` | `googleadsense.api.urlChannels.list` | `read` | Lists active url channels. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/googleadsense

## License

Apache-2.0
