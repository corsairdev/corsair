# @corsair-dev/mailgun

Send email and manage Mailgun domains, templates, lists, and delivery settings.

## Install

```bash
pnpm add @corsair-dev/mailgun
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accountManagement.accounts.update` | `mailgun.api.accountManagement.accounts.update` | `write` | Update variable account settings. |
| `accountManagement.authRecipients.add` | `mailgun.api.accountManagement.authRecipients.add` | `destructive` | Add authorized email recipient for a sandbox domain. |
| `accountManagement.authRecipients.delete` | `mailgun.api.accountManagement.authRecipients.delete` | `destructive` | Remove an authorized sandbox domain email recipient. |
| `accountManagement.authRecipients.list` | `mailgun.api.accountManagement.authRecipients.list` | `read` | Get authorized email recipients for a sandbox domain. |
| `accountManagement.features.update` | `mailgun.api.accountManagement.features.update` | `write` | Update account feature. |
| `accountManagement.httpSigningKey.create` | `mailgun.api.accountManagement.httpSigningKey.create` | `destructive` | Create or regenerate webhook signing key on an account. |
| `accountManagement.httpSigningKey.get` | `mailgun.api.accountManagement.httpSigningKey.get` | `read` | Get webhook signing key saved on the account. |
| `accountManagement.resendActivationEmail.resend` | `mailgun.api.accountManagement.resendActivationEmail.resend` | `destructive` | Resend account activation email to the account owner. |
| `accountTemplates.copy.update` | `mailgun.api.accountTemplates.copy.update` | `write` | Copy a template (PUT /v4/templates/{template_name}/copy). |
| `accountTemplates.rename.update` | `mailgun.api.accountTemplates.rename.update` | `write` | Rename a template (PUT /v4/templates/{template_name}/rename/{new_template_name}). |
| `accountTemplates.templates.create` | `mailgun.api.accountTemplates.templates.create` | `write` | Create an account-level template. |
| `accountTemplates.templates.delete` | `mailgun.api.accountTemplates.templates.delete` | `destructive` | Delete an account-level template. |
| `accountTemplates.templates.deleteAll` | `mailgun.api.accountTemplates.templates.deleteAll` | `destructive` | Delete all account-level templates. |
| `accountTemplates.templates.get` | `mailgun.api.accountTemplates.templates.get` | `read` | Get an account-level template. |
| `accountTemplates.templates.list` | `mailgun.api.accountTemplates.templates.list` | `read` | Get account-level templates. |
| `accountTemplates.templates.update` | `mailgun.api.accountTemplates.templates.update` | `write` | Update an account-level template. |
| `accountTemplates.versions.create` | `mailgun.api.accountTemplates.versions.create` | `write` | Create an account-level template version. |
| `accountTemplates.versions.delete` | `mailgun.api.accountTemplates.versions.delete` | `destructive` | Delete an account-level template version. |
| `accountTemplates.versions.get` | `mailgun.api.accountTemplates.versions.get` | `read` | Get an account-level template version. |
| `accountTemplates.versions.list` | `mailgun.api.accountTemplates.versions.list` | `read` | Get all account-level template versions. |
| `accountTemplates.versions.update` | `mailgun.api.accountTemplates.versions.update` | `write` | Update an account-level template version. |
| `accountTemplates.versionsCopy.update` | `mailgun.api.accountTemplates.versionsCopy.update` | `write` | Copy an account-level template version. |
| `accountWebhooks.delete` | `mailgun.api.accountWebhooks.delete` | `destructive` | Delete account-level webhook by ID. |
| `accountWebhooks.deleteMany` | `mailgun.api.accountWebhooks.deleteMany` | `destructive` | Delete account-level webhooks. |
| `accountWebhooks.list` | `mailgun.api.accountWebhooks.list` | `read` | List account-level webhooks. |
| `accountWebhooks.webhooks.create` | `mailgun.api.accountWebhooks.webhooks.create` | `write` | Create an account-level webhook. |
| `accountWebhooks.webhooks.get` | `mailgun.api.accountWebhooks.webhooks.get` | `read` | Get account-level webhook by ID. |
| `accountWebhooks.webhooks.update` | `mailgun.api.accountWebhooks.webhooks.update` | `write` | Update an account-level webhook. |
| `alerts.email.test` | `mailgun.api.alerts.email.test` | `destructive` | Test message (POST /v1/alerts/email/test). |
| `alerts.events.list` | `mailgun.api.alerts.events.list` | `read` | List events (GET /v1/alerts/events). |
| `alerts.settings.list` | `mailgun.api.alerts.settings.list` | `read` | List Alerts (GET /v1/alerts/settings). |
| `alerts.settingsEvents.add` | `mailgun.api.alerts.settingsEvents.add` | `write` | Add Alert (POST /v1/alerts/settings/events). |
| `alerts.settingsEvents.delete` | `mailgun.api.alerts.settingsEvents.delete` | `destructive` | Remove Alert (DELETE /v1/alerts/settings/events/{id}). |
| `alerts.settingsEvents.update` | `mailgun.api.alerts.settingsEvents.update` | `write` | Update Alert (PUT /v1/alerts/settings/events/{id}). |
| `alerts.settingsSlack.delete` | `mailgun.api.alerts.settingsSlack.delete` | `destructive` | Delete Slack settings. |
| `alerts.settingsSlack.update` | `mailgun.api.alerts.settingsSlack.update` | `write` | Update Slack settings. |
| `alerts.settingsWebhooksSigningKey.update` | `mailgun.api.alerts.settingsWebhooksSigningKey.update` | `write` | Reset Webhook Signing Key. |
| `alerts.slack.test` | `mailgun.api.alerts.slack.test` | `write` | Test message (POST /v1/alerts/slack/test). |
| `alerts.slackChannels.get` | `mailgun.api.alerts.slackChannels.get` | `read` | Get Slack channel (GET /v1/alerts/slack/channels/{id}). |
| `alerts.slackChannels.list` | `mailgun.api.alerts.slackChannels.list` | `read` | List Slack channels (GET /v1/alerts/slack/channels). |
| `alerts.slackOauth.delete` | `mailgun.api.alerts.slackOauth.delete` | `destructive` | Revoke Slack access token. |
| `alerts.webhooks.test` | `mailgun.api.alerts.webhooks.test` | `write` | Test webhook (POST /v1/alerts/webhooks/test). |
| `allowlist.delete` | `mailgun.api.allowlist.delete` | `destructive` | Remove entry from allowlist. |
| `allowlist.deleteMany` | `mailgun.api.allowlist.deleteMany` | `destructive` | Clear allowlist (DELETE /v3/{domain_name}/whitelists). |
| `allowlist.import.create` | `mailgun.api.allowlist.import.create` | `write` | Import allowlist (POST /v3/{domain_name}/whitelists/import). |
| `allowlist.whitelists.add` | `mailgun.api.allowlist.whitelists.add` | `write` | Add allowlist record. |
| `allowlist.whitelists.get` | `mailgun.api.allowlist.whitelists.get` | `read` | Lookup allowlist record. |
| `allowlist.whitelists.list` | `mailgun.api.allowlist.whitelists.list` | `read` | List allowlist records for domain. |
| `bounceClassification.metrics.create` | `mailgun.api.bounceClassification.metrics.create` | `write` | List statistic v2 (POST /v2/bounce-classification/metrics). |
| `bounces.add` | `mailgun.api.bounces.add` | `write` | Add bounces (POST /v3/{domain_name}/bounces). |
| `bounces.delete` | `mailgun.api.bounces.delete` | `destructive` | Remove bounce (DELETE /v3/{domain_name}/bounces/{address}). |
| `bounces.deleteAll` | `mailgun.api.bounces.deleteAll` | `destructive` | Clear all bounces (DELETE /v3/{domain_name}/bounces). |
| `bounces.get` | `mailgun.api.bounces.get` | `read` | Lookup bounce record. |
| `bounces.import.create` | `mailgun.api.bounces.import.create` | `write` | Import list of bounces. |
| `bounces.list` | `mailgun.api.bounces.list` | `read` | List all bounces (GET /v3/{domain_name}/bounces). |
| `complaints.add` | `mailgun.api.complaints.add` | `write` | Add complaints (POST /v3/{domain_name}/complaints). |
| `complaints.delete` | `mailgun.api.complaints.delete` | `destructive` | Remove complaint (DELETE /v3/{domain_name}/complaints/{address}). |
| `complaints.deleteAll` | `mailgun.api.complaints.deleteAll` | `destructive` | Clear all complaints. |
| `complaints.get` | `mailgun.api.complaints.get` | `read` | Lookup complaint record. |
| `complaints.import.create` | `mailgun.api.complaints.import.create` | `write` | Import complaint list. |
| `complaints.list` | `mailgun.api.complaints.list` | `read` | List all complaints (GET /v3/{domain_name}/complaints). |
| `credentials.create` | `mailgun.api.credentials.create` | `write` | Create Mailgun SMTP credentials for a given domain. |
| `credentials.delete` | `mailgun.api.credentials.delete` | `destructive` | Delete Mailgun SMTP credentials. |
| `credentials.deleteAll` | `mailgun.api.credentials.deleteAll` | `destructive` | Delete all Mailgun SMTP credentials for a domain. |
| `credentials.list` | `mailgun.api.credentials.list` | `read` | List Mailgun SMTP credential metadata for a given domain. |
| `credentials.update` | `mailgun.api.credentials.update` | `write` | Update Mailgun SMTP credentials. |
| `customMessageLimit.limitCustomEnable.update` | `mailgun.api.customMessageLimit.limitCustomEnable.update` | `write` | Re-enable account disabled for hitting send limit. |
| `customMessageLimit.limitCustomMonthly.delete` | `mailgun.api.customMessageLimit.limitCustomMonthly.delete` | `destructive` | Delete a custom sending limit. |
| `customMessageLimit.limitCustomMonthly.get` | `mailgun.api.customMessageLimit.limitCustomMonthly.get` | `read` | Get current custom sending limit. |
| `customMessageLimit.limitCustomMonthly.update` | `mailgun.api.customMessageLimit.limitCustomMonthly.update` | `write` | Set a custom sending limit. |
| `delegatedDipps.subaccountsIpPools.list` | `mailgun.api.delegatedDipps.subaccountsIpPools.list` | `read` | List DIPPs delegated to subaccounts. |
| `dkimSecurity.domains.rotate` | `mailgun.api.dkimSecurity.domains.rotate` | `destructive` | Rotate Automatic Sender Security DKIM key for a domain. |
| `dkimSecurity.domainsRotation.update` | `mailgun.api.dkimSecurity.domainsRotation.update` | `destructive` | Update Automatic Sender Security DKIM key rotation for a domain. |
| `domainKeys.dkimAuthority.update` | `mailgun.api.domainKeys.dkimAuthority.update` | `write` | Update DKIM authority. |
| `domainKeys.dkimSelector.update` | `mailgun.api.domainKeys.dkimSelector.update` | `write` | Update a DKIM selector. |
| `domainKeys.keys.activate` | `mailgun.api.domainKeys.keys.activate` | `write` | Activate a domain key. |
| `domainKeys.keys.create` | `mailgun.api.domainKeys.keys.create` | `write` | Create a domain key (POST /v1/dkim/keys). |
| `domainKeys.keys.deactivate` | `mailgun.api.domainKeys.keys.deactivate` | `write` | Deactivate a domain key. |
| `domainKeys.keys.delete` | `mailgun.api.domainKeys.keys.delete` | `destructive` | Delete a domain key (DELETE /v1/dkim/keys). |
| `domainKeys.list` | `mailgun.api.domainKeys.list` | `read` | List keys for all domains. |
| `domainKeys.listByDomain` | `mailgun.api.domainKeys.listByDomain` | `read` | List domain keys (GET /v4/domains/{authority_name}/keys). |
| `domains.create` | `mailgun.api.domains.create` | `write` | Create a domain (POST /v4/domains). |
| `domains.delete` | `mailgun.api.domains.delete` | `destructive` | Delete a domain (DELETE /v3/domains/{name}). |
| `domains.get` | `mailgun.api.domains.get` | `read` | Get domain details (GET /v4/domains/{name}). |
| `domains.list` | `mailgun.api.domains.list` | `read` | Get domains (GET /v4/domains). |
| `domains.update` | `mailgun.api.domains.update` | `write` | Update domain (PUT /v4/domains/{name}). |
| `domains.verify` | `mailgun.api.domains.verify` | `write` | Verify Domain (PUT /v4/domains/{name}/verify). |
| `domainTemplates.copy.update` | `mailgun.api.domainTemplates.copy.update` | `write` | Copy a template (PUT /v3/{domain_name}/templates/{template_name}/copy). |
| `domainTemplates.rename.update` | `mailgun.api.domainTemplates.rename.update` | `write` | Rename a template (PUT /v3/{domain_name}/templates/{template_name}/rename/{new_template_name}). |
| `domainTemplates.templates.create` | `mailgun.api.domainTemplates.templates.create` | `write` | Create a template (POST /v3/{domain_name}/templates). |
| `domainTemplates.templates.delete` | `mailgun.api.domainTemplates.templates.delete` | `destructive` | Delete a template (DELETE /v3/{domain_name}/templates/{template_name}). |
| `domainTemplates.templates.deleteAll` | `mailgun.api.domainTemplates.templates.deleteAll` | `destructive` | Delete all templates. |
| `domainTemplates.templates.get` | `mailgun.api.domainTemplates.templates.get` | `read` | Get template (GET /v3/{domain_name}/templates/{template_name}). |
| `domainTemplates.templates.list` | `mailgun.api.domainTemplates.templates.list` | `read` | Get templates (GET /v3/{domain_name}/templates). |
| `domainTemplates.templates.update` | `mailgun.api.domainTemplates.templates.update` | `write` | Update template (PUT /v3/{domain_name}/templates/{template_name}). |
| `domainTemplates.versions.create` | `mailgun.api.domainTemplates.versions.create` | `write` | Create a template version. |
| `domainTemplates.versions.delete` | `mailgun.api.domainTemplates.versions.delete` | `destructive` | Delete a version (DELETE /v3/{domain_name}/templates/{template_name}/versions/{version_name}). |
| `domainTemplates.versions.get` | `mailgun.api.domainTemplates.versions.get` | `read` | Get a version (GET /v3/{domain_name}/templates/{template_name}/versions/{version_name}). |
| `domainTemplates.versions.list` | `mailgun.api.domainTemplates.versions.list` | `read` | Get all template versions. |
| `domainTemplates.versions.update` | `mailgun.api.domainTemplates.versions.update` | `write` | Update a version (PUT /v3/{domain_name}/templates/{template_name}/versions/{version_name}). |
| `domainTemplates.versionsCopy.update` | `mailgun.api.domainTemplates.versionsCopy.update` | `write` | Copy a version (PUT /v3/{domain_name}/templates/{template_name}/versions/{version_name}/copy/{new_version_name}). |
| `domainTracking.status.list` | `mailgun.api.domainTracking.status.list` | `read` | Tracking Certificate: Get certificate and status. |
| `domainTracking.tracking.list` | `mailgun.api.domainTracking.tracking.list` | `read` | Get tracking settings. |
| `domainTracking.trackingClick.update` | `mailgun.api.domainTracking.trackingClick.update` | `write` | Update click tracking settings. |
| `domainTracking.trackingOpen.update` | `mailgun.api.domainTracking.trackingOpen.update` | `write` | Update open tracking settings. |
| `domainTracking.trackingUnsubscribe.update` | `mailgun.api.domainTracking.trackingUnsubscribe.update` | `write` | Update unsubscribe tracking settings. |
| `domainTracking.x509.create` | `mailgun.api.domainTracking.x509.create` | `write` | Tracking Certificate: Generate. |
| `domainTracking.x509.update` | `mailgun.api.domainTracking.x509.update` | `write` | Tracking Certificate: Regenerate expired certificate. |
| `domainWebhooks.createMany` | `mailgun.api.domainWebhooks.createMany` | `write` | Create domain webhooks (v4). |
| `domainWebhooks.deleteMany` | `mailgun.api.domainWebhooks.deleteMany` | `destructive` | Delete domain webhooks (v4). |
| `domainWebhooks.list` | `mailgun.api.domainWebhooks.list` | `read` | Get domain webhooks (GET /v3/domains/{domain}/webhooks). |
| `domainWebhooks.updateMany` | `mailgun.api.domainWebhooks.updateMany` | `write` | Update domain webhooks (v4). |
| `domainWebhooks.webhooks.get` | `mailgun.api.domainWebhooks.webhooks.get` | `read` | Get domain webhooks by type. |
| `dynamicIpPools.configureDomain` | `mailgun.api.dynamicIpPools.configureDomain` | `write` | Enroll domain (POST /v3/domains/{name}/dynamic_pools). |
| `dynamicIpPools.domains.list` | `mailgun.api.dynamicIpPools.domains.list` | `read` | List all domains assigned to dynamic IP pools. |
| `dynamicIpPools.domainsHistory.list` | `mailgun.api.dynamicIpPools.domainsHistory.list` | `read` | List domain history (GET /v1/dynamic_pools/domains/{name}/history). |
| `dynamicIpPools.domainsOverride.delete` | `mailgun.api.dynamicIpPools.domainsOverride.delete` | `destructive` | Remove override (DELETE /v1/dynamic_pools/domains/{name}/override). |
| `dynamicIpPools.domainsOverride.update` | `mailgun.api.dynamicIpPools.domainsOverride.update` | `write` | Override domain assignment. |
| `dynamicIpPools.domainsPreview.get` | `mailgun.api.dynamicIpPools.domainsPreview.get` | `read` | Preview domain assignment. |
| `dynamicIpPools.dynamicPools.add` | `mailgun.api.dynamicIpPools.dynamicPools.add` | `write` | Add IP to Dynamic IP Pool. |
| `dynamicIpPools.dynamicPools.delete` | `mailgun.api.dynamicIpPools.dynamicPools.delete` | `destructive` | Remove domain from dynamic IP pools. |
| `dynamicIpPools.dynamicPools.deleteAll` | `mailgun.api.dynamicIpPools.dynamicPools.deleteAll` | `destructive` | Remove all dynamic IP pools. |
| `dynamicIpPools.dynamicPools.list` | `mailgun.api.dynamicIpPools.dynamicPools.list` | `read` | List all Dynamic IP pools. |
| `dynamicIpPools.dynamicPools.update` | `mailgun.api.dynamicIpPools.dynamicPools.update` | `write` | Update pool IPs (PATCH /v3/dynamic_pools/{pool_name}). |
| `dynamicIpPools.dynamicPoolsAssignable.list` | `mailgun.api.dynamicIpPools.dynamicPoolsAssignable.list` | `read` | List assignable domains. |
| `dynamicIpPools.dynamicPoolsEnroll.create` | `mailgun.api.dynamicIpPools.dynamicPoolsEnroll.create` | `write` | Enroll all account domains. |
| `dynamicIpPools.enrollAll` | `mailgun.api.dynamicIpPools.enrollAll` | `write` | Initialize/set IPs for all pools. |
| `dynamicIpPools.history.list` | `mailgun.api.dynamicIpPools.history.list` | `read` | List account history. |
| `events.list` | `mailgun.api.events.list` | `read` | Retrieves a paginated list of events. |
| `forwards.create` | `mailgun.api.forwards.create` | `write` | Create a forward rule. |
| `forwards.delete` | `mailgun.api.forwards.delete` | `destructive` | Delete a single forward rule by ID. |
| `forwards.get` | `mailgun.api.forwards.get` | `read` | Get a single forward rule by ID. |
| `forwards.list` | `mailgun.api.forwards.list` | `read` | List forward rules (GET /v3/forwards). |
| `forwards.update` | `mailgun.api.forwards.update` | `write` | Update a single forward rule by ID. |
| `ipAddressWarmup.ipWarmups.create` | `mailgun.api.ipAddressWarmup.ipWarmups.create` | `write` | Creates a warmup plan for an IP Address. |
| `ipAddressWarmup.ipWarmups.delete` | `mailgun.api.ipAddressWarmup.ipWarmups.delete` | `destructive` | Cancels the warmup plan for an IP address. |
| `ipAddressWarmup.ipWarmups.get` | `mailgun.api.ipAddressWarmup.ipWarmups.get` | `read` | Retrieves the status of an in-flight IP warmup. |
| `ipAddressWarmup.ipWarmups.list` | `mailgun.api.ipAddressWarmup.ipWarmups.list` | `read` | Retrieves the list of in-flight IP address warmup statuses. |
| `ipAllowlist.ipWhitelist.add` | `mailgun.api.ipAllowlist.ipWhitelist.add` | `write` | Add Mailgun account IP allowlist entry. |
| `ipAllowlist.ipWhitelist.delete` | `mailgun.api.ipAllowlist.ipWhitelist.delete` | `destructive` | Delete Mailgun account IP allowlist entry. |
| `ipAllowlist.ipWhitelist.list` | `mailgun.api.ipAllowlist.ipWhitelist.list` | `read` | List Mailgun account IP allowlist entries. |
| `ipAllowlist.ipWhitelist.update` | `mailgun.api.ipAllowlist.ipWhitelist.update` | `write` | Update individual Mailgun account IP allowlist entry's description. |
| `ipPools.add` | `mailgun.api.ipPools.add` | `write` | Add a new DIPP to the account. |
| `ipPools.delegate.delete` | `mailgun.api.ipPools.delegate.delete` | `destructive` | Revoke DIPP from Subaccount. |
| `ipPools.delegate.update` | `mailgun.api.ipPools.delegate.update` | `write` | Delegate DIPP to Subaccount. |
| `ipPools.delete` | `mailgun.api.ipPools.delete` | `destructive` | Delete the DIPP (DELETE /v3/ip_pools/{pool_id}). |
| `ipPools.domains.list` | `mailgun.api.ipPools.domains.list` | `read` | Get domains linked to DIPP. |
| `ipPools.get` | `mailgun.api.ipPools.get` | `read` | Get DIPP details (GET /v3/ip_pools/{pool_id}). |
| `ipPools.ips.add` | `mailgun.api.ipPools.ips.add` | `write` | Add an IP to a DIPP (PUT /v3/ip_pools/{pool_id}/ips/{ip}). |
| `ipPools.ips.delete` | `mailgun.api.ipPools.ips.delete` | `destructive` | Remove an IP from a DIPP. |
| `ipPools.ipsJson.add` | `mailgun.api.ipPools.ipsJson.add` | `write` | Add multiple IPs to the DIPP. |
| `ipPools.list` | `mailgun.api.ipPools.list` | `read` | List dedicated IP pools of the account. |
| `ipPools.update` | `mailgun.api.ipPools.update` | `write` | Edit DIPP (PATCH /v3/ip_pools/{pool_id}). |
| `ips.accountSettings.list` | `mailgun.api.ips.accountSettings.list` | `read` | Get DIPP spillover settings for an account. |
| `ips.accountSettings.update` | `mailgun.api.ips.accountSettings.update` | `write` | Set or Modify the dedicated IP pool used for IP spillover. |
| `ips.delete` | `mailgun.api.ips.delete` | `destructive` | Remove an IP from the domain pool, unlink a DIPP or remove the domain pool. |
| `ips.details.list` | `mailgun.api.ips.details.list` | `read` | List account IPs - detailed view. |
| `ips.domain.get` | `mailgun.api.ips.domain.get` | `read` | Get the dedicated IP pool used for spillover for a domain. |
| `ips.domain.update` | `mailgun.api.ips.domain.update` | `write` | Set or modify the dediciated IP pool used for spillover for a domain. |
| `ips.domains.assign` | `mailgun.api.ips.domains.assign` | `write` | Assign an IP to all account domains. |
| `ips.domains.deleteAll` | `mailgun.api.ips.domains.deleteAll` | `destructive` | Remove an IP from all account domains. |
| `ips.domains.list` | `mailgun.api.ips.domains.list` | `read` | Get all domains of an account where a specific IP is assigned. |
| `ips.get` | `mailgun.api.ips.get` | `read` | Get details about account IP. |
| `ips.ipBand.create` | `mailgun.api.ips.ipBand.create` | `write` | Place account IP into a dedicated IP band. |
| `ips.list` | `mailgun.api.ips.list` | `read` | List account IPs (GET /v3/ips). |
| `ips.pool.delete` | `mailgun.api.ips.pool.delete` | `destructive` | Remove an IP from the domain pool, unlink a DIPP or remove the domain pool. |
| `ips.requestNew.add` | `mailgun.api.ips.requestNew.add` | `destructive` | Add a new dedicated IP to the account. |
| `ips.requestNew.list` | `mailgun.api.ips.requestNew.list` | `read` | Return the number of IPs available to the account per its billing plan. |
| `ips.subaccounts.update` | `mailgun.api.ips.subaccounts.update` | `write` | Update subaccount IP assignments. |
| `keys.create` | `mailgun.api.keys.create` | `write` | Create Mailgun API key. |
| `keys.delete` | `mailgun.api.keys.delete` | `destructive` | Delete Mailgun API key. |
| `keys.list` | `mailgun.api.keys.list` | `read` | List Mailgun API keys. |
| `keys.public.regenerate` | `mailgun.api.keys.public.regenerate` | `write` | Regenerate Mailgun Public API key. |
| `limits.create` | `mailgun.api.limits.create` | `write` | Create a limit for an account or subaccount. |
| `limits.delete` | `mailgun.api.limits.delete` | `destructive` | Delete a limit for an account given the metric name in the path. |
| `limits.get` | `mailgun.api.limits.get` | `read` | Get a limit for a subaccount for the given metric if it exists, otherwise returns 404. Takes the SubAccountID from the X-Mailgun-On-Behalf-Of header. |
| `limits.limitsPrimary.create` | `mailgun.api.limits.limitsPrimary.create` | `write` | Create parent-level limit warning settings for an account. |
| `limits.limitsPrimary.delete` | `mailgun.api.limits.limitsPrimary.delete` | `destructive` | Delete parent-level limit warning settings for an account. |
| `limits.limitsPrimary.list` | `mailgun.api.limits.limitsPrimary.list` | `read` | Get parent-level limit warning settings for an account. |
| `limits.limitsPrimary.update` | `mailgun.api.limits.limitsPrimary.update` | `write` | Update parent-level limit warning settings for an account. |
| `limits.list` | `mailgun.api.limits.list` | `read` | List all limits for a given subaccount. |
| `limits.update` | `mailgun.api.limits.update` | `write` | Update a limit for an account given the metric name in the path. |
| `logs.create` | `mailgun.api.logs.create` | `write` | List logs (POST /v1/analytics/logs). |
| `mailingLists.lists.create` | `mailgun.api.mailingLists.lists.create` | `write` | Create a mailing list. |
| `mailingLists.lists.delete` | `mailgun.api.mailingLists.lists.delete` | `destructive` | Delete a mailing list. |
| `mailingLists.lists.get` | `mailgun.api.mailingLists.lists.get` | `read` | Get a mailing list by address. |
| `mailingLists.lists.list` | `mailgun.api.mailingLists.lists.list` | `read` | Get mailing lists (GET /v3/lists). |
| `mailingLists.lists.update` | `mailgun.api.mailingLists.lists.update` | `write` | Update a mailing list. |
| `mailingLists.members.create` | `mailgun.api.mailingLists.members.create` | `write` | Create a mailing list member. |
| `mailingLists.members.delete` | `mailgun.api.mailingLists.members.delete` | `destructive` | Delete a member (DELETE /v3/lists/{list_address}/members/{member_address}). |
| `mailingLists.members.get` | `mailgun.api.mailingLists.members.get` | `read` | Get a member (GET /v3/lists/{list_address}/members/{member_address}). |
| `mailingLists.members.list` | `mailgun.api.mailingLists.members.list` | `read` | Get mailing lists members. |
| `mailingLists.members.update` | `mailgun.api.mailingLists.members.update` | `write` | Update a mailing list member. |
| `mailingLists.membersCsv.create` | `mailgun.api.mailingLists.membersCsv.create` | `write` | Bulk upload members to a mailing list (CSV). |
| `mailingLists.membersJson.create` | `mailgun.api.mailingLists.membersJson.create` | `write` | Bulk upload members to a mailing list (JSON). |
| `mailingLists.membersPages.list` | `mailgun.api.mailingLists.membersPages.list` | `read` | Get members by page (GET /v3/lists/{list_address}/members/pages). |
| `mailingLists.pages.list` | `mailgun.api.mailingLists.pages.list` | `read` | Get mailing lists by page. |
| `messages.envelopes.delete` | `mailgun.api.messages.envelopes.delete` | `destructive` | Delete scheduled and undelivered mail. |
| `messages.get` | `mailgun.api.messages.get` | `read` | Retrieve a stored email. |
| `messages.resend` | `mailgun.api.messages.resend` | `destructive` | Resend an email (POST /v3/domains/{domain_name}/messages/{storage_key}). |
| `messages.send` | `mailgun.api.messages.send` | `destructive` | Send an email (POST /v3/{domain_name}/messages). |
| `messages.sendingQueues.list` | `mailgun.api.messages.sendingQueues.list` | `read` | Get messages queue status. |
| `messages.sendMime` | `mailgun.api.messages.sendMime` | `destructive` | Send an email in MIME format. |
| `metrics.create` | `mailgun.api.metrics.create` | `write` | Query account metrics. |
| `metrics.usageMetrics.create` | `mailgun.api.metrics.usageMetrics.create` | `write` | Query account usage metrics. |
| `routes.create` | `mailgun.api.routes.create` | `write` | Create a route (POST /v3/routes). |
| `routes.delete` | `mailgun.api.routes.delete` | `destructive` | Delete a route (DELETE /v3/routes/{id}). |
| `routes.get` | `mailgun.api.routes.get` | `read` | Get a route (GET /v3/routes/{id}). |
| `routes.list` | `mailgun.api.routes.list` | `read` | Get all routes (GET /v3/routes). |
| `routes.match.list` | `mailgun.api.routes.match.list` | `read` | Match address to route. |
| `routes.update` | `mailgun.api.routes.update` | `write` | Update a route (PUT /v3/routes/{id}). |
| `sendAlerts.alertsSend.create` | `mailgun.api.sendAlerts.alertsSend.create` | `destructive` | Create a send alert for an account. |
| `sendAlerts.alertsSend.delete` | `mailgun.api.sendAlerts.alertsSend.delete` | `destructive` | Delete a send alert (DELETE /v1/thresholds/alerts/send/{name}). |
| `sendAlerts.alertsSend.get` | `mailgun.api.sendAlerts.alertsSend.get` | `read` | Get a send alert (GET /v1/thresholds/alerts/send/{name}). |
| `sendAlerts.alertsSend.list` | `mailgun.api.sendAlerts.alertsSend.list` | `read` | List send alerts (GET /v1/thresholds/alerts/send). |
| `sendAlerts.alertsSend.update` | `mailgun.api.sendAlerts.alertsSend.update` | `destructive` | Update a send alert (PUT /v1/thresholds/alerts/send/{name}). |
| `sendAlerts.hits.list` | `mailgun.api.sendAlerts.hits.list` | `read` | List account hits (GET /v1/thresholds/hits). |
| `subaccounts.create` | `mailgun.api.subaccounts.create` | `destructive` | Create a subaccount (POST /v5/accounts/subaccounts). |
| `subaccounts.delete` | `mailgun.api.subaccounts.delete` | `destructive` | Delete a subaccount (DELETE /v5/accounts/subaccounts). |
| `subaccounts.disable` | `mailgun.api.subaccounts.disable` | `destructive` | Disable a subaccount. |
| `subaccounts.enable` | `mailgun.api.subaccounts.enable` | `destructive` | Enable a subaccount (POST /v5/accounts/subaccounts/{subaccount_id}/enable). |
| `subaccounts.get` | `mailgun.api.subaccounts.get` | `read` | Get a single subaccount. |
| `subaccounts.list` | `mailgun.api.subaccounts.list` | `read` | List all subaccounts. |
| `subaccounts.subaccountsFeatures.update` | `mailgun.api.subaccounts.subaccountsFeatures.update` | `destructive` | Update subaccount feature. |
| `subaccounts.subaccountsLimitCustomMonthly.delete` | `mailgun.api.subaccounts.subaccountsLimitCustomMonthly.delete` | `destructive` | Delete a custom sending limit. |
| `subaccounts.subaccountsLimitCustomMonthly.get` | `mailgun.api.subaccounts.subaccountsLimitCustomMonthly.get` | `read` | Get current custom sending limit. |
| `subaccounts.subaccountsLimitCustomMonthly.update` | `mailgun.api.subaccounts.subaccountsLimitCustomMonthly.update` | `write` | Set a custom sending limit. |
| `tagsNew.tags.create` | `mailgun.api.tagsNew.tags.create` | `write` | Post query to list account tags or search for single tag. |
| `tagsNew.tags.delete` | `mailgun.api.tagsNew.tags.delete` | `destructive` | Delete account tag (DELETE /v1/analytics/tags). |
| `tagsNew.tags.update` | `mailgun.api.tagsNew.tags.update` | `write` | Update account tag (PUT /v1/analytics/tags). |
| `tagsNew.tagsLimits.get` | `mailgun.api.tagsNew.tagsLimits.get` | `read` | Get account tag limit information. |
| `unsubscribe.import.create` | `mailgun.api.unsubscribe.import.create` | `write` | Import unsubscribe list. |
| `unsubscribe.unsubscribes.add` | `mailgun.api.unsubscribe.unsubscribes.add` | `write` | Add unsubscribes (POST /v3/{domain_name}/unsubscribes). |
| `unsubscribe.unsubscribes.delete` | `mailgun.api.unsubscribe.unsubscribes.delete` | `destructive` | Remove unsubscribe (DELETE /v3/{domain_name}/unsubscribes/{address}). |
| `unsubscribe.unsubscribes.deleteAll` | `mailgun.api.unsubscribe.unsubscribes.deleteAll` | `destructive` | Clear all unsubscribes. |
| `unsubscribe.unsubscribes.get` | `mailgun.api.unsubscribe.unsubscribes.get` | `read` | Lookup unsubscribe record. |
| `unsubscribe.unsubscribes.list` | `mailgun.api.unsubscribe.unsubscribes.list` | `read` | List all unsubscribes. |
| `users.get` | `mailgun.api.users.get` | `read` | Get a user's details. |
| `users.list` | `mailgun.api.users.list` | `read` | Get users on an account. |
| `users.me.list` | `mailgun.api.users.me.list` | `read` | Get one's own user details. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 2 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mailgun

## License

Apache-2.0
