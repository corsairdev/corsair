# @corsair-dev/accuweather

AccuWeather location search, forecasts, conditions, alerts and lightning (117 operations).

## Install

```bash
pnpm add @corsair-dev/accuweather
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `adminAreas.get` | `accuweather.api.adminAreas.get` | `read` | Administrative area search by country code and administrative area code. |
| `adminAreas.list` | `accuweather.api.adminAreas.list` | `read` | Administrative area list. |
| `adminAreas.listByCountry` | `accuweather.api.adminAreas.listByCountry` | `read` | Administrative area list by country code. |
| `adminAreas.search` | `accuweather.api.adminAreas.search` | `read` | Administrative area search by text string. |
| `adminAreas.searchByCountry` | `accuweather.api.adminAreas.searchByCountry` | `read` | Administrative area search by country code and text string. |
| `alarms.list10Day` | `accuweather.api.alarms.list10Day` | `read` | 10 days by location key. |
| `alarms.list15Day` | `accuweather.api.alarms.list15Day` | `read` | 15 days by location key. |
| `alarms.list1Day` | `accuweather.api.alarms.list1Day` | `read` | 1 day by location key. |
| `alarms.list5Day` | `accuweather.api.alarms.list5Day` | `read` | 5 days by location key. |
| `alerts.list` | `accuweather.api.alerts.list` | `read` | Goverment-issued alerts by location key. |
| `cities.autocomplete` | `accuweather.api.cities.autocomplete` | `read` | Autocomplete for cities. |
| `cities.autocompleteByCountry` | `accuweather.api.cities.autocompleteByCountry` | `read` | Autocomplete for cities by country code. |
| `cities.listNeighbors` | `accuweather.api.cities.listNeighbors` | `read` | Neighboring location data by location key. |
| `cities.listTop100` | `accuweather.api.cities.listTop100` | `read` | Returns location data for the top 100 cities, worldwide. |
| `cities.listTop150` | `accuweather.api.cities.listTop150` | `read` | Returns location data for the top 150 cities, worldwide. |
| `cities.listTop50` | `accuweather.api.cities.listTop50` | `read` | Returns location data for the top 50 cities, worldwide. |
| `cities.listTopByRegion` | `accuweather.api.cities.listTopByRegion` | `read` | Top cities list by region. |
| `cities.lookupIp` | `accuweather.api.cities.lookupIp` | `read` | Cities search by IP address. |
| `cities.search` | `accuweather.api.cities.search` | `read` | Provide a **city name** to return location data. |
| `cities.searchByArea` | `accuweather.api.cities.searchByArea` | `read` | City search by country code and administrative code. |
| `cities.searchByCoordinates` | `accuweather.api.cities.searchByCoordinates` | `read` | Cities search by geoposition. |
| `cities.searchByCountry` | `accuweather.api.cities.searchByCountry` | `read` | City search by country code. |
| `cities.translate` | `accuweather.api.cities.translate` | `read` | City translation by city name. |
| `cities.translateByArea` | `accuweather.api.cities.translateByArea` | `read` | City translation by country code, admin code, and name search. |
| `cities.translateByCountry` | `accuweather.api.cities.translateByCountry` | `read` | City translation by country code and city name. |
| `countries.get` | `accuweather.api.countries.get` | `read` | Country by region code and country code. |
| `countries.list` | `accuweather.api.countries.list` | `read` | This endpoint returns a list of available countries. |
| `countries.listByRegion` | `accuweather.api.countries.listByRegion` | `read` | Countries list by region code. |
| `currentConditions.get` | `accuweather.api.currentConditions.get` | `read` | Current conditions by location key. |
| `currentConditions.listPast24Hours` | `accuweather.api.currentConditions.listPast24Hours` | `read` | Historical current conditions for past 24 hours by location key. |
| `currentConditions.listRecent` | `accuweather.api.currentConditions.listRecent` | `read` | Historical current conditions for past 6 hours by location key. |
| `currentConditions.listTopCities` | `accuweather.api.currentConditions.listTopCities` | `read` | Current conditions for top cities. |
| `dailyForecasts.get10Day` | `accuweather.api.dailyForecasts.get10Day` | `read` | 10 days by location key. |
| `dailyForecasts.get15Day` | `accuweather.api.dailyForecasts.get15Day` | `read` | 15 days by location key. |
| `dailyForecasts.get1Day` | `accuweather.api.dailyForecasts.get1Day` | `read` | 1 day by location key. |
| `dailyForecasts.get5Day` | `accuweather.api.dailyForecasts.get5Day` | `read` | 5 days by location key. |
| `dailyForecasts.get7Day` | `accuweather.api.dailyForecasts.get7Day` | `read` | 7 days by location key. |
| `dailyIndices.get10Day` | `accuweather.api.dailyIndices.get10Day` | `read` | 10 days by location key. |
| `dailyIndices.get10DayByGroup` | `accuweather.api.dailyIndices.get10DayByGroup` | `read` | 10 days by location key and group id. |
| `dailyIndices.get10DayByType` | `accuweather.api.dailyIndices.get10DayByType` | `read` | 10 days by location key and index id. |
| `dailyIndices.get15Day` | `accuweather.api.dailyIndices.get15Day` | `read` | 15 days by location key. |
| `dailyIndices.get15DayByGroup` | `accuweather.api.dailyIndices.get15DayByGroup` | `read` | 15 days by location key and group id. |
| `dailyIndices.get15DayByType` | `accuweather.api.dailyIndices.get15DayByType` | `read` | 15 days by location key and index id. |
| `dailyIndices.get1Day` | `accuweather.api.dailyIndices.get1Day` | `read` | 1 day by location key. |
| `dailyIndices.get1DayByGroup` | `accuweather.api.dailyIndices.get1DayByGroup` | `read` | 1 day by location key and group Id. |
| `dailyIndices.get1DayByType` | `accuweather.api.dailyIndices.get1DayByType` | `read` | 1 day by location key and index Id. |
| `dailyIndices.get5Day` | `accuweather.api.dailyIndices.get5Day` | `read` | 5 days by location key. |
| `dailyIndices.get5DayByGroup` | `accuweather.api.dailyIndices.get5DayByGroup` | `read` | 5 days by location key and group id. |
| `dailyIndices.get5DayByType` | `accuweather.api.dailyIndices.get5DayByType` | `read` | 5 days by location key and index id. |
| `dailyIndices.getGroup` | `accuweather.api.dailyIndices.getGroup` | `read` | Index metadata by group id. |
| `dailyIndices.getType` | `accuweather.api.dailyIndices.getType` | `read` | Index metadata by index Id. |
| `dailyIndices.listGroups` | `accuweather.api.dailyIndices.listGroups` | `read` | Returns a list of all index groups. |
| `dailyIndices.listTypes` | `accuweather.api.dailyIndices.listTypes` | `read` | Returns all indices and associated metadata. |
| `hourlyForecasts.get120Hour` | `accuweather.api.hourlyForecasts.get120Hour` | `read` | 120 hours by location key. |
| `hourlyForecasts.get12Hour` | `accuweather.api.hourlyForecasts.get12Hour` | `read` | 12 hours by location key. |
| `hourlyForecasts.get1Hour` | `accuweather.api.hourlyForecasts.get1Hour` | `read` | 1 hour by location key. |
| `hourlyForecasts.get24Hour` | `accuweather.api.hourlyForecasts.get24Hour` | `read` | 24 hours by location key. |
| `hourlyForecasts.get72Hour` | `accuweather.api.hourlyForecasts.get72Hour` | `read` | 72 hours by location key. |
| `hourlyIndices.get120Hour` | `accuweather.api.hourlyIndices.get120Hour` | `read` | 120 hours by location key. |
| `hourlyIndices.get120HourByType` | `accuweather.api.hourlyIndices.get120HourByType` | `read` | 120 hours by location key and index id. |
| `hourlyIndices.get12Hour` | `accuweather.api.hourlyIndices.get12Hour` | `read` | 12 hours by location key. |
| `hourlyIndices.get12HourByType` | `accuweather.api.hourlyIndices.get12HourByType` | `read` | 12 hours by location key and index id. |
| `hourlyIndices.get1Hour` | `accuweather.api.hourlyIndices.get1Hour` | `read` | 1 hour by location key. |
| `hourlyIndices.get1HourByType` | `accuweather.api.hourlyIndices.get1HourByType` | `read` | 1 hour by location key and index id. |
| `hourlyIndices.get240Hour` | `accuweather.api.hourlyIndices.get240Hour` | `read` | 🔒 240 hours by location key. |
| `hourlyIndices.get240HourByType` | `accuweather.api.hourlyIndices.get240HourByType` | `read` | 🔒 240 hours by location key and index id. |
| `hourlyIndices.get24Hour` | `accuweather.api.hourlyIndices.get24Hour` | `read` | 24 hours by location key. |
| `hourlyIndices.get24HourByType` | `accuweather.api.hourlyIndices.get24HourByType` | `read` | 24 hours by location key and index id. |
| `hourlyIndices.get360Hour` | `accuweather.api.hourlyIndices.get360Hour` | `read` | 🔒 360 hours by location key. |
| `hourlyIndices.get360HourByType` | `accuweather.api.hourlyIndices.get360HourByType` | `read` | 🔒 360 hours by location key and index id. |
| `hourlyIndices.get72Hour` | `accuweather.api.hourlyIndices.get72Hour` | `read` | 72 hours by location key. |
| `hourlyIndices.get72HourByType` | `accuweather.api.hourlyIndices.get72HourByType` | `read` | 72 hours by location key and index id. |
| `hourlyIndices.getType` | `accuweather.api.hourlyIndices.getType` | `read` | Hourly index metadata by index Id. |
| `hourlyIndices.listTypes` | `accuweather.api.hourlyIndices.listTypes` | `read` | Hourly index metadata. |
| `imagery.getRadar1024By1024` | `accuweather.api.imagery.getRadar1024By1024` | `read` | 1024x1024 radar and satellite images by location key. |
| `imagery.getRadar480By480` | `accuweather.api.imagery.getRadar480By480` | `read` | 480x480 radar and satellite images by location key. |
| `imagery.getRadar640By480` | `accuweather.api.imagery.getRadar640By480` | `read` | 640x480 radar and satellite images by location key. |
| `lightning.getForecast` | `accuweather.api.lightning.getForecast` | `read` | 🔒 Lightning forecasts by latitude/longitude. |
| `lightning.listHistorical` | `accuweather.api.lightning.listHistorical` | `read` | 🔒 Historical daily lightning strikes by latitude/longitude and distance radius. |
| `lightning.listInBounds` | `accuweather.api.lightning.listInBounds` | `read` | 🔒 Lightning strikes by time interval and bounding box. |
| `lightning.listNearPoint` | `accuweather.api.lightning.listNearPoint` | `read` | 🔒 Lightning strikes by time interval, latitude/longitude and distance radius. |
| `locations.autocomplete` | `accuweather.api.locations.autocomplete` | `read` | Autocomplete for cities and points of interest. |
| `locations.autocompleteByCountry` | `accuweather.api.locations.autocompleteByCountry` | `read` | Autocomplete by country code. |
| `locations.get` | `accuweather.api.locations.get` | `read` | Location search by location key. |
| `locations.search` | `accuweather.api.locations.search` | `read` | Specify a **city name**, [**postal code**](https://developer.accuweather.com/documentation/locations-info#postal-codes) or [**point of interest**](https://developer.accuweather.com/documentation/point-of-interest-types) to return location data. |
| `locations.searchByArea` | `accuweather.api.locations.searchByArea` | `read` | Location search by country code and administrative code. |
| `locations.searchByCoordinates` | `accuweather.api.locations.searchByCoordinates` | `read` | Location search by geoposition. |
| `locations.searchByCountry` | `accuweather.api.locations.searchByCountry` | `read` | Location search by country code. |
| `minutecast.get` | `accuweather.api.minutecast.get` | `read` | 1 minute forecasts by latitude/longitude. |
| `minutecast.listColorBands` | `accuweather.api.minutecast.listColorBands` | `read` | Simplified color codes. |
| `minutecast.listColors` | `accuweather.api.minutecast.listColors` | `read` | Color codes from AccuWeather. |
| `pointsOfInterest.autocomplete` | `accuweather.api.pointsOfInterest.autocomplete` | `read` | Autocomplete for points of interest. |
| `pointsOfInterest.autocompleteByCountry` | `accuweather.api.pointsOfInterest.autocompleteByCountry` | `read` | Autocomplete for points of interest by country code. |
| `pointsOfInterest.search` | `accuweather.api.pointsOfInterest.search` | `read` | Point of interest search. |
| `pointsOfInterest.searchByArea` | `accuweather.api.pointsOfInterest.searchByArea` | `read` | Point of interest by country code and administrative code. |
| `pointsOfInterest.searchByCoordinates` | `accuweather.api.pointsOfInterest.searchByCoordinates` | `read` | Point of interest by latitude, longitude. |
| `pointsOfInterest.searchByCountry` | `accuweather.api.pointsOfInterest.searchByCountry` | `read` | Point of interest by country code. |
| `postalCodes.search` | `accuweather.api.postalCodes.search` | `read` | Specify a [postal code](https://developer.accuweather.com/documentation/locations-info#postal-codes) to search for a specific location. |
| `postalCodes.searchByCountry` | `accuweather.api.postalCodes.searchByCountry` | `read` | Postal code search by country code. |
| `regions.get` | `accuweather.api.regions.get` | `read` | Returns data about a specific [region](https://developer.accuweather.com/documentation/regions-and-countries). |
| `regions.list` | `accuweather.api.regions.list` | `read` | List of all available [regions](https://developer.accuweather.com/documentation/regions-and-countries). |
| `storms.getActive` | `accuweather.api.storms.getActive` | `read` | Active government-issued storms by basin and government Id. |
| `storms.getCurrentPosition` | `accuweather.api.storms.getCurrentPosition` | `read` | Current position of government-issued storm by year, basin, and government Id. |
| `storms.getHistorical` | `accuweather.api.storms.getHistorical` | `read` | Government-issued storms by year, basin, and government Id. |
| `storms.listActive` | `accuweather.api.storms.listActive` | `read` | Active government-issued storms. |
| `storms.listActiveByBasin` | `accuweather.api.storms.listActiveByBasin` | `read` | Active government-issued storms by basin. |
| `storms.listForecasts` | `accuweather.api.storms.listForecasts` | `read` | Forecasts of government-issued storm by year, basin, and government Id. |
| `storms.listHistorical` | `accuweather.api.storms.listHistorical` | `read` | Government-issued storms by year. |
| `storms.listHistoricalByBasin` | `accuweather.api.storms.listHistoricalByBasin` | `read` | Government-issued storms by year and basin. |
| `storms.listPositions` | `accuweather.api.storms.listPositions` | `read` | Positions of government-issued storm by year, basin, and government Id. |
| `storms.listStatuses` | `accuweather.api.storms.listStatuses` | `read` | Statuses for government-issued storms. |
| `storms.listStatusesByBasin` | `accuweather.api.storms.listStatusesByBasin` | `read` | Statuses for government-issued storms by basin. |
| `translations.getGroup` | `accuweather.api.translations.getGroup` | `read` | Translations by group id. |
| `translations.getLanguageByCode` | `accuweather.api.translations.getLanguageByCode` | `read` | Language id by language code. |
| `translations.getLanguageById` | `accuweather.api.translations.getLanguageById` | `read` | Language code by language id. |
| `translations.listGroups` | `accuweather.api.translations.listGroups` | `read` | Returns a list of available translation groups. |
| `translations.listLanguages` | `accuweather.api.translations.listLanguages` | `read` | Returns a list of all available languages. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/accuweather

## License

Apache-2.0
