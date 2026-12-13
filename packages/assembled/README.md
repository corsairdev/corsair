# @corsair-dev/assembled

Review support schedules and match activities to Assembled agents, teams, skills and queues.

## Install

```bash
pnpm add @corsair-dev/assembled
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.list` | `assembled.api.activities.list` | `read` | Read effective schedule activities in a window of up to 62 days. |
| `activities.types` | `assembled.api.activities.types` | `read` | List activity types and their productive time flags. |
| `people.get` | `assembled.api.people.get` | `read` | Read an individual’s staffing status and group memberships. |
| `people.list` | `assembled.api.people.list` | `read` | Find people by team, skill, site, role or queue. |
| `queues.list` | `assembled.api.queues.list` | `read` | List the queues used to route support work. |
| `roles.list` | `assembled.api.roles.list` | `read` | List workforce roles and descriptions. |
| `sites.list` | `assembled.api.sites.list` | `read` | List the sites used to group staff. |
| `skills.list` | `assembled.api.skills.list` | `read` | Look up the names and IDs of staffing skills. |
| `teams.list` | `assembled.api.teams.list` | `read` | Look up team names and parent teams. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/assembled

## License

Apache-2.0
