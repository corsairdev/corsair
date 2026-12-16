# @corsair-dev/itglue

Read and manage IT Glue organizations, locations, contacts, and configuration inventory.

## Install

```bash
pnpm add @corsair-dev/itglue
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `configurations.create` | `itglue.api.configurations.create` | `destructive` | Creates a configuration under the organization specified in the ID parameter. Returns the created object if successful. |
| `configurations.deleteMany` | `itglue.api.configurations.deleteMany` | `destructive` | Deletes one or more specified configurations. Returns the deleted configurations and a 200 status code if successful. Select up to 100 records by explicit ID. |
| `configurations.get` | `itglue.api.configurations.get` | `read` | Returns the details of an existing configuration. |
| `configurations.list` | `itglue.api.configurations.list` | `read` | Returns a list of configurations across the account. Use filter[organization_id] to select one organization. |
| `configurations.update` | `itglue.api.configurations.update` | `destructive` | Updates the details of an existing configuration. Returns 422 Unprocessable Entity error if any relationships are present in the request. Returns 422 Unprocessable Entity error if trying to update an externally synced record on attributes other than: archived, asset_tag, notes, purchased_at, restricted, serial_number, warranty_expires_at, mitp_device_expiration_date, mitp_end_of_life_date |
| `configurationStatuses.create` | `itglue.api.configurationStatuses.create` | `write` | Creates a new configuration status in your account. Returns the created object if successful. |
| `configurationStatuses.get` | `itglue.api.configurationStatuses.get` | `read` | Returns the details of an existing configuration status. |
| `configurationStatuses.list` | `itglue.api.configurationStatuses.list` | `read` | Returns a list of the configuration statuses in your account. |
| `configurationStatuses.update` | `itglue.api.configurationStatuses.update` | `write` | Updates a configuration status in your account. Returns 422 Bad Request error if trying to update an externally synced record. |
| `configurationTypes.create` | `itglue.api.configurationTypes.create` | `write` | Creates a new configuration type in your account. Returns the created object if successful. |
| `configurationTypes.delete` | `itglue.api.configurationTypes.delete` | `destructive` | Delete the given configuration type. Returns 204 if successful. Configuration types actively synced with an adapter cannot be deleted (423). Configuration types referenced by one or more configurations cannot be deleted (422); the error reports how many configurations still use the type. |
| `configurationTypes.get` | `itglue.api.configurationTypes.get` | `read` | Returns the details of an existing configuration type. |
| `configurationTypes.list` | `itglue.api.configurationTypes.list` | `read` | Returns a list of configuration types in your account. |
| `configurationTypes.update` | `itglue.api.configurationTypes.update` | `write` | Updates a configuration type in your account. Returns 422 Bad Request error if trying to update an externally synced record. |
| `contacts.create` | `itglue.api.contacts.create` | `destructive` | Creates a contact under the organization specified in the organization_id parameter. Returns the created object if successful. |
| `contacts.deleteMany` | `itglue.api.contacts.deleteMany` | `destructive` | Deletes one or more specified contacts. Returns the deleted contacts and a 200 status code if successful. Select up to 100 records by explicit ID. |
| `contacts.get` | `itglue.api.contacts.get` | `read` | Returns the details of an existing contact. |
| `contacts.list` | `itglue.api.contacts.list` | `read` | Returns a list of contacts across the account. Use filter[organization_id] to select one organization. |
| `contacts.update` | `itglue.api.contacts.update` | `destructive` | Updates the details of an existing contact. Returns 422 Bad Request error if trying to update an externally synced record. |
| `contactTypes.create` | `itglue.api.contactTypes.create` | `write` | Creates a new contact type in your account. Returns the created object if successful. |
| `contactTypes.delete` | `itglue.api.contactTypes.delete` | `destructive` | Destroys a single contact type by its ID. Returns a 204 status code if successful. |
| `contactTypes.get` | `itglue.api.contactTypes.get` | `read` | Returns the details of an existing contact type. |
| `contactTypes.list` | `itglue.api.contactTypes.list` | `read` | Returns a list of contact types in your account. |
| `contactTypes.update` | `itglue.api.contactTypes.update` | `write` | Updates a contact type in your account. Returns 422 Bad Request error if trying to update an externally synced record. |
| `countries.get` | `itglue.api.countries.get` | `read` | Returns the details of one of the supported countries. |
| `countries.list` | `itglue.api.countries.list` | `read` | Returns a list of supported countries. |
| `domains.list` | `itglue.api.domains.list` | `read` | Returns a list of domains across the account. Use filter[organization_id] to select one organization. |
| `expirations.get` | `itglue.api.expirations.get` | `read` | Returns a single expiration with the given ID or a single expiration for a specified organization. |
| `expirations.list` | `itglue.api.expirations.list` | `read` | Returns a list of expirations across the account. Use filter[organization_id] to select one organization. |
| `locations.create` | `itglue.api.locations.create` | `destructive` | Creates a new location under the specified organization. The :organization_id is specified in the URL or in the request body for `/locations` route. Returns a 201 status on success; the created object is returned the response body. |
| `locations.deleteMany` | `itglue.api.locations.deleteMany` | `destructive` | Deletes one or more specified locations. Returns the deleted locations and a 200 status code if successful. Select up to 100 records by explicit ID. |
| `locations.get` | `itglue.api.locations.get` | `read` | Returns the details of an existing location. |
| `locations.list` | `itglue.api.locations.list` | `read` | Returns a list of locations across the account. Use filter[organization_id] to select one organization. |
| `locations.update` | `itglue.api.locations.update` | `destructive` | Updates the details of an existing location. Returns 422 Bad Request error if trying to update an externally synced record. |
| `manufacturers.create` | `itglue.api.manufacturers.create` | `write` | Creates a new manufacturer name. Returns the created object if successful. |
| `manufacturers.get` | `itglue.api.manufacturers.get` | `read` | Returns the details of an existing manufacturer name. |
| `manufacturers.list` | `itglue.api.manufacturers.list` | `read` | Returns a list of the manufacturer names in your account. |
| `manufacturers.update` | `itglue.api.manufacturers.update` | `write` | Updates an existing manufacturer name. Returns 422 Bad Request error if trying to update an externally synced record. |
| `models.create` | `itglue.api.models.create` | `write` | Creates a model name under the manufacturer specified in the ID parameter. Returns the created object if successful. |
| `models.get` | `itglue.api.models.get` | `read` | Returns the details of an existing model name. |
| `models.list` | `itglue.api.models.list` | `read` | Returns a list of model names for all manufacturers or for a specified manufacturer. |
| `models.update` | `itglue.api.models.update` | `write` | Updates an existing model name. Returns 422 Bad Request error if trying to update an externally synced record. |
| `operatingSystems.get` | `itglue.api.operatingSystems.get` | `read` | Returns the details of one of the supported operating systems. |
| `operatingSystems.list` | `itglue.api.operatingSystems.list` | `read` | Returns a list of supported operating systems. |
| `organizations.create` | `itglue.api.organizations.create` | `write` | Creates an organization. Returns the created object if successful. |
| `organizations.deleteMany` | `itglue.api.organizations.deleteMany` | `destructive` | Marks organizations identified by the specified organization IDs for deletion. Because it can be a long procedure to delete organizations, removal from the system may not happen immediately. Select up to 100 records by explicit ID. |
| `organizations.get` | `itglue.api.organizations.get` | `read` | Returns the details of an existing organization. |
| `organizations.list` | `itglue.api.organizations.list` | `read` | Returns a list of organizations in your account. Supply page[number] and page[size] to page through results. |
| `organizations.update` | `itglue.api.organizations.update` | `write` | Updates the details of an existing organization. Returns 422 Bad Request error if trying to update an externally synced record on attributes other than: alert, description, quick_notes, my_glue_account_id |
| `organizationStatuses.create` | `itglue.api.organizationStatuses.create` | `write` | Creates a new organization status in your account. Returns the created object if successful. |
| `organizationStatuses.delete` | `itglue.api.organizationStatuses.delete` | `destructive` | Delete the given organization status. Returns 204 if successful. Statuses actively synced with an adapter cannot be deleted (423). Statuses like ('Active', 'Inactive') cannot be deleted. Statuses referenced by one or more organizations cannot be deleted. |
| `organizationStatuses.get` | `itglue.api.organizationStatuses.get` | `read` | Returns the details of an existing organization status. |
| `organizationStatuses.list` | `itglue.api.organizationStatuses.list` | `read` | Returns a list of the organization statuses in your account. |
| `organizationStatuses.update` | `itglue.api.organizationStatuses.update` | `write` | Updates an organization status in your account. Returns 422 Bad Request error if trying to update an externally synced record. |
| `organizationTypes.create` | `itglue.api.organizationTypes.create` | `write` | Creates a new organization type in your account. Returns the created object if successful. |
| `organizationTypes.delete` | `itglue.api.organizationTypes.delete` | `destructive` | Delete the given organization type. Returns 204 if successful. Types actively synced with an adapter cannot be deleted (423). Types referenced by one or more organizations cannot be deleted. |
| `organizationTypes.get` | `itglue.api.organizationTypes.get` | `read` | Returns the details of an existing organization type. |
| `organizationTypes.list` | `itglue.api.organizationTypes.list` | `read` | Returns a list of organization types in your account. |
| `organizationTypes.update` | `itglue.api.organizationTypes.update` | `write` | Updates an organization type in your account. Returns 422 Bad Request error if trying to update an externally synced record. |
| `platforms.get` | `itglue.api.platforms.get` | `read` | Returns details of one of the supported platforms. |
| `platforms.list` | `itglue.api.platforms.list` | `read` | Returns a list of supported platforms. |
| `regions.get` | `itglue.api.regions.get` | `read` | Returns the details of one of the supported regions. |
| `regions.list` | `itglue.api.regions.list` | `read` | Returns a list of supported regions. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/itglue

## License

Apache-2.0
