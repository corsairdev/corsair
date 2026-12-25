# @corsair-dev/bento

Work with Bento, the email marketing platform: subscribers, tags, fields, events, broadcasts, sequences, workflows, segments, email templates, push, support chat and its AI agents, delivery reports and stats.

## Install

```bash
pnpm add @corsair-dev/bento
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getUser` | `bento.api.account.getUser` | `read` | Get the person behind the keys. |
| `agents.get` | `bento.api.agents.get` | `read` | Get one AI agent with its settings. |
| `agents.list` | `bento.api.agents.list` | `read` | List the AI agents of the chat. |
| `agents.listToolCalls` | `bento.api.agents.listToolCalls` | `read` | List what an AI agent did with its tools. |
| `agents.listTools` | `bento.api.agents.listTools` | `read` | List what an AI agent may do. Of the addresses that get its messages only the host is shown. |
| `agents.simulateReply` | `bento.api.agents.simulateReply` | `read` | See what an AI agent would answer. No customer gets a message, and no tool runs. |
| `agents.update` | `bento.api.agents.update` | `destructive` | Change an AI agent that answers customers: its text, model, inboxes, handover rules or status. What you leave out stays. It needs the key of a chat administrator. |
| `agents.updateTool` | `bento.api.agents.updateTool` | `destructive` | Switch a tool of an AI agent on or off, or change its settings. Settings you leave out stay, and a list you send takes the place of the one there. The first time send_webhook is saved, the reply has its signing secret, once. It needs the key of a chat administrator. |
| `authors.list` | `bento.api.authors.list` | `read` | List the senders of the site, 10 at a time. |
| `broadcasts.createDrafts` | `bento.api.broadcasts.createDrafts` | `write` | Create up to 15 broadcasts as drafts. They go out only after someone approves them. The reply names those that were refused. |
| `broadcasts.get` | `bento.api.broadcasts.get` | `read` | Get one broadcast with its text, audience and results. |
| `broadcasts.list` | `bento.api.broadcasts.list` | `read` | List broadcasts with a status, 10 at a time. Sent ones when status is left out. |
| `broadcasts.schedule` | `bento.api.broadcasts.schedule` | `destructive` | Create up to 15 broadcasts that are approved and go out at send_at. Without segment_id and inclusive_tags a broadcast goes to every subscriber, and then everyone has to be true. The reply names those that were refused. |
| `broadcasts.update` | `bento.api.broadcasts.update` | `destructive` | Change the text, audience, sender, time or approval of a broadcast that has not started. With approved true it goes out at send_at. Bento needs a time in the future for that: send send_at too, or it uses the one that was saved. Look at the audience in broadcasts.get first: without a segment or tags it goes to every subscriber. Tags you send take the place of those there. What you leave out stays. |
| `broadcasts.updateContent` | `bento.api.broadcasts.updateContent` | `destructive` | Change the name, subject or text of a draft broadcast. What you leave out stays. It looks at the broadcast first and refuses one that is not a draft: use broadcasts.update for a scheduled one. If someone approves the draft at the same moment, the new text can still go out. |
| `chat.addNote` | `bento.api.chat.addNote` | `write` | Add a private note to a conversation. The customer does not get it. |
| `chat.getConversation` | `bento.api.chat.getConversation` | `read` | Get a conversation with its latest messages. |
| `chat.getOverview` | `bento.api.chat.getOverview` | `read` | Count open and unanswered conversations, by teammate. |
| `chat.listConversations` | `bento.api.chat.listConversations` | `read` | List support conversations, or search their messages. |
| `chat.listConversationsByEmail` | `bento.api.chat.listConversationsByEmail` | `read` | List the conversations of a customer by email. |
| `chat.listInboxes` | `bento.api.chat.listInboxes` | `read` | List the inboxes. |
| `chat.sendReply` | `bento.api.chat.sendReply` | `destructive` | Send a reply to the customer of a conversation. |
| `chat.setStatus` | `bento.api.chat.setStatus` | `write` | Open, resolve, snooze or set aside a conversation. |
| `chat.startConversation` | `bento.api.chat.startConversation` | `destructive` | Write to a customer by email address, in a new conversation or the one they have. |
| `checks.guessGender` | `bento.api.checks.guessGender` | `read` | Guess a gender from a first name. It is only a guess, and works best for US names. Experimental in Bento. |
| `checks.moderateContent` | `bento.api.checks.moderateContent` | `read` | Check whether a text is safe to publish. Experimental in Bento. |
| `checks.searchBlacklists` | `bento.api.checks.searchBlacklists` | `read` | Check whether a domain or an IP address is on a blocklist. Experimental in Bento. |
| `checks.validateEmail` | `bento.api.checks.validateEmail` | `read` | Check whether an email address or a name looks real. Experimental in Bento. |
| `checks.validateEmailStrictly` | `bento.api.checks.validateEmailStrictly` | `read` | Check an email address with stricter rules, and get the reasons. Experimental in Bento. |
| `delivery.getReport` | `bento.api.delivery.getReport` | `read` | Get delivery numbers for a period of at most 30 days. The last 24 hours when left out. It needs the Transactional Platform. |
| `delivery.listEvents` | `bento.api.delivery.listEvents` | `read` | List what happened to the emails to one person in the last 30 days. It needs the Transactional Platform. |
| `emails.render` | `bento.api.emails.render` | `read` | Show how an email will look, without sending it. valid and errors say whether it can be sent. |
| `emails.send` | `bento.api.emails.send` | `destructive` | Send up to 60 emails, each to one person. The reply counts what was accepted. Bento may still drop an email to someone who unsubscribed or bounced: see delivery.listEvents. |
| `emails.sendTest` | `bento.api.emails.sendTest` | `destructive` | Send a test of an email to 1 to 5 addresses of the team or of a sending domain. |
| `events.export` | `bento.api.events.export` | `read` | List every event of one type, page by page. Pass meta.next_cursor back as cursor with the same filters, until it is empty. Split the period when truncated is true. |
| `events.track` | `bento.api.events.track` | `destructive` | Record up to 1000 events for people. An event can add a person, change fields and start workflows, which may email them. The reply names the events that were refused. |
| `fields.create` | `bento.api.fields.create` | `write` | Create a custom field. Spaces in the key become underscores. |
| `fields.list` | `bento.api.fields.list` | `read` | List the custom fields. |
| `images.upload` | `bento.api.images.upload` | `write` | Upload a PNG, JPEG, GIF or WebP image of up to 1 MB for emails. Anyone with its web address can see it. 20 a day for each site. |
| `layouts.save` | `bento.api.layouts.save` | `destructive` | Create email layouts, or replace the ones that have the same name. |
| `procedures.create` | `bento.api.procedures.create` | `write` | Create a procedure. It stays off until procedures.update switches it on. It needs the key of a chat administrator. |
| `procedures.delete` | `bento.api.procedures.delete` | `destructive` | Delete a procedure. It needs the key of a chat administrator. |
| `procedures.get` | `bento.api.procedures.get` | `read` | Get one procedure with its steps. |
| `procedures.list` | `bento.api.procedures.list` | `read` | List procedures, the step by step instructions for AI agents. |
| `procedures.listRuns` | `bento.api.procedures.listRuns` | `read` | List when a procedure ran. |
| `procedures.listTemplates` | `bento.api.procedures.listTemplates` | `read` | List ready-made procedures to start from. |
| `procedures.update` | `bento.api.procedures.update` | `destructive` | Change a procedure or switch it on or off. AI agents follow it with customers. Steps and agents you send take the place of those there. It needs the key of a chat administrator. |
| `push.send` | `bento.api.push.send` | `destructive` | Send a push notification to a person, on the device they used last. Give the same idempotency_key when you try again, so that it is not sent twice. |
| `segments.get` | `bento.api.segments.get` | `read` | Get one segment with its rules. |
| `segments.list` | `bento.api.segments.list` | `read` | List segments. |
| `segments.match` | `bento.api.segments.match` | `read` | Check whether a person is in a segment. |
| `segments.replaceRules` | `bento.api.segments.replaceRules` | `destructive` | Replace the rules of a segment. It changes who gets the broadcasts and workflows that use it. |
| `segments.updateDetails` | `bento.api.segments.updateDetails` | `write` | Change the name or description of a segment. |
| `sequences.addEmail` | `bento.api.sequences.addEmail` | `destructive` | Add an email to a sequence. People who are in the sequence get it when they reach it. |
| `sequences.list` | `bento.api.sequences.list` | `read` | List sequences with their emails. |
| `sites.create` | `bento.api.sites.create` | `destructive` | Create a site in a team. Bento does not say whether that changes the bill. |
| `sites.get` | `bento.api.sites.get` | `read` | Get one site. |
| `sites.list` | `bento.api.sites.list` | `read` | List the sites of a team, with their UUID. |
| `sites.update` | `bento.api.sites.update` | `write` | Rename a site. |
| `stats.getAds` | `bento.api.stats.getAds` | `read` | Get sign-ups, customers and revenue by source, campaign, medium, content or ad. Money is in cents. |
| `stats.getSegment` | `bento.api.stats.getSegment` | `read` | Get the same numbers for a segment. |
| `stats.getSite` | `bento.api.stats.getSite` | `read` | Get the number of people, subscribers and unsubscribed people of the site. |
| `subscribers.addTag` | `bento.api.subscribers.addTag` | `write` | Add a tag to a person. A new name is created. A tag can start automations. Workflows of the site may email the person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.addTagWithEvent` | `bento.api.subscribers.addTagWithEvent` | `destructive` | Add a tag to a person as an event. Workflows of the site may email the person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.changeEmail` | `bento.api.subscribers.changeEmail` | `destructive` | Change the email address of a person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.create` | `bento.api.subscribers.create` | `write` | Add one person. Workflows of the site may email the person. subscribers.import adds people without that. |
| `subscribers.export` | `bento.api.subscribers.export` | `read` | List every person who matches, page by page. Pass meta.next_cursor back as cursor with the same filters, until it is empty. |
| `subscribers.find` | `bento.api.subscribers.find` | `read` | Get one person by email or UUID. The reply is empty when nobody matches. |
| `subscribers.getActivity` | `bento.api.subscribers.getActivity` | `read` | Get a summary of what a person did, with their latest events. |
| `subscribers.import` | `bento.api.subscribers.import` | `write` | Add or change up to 1000 people, with their fields and tags. A value you send overwrites the one that is there. It starts no workflows. The reply counts what was queued, and changes can take 5 minutes to show. |
| `subscribers.removeField` | `bento.api.subscribers.removeField` | `destructive` | Remove a custom field with its value from a person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.removeTag` | `bento.api.subscribers.removeTag` | `write` | Take a tag off a person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.requestDeletion` | `bento.api.subscribers.requestDeletion` | `destructive` | Ask Bento to anonymize a person on this site. Their data cannot be brought back. |
| `subscribers.search` | `bento.api.subscribers.search` | `read` | Search people by tag, segment or date, 100 at a time. |
| `subscribers.setField` | `bento.api.subscribers.setField` | `write` | Set a custom field of a person. It is queued: results counts what was accepted, not what was done. |
| `subscribers.subscribe` | `bento.api.subscribers.subscribe` | `destructive` | Subscribe a person again. Use it only when they asked for it: they get marketing emails from then on. It is queued: results counts what was accepted, not what was done. |
| `subscribers.unsubscribe` | `bento.api.subscribers.unsubscribe` | `destructive` | Unsubscribe a person. They get no more marketing emails. It is queued: results counts what was accepted, not what was done. |
| `tags.create` | `bento.api.tags.create` | `write` | Create a tag. |
| `tags.list` | `bento.api.tags.list` | `read` | List tags. discarded_at is set for those that were discarded. |
| `tags.toggleDiscard` | `bento.api.tags.toggleDiscard` | `destructive` | Discard a tag, or bring back one that is discarded: the same call does both. Look at discarded_at in tags.list first. Bento finds the tag by its name, so give the name that belongs to the ID. |
| `teams.create` | `bento.api.teams.create` | `destructive` | Create a team. Bento does not say whether that changes the bill. |
| `teams.delete` | `bento.api.teams.delete` | `destructive` | Delete a team. Bento allows this only for some teams. |
| `teams.get` | `bento.api.teams.get` | `read` | Get one team. |
| `teams.list` | `bento.api.teams.list` | `read` | List teams. |
| `teams.listMembers` | `bento.api.teams.listMembers` | `read` | List the members of a team. |
| `teams.update` | `bento.api.teams.update` | `write` | Rename a team. |
| `templates.get` | `bento.api.templates.get` | `read` | Get one email template. |
| `templates.update` | `bento.api.templates.update` | `destructive` | Change the subject, text or preview of an email template. What you leave out stays. A sequence, workflow or scheduled broadcast that uses it sends the new text from then on. |
| `workflows.get` | `bento.api.workflows.get` | `read` | Get a workflow with its triggers and steps. |
| `workflows.getProposal` | `bento.api.workflows.getProposal` | `read` | Get one proposal, to see whether a person accepted it. It is gone after 7 days. |
| `workflows.getStats` | `bento.api.workflows.getStats` | `read` | Get how many people entered each step of a workflow, and the results of its emails. |
| `workflows.list` | `bento.api.workflows.list` | `read` | List workflows. |
| `workflows.listProposals` | `bento.api.workflows.listProposals` | `read` | List the proposals for a workflow that wait for review or are out of date. |
| `workflows.propose` | `bento.api.workflows.propose` | `write` | Propose a change to a workflow. Nothing changes until a person accepts it at review_url in Bento. |

## Auth

In Bento, open Settings > API Keys and copy the publishable key, the secret key and the site UUID. The keys belong to a person and reach the sites that person can open.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bento

## License

Apache-2.0
