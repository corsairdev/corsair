# @corsair-dev/huntress

Review Huntress agents, incident reports, remediations, identities, escalations, signals, posture, security controls and SIEM sources. Schedule agent isolation or release.

## Install

```bash
pnpm add @corsair-dev/huntress
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `huntress.api.account.get` | `read` | Read the current account status |
| `actions.get` | `huntress.api.actions.get` | `read` | Get Platform Action |
| `actions.list` | `huntress.api.actions.list` | `read` | List Platform Actions |
| `agents.get` | `huntress.api.agents.get` | `read` | Get Agent |
| `agents.isolate` | `huntress.api.agents.isolate` | `destructive` | Schedule isolation of a single agent |
| `agents.list` | `huntress.api.agents.list` | `read` | List Agents |
| `agents.release` | `huntress.api.agents.release` | `destructive` | Schedule release from isolation |
| `controls.get` | `huntress.api.controls.get` | `read` | Get Security Control |
| `controls.list` | `huntress.api.controls.list` | `read` | List Security Controls |
| `escalations.get` | `huntress.api.escalations.get` | `read` | Get Escalation |
| `escalations.list` | `huntress.api.escalations.list` | `read` | List Escalations |
| `identities.get` | `huntress.api.identities.get` | `read` | Get Identity |
| `identities.list` | `huntress.api.identities.list` | `read` | List Identities |
| `incidents.get` | `huntress.api.incidents.get` | `read` | Get Incident Report |
| `incidents.list` | `huntress.api.incidents.list` | `read` | List Incident Reports |
| `logSources.get` | `huntress.api.logSources.get` | `read` | Get Log Source |
| `logSources.list` | `huntress.api.logSources.list` | `read` | List SIEM Log Sources |
| `organizations.get` | `huntress.api.organizations.get` | `read` | Get Organization |
| `organizations.list` | `huntress.api.organizations.list` | `read` | List Organizations |
| `organizations.posture` | `huntress.api.organizations.posture` | `read` | Read organization compliance and secure scores |
| `pdfReports.get` | `huntress.api.pdfReports.get` | `read` | Get PDF Report |
| `pdfReports.list` | `huntress.api.pdfReports.list` | `read` | List PDF Reports |
| `remediations.get` | `huntress.api.remediations.get` | `read` | Get Remediation |
| `remediations.list` | `huntress.api.remediations.list` | `read` | List Remediations |
| `reports.get` | `huntress.api.reports.get` | `read` | Get Summary Report |
| `reports.list` | `huntress.api.reports.list` | `read` | List Summary Reports |
| `signals.get` | `huntress.api.signals.get` | `read` | Get Signal |
| `signals.list` | `huntress.api.signals.list` | `read` | List Signals |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/huntress

## License

Apache-2.0
