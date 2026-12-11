# @corsair-dev/fullstory

Read user and session analytics, import events, manage privacy settings, and receive signed Fullstory webhooks.

## Install

```bash
pnpm add @corsair-dev/fullstory
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `fullstory.api.account.get` | `read` | Me (GET /me). |
| `annotations.create` | `fullstory.api.annotations.create` | `write` | Create Annotation (POST /v2/annotations). |
| `datasets.list` | `fullstory.api.datasets.list` | `read` | List Datasets (GET /v2beta/datasets). |
| `elementBlockRules.create` | `fullstory.api.elementBlockRules.create` | `write` | Create Element Block Rule. |
| `elementBlockRules.delete` | `fullstory.api.elementBlockRules.delete` | `destructive` | Delete Element Block Rule. |
| `elementBlockRules.get` | `fullstory.api.elementBlockRules.get` | `read` | Get Element Block Rule. |
| `elementBlockRules.list` | `fullstory.api.elementBlockRules.list` | `read` | List Element Block Rules. |
| `elementBlockRules.update` | `fullstory.api.elementBlockRules.update` | `write` | Update Element Block Rule. |
| `events.create` | `fullstory.api.events.create` | `destructive` | Create Event (POST /v2/events). |
| `events.createBatchEventsImportJob` | `fullstory.api.events.createBatchEventsImportJob` | `destructive` | Create Events Batch Import. |
| `events.getBatchEventsImportErrors` | `fullstory.api.events.getBatchEventsImportErrors` | `destructive` | Get Batch Import Errors. |
| `events.getBatchEventsImports` | `fullstory.api.events.getBatchEventsImports` | `destructive` | Get Batch Imported Events. |
| `events.getBatchEventsImportStatus` | `fullstory.api.events.getBatchEventsImportStatus` | `destructive` | Get Batch Import Job Details. |
| `exports.getUserEvents` | `fullstory.api.exports.getUserEvents` | `read` | Get User Events (GET /api/v1/export/userEvents). |
| `exports.getUserPages` | `fullstory.api.exports.getUserPages` | `read` | Get User Pages (GET /api/v1/export/userPages). |
| `extractionRules.archive` | `fullstory.api.extractionRules.archive` | `destructive` | Archive Extraction Rule. |
| `extractionRules.create` | `fullstory.api.extractionRules.create` | `write` | Create Extraction Rule. |
| `extractionRules.get` | `fullstory.api.extractionRules.get` | `read` | Get Extraction Rule (GET /v2beta/extraction/rules/{id}). |
| `extractionRules.list` | `fullstory.api.extractionRules.list` | `read` | List Extraction Rules. |
| `extractionRules.unarchive` | `fullstory.api.extractionRules.unarchive` | `destructive` | Unarchive Extraction Rule. |
| `extractionRules.update` | `fullstory.api.extractionRules.update` | `write` | Update Extraction Rule. |
| `operations.cancel` | `fullstory.api.operations.cancel` | `destructive` | Cancel Operation (POST /operations/v1/{id}/cancel). |
| `operations.getOperationStatus` | `fullstory.api.operations.getOperationStatus` | `read` | Get Operation (GET /operations/v1/{id}). |
| `operations.list` | `fullstory.api.operations.list` | `read` | List Operation (GET /operations/v1). |
| `organization.getQuotas` | `fullstory.api.organization.getQuotas` | `read` | Get Quota (GET /v2/organization/quotas). |
| `search.getSearchExportResults` | `fullstory.api.search.getSearchExportResults` | `read` | Get Export Results (GET /search/v1/exports/{id}/results). |
| `segments.createSegmentExport` | `fullstory.api.segments.createSegmentExport` | `write` | Create Export (POST /segments/v1/exports). |
| `segments.get` | `fullstory.api.segments.get` | `read` | Get Segment (GET /segments/v1/{id}). |
| `segments.list` | `fullstory.api.segments.list` | `read` | List Segments (GET /segments/v1). |
| `sessions.createProfile` | `fullstory.api.sessions.createProfile` | `write` | Create Profile (POST /v2/visit_profile). |
| `sessions.delete` | `fullstory.api.sessions.delete` | `destructive` | Delete Profile (DELETE /v2/visit_profile/{id}). |
| `sessions.generateContext` | `fullstory.api.sessions.generateContext` | `destructive` | Generate Context (POST /v2/sessions/{session_id}/context). |
| `sessions.generateSummary` | `fullstory.api.sessions.generateSummary` | `destructive` | Generate Summary (GET /v2/sessions/{session_id}/summary). |
| `sessions.generateSummaryWithOverrides` | `fullstory.api.sessions.generateSummaryWithOverrides` | `destructive` | Generate Summary With Overrides. |
| `sessions.get` | `fullstory.api.sessions.get` | `read` | Get Profile (GET /v2/visit_profile/{id}). |
| `sessions.list` | `fullstory.api.sessions.list` | `read` | List Sessions (GET /v2/sessions). |
| `sessions.listEvents` | `fullstory.api.sessions.listEvents` | `read` | Get Session Events (GET /v2/sessions/{session_id}/events). |
| `sessions.listProfiles` | `fullstory.api.sessions.listProfiles` | `read` | List Profiles (GET /v2/visit_profile). |
| `sessions.update` | `fullstory.api.sessions.update` | `write` | Update Profile (POST /v2/visit_profile/{id}). |
| `settings.getDomain` | `fullstory.api.settings.getDomain` | `read` | Get Domain Settings (GET /settings/recording/v1/domain). |
| `settings.getDomainSettingsHistory` | `fullstory.api.settings.getDomainSettingsHistory` | `read` | Get Domain Settings History. |
| `settings.getGeo` | `fullstory.api.settings.getGeo` | `read` | Get Geo Settings (GET /settings/recording/v1/geo). |
| `settings.getGeoSettingsHistory` | `fullstory.api.settings.getGeoSettingsHistory` | `read` | Get Geo Settings History. |
| `settings.getPrivacy` | `fullstory.api.settings.getPrivacy` | `read` | Get Privacy Settings. |
| `settings.getRecordingBlockRules` | `fullstory.api.settings.getRecordingBlockRules` | `read` | Get Block Rules (GET /settings/recording/v1/blocking). |
| `settings.getRecordingBlockRulesHistory` | `fullstory.api.settings.getRecordingBlockRulesHistory` | `read` | Get Block Rules History. |
| `settings.getRecordingFeatures` | `fullstory.api.settings.getRecordingFeatures` | `read` | Get Recording Features. |
| `settings.getRecordingFeaturesHistory` | `fullstory.api.settings.getRecordingFeaturesHistory` | `read` | Get Recording Features History. |
| `settings.getTargeting` | `fullstory.api.settings.getTargeting` | `read` | Get Target Rules (GET /settings/recording/v1/targeting). |
| `settings.getTargetingSettingsHistory` | `fullstory.api.settings.getTargetingSettingsHistory` | `read` | Get Target Rules History. |
| `settings.updateElementBlockRules` | `fullstory.api.settings.updateElementBlockRules` | `write` | Update Element Block Rules (Deprecated). |
| `users.createBatchUserImportJob` | `fullstory.api.users.createBatchUserImportJob` | `destructive` | Create Batch Import (POST /v2/users/batch). |
| `users.createUserStream` | `fullstory.api.users.createUserStream` | `write` | Create Stream Import. |
| `users.delete` | `fullstory.api.users.delete` | `destructive` | Delete User (DELETE /v2/users/{id}). |
| `users.get` | `fullstory.api.users.get` | `read` | Get User (GET /v2/users/{id}). |
| `users.getBatchUserImportErrors` | `fullstory.api.users.getBatchUserImportErrors` | `destructive` | Get Batch Import Errors. |
| `users.getBatchUserImports` | `fullstory.api.users.getBatchUserImports` | `destructive` | Get Batch Imported Users. |
| `users.getBatchUserImportStatus` | `fullstory.api.users.getBatchUserImportStatus` | `destructive` | Get Batch Import Job Details. |
| `users.getCreateUserStreamStatus` | `fullstory.api.users.getCreateUserStreamStatus` | `read` | Get Stream Import Request Details. |
| `users.list` | `fullstory.api.users.list` | `read` | List Users (GET /v2/users). |
| `users.update` | `fullstory.api.users.update` | `write` | Update User (POST /v2/users/{id}). |
| `users.upsert` | `fullstory.api.users.upsert` | `write` | Create User (POST /v2/users). |
| `webhooks.create` | `fullstory.api.webhooks.create` | `destructive` | Create Endpoint (POST /webhooks/v1/endpoints). |
| `webhooks.delete` | `fullstory.api.webhooks.delete` | `destructive` | Delete Endpoint (DELETE /webhooks/v1/endpoints/{id}). |
| `webhooks.get` | `fullstory.api.webhooks.get` | `read` | Get Endpoint (GET /webhooks/v1/endpoints/{id}). |
| `webhooks.getSampleData` | `fullstory.api.webhooks.getSampleData` | `read` | Get Sample Data (GET /webhooks/v1/event-types/{event_name}/sample). |
| `webhooks.list` | `fullstory.api.webhooks.list` | `read` | List Endpoints (GET /webhooks/v1/endpoints). |
| `webhooks.listEventSubcategories` | `fullstory.api.webhooks.listEventSubcategories` | `read` | List Event Subcategories. |
| `webhooks.listEventTypes` | `fullstory.api.webhooks.listEventTypes` | `read` | List Event Types (GET /webhooks/v1/event-types). |
| `webhooks.update` | `fullstory.api.webhooks.update` | `destructive` | Update Endpoint (POST /webhooks/v1/endpoints/{id}). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/fullstory

## License

Apache-2.0
