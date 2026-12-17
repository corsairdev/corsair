# @corsair-dev/easypost

Compare EasyPost rates, buy and refund postage, insure shipments, schedule pickups and track parcels.

## Install

```bash
pnpm add @corsair-dev/easypost
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `addresses.create` | `easypost.api.addresses.create` | `write` | Create addresses |
| `addresses.createAndVerify` | `easypost.api.addresses.createAndVerify` | `destructive` | Create and verify addresses |
| `addresses.get` | `easypost.api.addresses.get` | `read` | Get addresses |
| `addresses.list` | `easypost.api.addresses.list` | `read` | List addresses |
| `addresses.verify` | `easypost.api.addresses.verify` | `read` | Verify addresses |
| `batches.addShipments` | `easypost.api.batches.addShipments` | `destructive` | Add shipments batches |
| `batches.buy` | `easypost.api.batches.buy` | `destructive` | Buy batches |
| `batches.create` | `easypost.api.batches.create` | `destructive` | Create batches |
| `batches.createLabel` | `easypost.api.batches.createLabel` | `destructive` | Createlabel batches |
| `batches.get` | `easypost.api.batches.get` | `read` | Get batches |
| `batches.list` | `easypost.api.batches.list` | `read` | List batches |
| `batches.removeShipments` | `easypost.api.batches.removeShipments` | `destructive` | Remove shipments batches |
| `batches.scanForm` | `easypost.api.batches.scanForm` | `destructive` | Scan form batches |
| `carrierTypes.list` | `easypost.api.carrierTypes.list` | `read` | List carrier types |
| `claims.cancel` | `easypost.api.claims.cancel` | `destructive` | Cancel claims |
| `claims.create` | `easypost.api.claims.create` | `destructive` | Create claims |
| `claims.get` | `easypost.api.claims.get` | `read` | Get claims |
| `claims.list` | `easypost.api.claims.list` | `read` | List claims |
| `customsInfos.create` | `easypost.api.customsInfos.create` | `write` | Create customs infos |
| `customsInfos.get` | `easypost.api.customsInfos.get` | `read` | Get customs infos |
| `customsItems.create` | `easypost.api.customsItems.create` | `write` | Create customs items |
| `customsItems.get` | `easypost.api.customsItems.get` | `read` | Get customs items |
| `endShippers.create` | `easypost.api.endShippers.create` | `write` | Create end shippers |
| `endShippers.get` | `easypost.api.endShippers.get` | `read` | Get end shippers |
| `endShippers.list` | `easypost.api.endShippers.list` | `read` | List end shippers |
| `endShippers.update` | `easypost.api.endShippers.update` | `write` | Update end shippers |
| `events.get` | `easypost.api.events.get` | `read` | Get events |
| `events.list` | `easypost.api.events.list` | `read` | List events |
| `insurances.create` | `easypost.api.insurances.create` | `destructive` | Create insurances |
| `insurances.get` | `easypost.api.insurances.get` | `read` | Get insurances |
| `insurances.list` | `easypost.api.insurances.list` | `read` | List insurances |
| `insurances.refund` | `easypost.api.insurances.refund` | `destructive` | Refund insurances |
| `luma.promise` | `easypost.api.luma.promise` | `destructive` | Promise luma |
| `metadata.carriers` | `easypost.api.metadata.carriers` | `read` | Carriers metadata |
| `orders.buy` | `easypost.api.orders.buy` | `destructive` | Buy orders |
| `orders.create` | `easypost.api.orders.create` | `destructive` | Create orders |
| `orders.get` | `easypost.api.orders.get` | `read` | Get orders |
| `orders.rates` | `easypost.api.orders.rates` | `read` | Rates orders |
| `parcels.create` | `easypost.api.parcels.create` | `write` | Create parcels |
| `parcels.get` | `easypost.api.parcels.get` | `read` | Get parcels |
| `pickups.buy` | `easypost.api.pickups.buy` | `destructive` | Buy pickups |
| `pickups.cancel` | `easypost.api.pickups.cancel` | `destructive` | Cancel pickups |
| `pickups.create` | `easypost.api.pickups.create` | `destructive` | Create pickups |
| `pickups.get` | `easypost.api.pickups.get` | `read` | Get pickups |
| `pickups.list` | `easypost.api.pickups.list` | `read` | List pickups |
| `rates.get` | `easypost.api.rates.get` | `read` | Get rates |
| `refunds.create` | `easypost.api.refunds.create` | `destructive` | Create refunds |
| `refunds.get` | `easypost.api.refunds.get` | `read` | Get refunds |
| `refunds.list` | `easypost.api.refunds.list` | `read` | List refunds |
| `reports.create` | `easypost.api.reports.create` | `destructive` | Create reports |
| `reports.get` | `easypost.api.reports.get` | `read` | Get reports |
| `reports.list` | `easypost.api.reports.list` | `read` | List reports |
| `scanForms.create` | `easypost.api.scanForms.create` | `destructive` | Create scan forms |
| `scanForms.get` | `easypost.api.scanForms.get` | `read` | Get scan forms |
| `scanForms.list` | `easypost.api.scanForms.list` | `read` | List scan forms |
| `shipments.buy` | `easypost.api.shipments.buy` | `destructive` | Buy shipments |
| `shipments.buyWithLuma` | `easypost.api.shipments.buyWithLuma` | `destructive` | Buywithluma shipments |
| `shipments.create` | `easypost.api.shipments.create` | `destructive` | Create shipments |
| `shipments.createWithLuma` | `easypost.api.shipments.createWithLuma` | `destructive` | Createwithluma shipments |
| `shipments.deliveryDate` | `easypost.api.shipments.deliveryDate` | `read` | Delivery date shipments |
| `shipments.forms` | `easypost.api.shipments.forms` | `destructive` | Forms shipments |
| `shipments.get` | `easypost.api.shipments.get` | `read` | Get shipments |
| `shipments.insure` | `easypost.api.shipments.insure` | `destructive` | Insure shipments |
| `shipments.label` | `easypost.api.shipments.label` | `read` | Label shipments |
| `shipments.list` | `easypost.api.shipments.list` | `read` | List shipments |
| `shipments.precisionShipping` | `easypost.api.shipments.precisionShipping` | `read` | Precision shipping shipments |
| `shipments.refund` | `easypost.api.shipments.refund` | `destructive` | Refund shipments |
| `shipments.rerate` | `easypost.api.shipments.rerate` | `destructive` | Rerate shipments |
| `shipments.smartrate` | `easypost.api.shipments.smartrate` | `read` | Smartrate shipments |
| `smartrate.deliverBy` | `easypost.api.smartrate.deliverBy` | `destructive` | Deliver by smartrate |
| `smartrate.deliverOn` | `easypost.api.smartrate.deliverOn` | `destructive` | Deliver on smartrate |
| `trackers.batch` | `easypost.api.trackers.batch` | `read` | Batch trackers |
| `trackers.create` | `easypost.api.trackers.create` | `destructive` | Create trackers |
| `trackers.delete` | `easypost.api.trackers.delete` | `destructive` | Delete trackers |
| `trackers.get` | `easypost.api.trackers.get` | `read` | Get trackers |
| `trackers.list` | `easypost.api.trackers.list` | `read` | List trackers |
| `webhooks.create` | `easypost.api.webhooks.create` | `destructive` | Create webhooks |
| `webhooks.delete` | `easypost.api.webhooks.delete` | `destructive` | Delete webhooks |
| `webhooks.get` | `easypost.api.webhooks.get` | `read` | Get webhooks |
| `webhooks.list` | `easypost.api.webhooks.list` | `read` | List webhooks |
| `webhooks.update` | `easypost.api.webhooks.update` | `destructive` | Re-enable a webhook or update its secret and custom headers |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/easypost

## License

Apache-2.0
