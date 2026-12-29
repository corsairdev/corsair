# @corsair-dev/nationalparks

Find U.S. National Park Service sites, read alerts and plan visits with fees, hours, campgrounds and tours.

## Install

```bash
pnpm add @corsair-dev/nationalparks
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `explore.places` | `nationalparks.api.explore.places` | `read` | Find landmarks and other places associated with a park. |
| `explore.thingsToDo` | `nationalparks.api.explore.thingsToDo` | `read` | Browse activities and check season, accessibility and reservation information. |
| `explore.tours` | `nationalparks.api.explore.tours` | `read` | Browse tours and read their ordered stops. |
| `facilities.campgrounds` | `nationalparks.api.facilities.campgrounds` | `read` | Find campgrounds and check reservation policies and fees. |
| `facilities.parking` | `nationalparks.api.facilities.parking` | `read` | Check parking lot facilities and occupancy updates where available. |
| `facilities.visitorCenters` | `nationalparks.api.facilities.visitorCenters` | `read` | Find visitor center hours, amenities and directions. |
| `parks.alerts` | `nationalparks.api.parks.alerts` | `read` | Read current NPS alerts and closure notices. |
| `parks.fees` | `nationalparks.api.parks.fees` | `read` | Check fee schedules, pass options and timed entry information. |
| `parks.list` | `nationalparks.api.parks.list` | `read` | Find parks by name, state or park code and read their operating hours. |
| `parks.news` | `nationalparks.api.parks.news` | `read` | Read park announcements and publication dates. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/nationalparks

## License

Apache-2.0
