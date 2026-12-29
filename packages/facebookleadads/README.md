# @corsair-dev/facebookleadads

Read Facebook Page lead forms, submissions and disclaimer choices, and receive signed lead notifications.

## Install

```bash
pnpm add @corsair-dev/facebookleadads
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `connection.get` | `facebookleadads.api.connection.get` | `read` | Check the connected Page or signed-in Facebook user without reading submissions. |
| `forms.create` | `facebookleadads.api.forms.create` | `destructive` | Create a Page lead form with a privacy policy, ordered questions and optional unchecked consent boxes. |
| `forms.get` | `facebookleadads.api.forms.get` | `read` | Inspect a form’s questions, field keys and answer choices. |
| `forms.list` | `facebookleadads.api.forms.list` | `read` | List a Page’s forms. Request Messenger eligibility to restrict the results to eligible forms. |
| `forms.setStatus` | `facebookleadads.api.forms.setStatus` | `destructive` | Archive a form or reactivate an archived form. |
| `leads.disclaimers` | `facebookleadads.api.leads.disclaimers` | `read` | Read the individual checkbox responses without retrieving contact information. |
| `leads.get` | `facebookleadads.api.leads.get` | `read` | Retrieve a lead by its leadgen_id. Use includeAnswers only for an authorized purpose. |
| `leads.list` | `facebookleadads.api.leads.list` | `read` | List a form’s submissions between inclusive since and exclusive until Unix seconds. Answers and attribution require explicit selection. |
| `pages.checkAccess` | `facebookleadads.api.pages.checkAccess` | `read` | Check Leads Access Manager permission for a user and optionally an app. Requires leads_retrieval. |
| `pages.list` | `facebookleadads.api.pages.list` | `read` | List Pages and assigned tasks for a Facebook Login user. Requires pages_show_list. |
| `permissions.list` | `facebookleadads.api.permissions.list` | `read` | Inspect granted and declined Facebook Login permissions for this user. |
| `subscriptions.enable` | `facebookleadads.api.subscriptions.enable` | `destructive` | Subscribe a dedicated Page app to leadgen. Only use this for a dedicated app because other Page subscriptions can change. |
| `subscriptions.list` | `facebookleadads.api.subscriptions.list` | `read` | Inspect the apps installed on a Page. Requires pages_manage_metadata. |
| `testLeads.create` | `facebookleadads.api.testLeads.create` | `destructive` | Submit a synthetic lead. It can trigger downstream integrations and only one test lead per form is allowed. |
| `testLeads.delete` | `facebookleadads.api.testLeads.delete` | `destructive` | Remove a test lead owned by the caller so that the form can be tested again. |
| `testLeads.list` | `facebookleadads.api.testLeads.list` | `read` | List test submissions for a form. |

## Auth

Auth: API key, OAuth 2.0 (default API key). Set `authType` on the plugin factory to pick one.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/facebookleadads

## License

Apache-2.0
