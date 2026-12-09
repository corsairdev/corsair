# @corsair-dev/dungeonfighteronline

Corsair integration for the official Neople Dungeon Fighter Online APIs. It provides read-only character, item, class, skill, auction, and avatar-market lookups with strict request validation and provider response preservation.

## Install

```bash
pnpm add @corsair-dev/dungeonfighteronline
```

## Authentication and regions

Register an application with the relevant official developer portal and connect its Neople API key to Corsair. The client sends the key in the `apikey` request header; it is never added to the URL.

- `region: 'global'` (default) uses `https://api.dfoneople.com` and the DFO Global API catalog.
- `region: 'korea'` uses `https://api.neople.co.kr` and the Korean Neople API catalog. Use a key issued by that portal for this region. Korean-only routes reject calls unless this option is enabled.
- The Global API reference specifies `api.neople.co.kr` for `skills.multi`; that operation uses its documented host even in Global mode.

```ts
import { dungeonfighteronline } from '@corsair-dev/dungeonfighteronline';

const dfo = dungeonfighteronline();
const dnfKorea = dungeonfighteronline({ region: 'korea' });
```

## Operations

All operations are `GET` and have risk level `read`.

### DFO Global API

Source: [Official DFO Global API Docs](https://www.dfoneople.com/developers/contents/apiDocs).

| Corsair operation | Method and path |
| --- | --- |
| `servers.get` | `GET /df/servers` |
| `characters.search` | `GET /df/servers/:serverId/characters` |
| `characters.get` | `GET /df/servers/:serverId/characters/:characterId` |
| `characters.status` | `GET /df/servers/:serverId/characters/:characterId/status` |
| `characters.equipment` | `GET /df/servers/:serverId/characters/:characterId/equip/equipment` |
| `characters.avatar` | `GET /df/servers/:serverId/characters/:characterId/equip/avatar` |
| `characters.creature` | `GET /df/servers/:serverId/characters/:characterId/equip/creature` |
| `characters.oath` | `GET /df/servers/:serverId/characters/:characterId/equip/oath` |
| `characters.mistAssimilation` | `GET /df/servers/:serverId/characters/:characterId/equip/mist-assimilation` |
| `characters.skillStyle` | `GET /df/servers/:serverId/characters/:characterId/skill/style` |
| `characters.buffEquipment` | `GET /df/servers/:serverId/characters/:characterId/skill/buff/equip/equipment` |
| `characters.buffAvatar` | `GET /df/servers/:serverId/characters/:characterId/skill/buff/equip/avatar` |
| `characters.buffCreature` | `GET /df/servers/:serverId/characters/:characterId/skill/buff/equip/creature` |
| `characters.fame` | `GET /df/servers/:serverId/characters-fame` |
| `items.search` | `GET /df/items` |
| `items.get` | `GET /df/items/:itemId` |
| `items.shop` | `GET /df/items/:itemId/shop` |
| `items.multi` | `GET /df/multi/items` |
| `items.hashtags` | `GET /df/item-hashtag` |
| `sets.search` | `GET /df/setitems` |
| `sets.get` | `GET /df/setitems/:setItemId` |
| `jobs.list` | `GET /df/jobs` |
| `skills.list` | `GET /df/skills/:jobId` |
| `skills.get` | `GET /df/skills/:jobId/:skillId` |
| `skills.multi` | `GET /df/multi/skills/:jobId` |

### Korean Neople API

Source: [Official Korean DNF API Docs](https://developers.neople.co.kr/contents/apiDocs/df). These routes require `region: 'korea'` and a key for the Korean portal.

| Corsair operation | Method and path |
| --- | --- |
| `characters.timeline` | `GET /df/servers/:serverId/characters/:characterId/timeline` |
| `items.obtain` | `GET /df/items/:itemId/obtain` |
| `sets.multi` | `GET /df/multi/setitems` |
| `auction.search` | `GET /df/auction` |
| `auction.get` | `GET /df/auction/:auctionNo` |
| `auction.soldSearch` | `GET /df/auction-sold` |
| `avatarMarket.search` | `GET /df/avatar-market/sale` |
| `avatarMarket.get` | `GET /df/avatar-market/sale/:goodsNo` |
| `avatarMarket.soldSearch` | `GET /df/avatar-market/sold` |
| `avatarMarket.getSold` | `GET /df/avatar-market/sold/:goodsNo` |
| `avatarMarket.hashtags` | `GET /df/avatar-market/hashtag` |

## Request rules and data availability

- Both official API guides specify GET-only APIs. No write operations or webhooks are exposed.
- Neople requires URL encoding for documented search values. The shared Corsair transport encodes path and query values; item filters are packed into the documented `q` parameter.
- Character search limits are 50 (Global) and 200 (Korea); full-name search is 4–12 characters (Global) and 2–12 (Korea). `jobGrowId` requires `jobId`.
- Fame search is limited to level 110+ characters active within 90 days; the maximum fame interval is 10,000 (Global) or 2,000 (Korea), and the provider may adjust ranges.
- Timeline search is Korea-only, uses paired start/end dates, supports at most 90 days, and uses `next` as a continuation token. Preserve the same search filters when continuing.
- Item search returns only currently obtainable items. Equipment item stats are based on Superior 100% grade; titles are based on average Ordinary grade. Shop lookup covers the provider's documented level/rarity ranges.
- Multi-item and multi-set searches accept up to 15 IDs; multi-skill accepts up to 10. Auction item ID searches accept up to 10 IDs. The provider removes duplicate IDs in documented multi-search endpoints.
- Sold auction search returns at most the latest 100 transactions or up to one month of history, without detailed level/rarity filters.
- Published application quotas are 500 requests/second, 30,000/minute, and 1,800,000/hour (Global); Korea publishes 1,000/second, 60,000/minute, and 3,600,000/hour. 429 responses preserve `Retry-After` and are retried by Corsair's error handler.
- Provider errors use standard HTTP statuses and JSON `error.code` / `error.message` fields, including `API000`–`API007`, `API900`/`API901`, and DFO-specific `DNF000`–`DNF999`. Error bodies pass through without wrapping so status and retry metadata remain available.
- The public API reference does not publish closed response schemas in its static page. Response validation enforces a JSON object and preserves provider fields so newly added game data is not discarded.

See [DFO Global Basic Guide](https://www.dfoneople.com/developers/contents/guide/pages/all), [Global Result Codes](https://www.dfoneople.com/developers/contents/guide/pages/code), [Korean Basic Guide](https://developers.neople.co.kr/contents/guide/pages/all), and [Korean Result Codes](https://developers.neople.co.kr/contents/guide/pages/code) for current provider details.

## Webhooks

This read-only API documents no inbound webhooks.

## License

Apache-2.0
