# @corsair-dev/microsoftdefender

Connect Microsoft Defender to Corsair with 26 operations.

## Install

```bash
pnpm add @corsair-dev/microsoftdefender
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `alerts.addComment` | `microsoftdefender.api.alerts.addComment` | `destructive` | Create comment for alert. |
| `alerts.get` | `microsoftdefender.api.alerts.get` | `read` | Get alert in Microsoft Defender using the documented API. |
| `alerts.list` | `microsoftdefender.api.alerts.list` | `read` | List alerts_v2 in Microsoft Defender using the documented API. |
| `alerts.update` | `microsoftdefender.api.alerts.update` | `write` | Update alert in Microsoft Defender using the documented API. |
| `articles.get` | `microsoftdefender.api.articles.get` | `read` | Get article in Microsoft Defender using the documented API. |
| `articles.list` | `microsoftdefender.api.articles.list` | `read` | List articles in Microsoft Defender using the documented API. |
| `healthIssues.get` | `microsoftdefender.api.healthIssues.get` | `read` | Get healthIssue in Microsoft Defender using the documented API. |
| `healthIssues.list` | `microsoftdefender.api.healthIssues.list` | `read` | List healthIssues in Microsoft Defender using the documented API. |
| `healthIssues.update` | `microsoftdefender.api.healthIssues.update` | `destructive` | Update healthIssue in Microsoft Defender using the documented API. |
| `hunting.run` | `microsoftdefender.api.hunting.run` | `read` | Invoke action runHuntingQuery. |
| `incidents.addComment` | `microsoftdefender.api.incidents.addComment` | `destructive` | Create a comment on an existing incident. |
| `incidents.get` | `microsoftdefender.api.incidents.get` | `read` | Get incident in Microsoft Defender using the documented API. |
| `incidents.list` | `microsoftdefender.api.incidents.list` | `read` | List incidents in Microsoft Defender using the documented API. |
| `incidents.update` | `microsoftdefender.api.incidents.update` | `write` | Update incident in Microsoft Defender using the documented API. |
| `intelProfiles.get` | `microsoftdefender.api.intelProfiles.get` | `read` | Get intelligenceProfile. |
| `intelProfiles.list` | `microsoftdefender.api.intelProfiles.list` | `read` | List intelProfiles in Microsoft Defender using the documented API. |
| `passiveDnsRecords.get` | `microsoftdefender.api.passiveDnsRecords.get` | `read` | Get passiveDnsRecord. |
| `secureScoreControlProfiles.get` | `microsoftdefender.api.secureScoreControlProfiles.get` | `read` | Get secureScoreControlProfile. |
| `secureScoreControlProfiles.list` | `microsoftdefender.api.secureScoreControlProfiles.list` | `read` | List secureScoreControlProfiles. |
| `secureScoreControlProfiles.update` | `microsoftdefender.api.secureScoreControlProfiles.update` | `write` | Update secureScoreControlProfile. |
| `secureScores.get` | `microsoftdefender.api.secureScores.get` | `read` | Get secureScore in Microsoft Defender using the documented API. |
| `secureScores.list` | `microsoftdefender.api.secureScores.list` | `read` | List secureScores in Microsoft Defender using the documented API. |
| `sensors.get` | `microsoftdefender.api.sensors.get` | `read` | Get sensor in Microsoft Defender using the documented API. |
| `sensors.list` | `microsoftdefender.api.sensors.list` | `read` | List sensors in Microsoft Defender using the documented API. |
| `sensors.update` | `microsoftdefender.api.sensors.update` | `destructive` | Update sensor in Microsoft Defender using the documented API. |
| `vulnerabilities.get` | `microsoftdefender.api.vulnerabilities.get` | `read` | Get vulnerability in Microsoft Defender using the documented API. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftdefender

## License

Apache-2.0
