# @corsair-dev/seventeentrack

Track parcels and air waybills, register shipments, check remaining quota and verify signed updates from 17TRACK.

## Install

```bash
pnpm add @corsair-dev/seventeentrack
```

## Connect your shipping account

Use your own plan on your server for internal shipping operations. Copy the security key from [17TRACK Settings](https://api.17track.net/admin/settings) into the API key field. The same key verifies webhook signatures. Set the HTTPS receiver URL in Settings. The [license](https://www.17track.net/en/about/licensing) restricts resale and hosting for others.

Use `account.getQuota` to check credits. Register up to 40 parcels at a time and inspect both `data.accepted` and `data.rejected` before resubmitting anything. A registration or carrier change costs a credit. Real-time lookups use one credit for standard results and ten for instant results. Use `tracking.get` for saved history. Keep the carrier with the number to select one registration. For numbered pages, increment `page_no` through `page.page_total`.

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getQuota` | `seventeentrack.api.account.getQuota` | `read` | Check remaining credits, daily usage and free email allowance. |
| `airCargo.delete` | `seventeentrack.api.airCargo.delete` | `destructive` | Delete registered air waybills and their tracking history. |
| `airCargo.get` | `seventeentrack.api.airCargo.get` | `read` | Get saved flight, shipment and terminal history by air waybill number. |
| `airCargo.list` | `seventeentrack.api.airCargo.list` | `read` | List tracked air waybills in pages of 40 by airline, status and UTC dates. |
| `airCargo.push` | `seventeentrack.api.airCargo.push` | `destructive` | Send selected air waybill updates to the dashboard webhook. |
| `airCargo.register` | `seventeentrack.api.airCargo.register` | `destructive` | Start automatic tracking for up to 40 air waybills using your air cargo allowance. |
| `airCargo.restart` | `seventeentrack.api.airCargo.restart` | `destructive` | Restart automatic tracking for stopped air waybills once. |
| `airCargo.stop` | `seventeentrack.api.airCargo.stop` | `destructive` | Stop automatic air waybill tracking. Only one restart is available. |
| `tracking.changeCarrier` | `seventeentrack.api.tracking.changeCarrier` | `destructive` | Reassign a carrier. Each successful change costs one credit. A number permits five changes. |
| `tracking.delete` | `seventeentrack.api.tracking.delete` | `destructive` | Delete parcel records. Registering again costs another credit. Without a carrier, the change applies to every matching registration. |
| `tracking.edit` | `seventeentrack.api.tracking.edit` | `write` | Edit supplementary fields, tags and remarks without changing translation settings. |
| `tracking.get` | `seventeentrack.api.tracking.get` | `read` | Get stored carrier history and status for up to 40 registered parcels. |
| `tracking.getRealTime` | `seventeentrack.api.tracking.getRealTime` | `destructive` | Query one parcel. Standard costs one credit, instant costs ten and starts a carrier fetch. Changes can trigger webhooks. |
| `tracking.list` | `seventeentrack.api.tracking.list` | `read` | List registered parcels in pages of 40. Filter by up to 200 comma-separated numbers, status or UTC dates. |
| `tracking.push` | `seventeentrack.api.tracking.push` | `destructive` | Send tracking updates to the configured webhook. Without a carrier, the change applies to every matching registration. |
| `tracking.register` | `seventeentrack.api.tracking.register` | `destructive` | Start tracking up to 40 parcels. Each registration costs one credit, optional translation can cost one more and email can notify the recipient. |
| `tracking.restart` | `seventeentrack.api.tracking.restart` | `destructive` | Restart stopped tracking using the single permitted restart. Without a carrier, the change applies to every matching registration. |
| `tracking.stop` | `seventeentrack.api.tracking.stop` | `destructive` | Stop automated tracking. Restart is limited to once per number. Without a carrier, the change applies to every matching registration. |
| `tracking.updateTranslation` | `seventeentrack.api.tracking.updateTranslation` | `destructive` | Change language or translation settings. Third-party translation can consume an extra credit per number and language. |

## Auth

Copy your API Security Key from the 17TRACK dashboard under Settings.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/seventeentrack

## License

Apache-2.0
