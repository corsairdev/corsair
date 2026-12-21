# @corsair-dev/mimecast

Read Mimecast account details, audit events, groups, email queue summaries and awareness training reports.

## Install

```bash
pnpm add @corsair-dev/mimecast
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getAccount` | `mimecast.api.account.getAccount` | `read` | Get account in Mimecast |
| `account.getDashboardNotifications` | `mimecast.api.account.getDashboardNotifications` | `read` | Get dashboard notifications in Mimecast |
| `audit.getAuditEvents` | `mimecast.api.audit.getAuditEvents` | `read` | Get audit events in Mimecast |
| `audit.getCategories` | `mimecast.api.audit.getCategories` | `read` | Get categories in Mimecast |
| `byoThreatIntelligence.getBatches` | `mimecast.api.byoThreatIntelligence.getBatches` | `read` | Get batches in Mimecast |
| `byoThreatIntelligence.getQuota` | `mimecast.api.byoThreatIntelligence.getQuota` | `read` | Get quota in Mimecast |
| `campaign.getCampaign` | `mimecast.api.campaign.getCampaign` | `read` | Get campaign in Mimecast |
| `company.getPerformanceDetails` | `mimecast.api.company.getPerformanceDetails` | `read` | Get performance details in Mimecast |
| `company.getPerformanceSummary` | `mimecast.api.company.getPerformanceSummary` | `read` | Get performance summary in Mimecast |
| `company.getSafeScoreDetails` | `mimecast.api.company.getSafeScoreDetails` | `read` | Get safe score details in Mimecast |
| `company.getSafeScoreSummary` | `mimecast.api.company.getSafeScoreSummary` | `read` | Get safe score summary in Mimecast |
| `directory.findGroups` | `mimecast.api.directory.findGroups` | `read` | Find groups in Mimecast |
| `directory.getGroupMembers` | `mimecast.api.directory.getGroupMembers` | `read` | Get group members in Mimecast |
| `domain.getInternalDomain` | `mimecast.api.domain.getInternalDomain` | `read` | Get internal domain in Mimecast |
| `domain.getPendingDomain` | `mimecast.api.domain.getPendingDomain` | `read` | Get pending domain in Mimecast |
| `domain.getProvisionStatus` | `mimecast.api.domain.getProvisionStatus` | `read` | Get provision status in Mimecast |
| `email.getEmailQueues` | `mimecast.api.email.getEmailQueues` | `read` | Get email queues in Mimecast |
| `gateway.getHeldReleaseLogs` | `mimecast.api.gateway.getHeldReleaseLogs` | `read` | Get held release logs in Mimecast |
| `gateway.getHoldSummaryList` | `mimecast.api.gateway.getHoldSummaryList` | `read` | Get hold summary list in Mimecast |
| `gateway.getRejections` | `mimecast.api.gateway.getRejections` | `read` | Get rejections in Mimecast |
| `queue.getQueue` | `mimecast.api.queue.getQueue` | `read` | Get queue in Mimecast |
| `remediation.findIncidents` | `mimecast.api.remediation.findIncidents` | `read` | Find incidents in Mimecast |
| `remediation.getIncident` | `mimecast.api.remediation.getIncident` | `read` | Get incident in Mimecast |
| `user.findDelegateUsers` | `mimecast.api.user.findDelegateUsers` | `read` | Find delegate users in Mimecast |
| `user.getAliases` | `mimecast.api.user.getAliases` | `read` | Get aliases in Mimecast |
| `user.getImportStatus` | `mimecast.api.user.getImportStatus` | `read` | Get import status in Mimecast |
| `user.getInternalUsers` | `mimecast.api.user.getInternalUsers` | `read` | Get internal users in Mimecast |
| `user.getTrainingDetails` | `mimecast.api.user.getTrainingDetails` | `read` | Get training details in Mimecast |

## Auth

Client secret from your Mimecast API 2.0 application.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/mimecast

## License

Apache-2.0
