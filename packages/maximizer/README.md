# @corsair-dev/maximizer

Manage Maximizer CRM records, workflow starts, and workspace webhook subscriptions.

## Install

```bash
pnpm add @corsair-dev/maximizer
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.configuration` | `maximizer.api.accounts.configuration` | `read` | Read the fiscal year and corporate currency configuration for the connected account. |
| `accounts.session` | `maximizer.api.accounts.session` | `read` | Read the current address book and user, including the WorkspaceId used for webhook delivery. |
| `accounts.system` | `maximizer.api.accounts.system` | `read` | Get system information from the current Octopus Cloud instance. |
| `accounts.verifyToken` | `maximizer.api.accounts.verifyToken` | `read` | Verify that the configured Octopus access token is still valid. The vendor returns 401 for an invalid or expired token. |
| `accounts.versions` | `maximizer.api.accounts.versions` | `read` | Read current and supported object versions to select compatible Octopus requests. |
| `objects.create` | `maximizer.api.objects.create` | `destructive` | Create a record for a documented CRM entity. Use the Read endpoint to look up field options before inserting records with required setup keys. |
| `objects.delete` | `maximizer.api.objects.delete` | `destructive` | Permanently delete the specified record using its opaque Maximizer key. Use a read operation to identify the correct entry first. |
| `objects.read` | `maximizer.api.objects.read` | `read` | Read one CRM object type with an optional field projection, selection criteria, grouping, ordering, metadata, or field options. |
| `objects.update` | `maximizer.api.objects.update` | `destructive` | Update an existing CRM record by providing its opaque key and the fields to change. |
| `objects.validate` | `maximizer.api.objects.validate` | `read` | Validate required fields on an opportunity or task before creating or updating it. The vendor returns data and validation details. |
| `webhookSubscriptions.addRecipient` | `maximizer.api.webhookSubscriptions.addRecipient` | `destructive` | Add a recipient to a subscription in the connected Maximizer workspace using an administrator credential. |
| `webhookSubscriptions.create` | `maximizer.api.webhookSubscriptions.create` | `destructive` | Combination of TargetId + Entity + Op must be unique. Filter operators: Operators applied to field values Supported field types: string, bool, int, float Syntax: "field-name": { "operator": "field-value" } $EQ => equal $NE => not equal $GT => greater than $GE => greater than or equal $LT => lower than $LE => lower than or equal $IN => in (list of values) $NIN => not in (list of values) $LIKE => like (with % as the only possible wildcard) $NLIKE => not like (with % as the only possible wildcard) Operators applied to field names Syntax: "operator": "field-name" $EXISTS => field exists in either Original or New data sections $NEXISTS => field does not exist in both Original and New data sections Note about User Defined Fields (UDFs): In the Maximizer CRM, UDFs can be referred to by using three different notations: Udf/$TYPEID(xx) => xx represents an unique integer identifier of the Udf field Udf/$NAME(nn) => nn represents the name of the Udf field Udf/$TAG(tt) => tt represents the tag of the Udf field (for internal use only) As for events, the UDFs are always generated with the default Udf/$TYPEID notation. This means we cannot use the other notations to create filters for events containing UDFs, as they won't be represented that way in the event and there will be no match. If you want to create a filter for a UDF, you must use the Udf/$TYPEID notation. To find out the actual TypeId for the UDF you want to filter, you can use Octopus API to read the object definition using the Metadata/Schema search. Please refer to the Developer Portal for more details on how to use the Octopus API for this purpose. |
| `webhookSubscriptions.delete` | `maximizer.api.webhookSubscriptions.delete` | `destructive` | Delete a subscription in the connected Maximizer workspace using an administrator credential. |
| `webhookSubscriptions.list` | `maximizer.api.webhookSubscriptions.list` | `read` | Get list of subscriptions in the connected Maximizer workspace using an administrator credential. |
| `webhookSubscriptions.removeRecipient` | `maximizer.api.webhookSubscriptions.removeRecipient` | `destructive` | Delete a recipient from a subscription in the connected Maximizer workspace using an administrator credential. |
| `webhookSubscriptions.update` | `maximizer.api.webhookSubscriptions.update` | `destructive` | Combination of TargetId + Entity + Op must be unique. Filter operators: Operators applied to field values Supported field types: string, bool, int, float Syntax: "field-name": { "operator": "field-value" } $EQ => equal $NE => not equal $GT => greater than $GE => greater than or equal $LT => lower than $LE => lower than or equal $IN => in (list of values) $NIN => not in (list of values) $LIKE => like (with % as the only possible wildcard) $NLIKE => not like (with % as the only possible wildcard) Operators applied to field names Syntax: "operator": "field-name" $EXISTS => field exists in either Original or New data sections $NEXISTS => field does not exist in both Original and New data sections Note about User Defined Fields (UDFs): In the Maximizer CRM, UDFs can be referred to by using three different notations: Udf/$TYPEID(xx) => xx represents an unique integer identifier of the Udf field Udf/$NAME(nn) => nn represents the name of the Udf field Udf/$TAG(tt) => tt represents the tag of the Udf field (for internal use only) As for events, the UDFs are always generated with the default Udf/$TYPEID notation. This means we cannot use the other notations to create filters for events containing UDFs, as they won't be represented that way in the event and there will be no match. If you want to create a filter for a UDF, you must use the Udf/$TYPEID notation. To find out the actual TypeId for the UDF you want to filter, you can use Octopus API to read the object definition using the Metadata/Schema search. Please refer to the Developer Portal for more details on how to use the Octopus API for this purpose. |
| `webhookTargets.create` | `maximizer.api.webhookTargets.create` | `destructive` | Create a target in the connected Maximizer workspace using an administrator credential. |
| `webhookTargets.delete` | `maximizer.api.webhookTargets.delete` | `destructive` | Delete an existing target in the connected Maximizer workspace using an administrator credential. |
| `webhookTargets.disable` | `maximizer.api.webhookTargets.disable` | `destructive` | Disable a target in the connected Maximizer workspace using an administrator credential. |
| `webhookTargets.enable` | `maximizer.api.webhookTargets.enable` | `destructive` | Enable a target in the connected Maximizer workspace using an administrator credential. |
| `webhookTargets.list` | `maximizer.api.webhookTargets.list` | `read` | Get list of targets in the connected Maximizer workspace using an administrator credential. |
| `webhookTargets.update` | `maximizer.api.webhookTargets.update` | `destructive` | Update an existing target in the connected Maximizer workspace using an administrator credential. |
| `workflows.start` | `maximizer.api.workflows.start` | `destructive` | Start the selected workflow on a parent address-book entry and create its first tasks. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 4 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/maximizer

## License

Apache-2.0
