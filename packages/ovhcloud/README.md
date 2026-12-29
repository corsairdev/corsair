# OVHcloud for Corsair

Manage DNS zones and records, domains, VPS and dedicated servers, and Public Cloud projects in OVHcloud.

Open https://api.eu.ovhcloud.com/createToken/?GET=/me and choose a validity period. Allow GET /me for the check and GET /* for all GET operations. The read-only domain rule check needs POST /domain/configurationRule/check. Grant other POST, PUT or DELETE permissions only on paths you need. Save the application key, application secret and consumer key together. Use the same region for all three values. Keep your system clock synchronized. Start with domain.getZones or cloud.getProjects. List calls often return IDs. Fetch each record before editing it and refresh the zone to publish DNS edits. Server actions can interrupt service or start billing. Check task IDs before retrying.

Use https://api.ca.ovhcloud.com/createToken/?GET=/me for Canada or https://api.us.ovhcloud.com/createToken/?GET=/me for the US. The US API lacks web hosting and domain registration operations. Most DNS zone operations are available. The API reference marks regional exceptions.

Install with `pnpm add corsair @corsair-dev/ovhcloud zod`.

```ts
import { createCorsair } from 'corsair/core';
import { ovhcloud } from '@corsair-dev/ovhcloud';

const client = createCorsair({
  plugins: [ovhcloud({ key: process.env.OVHCLOUD_API_KEY, applicationSecret: process.env.OVHCLOUD_APPLICATION_SECRET, consumerKey: process.env.OVHCLOUD_CONSUMER_KEY, region: process.env.OVHCLOUD_REGION })],
});
const result = await client.ovhcloud.api.account.getDetails({});
```

Store credentials on the account for multi-tenant use. Factory options apply only to the implicit default account.

[API reference](https://eu.api.ovh.com/v1/)

## Regional availability

Unavailable in US

‘domain.gets’, ‘domain.checkConfigurationRule’, ‘domain.getContacts’, ‘domain.createContact’, ‘domain.getContact’, ‘domain.updateContact’, ‘domain.getAllDataSmds’, ‘domain.createDataSmd’, ‘domain.deleteDataSmd’, ‘domain.getDataSmd’, ‘domain.editDataSmd’, ‘domain.getAllExtensions’, ‘domain.getExtensionsByCategory’, ‘domain.getHighlightedExtensions’, ‘domain.getExtensionsPricingAttributes’, ‘domain.getExtension’, ‘domain.getExtensionRegistryConfigurations’, ‘domain.changeZoneContact’, ‘domain.disableDnssec’, ‘domain.getDnssecStatus’, ‘domain.enableDnssec’, ‘domain.getAllZoneHistories’, ‘domain.getZoneHistory’, ‘domain.restoreZoneHistory’, ‘domain.getRedirections’, ‘domain.createRedirection’, ‘domain.deleteRedirection’, ‘domain.getRedirection’, ‘domain.editRedirection’, ‘domain.getAllZoneTasks’, ‘domain.getZoneTask’, ‘domain.accelerateZoneTask’, ‘domain.cancelZoneTask’, ‘domain.relaunchZoneTask’, ‘domain.get’, ‘domain.edit’, ‘domain.changeContact’, ‘domain.getObfuscatedEmailsConfiguration’, ‘domain.editObfuscatedEmailsConfiguration’, ‘domain.refreshObfuscatedEmailsConfiguration’, ‘domain.getOptinConfiguration’, ‘domain.editOptinConfiguration’, ‘domain.getAllDsRecords’, ‘domain.updateDsRecords’, ‘domain.getDsRecord’, ‘domain.getAllGlueRecords’, ‘domain.createGlueRecord’, ‘domain.deleteGlueRecord’, ‘domain.getGlueRecord’, ‘domain.updateGlueRecord’, ‘domain.getAllNameServers’, ‘domain.createNameServer’, ‘domain.deleteNameServer’, ‘domain.getNameServer’, ‘domain.getNameServerStatus’, ‘domain.updateNameServers’, ‘domain.getAllOptions’, ‘domain.deleteOption’, ‘domain.getOption’, ‘domain.getServiceOptions’, ‘domain.getEmailsObfuscationRule’, ‘domain.getOptinRule’, ‘domain.getServiceInfos’, ‘domain.editServiceInfos’, ‘domain.getAllTasks’, ‘domain.getTask’, ‘domain.accelerateTask’, ‘domain.cancelTask’, ‘domain.relaunchTask’, ‘domain.scheduleUkOutgoingTransfer’, ‘domain.getUkRegistrars’, ‘vps.listAvailableUpgrades’, ‘vps.getBackupFtp’, ‘vps.listBackupFtpAuthorizableBlocks’, ‘vps.changeContact’, ‘dedicated.getServerVirtualNetworkInterface’, ‘dedicated.deleteFeaturesBackupFtp’, ‘dedicated.getFeaturesBackupFtp’, ‘dedicated.requestFeaturesBackupFtp’, ‘dedicated.listFeaturesBackupFtpAuthorizableBlocks’, ‘cloud.getColdArchiveContainersOnRegion’, ‘cloud.createColdArchiveContainerOnRegion’, ‘hosting.getAllWebs’, ‘hosting.getWebsByAttachedDomain’, ‘hosting.getAllWebCdnLogKinds’, ‘hosting.getWebCdnLogKind’, ‘hosting.getWebSupportedVcs’, ‘hosting.getWeb’, ‘hosting.editWeb’, ‘hosting.getWebAbuseState’, ‘hosting.getAllWebAttachedDomains’, ‘hosting.createWebAttachedDomain’, ‘hosting.deleteWebAttachedDomain’, ‘hosting.getWebAttachedDomain’, ‘hosting.editWebAttachedDomain’, ‘hosting.getWebAttachedDomainDigStatus’, ‘hosting.deleteWebAttachedDomainSsl’, ‘hosting.getWebAttachedDomainSsl’, ‘hosting.createWebAttachedDomainSsl’, ‘hosting.editWebAttachedDomainSsl’, ‘hosting.regenerateWebAttachedDomainSsl’, ‘hosting.getWebAttachedDomainSslReport’, ‘hosting.getAllWebBoostHistories’, ‘hosting.getWebBoostHistory’, ‘hosting.getWebCdn’, ‘hosting.getWebCdnAvailableOptions’, ‘hosting.getAllWebCdnDomains’, ‘hosting.getWebCdnDomain’, ‘hosting.getWebCdnDomainLogsUrl’, ‘hosting.getAllWebCdnDomainOptions’, ‘hosting.createWebCdnDomainOption’, ‘hosting.deleteWebCdnDomainOption’, ‘hosting.getWebCdnDomainOption’, ‘hosting.editWebCdnDomainOption’, ‘hosting.purgeWebCdnDomain’, ‘hosting.refreshWebCdnDomain’, ‘hosting.getAllWebCdnLogSubscriptions’, ‘hosting.createWebCdnLogSubscription’, ‘hosting.deleteWebCdnLogSubscription’, ‘hosting.getWebCdnLogSubscription’, ‘hosting.createWebCdnLogUrl’, ‘hosting.getAllWebCdnOperations’, ‘hosting.getWebCdnOperation’, ‘hosting.changeWebContact’, ‘hosting.confirmWebTermination’, ‘hosting.getAllWebCrons’, ‘hosting.createWebCron’, ‘hosting.deleteWebCron’, ‘hosting.getWebCron’, ‘hosting.editWebCron’, ‘hosting.getWebCronAvailableLanguages’, ‘hosting.getAllWebEnvVars’, ‘hosting.createWebEnvVar’, ‘hosting.deleteWebEnvVar’, ‘hosting.getWebEnvVar’, ‘hosting.editWebEnvVar’, ‘hosting.getWebFreedoms’, ‘hosting.getWebSshKey’, ‘hosting.createWebSshKey’, ‘hosting.requestWebBoost’, ‘hosting.getWebServiceInfos’, ‘hosting.editWebServiceInfos’, ‘hosting.deleteWebSsl’, ‘hosting.getWebSsl’

Unavailable in CA

‘domain.getAllDataSmds’, ‘domain.createDataSmd’, ‘domain.deleteDataSmd’, ‘domain.getDataSmd’, ‘domain.editDataSmd’

