# @corsair-dev/addressfinder

Autocomplete, look up, and verify addresses, locations, phone numbers, and email addresses.

## Install

```bash
pnpm add @corsair-dev/addressfinder
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `auAddresses.autocomplete` | `addressfinder.api.auAddresses.autocomplete` | `read` | Address Autocomplete API. |
| `auAddresses.get` | `addressfinder.api.auAddresses.get` | `read` | Address Metadata API. |
| `auAddresses.verify` | `addressfinder.api.auAddresses.verify` | `read` | Address Verification API. |
| `auLocations.autocomplete` | `addressfinder.api.auLocations.autocomplete` | `read` | Location Autocomplete API. |
| `auLocations.get` | `addressfinder.api.auLocations.get` | `read` | Location Metadata API. |
| `emails.verify` | `addressfinder.api.emails.verify` | `read` | Email Verification API. |
| `internationalAddresses.autocomplete` | `addressfinder.api.internationalAddresses.autocomplete` | `read` | International Address Autocomplete API. |
| `internationalAddresses.get` | `addressfinder.api.internationalAddresses.get` | `read` | International Address Metadata API. |
| `nzAddresses.autocomplete` | `addressfinder.api.nzAddresses.autocomplete` | `read` | Address Autocomplete API. |
| `nzAddresses.get` | `addressfinder.api.nzAddresses.get` | `read` | Address Metadata API. |
| `nzAddresses.reverseGeocode` | `addressfinder.api.nzAddresses.reverseGeocode` | `read` | Address Reverse Geocode API. |
| `nzAddresses.verify` | `addressfinder.api.nzAddresses.verify` | `read` | Address Verification API. |
| `nzLocations.autocomplete` | `addressfinder.api.nzLocations.autocomplete` | `read` | Location Autocomplete API. |
| `nzLocations.get` | `addressfinder.api.nzLocations.get` | `read` | Location Metadata API. |
| `nzPointsOfInterest.autocomplete` | `addressfinder.api.nzPointsOfInterest.autocomplete` | `read` | POI Autocomplete API. |
| `nzPointsOfInterest.get` | `addressfinder.api.nzPointsOfInterest.get` | `read` | The Points of Interest Metadata API is used to collect metadata for a POI selected from the Points of Interest Autocomplete API. |
| `phones.verify` | `addressfinder.api.phones.verify` | `read` | Phone Verification API. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/addressfinder

## License

Apache-2.0
