# @corsair-dev/incidentio

Manage incident.io incidents, catalog entries, alerts, schedules, escalation paths, and status pages.

## Install

```bash
pnpm add @corsair-dev/incidentio
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `actions.create` | `incidentio.api.actions.create` | `write` | Create Actions V3 (POST /v3/actions). |
| `actions.delete` | `incidentio.api.actions.delete` | `destructive` | Delete Actions V3 (DELETE /v3/actions/{id}). |
| `actions.get` | `incidentio.api.actions.get` | `read` | Show Actions V3 (GET /v3/actions/{id}). |
| `actions.list` | `incidentio.api.actions.list` | `read` | List Actions V3 (GET /v3/actions). |
| `actions.replace` | `incidentio.api.actions.replace` | `write` | Update Actions V3 (PUT /v3/actions/{id}). |
| `alertAttachments.create` | `incidentio.api.alertAttachments.create` | `write` | Create Alert Attachments V2. |
| `alertAttachments.delete` | `incidentio.api.alertAttachments.delete` | `destructive` | Delete Alert Attachments V2. |
| `alertAttachments.list` | `incidentio.api.alertAttachments.list` | `read` | List Alert Attachments V2. |
| `alertAttributes.create` | `incidentio.api.alertAttributes.create` | `write` | Create Alert Attributes V2. |
| `alertAttributes.delete` | `incidentio.api.alertAttributes.delete` | `destructive` | Destroy Alert Attributes V2. |
| `alertAttributes.get` | `incidentio.api.alertAttributes.get` | `read` | Show Alert Attributes V2. |
| `alertAttributes.list` | `incidentio.api.alertAttributes.list` | `read` | List Alert Attributes V2. |
| `alertAttributes.replace` | `incidentio.api.alertAttributes.replace` | `write` | Update Alert Attributes V2. |
| `alertEvents.http.create` | `incidentio.api.alertEvents.http.create` | `write` | CreateHTTP Alert Events V2. |
| `alertGroupingPreferences.create` | `incidentio.api.alertGroupingPreferences.create` | `write` | Create Alert Grouping Preferences V3. |
| `alertGroupingPreferences.delete` | `incidentio.api.alertGroupingPreferences.delete` | `destructive` | Delete Alert Grouping Preferences V3. |
| `alertGroupingPreferences.get` | `incidentio.api.alertGroupingPreferences.get` | `read` | Show Alert Grouping Preferences V3. |
| `alertGroupingPreferences.list` | `incidentio.api.alertGroupingPreferences.list` | `read` | List Alert Grouping Preferences V3. |
| `alertGroupingPreferences.replace` | `incidentio.api.alertGroupingPreferences.replace` | `write` | Update Alert Grouping Preferences V3. |
| `alertNotes.create` | `incidentio.api.alertNotes.create` | `write` | Create Alert Notes V1. |
| `alertNotes.delete` | `incidentio.api.alertNotes.delete` | `destructive` | Delete Alert Notes V1. |
| `alertNotes.get` | `incidentio.api.alertNotes.get` | `read` | Show Alert Notes V1 (GET /v1/alert_notes/{id}). |
| `alertNotes.list` | `incidentio.api.alertNotes.list` | `read` | List Alert Notes V1 (GET /v1/alert_notes). |
| `alertNotes.replace` | `incidentio.api.alertNotes.replace` | `write` | Update Alert Notes V1. |
| `alertRoutes.create` | `incidentio.api.alertRoutes.create` | `write` | Create Alert Routes V3. |
| `alertRoutes.delete` | `incidentio.api.alertRoutes.delete` | `destructive` | Delete Alert Routes V3. |
| `alertRoutes.get` | `incidentio.api.alertRoutes.get` | `read` | Show Alert Routes V3. |
| `alertRoutes.list` | `incidentio.api.alertRoutes.list` | `read` | List Alert Routes V3. |
| `alertRoutes.replace` | `incidentio.api.alertRoutes.replace` | `write` | Update Alert Routes V3. |
| `alertRules.create` | `incidentio.api.alertRules.create` | `write` | Create Alert Rules V3. |
| `alertRules.delete` | `incidentio.api.alertRules.delete` | `destructive` | Delete Alert Rules V3. |
| `alertRules.get` | `incidentio.api.alertRules.get` | `read` | Show Alert Rules V3 (GET /v3/alert_rules/{id}). |
| `alertRules.list` | `incidentio.api.alertRules.list` | `read` | List Alert Rules V3 (GET /v3/alert_rules). |
| `alertRules.replace` | `incidentio.api.alertRules.replace` | `write` | Update Alert Rules V3. |
| `alerts.actionsAddTags.create` | `incidentio.api.alerts.actionsAddTags.create` | `write` | AddTags Alerts V2 (POST /v2/alerts/{id}/actions/add_tags). |
| `alerts.actionsRemoveTags.create` | `incidentio.api.alerts.actionsRemoveTags.create` | `write` | RemoveTags Alerts V2. |
| `alerts.actionsResolve.create` | `incidentio.api.alerts.actionsResolve.create` | `write` | Resolve Alerts V2 (POST /v2/alerts/{id}/actions/resolve). |
| `alerts.actionsSetTags.create` | `incidentio.api.alerts.actionsSetTags.create` | `write` | SetTags Alerts V2 (POST /v2/alerts/{id}/actions/set_tags). |
| `alerts.get` | `incidentio.api.alerts.get` | `read` | Show Alerts V2 (GET /v2/alerts/{id}). |
| `alerts.list` | `incidentio.api.alerts.list` | `read` | List Alerts V2 (GET /v2/alerts). |
| `alertSources.actions.validate` | `incidentio.api.alertSources.actions.validate` | `write` | Validate Alert Sources V2. |
| `alertSources.create` | `incidentio.api.alertSources.create` | `destructive` | Create Alert Sources V2. |
| `alertSources.delete` | `incidentio.api.alertSources.delete` | `destructive` | Delete Alert Sources V2. |
| `alertSources.get` | `incidentio.api.alertSources.get` | `read` | Show Alert Sources V2. |
| `alertSources.list` | `incidentio.api.alertSources.list` | `read` | List Alert Sources V2. |
| `alertSources.replace` | `incidentio.api.alertSources.replace` | `destructive` | Update Alert Sources V2. |
| `alertTags.list` | `incidentio.api.alertTags.list` | `read` | ListAlertTags Alerts V2. |
| `announcementRules.create` | `incidentio.api.announcementRules.create` | `write` | Create Announcement Rules V2. |
| `announcementRules.delete` | `incidentio.api.announcementRules.delete` | `destructive` | Destroy Announcement Rules V2. |
| `announcementRules.get` | `incidentio.api.announcementRules.get` | `read` | Show Announcement Rules V2. |
| `announcementRules.list` | `incidentio.api.announcementRules.list` | `read` | List Announcement Rules V2. |
| `announcementRules.replace` | `incidentio.api.announcementRules.replace` | `write` | Update Announcement Rules V2. |
| `announcementTemplates.create` | `incidentio.api.announcementTemplates.create` | `write` | Create Announcement Templates V2. |
| `announcementTemplates.delete` | `incidentio.api.announcementTemplates.delete` | `destructive` | Destroy Announcement Templates V2. |
| `announcementTemplates.get` | `incidentio.api.announcementTemplates.get` | `read` | Show Announcement Templates V2. |
| `announcementTemplates.list` | `incidentio.api.announcementTemplates.list` | `read` | List Announcement Templates V2. |
| `announcementTemplates.replace` | `incidentio.api.announcementTemplates.replace` | `write` | Update Announcement Templates V2. |
| `apiKeys.actions.rotate` | `incidentio.api.apiKeys.actions.rotate` | `destructive` | Rotate API Keys V1 (POST /v1/api_keys/{id}/actions/rotate). |
| `apiKeys.create` | `incidentio.api.apiKeys.create` | `write` | Create API Keys V1 (POST /v1/api_keys). |
| `apiKeys.delete` | `incidentio.api.apiKeys.delete` | `destructive` | Delete API Keys V1 (DELETE /v1/api_keys/{id}). |
| `apiKeys.get` | `incidentio.api.apiKeys.get` | `read` | Show API Keys V1 (GET /v1/api_keys/{id}). |
| `apiKeys.list` | `incidentio.api.apiKeys.list` | `read` | List API Keys V1 (GET /v1/api_keys). |
| `apiKeys.replace` | `incidentio.api.apiKeys.replace` | `write` | Update API Keys V1 (PUT /v1/api_keys/{id}). |
| `apiReference.get` | `incidentio.api.apiReference.get` | `read` | OpenAPIV3 Utilities V1. |
| `auth.getIdentity` | `incidentio.api.auth.getIdentity` | `read` | Identity Utilities V1. |
| `callRoutes.allowedCallers.create` | `incidentio.api.callRoutes.allowedCallers.create` | `write` | CreateAllowedCaller Call Routes V3. |
| `callRoutes.allowedCallers.delete` | `incidentio.api.callRoutes.allowedCallers.delete` | `destructive` | DestroyAllowedCaller Call Routes V3. |
| `callRoutes.allowedCallers.get` | `incidentio.api.callRoutes.allowedCallers.get` | `read` | ShowAllowedCaller Call Routes V3. |
| `callRoutes.allowedCallers.list` | `incidentio.api.callRoutes.allowedCallers.list` | `read` | ListAllowedCallers Call Routes V3. |
| `callRoutes.allowedCallers.replace` | `incidentio.api.callRoutes.allowedCallers.replace` | `write` | UpdateAllowedCaller Call Routes V3. |
| `callRoutes.get` | `incidentio.api.callRoutes.get` | `read` | Show Call Routes V3 (GET /v3/call_routes/{id}). |
| `callRoutes.list` | `incidentio.api.callRoutes.list` | `read` | List Call Routes V3 (GET /v3/call_routes). |
| `callRoutes.options.create` | `incidentio.api.callRoutes.options.create` | `write` | CreateOption Call Routes V3. |
| `callRoutes.options.delete` | `incidentio.api.callRoutes.options.delete` | `destructive` | DestroyOption Call Routes V3. |
| `callRoutes.options.get` | `incidentio.api.callRoutes.options.get` | `read` | ShowOption Call Routes V3. |
| `callRoutes.options.list` | `incidentio.api.callRoutes.options.list` | `read` | ListOptions Call Routes V3. |
| `callRoutes.options.replace` | `incidentio.api.callRoutes.options.replace` | `write` | UpdateOption Call Routes V3. |
| `callRoutes.replace` | `incidentio.api.callRoutes.replace` | `write` | Update Call Routes V3. |
| `callSessions.list` | `incidentio.api.callSessions.list` | `read` | List Call Sessions V2. |
| `callTranscriptEntries.list` | `incidentio.api.callTranscriptEntries.list` | `read` | List Call Transcript Entries V2. |
| `catalogEntries.actionsBulkArchive.create` | `incidentio.api.catalogEntries.actionsBulkArchive.create` | `write` | BulkArchiveEntries Catalog V3. |
| `catalogEntries.actionsBulkUpdate.create` | `incidentio.api.catalogEntries.actionsBulkUpdate.create` | `write` | BulkUpdateEntries Catalog V3. |
| `catalogEntries.create` | `incidentio.api.catalogEntries.create` | `write` | CreateEntry Catalog V3. |
| `catalogEntries.delete` | `incidentio.api.catalogEntries.delete` | `destructive` | DestroyEntry Catalog V3. |
| `catalogEntries.get` | `incidentio.api.catalogEntries.get` | `read` | ShowEntry Catalog V3. |
| `catalogEntries.list` | `incidentio.api.catalogEntries.list` | `read` | ListEntries Catalog V3. |
| `catalogEntries.replace` | `incidentio.api.catalogEntries.replace` | `write` | UpdateEntry Catalog V3. |
| `catalogResources.list` | `incidentio.api.catalogResources.list` | `read` | ListResources Catalog V3. |
| `catalogTypes.actionsUpdateSchema.create` | `incidentio.api.catalogTypes.actionsUpdateSchema.create` | `write` | UpdateTypeSchema Catalog V3. |
| `catalogTypes.create` | `incidentio.api.catalogTypes.create` | `write` | CreateType Catalog V3. |
| `catalogTypes.delete` | `incidentio.api.catalogTypes.delete` | `destructive` | DestroyType Catalog V3. |
| `catalogTypes.get` | `incidentio.api.catalogTypes.get` | `read` | ShowType Catalog V3 (GET /v3/catalog_types/{id}). |
| `catalogTypes.list` | `incidentio.api.catalogTypes.list` | `read` | ListTypes Catalog V3. |
| `catalogTypes.replace` | `incidentio.api.catalogTypes.replace` | `write` | UpdateType Catalog V3. |
| `customFieldOptions.create` | `incidentio.api.customFieldOptions.create` | `write` | Create Custom Field Options V1. |
| `customFieldOptions.delete` | `incidentio.api.customFieldOptions.delete` | `destructive` | Delete Custom Field Options V1. |
| `customFieldOptions.get` | `incidentio.api.customFieldOptions.get` | `read` | Show Custom Field Options V1. |
| `customFieldOptions.list` | `incidentio.api.customFieldOptions.list` | `read` | List Custom Field Options V1. |
| `customFieldOptions.replace` | `incidentio.api.customFieldOptions.replace` | `write` | Update Custom Field Options V1. |
| `customFields.create` | `incidentio.api.customFields.create` | `write` | Create Custom Fields V2. |
| `customFields.delete` | `incidentio.api.customFields.delete` | `destructive` | Delete Custom Fields V2. |
| `customFields.get` | `incidentio.api.customFields.get` | `read` | Show Custom Fields V2. |
| `customFields.list` | `incidentio.api.customFields.list` | `read` | List Custom Fields V2. |
| `customFields.replace` | `incidentio.api.customFields.replace` | `write` | Update Custom Fields V2. |
| `escalationPaths.create` | `incidentio.api.escalationPaths.create` | `destructive` | Create Escalation Paths V3. |
| `escalationPaths.delete` | `incidentio.api.escalationPaths.delete` | `destructive` | Destroy Escalation Paths V3. |
| `escalationPaths.get` | `incidentio.api.escalationPaths.get` | `read` | Show Escalation Paths V3. |
| `escalationPaths.list` | `incidentio.api.escalationPaths.list` | `read` | List Escalation Paths V3. |
| `escalationPaths.replace` | `incidentio.api.escalationPaths.replace` | `destructive` | Update Escalation Paths V3. |
| `escalationPathTemplates.create` | `incidentio.api.escalationPathTemplates.create` | `destructive` | Create Escalation Path Templates V3. |
| `escalationPathTemplates.delete` | `incidentio.api.escalationPathTemplates.delete` | `destructive` | Destroy Escalation Path Templates V3. |
| `escalationPathTemplates.get` | `incidentio.api.escalationPathTemplates.get` | `read` | Show Escalation Path Templates V3. |
| `escalationPathTemplates.list` | `incidentio.api.escalationPathTemplates.list` | `read` | List Escalation Path Templates V3. |
| `escalationPathTemplates.replace` | `incidentio.api.escalationPathTemplates.replace` | `destructive` | Update Escalation Path Templates V3. |
| `escalations.actionsCancel.create` | `incidentio.api.escalations.actionsCancel.create` | `write` | CancelEscalation Escalations V3. |
| `escalations.actionsCheckPermissions.create` | `incidentio.api.escalations.actionsCheckPermissions.create` | `write` | CheckEscalationPermissions Escalations V3. |
| `escalations.actionsReassign.create` | `incidentio.api.escalations.actionsReassign.create` | `write` | ReassignEscalation Escalations V3. |
| `escalations.actionsRespond.create` | `incidentio.api.escalations.actionsRespond.create` | `write` | RespondEscalation Escalations V3. |
| `escalations.create` | `incidentio.api.escalations.create` | `destructive` | Create Escalations V3. |
| `escalations.get` | `incidentio.api.escalations.get` | `read` | Show Escalations V3 (GET /v3/escalations/{id}). |
| `escalations.list` | `incidentio.api.escalations.list` | `read` | List Escalations V3 (GET /v3/escalations). |
| `followUps.actionsConnectExternalIssue.create` | `incidentio.api.followUps.actionsConnectExternalIssue.create` | `write` | ConnectExternalIssue Follow-ups V3. |
| `followUps.actionsCreateFromLink.create` | `incidentio.api.followUps.actionsCreateFromLink.create` | `write` | CreateFromLink Follow-ups V3. |
| `followUps.create` | `incidentio.api.followUps.create` | `write` | Create Follow-ups V3. |
| `followUps.delete` | `incidentio.api.followUps.delete` | `destructive` | Delete Follow-ups V3. |
| `followUps.get` | `incidentio.api.followUps.get` | `read` | Show Follow-ups V3 (GET /v3/follow_ups/{id}). |
| `followUps.list` | `incidentio.api.followUps.list` | `read` | List Follow-ups V3 (GET /v3/follow_ups). |
| `followUps.replace` | `incidentio.api.followUps.replace` | `write` | Update Follow-ups V3. |
| `glossaryEntries.actionsUpdateRanks.replace` | `incidentio.api.glossaryEntries.actionsUpdateRanks.replace` | `write` | UpdateRanks Glossary Entries V2. |
| `glossaryEntries.create` | `incidentio.api.glossaryEntries.create` | `write` | Create Glossary Entries V2. |
| `glossaryEntries.delete` | `incidentio.api.glossaryEntries.delete` | `destructive` | Destroy Glossary Entries V2. |
| `glossaryEntries.get` | `incidentio.api.glossaryEntries.get` | `read` | Show Glossary Entries V2. |
| `glossaryEntries.list` | `incidentio.api.glossaryEntries.list` | `read` | List Glossary Entries V2. |
| `glossaryEntries.replace` | `incidentio.api.glossaryEntries.replace` | `write` | Update Glossary Entries V2. |
| `heartbeat.ping.create` | `incidentio.api.heartbeat.ping.create` | `write` | Ping Heartbeat V2 (POST /v2/heartbeat/{alert_source_config_id}/ping). |
| `heartbeat.ping.get` | `incidentio.api.heartbeat.ping.get` | `read` | Ping Heartbeat V2 (GET /v2/heartbeat/{alert_source_config_id}/ping). |
| `incidentActivityLogEntries.list` | `incidentio.api.incidentActivityLogEntries.list` | `read` | List Incident Activity Log Entries V2. |
| `incidentAlerts.actionsTransition.create` | `incidentio.api.incidentAlerts.actionsTransition.create` | `write` | TransitionIncidentAlert Alerts V2. |
| `incidentAlerts.create` | `incidentio.api.incidentAlerts.create` | `write` | CreateIncidentAlert Alerts V2. |
| `incidentAlerts.list` | `incidentio.api.incidentAlerts.list` | `read` | ListIncidentAlerts Alerts V2. |
| `incidentAttachments.create` | `incidentio.api.incidentAttachments.create` | `write` | Create Incident Attachments V1. |
| `incidentAttachments.delete` | `incidentio.api.incidentAttachments.delete` | `destructive` | Delete Incident Attachments V1. |
| `incidentAttachments.list` | `incidentio.api.incidentAttachments.list` | `read` | List Incident Attachments V1. |
| `incidentForms.create` | `incidentio.api.incidentForms.create` | `write` | Create Incident Forms V3. |
| `incidentForms.delete` | `incidentio.api.incidentForms.delete` | `destructive` | Delete Incident Forms V3. |
| `incidentForms.get` | `incidentio.api.incidentForms.get` | `read` | Show Incident Forms V3. |
| `incidentForms.list` | `incidentio.api.incidentForms.list` | `read` | List Incident Forms V3. |
| `incidentForms.replace` | `incidentio.api.incidentForms.replace` | `write` | Update Incident Forms V3. |
| `incidentMemberships.actions.revoke` | `incidentio.api.incidentMemberships.actions.revoke` | `destructive` | Revoke Incident Memberships V1. |
| `incidentMemberships.create` | `incidentio.api.incidentMemberships.create` | `write` | Create Incident Memberships V1. |
| `incidentParticipants.list` | `incidentio.api.incidentParticipants.list` | `read` | List IncidentParticipants V2. |
| `incidentParticipantWorkloadHours.list` | `incidentio.api.incidentParticipantWorkloadHours.list` | `read` | ListHours IncidentParticipantWorkloads V2. |
| `incidentParticipantWorkloads.list` | `incidentio.api.incidentParticipantWorkloads.list` | `read` | List IncidentParticipantWorkloads V2. |
| `incidentRelationships.list` | `incidentio.api.incidentRelationships.list` | `read` | List Incident Relationships V1. |
| `incidentRoles.create` | `incidentio.api.incidentRoles.create` | `write` | Create Incident Roles V2. |
| `incidentRoles.delete` | `incidentio.api.incidentRoles.delete` | `destructive` | Delete Incident Roles V2. |
| `incidentRoles.get` | `incidentio.api.incidentRoles.get` | `read` | Show Incident Roles V2. |
| `incidentRoles.list` | `incidentio.api.incidentRoles.list` | `read` | List Incident Roles V2. |
| `incidentRoles.replace` | `incidentio.api.incidentRoles.replace` | `write` | Update Incident Roles V2. |
| `incidents.actionsConnectExternalIssue.create` | `incidentio.api.incidents.actionsConnectExternalIssue.create` | `write` | ConnectExternalIssue Incidents V2. |
| `incidents.actionsEdit.create` | `incidentio.api.incidents.actionsEdit.create` | `destructive` | Edit Incidents V2 (POST /v2/incidents/{id}/actions/edit). |
| `incidents.actionsImportPostmortemDocument.create` | `incidentio.api.incidents.actionsImportPostmortemDocument.create` | `write` | ImportPostmortemDocument Incidents V2. |
| `incidents.create` | `incidentio.api.incidents.create` | `destructive` | Create Incidents V2 (POST /v2/incidents). |
| `incidents.get` | `incidentio.api.incidents.get` | `read` | Show Incidents V2 (GET /v2/incidents/{id}). |
| `incidents.list` | `incidentio.api.incidents.list` | `read` | List Incidents V2 (GET /v2/incidents). |
| `incidentStatuses.create` | `incidentio.api.incidentStatuses.create` | `write` | Create Incident Statuses V1. |
| `incidentStatuses.delete` | `incidentio.api.incidentStatuses.delete` | `destructive` | Delete Incident Statuses V1. |
| `incidentStatuses.get` | `incidentio.api.incidentStatuses.get` | `read` | Show Incident Statuses V1. |
| `incidentStatuses.list` | `incidentio.api.incidentStatuses.list` | `read` | List Incident Statuses V1. |
| `incidentStatuses.replace` | `incidentio.api.incidentStatuses.replace` | `write` | Update Incident Statuses V1. |
| `incidentTeamMemberships.actions.revoke` | `incidentio.api.incidentTeamMemberships.actions.revoke` | `destructive` | Revoke Incident Team Memberships V1. |
| `incidentTeamMemberships.create` | `incidentio.api.incidentTeamMemberships.create` | `write` | Create Incident Team Memberships V1. |
| `incidentTemplates.actions.validate` | `incidentio.api.incidentTemplates.actions.validate` | `write` | Validate Incident Templates V1. |
| `incidentTemplates.create` | `incidentio.api.incidentTemplates.create` | `write` | Create Incident Templates V1. |
| `incidentTemplates.delete` | `incidentio.api.incidentTemplates.delete` | `destructive` | Destroy Incident Templates V1. |
| `incidentTemplates.get` | `incidentio.api.incidentTemplates.get` | `read` | Show Incident Templates V1. |
| `incidentTemplates.list` | `incidentio.api.incidentTemplates.list` | `read` | List Incident Templates V1. |
| `incidentTemplates.replace` | `incidentio.api.incidentTemplates.replace` | `write` | Update Incident Templates V1. |
| `incidentTimelineItems.create` | `incidentio.api.incidentTimelineItems.create` | `write` | Create Incident Timeline Items V2. |
| `incidentTimelineItems.list` | `incidentio.api.incidentTimelineItems.list` | `read` | List Incident Timeline Items V2. |
| `incidentTimelineItems.update` | `incidentio.api.incidentTimelineItems.update` | `write` | Update Incident Timeline Items V2. |
| `incidentTimestamps.get` | `incidentio.api.incidentTimestamps.get` | `read` | Show Incident Timestamps V2. |
| `incidentTimestamps.list` | `incidentio.api.incidentTimestamps.list` | `read` | List Incident Timestamps V2. |
| `incidentTypes.get` | `incidentio.api.incidentTypes.get` | `read` | Show Incident Types V1. |
| `incidentTypes.list` | `incidentio.api.incidentTypes.list` | `read` | List Incident Types V1. |
| `incidentUpdates.create` | `incidentio.api.incidentUpdates.create` | `destructive` | Create Incident Updates V2. |
| `incidentUpdates.list` | `incidentio.api.incidentUpdates.list` | `read` | List Incident Updates V2. |
| `ipAllowlists.get` | `incidentio.api.ipAllowlists.get` | `read` | ShowIPAllowlist IPAllowlists V1. |
| `ipAllowlists.replace` | `incidentio.api.ipAllowlists.replace` | `write` | UpdateIPAllowlist IPAllowlists V1. |
| `ipRanges.list` | `incidentio.api.ipRanges.list` | `read` | IPRanges Utilities V1. |
| `maintenanceWindows.create` | `incidentio.api.maintenanceWindows.create` | `destructive` | Create MaintenanceWindows V1. |
| `maintenanceWindows.delete` | `incidentio.api.maintenanceWindows.delete` | `destructive` | Delete MaintenanceWindows V1. |
| `maintenanceWindows.get` | `incidentio.api.maintenanceWindows.get` | `read` | Show MaintenanceWindows V1. |
| `maintenanceWindows.list` | `incidentio.api.maintenanceWindows.list` | `read` | List MaintenanceWindows V1. |
| `maintenanceWindows.replace` | `incidentio.api.maintenanceWindows.replace` | `destructive` | Update MaintenanceWindows V1. |
| `managedResources.create` | `incidentio.api.managedResources.create` | `write` | CreateManagedResource Managed Resources V2. |
| `onCallNotificationPauses.get` | `incidentio.api.onCallNotificationPauses.get` | `read` | Show On-call Notification Pauses V2. |
| `onCallNotificationPauses.list` | `incidentio.api.onCallNotificationPauses.list` | `read` | List On-call Notification Pauses V2. |
| `payConfigs.create` | `incidentio.api.payConfigs.create` | `write` | Create Pay Configs V2. |
| `payConfigs.delete` | `incidentio.api.payConfigs.delete` | `destructive` | Destroy Pay Configs V2. |
| `payConfigs.get` | `incidentio.api.payConfigs.get` | `read` | Show Pay Configs V2 (GET /v2/pay_configs/{id}). |
| `payConfigs.list` | `incidentio.api.payConfigs.list` | `read` | List Pay Configs V2 (GET /v2/pay_configs). |
| `payConfigs.oneOffRules.create` | `incidentio.api.payConfigs.oneOffRules.create` | `write` | CreateOneOffRule Pay Configs V2. |
| `payConfigs.oneOffRules.delete` | `incidentio.api.payConfigs.oneOffRules.delete` | `destructive` | DestroyOneOffRule Pay Configs V2. |
| `payConfigs.oneOffRules.get` | `incidentio.api.payConfigs.oneOffRules.get` | `read` | ShowOneOffRule Pay Configs V2. |
| `payConfigs.oneOffRules.list` | `incidentio.api.payConfigs.oneOffRules.list` | `read` | ListOneOffRules Pay Configs V2. |
| `payConfigs.oneOffRules.replace` | `incidentio.api.payConfigs.oneOffRules.replace` | `write` | UpdateOneOffRule Pay Configs V2. |
| `payConfigs.replace` | `incidentio.api.payConfigs.replace` | `write` | Update Pay Configs V2. |
| `payConfigs.weeklyRules.create` | `incidentio.api.payConfigs.weeklyRules.create` | `write` | CreateWeeklyRule Pay Configs V2. |
| `payConfigs.weeklyRules.delete` | `incidentio.api.payConfigs.weeklyRules.delete` | `destructive` | DestroyWeeklyRule Pay Configs V2. |
| `payConfigs.weeklyRules.get` | `incidentio.api.payConfigs.weeklyRules.get` | `read` | ShowWeeklyRule Pay Configs V2. |
| `payConfigs.weeklyRules.list` | `incidentio.api.payConfigs.weeklyRules.list` | `read` | ListWeeklyRules Pay Configs V2. |
| `payConfigs.weeklyRules.replace` | `incidentio.api.payConfigs.weeklyRules.replace` | `write` | UpdateWeeklyRule Pay Configs V2. |
| `payReports.actions.publish` | `incidentio.api.payReports.actions.publish` | `destructive` | Publish Pay Reports V2. |
| `payReports.actionsUnpublish.create` | `incidentio.api.payReports.actionsUnpublish.create` | `write` | Unpublish Pay Reports V2. |
| `payReports.create` | `incidentio.api.payReports.create` | `write` | Create Pay Reports V2. |
| `payReports.delete` | `incidentio.api.payReports.delete` | `destructive` | Destroy Pay Reports V2. |
| `payReports.download.get` | `incidentio.api.payReports.download.get` | `read` | Download Pay Reports V2. |
| `payReports.get` | `incidentio.api.payReports.get` | `read` | Show Pay Reports V2 (GET /v2/pay_reports/{id}). |
| `payReports.list` | `incidentio.api.payReports.list` | `read` | List Pay Reports V2 (GET /v2/pay_reports). |
| `policies.create` | `incidentio.api.policies.create` | `write` | Create Policies V2 (POST /v2/policies). |
| `policies.delete` | `incidentio.api.policies.delete` | `destructive` | Delete Policies V2 (DELETE /v2/policies/{id}). |
| `policies.get` | `incidentio.api.policies.get` | `read` | Show Policies V2 (GET /v2/policies/{id}). |
| `policies.list` | `incidentio.api.policies.list` | `read` | List Policies V2 (GET /v2/policies). |
| `policies.replace` | `incidentio.api.policies.replace` | `write` | Update Policies V2 (PUT /v2/policies/{id}). |
| `policyFindings.actions.restore` | `incidentio.api.policyFindings.actions.restore` | `write` | Restore Policy Findings V2. |
| `policyFindings.actionsDismiss.create` | `incidentio.api.policyFindings.actionsDismiss.create` | `write` | Dismiss Policy Findings V2. |
| `policyFindings.get` | `incidentio.api.policyFindings.get` | `read` | Show Policy Findings V2. |
| `policyFindings.list` | `incidentio.api.policyFindings.list` | `read` | List Policy Findings V2. |
| `postmortemDocuments.actionsAttach.create` | `incidentio.api.postmortemDocuments.actionsAttach.create` | `write` | Attach PostmortemDocuments V1. |
| `postmortemDocuments.content.get` | `incidentio.api.postmortemDocuments.content.get` | `read` | ShowContent PostmortemDocuments V1. |
| `postmortemDocuments.get` | `incidentio.api.postmortemDocuments.get` | `read` | Show PostmortemDocuments V1. |
| `postmortemDocuments.list` | `incidentio.api.postmortemDocuments.list` | `read` | List PostmortemDocuments V1. |
| `postmortemDocuments.replace` | `incidentio.api.postmortemDocuments.replace` | `write` | UpdateStatus PostmortemDocuments V1. |
| `scheduleEntries.list` | `incidentio.api.scheduleEntries.list` | `read` | ListScheduleEntries Schedules V2. |
| `scheduleOverrides.create` | `incidentio.api.scheduleOverrides.create` | `write` | CreateOverride Schedules V2. |
| `scheduleOverrides.delete` | `incidentio.api.scheduleOverrides.delete` | `destructive` | DestroyOverride Schedules V2. |
| `scheduleOverrides.get` | `incidentio.api.scheduleOverrides.get` | `read` | ShowOverride Schedules V2. |
| `scheduleOverrides.list` | `incidentio.api.scheduleOverrides.list` | `read` | ListOverrides Schedules V2. |
| `scheduleOverrides.replace` | `incidentio.api.scheduleOverrides.replace` | `write` | UpdateOverride Schedules V2. |
| `schedules.actionsPreviewEntries.create` | `incidentio.api.schedules.actionsPreviewEntries.create` | `write` | PreviewScheduleEntries Schedules V2. |
| `schedules.create` | `incidentio.api.schedules.create` | `write` | Create Schedules V2 (POST /v2/schedules). |
| `schedules.delete` | `incidentio.api.schedules.delete` | `destructive` | Destroy Schedules V2. |
| `schedules.get` | `incidentio.api.schedules.get` | `read` | Show Schedules V2 (GET /v2/schedules/{id}). |
| `schedules.list` | `incidentio.api.schedules.list` | `read` | List Schedules V2 (GET /v2/schedules). |
| `schedules.replace` | `incidentio.api.schedules.replace` | `write` | Update Schedules V2 (PUT /v2/schedules/{id}). |
| `schedules.replicas.create` | `incidentio.api.schedules.replicas.create` | `write` | CreateScheduleReplica Schedules V2. |
| `schedules.replicas.delete` | `incidentio.api.schedules.replicas.delete` | `destructive` | DestroyScheduleReplica Schedules V2. |
| `schedules.replicas.get` | `incidentio.api.schedules.replicas.get` | `read` | ShowScheduleReplica Schedules V2. |
| `schedules.replicas.list` | `incidentio.api.schedules.replicas.list` | `read` | ListScheduleReplicas Schedules V2. |
| `schedules.syncRules.create` | `incidentio.api.schedules.syncRules.create` | `write` | CreateScheduleSyncRule Schedules V2. |
| `schedules.syncRules.delete` | `incidentio.api.schedules.syncRules.delete` | `destructive` | DestroyScheduleSyncRule Schedules V2. |
| `schedules.syncRules.get` | `incidentio.api.schedules.syncRules.get` | `read` | ShowScheduleSyncRule Schedules V2. |
| `schedules.syncRules.list` | `incidentio.api.schedules.syncRules.list` | `read` | ListScheduleSyncRules Schedules V2. |
| `schedules.syncRules.replace` | `incidentio.api.schedules.syncRules.replace` | `write` | UpdateScheduleSyncRule Schedules V2. |
| `scheduleSyncTargets.create` | `incidentio.api.scheduleSyncTargets.create` | `write` | Create Schedule Sync Targets V2. |
| `scheduleSyncTargets.delete` | `incidentio.api.scheduleSyncTargets.delete` | `destructive` | Destroy Schedule Sync Targets V2. |
| `scheduleSyncTargets.get` | `incidentio.api.scheduleSyncTargets.get` | `read` | Show Schedule Sync Targets V2. |
| `scheduleSyncTargets.list` | `incidentio.api.scheduleSyncTargets.list` | `read` | List Schedule Sync Targets V2. |
| `scheduleSyncTargets.replace` | `incidentio.api.scheduleSyncTargets.replace` | `write` | Update Schedule Sync Targets V2. |
| `secrets.actions.rotate` | `incidentio.api.secrets.actions.rotate` | `destructive` | Rotate Secrets V2 (POST /v2/secrets/{id}/actions/rotate). |
| `secrets.create` | `incidentio.api.secrets.create` | `write` | Create Secrets V2 (POST /v2/secrets). |
| `secrets.delete` | `incidentio.api.secrets.delete` | `destructive` | Destroy Secrets V2 (DELETE /v2/secrets/{id}). |
| `secrets.get` | `incidentio.api.secrets.get` | `read` | Show Secrets V2 (GET /v2/secrets/{id}). |
| `secrets.list` | `incidentio.api.secrets.list` | `read` | List Secrets V2 (GET /v2/secrets). |
| `secrets.replace` | `incidentio.api.secrets.replace` | `write` | Update Secrets V2 (PUT /v2/secrets/{id}). |
| `severities.create` | `incidentio.api.severities.create` | `write` | Create Severities V1. |
| `severities.delete` | `incidentio.api.severities.delete` | `destructive` | Delete Severities V1. |
| `severities.get` | `incidentio.api.severities.get` | `read` | Show Severities V1 (GET /v1/severities/{id}). |
| `severities.list` | `incidentio.api.severities.list` | `read` | List Severities V1 (GET /v1/severities). |
| `severities.replace` | `incidentio.api.severities.replace` | `write` | Update Severities V1. |
| `statusPageComponents.create` | `incidentio.api.statusPageComponents.create` | `write` | Create Status Page Components V2. |
| `statusPageComponents.delete` | `incidentio.api.statusPageComponents.delete` | `destructive` | Destroy Status Page Components V2. |
| `statusPageComponents.get` | `incidentio.api.statusPageComponents.get` | `read` | Show Status Page Components V2. |
| `statusPageComponents.list` | `incidentio.api.statusPageComponents.list` | `read` | List Status Page Components V2. |
| `statusPageComponents.replace` | `incidentio.api.statusPageComponents.replace` | `write` | Update Status Page Components V2. |
| `statusPageIncidents.create` | `incidentio.api.statusPageIncidents.create` | `destructive` | CreateStatusPageIncident Status Pages V2. |
| `statusPageIncidents.get` | `incidentio.api.statusPageIncidents.get` | `read` | ShowStatusPageIncident Status Pages V2. |
| `statusPageIncidents.list` | `incidentio.api.statusPageIncidents.list` | `read` | ListStatusPageIncidents Status Pages V2. |
| `statusPageIncidents.replace` | `incidentio.api.statusPageIncidents.replace` | `write` | UpdateStatusPageIncident Status Pages V2. |
| `statusPageIncidentUpdates.create` | `incidentio.api.statusPageIncidentUpdates.create` | `destructive` | CreateStatusPageIncidentUpdate Status Pages V2. |
| `statusPageMaintenances.create` | `incidentio.api.statusPageMaintenances.create` | `destructive` | CreateStatusPageMaintenance Status Pages V2. |
| `statusPageMaintenances.delete` | `incidentio.api.statusPageMaintenances.delete` | `destructive` | DeleteStatusPageMaintenance Status Pages V2. |
| `statusPageMaintenances.get` | `incidentio.api.statusPageMaintenances.get` | `read` | ShowStatusPageMaintenance Status Pages V2. |
| `statusPageMaintenances.list` | `incidentio.api.statusPageMaintenances.list` | `read` | ListStatusPageMaintenances Status Pages V2. |
| `statusPageMaintenances.replace` | `incidentio.api.statusPageMaintenances.replace` | `write` | UpdateStatusPageMaintenance Status Pages V2. |
| `statusPageMaintenanceUpdates.create` | `incidentio.api.statusPageMaintenanceUpdates.create` | `destructive` | CreateStatusPageMaintenanceUpdate Status Pages V2. |
| `statusPageRetrospectiveIncidents.create` | `incidentio.api.statusPageRetrospectiveIncidents.create` | `write` | CreateStatusPageRetrospectiveIncident Status Pages V2. |
| `statusPages.componentsAvailability.get` | `incidentio.api.statusPages.componentsAvailability.get` | `read` | ShowStatusPageComponentAvailability Status Pages V2. |
| `statusPages.customers.get` | `incidentio.api.statusPages.customers.get` | `read` | ShowStatusPageCustomerPage Status Pages V2. |
| `statusPages.get` | `incidentio.api.statusPages.get` | `read` | ShowStatusPage Status Pages V2. |
| `statusPages.incidentsResponseIncidents.get` | `incidentio.api.statusPages.incidentsResponseIncidents.get` | `read` | ListResponseIncidents Status Pages V1. |
| `statusPages.list` | `incidentio.api.statusPages.list` | `read` | ListStatusPages Status Pages V2. |
| `statusPageStructures.get` | `incidentio.api.statusPageStructures.get` | `read` | ShowStatusPageStructure Status Pages V2. |
| `teamGroupingPreferences.create` | `incidentio.api.teamGroupingPreferences.create` | `write` | Create Team Grouping Preferences V3. |
| `teamGroupingPreferences.delete` | `incidentio.api.teamGroupingPreferences.delete` | `destructive` | Delete Team Grouping Preferences V3. |
| `teamGroupingPreferences.get` | `incidentio.api.teamGroupingPreferences.get` | `read` | Show Team Grouping Preferences V3. |
| `teamGroupingPreferences.list` | `incidentio.api.teamGroupingPreferences.list` | `read` | List Team Grouping Preferences V3. |
| `teamGroupingPreferences.replace` | `incidentio.api.teamGroupingPreferences.replace` | `write` | Update Team Grouping Preferences V3. |
| `teams.get` | `incidentio.api.teams.get` | `read` | Show Teams V3 (GET /v3/teams/{id}). |
| `teams.list` | `incidentio.api.teams.list` | `read` | List Teams V3 (GET /v3/teams). |
| `telemetry.dataSources.replace` | `incidentio.api.telemetry.dataSources.replace` | `write` | UpdateDataSource Telemetry V2. |
| `users.actionsRevokeSessions.create` | `incidentio.api.users.actionsRevokeSessions.create` | `destructive` | RevokeSessions Users V2. |
| `users.get` | `incidentio.api.users.get` | `read` | Show Users V2 (GET /v2/users/{id}). |
| `users.list` | `incidentio.api.users.list` | `read` | List Users V2 (GET /v2/users). |
| `users.notificationMethods.get` | `incidentio.api.users.notificationMethods.get` | `read` | ListNotificationMethods Users V2. |
| `users.notificationRules.get` | `incidentio.api.users.notificationRules.get` | `read` | ListNotificationRules Users V2. |
| `users.pagingProvider.create` | `incidentio.api.users.pagingProvider.create` | `write` | UpdatePagingProvider Users V2. |
| `users.pagingProvider.get` | `incidentio.api.users.pagingProvider.get` | `read` | ShowPagingProvider Users V2. |
| `workflowRuns.get` | `incidentio.api.workflowRuns.get` | `read` | Show WorkflowRuns V2. |
| `workflowRuns.list` | `incidentio.api.workflowRuns.list` | `read` | List WorkflowRuns V2. |
| `workflows.create` | `incidentio.api.workflows.create` | `write` | CreateWorkflow Workflows V2. |
| `workflows.delete` | `incidentio.api.workflows.delete` | `destructive` | DestroyWorkflow Workflows V2. |
| `workflows.get` | `incidentio.api.workflows.get` | `read` | ShowWorkflow Workflows V2. |
| `workflows.list` | `incidentio.api.workflows.list` | `read` | ListWorkflows Workflows V2. |
| `workflows.replace` | `incidentio.api.workflows.replace` | `write` | UpdateWorkflow Workflows V2. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 30 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/incidentio

## License

Apache-2.0
