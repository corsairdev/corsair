# @corsair-dev/microsoftplanner

Connect Microsoft Planner to Corsair with 33 operations.

## Install

```bash
pnpm add @corsair-dev/microsoftplanner
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `assignedToTaskBoardFormat.get` | `microsoftplanner.api.assignedToTaskBoardFormat.get` | `read` | Get a Planner assigned-to board format by ID. |
| `assignedToTaskBoardFormat.update` | `microsoftplanner.api.assignedToTaskBoardFormat.update` | `write` | Update a Planner assigned-to board format by ID. |
| `buckets.create` | `microsoftplanner.api.buckets.create` | `write` | Create a Planner bucket. |
| `buckets.delete` | `microsoftplanner.api.buckets.delete` | `destructive` | Delete a Planner bucket by ID. |
| `buckets.get` | `microsoftplanner.api.buckets.get` | `read` | Get a Planner bucket by ID. |
| `buckets.list` | `microsoftplanner.api.buckets.list` | `read` | List Planner buckets available to the caller. |
| `buckets.listForPlan` | `microsoftplanner.api.buckets.listForPlan` | `read` | List Planner buckets in a plan. |
| `buckets.update` | `microsoftplanner.api.buckets.update` | `write` | Update a Planner bucket by ID. |
| `bucketTaskBoardFormat.get` | `microsoftplanner.api.bucketTaskBoardFormat.get` | `read` | Get a Planner bucket board format by ID. |
| `bucketTaskBoardFormat.update` | `microsoftplanner.api.bucketTaskBoardFormat.update` | `write` | Update a Planner bucket board format by ID. |
| `planDetails.get` | `microsoftplanner.api.planDetails.get` | `read` | Get a Planner plan details by ID. |
| `planDetails.update` | `microsoftplanner.api.planDetails.update` | `write` | Update a Planner plan details by ID. |
| `plans.create` | `microsoftplanner.api.plans.create` | `write` | Create a Planner plan. |
| `plans.delete` | `microsoftplanner.api.plans.delete` | `destructive` | Delete a Planner plan by ID. |
| `plans.get` | `microsoftplanner.api.plans.get` | `read` | Get a Planner plan by ID. |
| `plans.list` | `microsoftplanner.api.plans.list` | `read` | List Planner plans available to the caller. |
| `plans.listForGroup` | `microsoftplanner.api.plans.listForGroup` | `read` | List Planner plans owned by a Microsoft 365 group. |
| `plans.listForUser` | `microsoftplanner.api.plans.listForUser` | `read` | List Planner plans for a user. |
| `plans.listMine` | `microsoftplanner.api.plans.listMine` | `read` | List Planner plans for the signed-in user. |
| `plans.update` | `microsoftplanner.api.plans.update` | `write` | Update a Planner plan by ID. |
| `progressTaskBoardFormat.get` | `microsoftplanner.api.progressTaskBoardFormat.get` | `read` | Get a Planner progress board format by ID. |
| `progressTaskBoardFormat.update` | `microsoftplanner.api.progressTaskBoardFormat.update` | `write` | Update a Planner progress board format by ID. |
| `taskDetails.get` | `microsoftplanner.api.taskDetails.get` | `read` | Get a Planner task details by ID. |
| `taskDetails.update` | `microsoftplanner.api.taskDetails.update` | `write` | Update a Planner task details by ID. |
| `tasks.create` | `microsoftplanner.api.tasks.create` | `write` | Create a Planner task. |
| `tasks.delete` | `microsoftplanner.api.tasks.delete` | `destructive` | Delete a Planner task by ID. |
| `tasks.get` | `microsoftplanner.api.tasks.get` | `read` | Get a Planner task by ID. |
| `tasks.list` | `microsoftplanner.api.tasks.list` | `read` | List Planner tasks available to the caller. |
| `tasks.listForBucket` | `microsoftplanner.api.tasks.listForBucket` | `read` | List Planner tasks in a bucket. |
| `tasks.listForPlan` | `microsoftplanner.api.tasks.listForPlan` | `read` | List Planner tasks in a plan. |
| `tasks.listForUser` | `microsoftplanner.api.tasks.listForUser` | `read` | List Planner tasks for a user. |
| `tasks.listMine` | `microsoftplanner.api.tasks.listMine` | `read` | List Planner tasks for the signed-in user. |
| `tasks.update` | `microsoftplanner.api.tasks.update` | `write` | Update a Planner task by ID. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/microsoftplanner

## License

Apache-2.0
