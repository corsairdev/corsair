# @corsair-dev/youform

Read forms and their submissions in Youform, publish or reset drafts, copy and delete blocks, and send new submissions to a webhook.

## Install

```bash
pnpm add @corsair-dev/youform
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `youform.api.account.get` | `read` | Get the name and email of the account this token belongs to. |
| `blocks.delete` | `youform.api.blocks.delete` | `destructive` | Delete a question or other block from the draft of a form. Look first whether submissions hold answers to it: Youform does not say what happens to those. |
| `blocks.duplicate` | `youform.api.blocks.duplicate` | `write` | Copy a question or other block in the draft of a form. People see it after forms.publish. |
| `forms.get` | `youform.api.forms.get` | `read` | Get one form with its questions. draft_fields is what you are editing, and fields is what people see, or null for a form that was never published. |
| `forms.list` | `youform.api.forms.list` | `read` | List the forms in your workspaces, newest first, 100 on a page. Questions are left out here: forms.get shows them. |
| `forms.publish` | `youform.api.forms.publish` | `destructive` | Publish the draft of a form. From then on everyone with the link sees and fills in this version. |
| `forms.rename` | `youform.api.forms.rename` | `write` | Give a form another name. |
| `forms.revertDraft` | `youform.api.forms.revertDraft` | `destructive` | Throw away the changes in the draft of a form and go back to the last published version. |
| `submissions.getLatest` | `youform.api.submissions.getLatest` | `read` | Get the most recent submission with its questions, in the shape webhooks use. It can be a partial one. data is an empty list when there is none. |
| `submissions.list` | `youform.api.submissions.list` | `read` | List the submissions of a form, oldest first unless you sort them. Each answer stands under the id of its question. |
| `submissions.setRefillLink` | `youform.api.submissions.setRefillLink` | `destructive` | Turn the refill link of a submission on or off. With it on, whoever has the link sees the answers that were given and can send them again. Youform answers with a message, not with the link: that is the address of the form followed by ?submission= and the uid of the submission from submissions.list. Needs a Pro plan. |
| `webhooks.create` | `youform.api.webhooks.create` | `destructive` | Send each new submission of a form, with all answers, to an address. Youform sends a test at once, with the answers of the newest submission or made-up ones, and it looks like a new submission. It switches the webhook off when the address does not answer with a 2xx. Keep the id in the reply: no call lists webhooks. If the answer is lost, look in the Integrations page of the form. |
| `webhooks.delete` | `youform.api.webhooks.delete` | `destructive` | Delete a webhook. Its address gets no more submissions. |

## Auth

In Youform, open Account Settings, scroll to API Tokens and create a token. Every plan has them, the free one too.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/youform

## License

Apache-2.0
