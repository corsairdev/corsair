# @corsair-dev/usgswater

Read river levels, streamflow, groundwater and water quality from the monitoring stations of the U.S. Geological Survey.

## Install

```bash
pnpm add @corsair-dev/usgswater
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `locations.get` | `usgswater.api.locations.get` | `read` | Read one station: name, place, watershed, drainage area, altitude and well depth. |
| `locations.search` | `usgswater.api.locations.search` | `read` | Search monitoring stations by name, place or kind. |
| `parameters.search` | `usgswater.api.parameters.search` | `read` | Search the codes for what is measured, such as nitrate or water temperature, with their units. |
| `quality.getProjects` | `usgswater.api.quality.getProjects` | `read` | Download the projects that took water samples as a CSV file. |
| `quality.getResults` | `usgswater.api.quality.getResults` | `read` | Download laboratory and field results of water samples as a CSV file, one line for each result. |
| `quality.getSamples` | `usgswater.api.quality.getSamples` | `read` | Download the list of samples taken as a CSV file: when, where and how. |
| `quality.getSummary` | `usgswater.api.quality.getSummary` | `read` | Download a table of everything that was ever sampled at one station, with the number of results and the first and last date, as a CSV file. |
| `quality.listLocations` | `usgswater.api.quality.listLocations` | `read` | List stations with water samples and the parameter codes measured at each. |
| `readings.listAnnualPeaks` | `usgswater.api.readings.listAnnualPeaks` | `read` | List the highest flow and level of each water year, which runs from October to September, oldest first. `local_date` and `local_time` are in the standard time of the station. The plugin works them out from UTC, which was compared with the page of USGS for one peak only, so check there when the exact day matters. `time` is the date in UTC, which can be one day later. |
| `readings.listChannels` | `usgswater.api.readings.listChannels` | `read` | List the width, area and speed of the water measured in a channel during field visits, oldest first. Times are UTC. |
| `readings.listContinuous` | `usgswater.api.readings.listContinuous` | `read` | List sensor readings, usually one every 15 minutes, oldest first. Times are UTC. Without a time it covers the last year, and one request spans 1100 days at most. The default limit holds about three days of one sensor. approval_status Provisional means that the value can still change. |
| `readings.listDaily` | `usgswater.api.readings.listDaily` | `read` | List daily values, such as the mean flow of each day, oldest first. Days without a value are missing from the list. The default limit holds a year of one series. approval_status Provisional means that the value can still change. |
| `readings.listField` | `usgswater.api.readings.listField` | `read` | List values that people measured by hand on a visit, such as groundwater levels and streamflow, oldest first. Times are UTC. approval_status Provisional means that the value can still change. |
| `readings.listLatest` | `usgswater.api.readings.listLatest` | `read` | Read the newest value of each sensor, such as the present flow and level of a river. Check the time of each value, because a sensor that stopped years ago still shows its last one. Times are UTC. approval_status Provisional means that the value can still change. |
| `readings.listLatestDaily` | `usgswater.api.readings.listLatestDaily` | `read` | Read the newest daily value of each series at the stations. Check the date of each value, because a series that ended years ago still shows its last one. approval_status Provisional means that the value can still change. |
| `readings.listLatestField` | `usgswater.api.readings.listLatestField` | `read` | Read the newest hand-measured value of each kind at the stations. Check the time of each value, because it can be years old. Times are UTC. approval_status Provisional means that the value can still change. |
| `reference.listCodes` | `usgswater.api.reference.listCodes` | `read` | List the meaning of the codes in the other replies, such as site types, statistics, aquifers or watersheds. |
| `series.list` | `usgswater.api.series.list` | `read` | List what was measured at a station with sensors or as daily values, with the first and last date of each series. |
| `series.listField` | `usgswater.api.series.listField` | `read` | List what was measured by hand at a station, with the first and last date. |
| `series.search` | `usgswater.api.series.search` | `read` | Search all series together with the facts of their stations, such as every station in a county that measures nitrate. |

## Auth

Works without credentials. A free USGS API key raises the hourly limit.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/usgswater

## License

Apache-2.0
