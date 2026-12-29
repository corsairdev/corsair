# @corsair-dev/icloudmail

Read, search, send, reply to and organize iCloud mail, with drafts and attachments.

## Install

```bash
pnpm add @corsair-dev/icloudmail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `icloudmail.api.account.get` | `read` | Get the connected address, the owner's name and the inbox's message counts |
| `drafts.create` | `icloudmail.api.drafts.create` | `write` | Save a draft in the Drafts mailbox for the owner to check and send, new or as an answer to a message |
| `drafts.delete` | `icloudmail.api.drafts.delete` | `write` | Throw a draft away. It goes to the trash |
| `drafts.send` | `icloudmail.api.drafts.send` | `destructive` | Send a draft as it is and take it out of Drafts |
| `drafts.update` | `icloudmail.api.drafts.update` | `write` | Change a draft. Only what you give changes; a new text or html replaces the whole message |
| `mailboxes.create` | `icloudmail.api.mailboxes.create` | `write` | Add a mailbox (folder) |
| `mailboxes.delete` | `icloudmail.api.mailboxes.delete` | `destructive` | Delete a mailbox (folder) and every message in it, for good. Move the messages out first to keep them |
| `mailboxes.list` | `icloudmail.api.mailboxes.list` | `read` | List the mailboxes (folders) with their message counts |
| `mailboxes.rename` | `icloudmail.api.mailboxes.rename` | `write` | Rename a mailbox (folder) or move it into another. Ids of the messages in it change |
| `messages.delete` | `icloudmail.api.messages.delete` | `destructive` | Delete messages for good, on all the owner's devices. messages.trash can be undone; this can not |
| `messages.export` | `icloudmail.api.messages.export` | `read` | Get a whole message as an .eml file, to keep or hand to another app |
| `messages.forward` | `icloudmail.api.messages.forward` | `destructive` | Send a message on to someone else, with its attachments |
| `messages.get` | `icloudmail.api.messages.get` | `read` | Read a message: its full text, people and list of attachments. It stays unread |
| `messages.getAttachment` | `icloudmail.api.messages.getAttachment` | `read` | Get one file attached to a message |
| `messages.getThread` | `icloudmail.api.messages.getThread` | `read` | List the whole conversation a message belongs to, the owner's own answers included |
| `messages.list` | `icloudmail.api.messages.list` | `read` | List the messages of a mailbox, newest first, with sender, subject and first words. Default: the inbox |
| `messages.move` | `icloudmail.api.messages.move` | `write` | Move messages to another mailbox: archive them, file them in a folder, or take them out of junk or trash |
| `messages.reply` | `icloudmail.api.messages.reply` | `destructive` | Answer a message, or everyone on it, in the same conversation |
| `messages.search` | `icloudmail.api.messages.search` | `read` | Find messages by words, sender, recipient, subject, date or state, in one mailbox or in all but trash and junk |
| `messages.send` | `icloudmail.api.messages.send` | `destructive` | Send an email from the iCloud Mail address. A copy goes to the Sent mailbox |
| `messages.trash` | `icloudmail.api.messages.trash` | `write` | Move messages to the trash. iCloud empties it after 30 days, and messages.move takes them out again |
| `messages.update` | `icloudmail.api.messages.update` | `write` | Mark messages as read or unread, or flag and unflag them |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/icloudmail

## License

Apache-2.0
