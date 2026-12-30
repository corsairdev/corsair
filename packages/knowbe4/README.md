# @corsair-dev/knowbe4

Review security awareness training, enrollment progress, phishing test outcomes, group membership and risk history in an authorized KnowBe4 account.

## Install

```bash
pnpm add @corsair-dev/knowbe4
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `knowbe4.api.account.get` | `read` | Get Account and Subscription Data |
| `account.riskHistory` | `knowbe4.api.account.riskHistory` | `read` | Get Account Risk Score History |
| `groups.get` | `knowbe4.api.groups.get` | `read` | Get a Specific Group |
| `groups.list` | `knowbe4.api.groups.list` | `read` | Get a List of All Groups |
| `groups.members` | `knowbe4.api.groups.members` | `read` | Get a List of Users in a Specific Group |
| `groups.riskHistory` | `knowbe4.api.groups.riskHistory` | `read` | Get a Specific Group's Risk Score History |
| `phishing.campaign` | `knowbe4.api.phishing.campaign` | `read` | Get a Specific Phishing Campaign |
| `phishing.campaigns` | `knowbe4.api.phishing.campaigns` | `read` | Get All Phishing Campaigns |
| `phishing.campaignTests` | `knowbe4.api.phishing.campaignTests` | `read` | Get All PSTs From a Specific Campaign |
| `phishing.recipient` | `knowbe4.api.phishing.recipient` | `read` | Get a Specific Recipient's Results |
| `phishing.recipients` | `knowbe4.api.phishing.recipients` | `read` | Get All Recipient Results |
| `phishing.test` | `knowbe4.api.phishing.test` | `read` | Get a Specific PST |
| `phishing.tests` | `knowbe4.api.phishing.tests` | `read` | Get All Phishing Security Tests (PSTs) |
| `training.campaign` | `knowbe4.api.training.campaign` | `read` | Get a Specific Training Campaign |
| `training.campaigns` | `knowbe4.api.training.campaigns` | `read` | Get all Training Campaigns |
| `training.enrollment` | `knowbe4.api.training.enrollment` | `read` | Get a Specific Training Enrollment |
| `training.enrollments` | `knowbe4.api.training.enrollments` | `read` | Get all Training Enrollments |
| `training.policies` | `knowbe4.api.training.policies` | `read` | Get all Policies |
| `training.policy` | `knowbe4.api.training.policy` | `read` | Get a Specific Policy |
| `training.purchase` | `knowbe4.api.training.purchase` | `read` | Get a Specific Store Purchase |
| `training.purchases` | `knowbe4.api.training.purchases` | `read` | Get all Store Purchases |
| `users.get` | `knowbe4.api.users.get` | `read` | Get a Specific User |
| `users.list` | `knowbe4.api.users.list` | `read` | Get a List of All Users |
| `users.riskHistory` | `knowbe4.api.users.riskHistory` | `read` | Get a Specific User's Risk Score History |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/knowbe4

## License

Apache-2.0
