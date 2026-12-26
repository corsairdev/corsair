# @corsair-dev/gmail

Gmail plugin for Corsair.

## Install

```bash
pnpm add @corsair-dev/gmail
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `drafts.create` | `gmail.api.drafts.create` | `write` | Create a new draft |
| `drafts.delete` | `gmail.api.drafts.delete` | `destructive` | Delete a draft [DESTRUCTIVE] |
| `drafts.get` | `gmail.api.drafts.get` | `read` | Get a specific draft |
| `drafts.list` | `gmail.api.drafts.list` | `read` | Returns only draft id and message id/threadId. Use drafts.get to read subject and body |
| `drafts.send` | `gmail.api.drafts.send` | `write` | Send a draft as an email |
| `drafts.update` | `gmail.api.drafts.update` | `write` | Update an existing draft |
| `labels.create` | `gmail.api.labels.create` | `write` | Create a new label |
| `labels.delete` | `gmail.api.labels.delete` | `destructive` | Delete a label [DESTRUCTIVE] |
| `labels.get` | `gmail.api.labels.get` | `read` | Get a specific label |
| `labels.list` | `gmail.api.labels.list` | `read` | List all labels in the mailbox |
| `labels.update` | `gmail.api.labels.update` | `write` | Update an existing label |
| `messages.batchModify` | `gmail.api.messages.batchModify` | `write` | Add or remove labels from multiple messages in bulk |
| `messages.get` | `gmail.api.messages.get` | `read` | Read one message. Default format is full, with body text base64url-encoded in payload.body.data, or for multipart messages in payload.parts[].body.data (parts nest); use format metadata for headers only. |
| `messages.getAttachment` | `gmail.api.messages.getAttachment` | `read` | Fetch an attachment of a message by partId (shown in messages.get with format full, or in a database search of messages fetched with format full) or attachmentId. Returns the file like Drive files.download: inline when small, otherwise saved by the host and returned as fileId |
| `messages.list` | `gmail.api.messages.list` | `read` | Search messages with structured fields (keywords, from, to, subject, after, before, hasAttachment, label, in, isUnread, ...) or a raw q; no Gmail syntax needed. Returns only id and threadId per message, no subject or body. Use messages.get to read one |
| `messages.modify` | `gmail.api.messages.modify` | `write` | Add or remove labels from a message |
| `messages.send` | `gmail.api.messages.send` | `write` | Send an email to one or more recipients |
| `messages.trash` | `gmail.api.messages.trash` | `write` | Move a message to the trash |
| `messages.untrash` | `gmail.api.messages.untrash` | `write` | Restore a message from the trash |
| `threads.get` | `gmail.api.threads.get` | `read` | Get every message in a thread. format works as in messages.get |
| `threads.list` | `gmail.api.threads.list` | `read` | Returns thread id and snippet only, no messages. Use threads.get for the messages |
| `threads.modify` | `gmail.api.threads.modify` | `write` | Add or remove labels from a thread |
| `threads.trash` | `gmail.api.threads.trash` | `write` | Move a thread to the trash |
| `threads.untrash` | `gmail.api.threads.untrash` | `write` | Restore a thread from the trash |

## Auth

Auth: OAuth 2.0. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## For AI agents: `gmailmcp`

Google asks AI agents to reach Gmail through its own MCP server. This package has a second plugin for that, which needs `corsair` 0.2.210 or newer. `gmailmcp()` has the operations of `gmail()` under the same names and with the same inputs, and calls `https://gmailmcp.googleapis.com/mcp/v1`. Use `gmail()` for your own interface and `gmailmcp()` for an agent.

```ts
import { gmailmcp } from '@corsair-dev/gmail/mcp';

createCorsair({ plugins: [gmailmcp()], /* … */ });
```

- **OAuth client.** Give it a client of its own, marked "Use this client for an AI-powered agent" in Google Auth Platform. Its project needs `gmail.googleapis.com` and `gmailmcp.googleapis.com` turned on. The permissions are the ones `gmail()` asks for.
- **Approvals.** Google can ask the person before a call runs. The call then fails with an approval link, and runs when it is repeated after they approve. This needs a `provider_request TEXT` column on `corsair_permissions`.
- **Storage.** It saves nothing it reads.

An input that Google's tools can't do fails with `NotCoveredError` before anything is sent. `gmailmcp().remoteTools.covers(operation, input)` says so ahead of the call. What † marks can only be known from what Google holds, so it fails after a read, and before anything is changed.

Two things go for every operation. Only the signed-in mailbox can be reached, so `userId` is `me` or left out. And on a company account Google can also ask the person before an agent reads an email from someone outside the company.

<!-- coverage -->
| Operation | Google tool | What differs | What it refuses |
|-----------|-------------|--------------|-----------------|
| `messages.list` | `search_threads`, `list_labels` | Google finds conversations and gives up to 5 messages of each. A page is newest first, and the pages go conversation by conversation. Messages are checked against the labels asked for (labelIds, isUnread, isStarred, in except snoozed, and terms like is:unread), but not against other terms, nor against one side of an OR: some that do not match can come along, and in a conversation of more than 5 a match can be missing. A page is at most 50 conversations, and resultSizeEstimate counts conversations. Drafts, and mail Google holds back (spam, confidential, encrypted, suspicious), are left out; omittedContent counts only some of it. | drafts (use drafts.list); spam, also through in: anywhere or includeSpamTrash; a page token from the gmail plugin |
| `messages.get` | `get_message` | With format metadata, and for a message with attachments or other special parts, the headers are From, To, Cc, Bcc, Subject and Date only. Attachments have no size. Drafts and mail Google holds back are not found. | metadataHeaders other than those six; format raw for a message with attachments, inline images, an invitation or a very large body † |
| `messages.send` | `send_message`, `search_threads` | Google asks the person to approve it when anyone else receives it. Recipients go out without display names, and images are removed from HTML. The answer has no labelIds. A reply is placed by threadId; inReplyTo only finds the conversation. | raw; from (an alias); inReplyTo with an email that is not in this mailbox † |
| `messages.modify` | `update_message_labels`, `trash_message`, `untrash_message`, `mark_message_spam`, `unmark_message_spam` | The answer has no threadId, and no labelIds after a move into or out of trash or spam. Such a move is a call of its own. Into the trash or out of spam: Google asks the person to approve every one. | more than one of: into the trash, into spam, out of spam |
| `messages.batchModify` | `update_message_labels`, `trash_message`, `untrash_message`, `mark_message_spam`, `unmark_message_spam` | One call for each message, so a failure can leave some of them changed; the error says how many. For one message Google asks as in messages.modify. | more than 100 messages; TRASH and SPAM for several messages; what messages.modify refuses |
| `messages.trash` | `trash_message` | Google asks the person to approve every one. The answer has only the id. |  |
| `messages.untrash` | `untrash_message` | The answer has only the id. |  |
| `messages.getAttachment` | **none** |  |  |
| `labels.list` | `list_labels` | nothing |  |
| `labels.get` | `list_labels` | nothing |  |
| `labels.create` | `create_label` | nothing |  |
| `labels.update` | `update_label` | Fields left out keep their value. |  |
| `labels.delete` | **none** |  |  |
| `drafts.list` | `list_drafts` | A page is at most 50 drafts. No resultSizeEstimate, and message.id is not always there. Drafts Google holds back are left out; omittedContent counts them. | a page token from the gmail plugin |
| `drafts.get` | `get_draft` | No historyId and sizeEstimate. With format metadata the headers are From, To, Cc, Bcc, Subject and Date only, without display names. | a draft with attachments, since Google does not list them (format minimal and metadata work) † |
| `drafts.create` | `create_draft`, `search_threads`, `get_thread` | A reply draft (threadId or inReplyTo) answers the last message of the conversation and quotes it. Recipients go out without display names, and images are removed from HTML. The answer has no labelIds. message.id is not always there. | raw; from (an alias); inReplyTo with an email that is not in this mailbox † |
| `drafts.update` | `update_draft`, `get_draft` | The draft stays in its conversation. Recipients go out without display names, and images are removed from HTML. The answer has no labelIds. message.id is not always there. | raw; from (an alias); a version without a recipient list, subject or text that the draft has, since Google would keep the old one † |
| `drafts.delete` | **none** |  |  |
| `drafts.send` | `send_message`, `search_threads` | Google asks the person to approve it when anyone else receives it. A new message differs as in messages.send. | an id and a new message together; for a new message, what messages.send refuses |
| `threads.list` | `search_threads`, `list_labels` | A page is at most 50 conversations. No historyId. Drafts, and mail Google holds back (spam, confidential, encrypted, suspicious), are left out; omittedContent counts only some of it. | drafts (use drafts.list); spam, also through in: anywhere or includeSpamTrash; a page token from the gmail plugin |
| `threads.get` | `get_thread` | Messages come with the headers From, To, Cc, Bcc, Subject and Date only, and no attachment sizes. Drafts in the conversation and mail Google holds back are left out. | metadataHeaders other than From, To, Cc, Bcc, Subject and Date |
| `threads.modify` | `label_thread`, `unlabel_thread`, `trash_thread`, `untrash_thread`, `mark_thread_spam`, `unmark_thread_spam` | The answer has only the id. A label added also goes on later messages of the conversation. A move into or out of trash or spam is a call of its own. Into the trash or out of spam: Google asks the person to approve every one. | more than one of: into the trash, into spam, out of spam |
| `threads.trash` | `trash_thread` | Google asks the person to approve every one. The answer has only the id. |  |
| `threads.untrash` | `untrash_thread` | The answer has only the id. |  |
<!-- /coverage -->

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/gmail

## License

Apache-2.0
