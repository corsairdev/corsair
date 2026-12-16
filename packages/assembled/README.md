# @corsair-dev/assembled

Manage Assembled staffing and scheduling data.

## Install

```bash
pnpm add @corsair-dev/assembled
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `activities.create` | `assembled.api.activities.create` | `destructive` | Schedule an activity in Unix seconds. Set allow_conflicts to true to preserve overlapping activities. |
| `activities.delete` | `assembled.api.activities.delete` | `destructive` | Delete all or parts of schedule activities in a time window for the specified agents. |
| `activities.list` | `assembled.api.activities.list` | `read` | Read effective schedule activities in a window of up to 62 days. |
| `activities.types` | `assembled.api.activities.types` | `read` | List activity types and their productive time flags. |
| `people.create` | `assembled.api.people.create` | `destructive` | Create a person with a role and staffing settings without sending an invitation. |
| `people.delete` | `assembled.api.people.delete` | `destructive` | Soft-delete a person without requesting a hard deletion. |
| `people.get` | `assembled.api.people.get` | `read` | Read an individual’s staffing status and group memberships. |
| `people.list` | `assembled.api.people.list` | `read` | Find people by team, skill, site, role or queue. |
| `people.update` | `assembled.api.people.update` | `destructive` | Update a person by ID. A supplied role changes permissions and supplied membership arrays replace their previous values. |
| `queues.create` | `assembled.api.queues.create` | `write` | Create one or more queues with optional parent IDs. New queues are associated with all enabled channels. |
| `queues.list` | `assembled.api.queues.list` | `read` | List the queues used to route support work. |
| `roles.list` | `assembled.api.roles.list` | `read` | List workforce roles and descriptions. |
| `sites.create` | `assembled.api.sites.create` | `write` | Create one or more sites with optional parent IDs. |
| `sites.list` | `assembled.api.sites.list` | `read` | List the sites used to group staff. |
| `skills.create` | `assembled.api.skills.create` | `write` | Create one or more skills with optional parent IDs. |
| `skills.list` | `assembled.api.skills.list` | `read` | Look up the names and IDs of staffing skills. |
| `teams.create` | `assembled.api.teams.create` | `write` | Create one or more teams with optional parent IDs. |
| `teams.list` | `assembled.api.teams.list` | `read` | Look up team names and parent teams. |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/assembled

## License

Apache-2.0
