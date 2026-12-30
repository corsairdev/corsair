# @corsair-dev/videoask

Build and update videoasks, read responses, transcripts and metrics, and manage contacts, tags, brands and webhooks in VideoAsk.

## Install

```bash
pnpm add @corsair-dev/videoask
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.get` | `videoask.api.account.get` | `read` | Read the signed-in VideoAsk user. |
| `brands.create` | `videoask.api.brands.create` | `write` | Create a brand. Upload its logo and favicon with brands.uploadImage first and pass the image_id. Add a domain with brands.setDomain. |
| `brands.get` | `videoask.api.brands.get` | `read` | Read a brand with its logo, web address and custom domain. |
| `brands.list` | `videoask.api.brands.list` | `read` | List brands, newest first. |
| `brands.setDomain` | `videoask.api.brands.setDomain` | `destructive` | Set or remove the domain that serves the videoasks of a brand. Links on the old domain can stop working. |
| `brands.update` | `videoask.api.brands.update` | `write` | Edit the name, logo, favicon or web address of a brand. Videoasks that use it change right away. |
| `brands.uploadImage` | `videoask.api.brands.uploadImage` | `write` | Upload a PNG or JPEG logo or favicon, up to 5 MB. Pass the image_id to brands.create or brands.update. |
| `contacts.create` | `videoask.api.contacts.create` | `write` | Add a person to your VideoAsk contacts. |
| `contacts.delete` | `videoask.api.contacts.delete` | `destructive` | Delete a person from your VideoAsk contacts. |
| `contacts.update` | `videoask.api.contacts.update` | `write` | Edit a contact. responses.list returns the respondent_id. |
| `folders.create` | `videoask.api.folders.create` | `write` | Create a folder for videoasks. |
| `folders.delete` | `videoask.api.folders.delete` | `destructive` | Delete a folder. Check what is in it first. |
| `folders.update` | `videoask.api.folders.update` | `write` | Rename a folder. forms.list and forms.get return the folder_id. |
| `forms.create` | `videoask.api.forms.create` | `write` | Create an empty videoask. Add steps with questions.create or questions.createFromFile. |
| `forms.delete` | `videoask.api.forms.delete` | `destructive` | Delete a videoask, so its link stops working. forms.restore can bring it back for 30 days. |
| `forms.duplicate` | `videoask.api.forms.duplicate` | `write` | Copy a videoask, into another folder if folder_id is given. |
| `forms.get` | `videoask.api.forms.get` | `read` | Read a videoask with all its questions and settings. |
| `forms.getMetrics` | `videoask.api.forms.getMetrics` | `read` | Count how many people landed on, interacted with, answered and completed a videoask. Weekly reports cover whole weeks, Monday to Sunday. |
| `forms.list` | `videoask.api.forms.list` | `read` | List videoasks, newest first. Raise offset by limit until next is empty. Set with_count to 1 for the total. |
| `forms.move` | `videoask.api.forms.move` | `destructive` | Move a videoask to the root folder of another organization. Only the owner of the current organization can do this, and must be a member of the other one. |
| `forms.restore` | `videoask.api.forms.restore` | `destructive` | Bring back a videoask deleted in the last 30 days. Use null as folder_id for the root folder. It can be answered again. |
| `forms.scheduleClose` | `videoask.api.forms.scheduleClose` | `destructive` | Set when a videoask stops taking answers, and the message people see after that. Use null as expired_at to keep it open. |
| `forms.search` | `videoask.api.forms.search` | `read` | Find videoasks by words in the title, oldest first. Pass the returned id to forms.get. |
| `forms.setNotifications` | `videoask.api.forms.setNotifications` | `destructive` | Choose whether VideoAsk emails contacts when you send them a message. |
| `forms.setPassword` | `videoask.api.forms.setPassword` | `destructive` | Protect a videoask with a password, or remove the protection so anyone with the link can answer. |
| `forms.setSharing` | `videoask.api.forms.setSharing` | `destructive` | Make all answers or messages of a videoask public or private. Public ones can be opened by anyone with the link. |
| `forms.setVariables` | `videoask.api.forms.setVariables` | `destructive` | Replace the list of variables of a videoask. Variables left out are removed. |
| `forms.update` | `videoask.api.forms.update` | `write` | Edit the title, look, language, contact fields or end screen of a videoask. Fields left out keep their values. Use forms.setVariables, forms.setSharing, forms.setPassword and forms.scheduleClose for access. |
| `languages.create` | `videoask.api.languages.create` | `write` | Create your own wording for the buttons and prompts respondents see. Apply it with custom_language in forms.update. |
| `media.get` | `videoask.api.media.get` | `read` | Read the transcript, captions and link of a recording. questions.get and responses.get return the media_id. |
| `media.updateCaptions` | `videoask.api.media.updateCaptions` | `destructive` | Replace the captions of a recording with WebVTT text. |
| `organizations.inviteMember` | `videoask.api.organizations.inviteMember` | `destructive` | Email someone an invitation to join the organization with the given role and folder access. This gives them access to its videoasks and responses. |
| `organizations.list` | `videoask.api.organizations.list` | `read` | List the organizations the signed-in user belongs to. Pass an ID as organization_id in other operations to work in that organization. |
| `organizations.setWorkingHours` | `videoask.api.organizations.setWorkingHours` | `destructive` | Replace your working hours and vacation dates. This decides when respondents can start a live call with you. |
| `organizations.updateDefaults` | `videoask.api.organizations.updateDefaults` | `write` | Set the brand, language, colors and font that new videoasks start with. Existing videoasks keep theirs. |
| `organizations.updateNotifications` | `videoask.api.organizations.updateNotifications` | `write` | Choose whether you get an email when someone answers without leaving contact details. |
| `questions.create` | `videoask.api.questions.create` | `write` | Add a step to a videoask from a media URL or a media_id already in VideoAsk. Give answer types for an open question, or poll_options for a poll. Use questions.createFromFile to upload a file. |
| `questions.createFromFile` | `videoask.api.questions.createFromFile` | `write` | Add a step to a videoask from a video, audio or image file, up to 25 MB. Give answer types for an open question, or poll_options for a poll. |
| `questions.delete` | `videoask.api.questions.delete` | `destructive` | Delete a step from its videoask. |
| `questions.duplicate` | `videoask.api.questions.duplicate` | `write` | Copy a step within its videoask. Connect the copy with questions.setLogic before people can reach it. |
| `questions.get` | `videoask.api.questions.get` | `read` | Read one step of a videoask with its media, options and logic. |
| `questions.getInsights` | `videoask.api.questions.getInsights` | `read` | Count the answers to a step, and the votes for each option of a poll. |
| `questions.listAnswers` | `videoask.api.questions.listAnswers` | `read` | Read the answers to one step, with media links and transcripts. VideoAsk allows 10 of these calls an hour, so use responses.list and responses.get for regular reading. |
| `questions.replaceMedia` | `videoask.api.questions.replaceMedia` | `destructive` | Replace the video, audio or image of a step with a file, up to 25 MB. The old one is no longer shown and respondents see the new one. |
| `questions.setLogic` | `videoask.api.questions.setLogic` | `destructive` | Replace the rules that decide which step, end screen or web address follows this one. Rules left out are removed. |
| `questions.setPayment` | `videoask.api.questions.setPayment` | `destructive` | Turn a step into a payment and set the price respondents are asked to pay. |
| `questions.setPollOptions` | `videoask.api.questions.setPollOptions` | `destructive` | Replace the options of a poll. Options left out are removed, so read the step first and send every option you want to keep with its id. |
| `questions.trim` | `videoask.api.questions.trim` | `destructive` | Cut the video of a step to the part between start_time and end_time, in milliseconds. This changes the live step. The reply names a task that is still running. |
| `questions.update` | `videoask.api.questions.update` | `write` | Edit the text, script, title or answer type of a step. Fields left out keep their values. Use questions.setPollOptions, questions.setLogic and questions.setPayment for the rest. |
| `responses.delete` | `videoask.api.responses.delete` | `destructive` | Delete a response with its answers and messages. |
| `responses.get` | `videoask.api.responses.get` | `read` | Read one response. Set include_answers and include_messages for the answers with transcripts and the conversation. VideoAsk allows 50 of these calls in 5 minutes. |
| `responses.list` | `videoask.api.responses.list` | `read` | List the people who responded to a videoask, filtered by date, tag, score or read state. Use order_by "-latest_interaction" for the newest first. Pass contact_id to responses.get. |
| `responses.setRead` | `videoask.api.responses.setRead` | `write` | Mark a response as read or unread. |
| `tags.addToResponse` | `videoask.api.tags.addToResponse` | `write` | Tag a response. The reply lists all its tags. |
| `tags.create` | `videoask.api.tags.create` | `write` | Create a tag for sorting responses. |
| `tags.delete` | `videoask.api.tags.delete` | `destructive` | Delete a tag and remove it from every response. |
| `tags.list` | `videoask.api.tags.list` | `read` | List tags, filtered by title if given. |
| `tags.removeFromResponse` | `videoask.api.tags.removeFromResponse` | `write` | Take a tag off a response. The reply lists the tags that are left. |
| `tags.update` | `videoask.api.tags.update` | `write` | Rename a tag. |
| `webhooks.delete` | `videoask.api.webhooks.delete` | `destructive` | Delete a webhook, so its address stops getting responses. |
| `webhooks.get` | `videoask.api.webhooks.get` | `read` | Read one webhook by its tag. Header values are hidden. |
| `webhooks.list` | `videoask.api.webhooks.list` | `read` | List the webhooks of a videoask. Header values are hidden. |
| `webhooks.save` | `videoask.api.webhooks.save` | `destructive` | Create the webhook with this tag, or replace it. The address receives names, contact details and answers. VideoAsk does not sign deliveries, so send a secret header and check it. |

## Auth

Auth: OAuth 2.0, Managed OAuth (default OAuth 2.0). Set `authType` on the plugin factory to pick one.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/videoask

## License

Apache-2.0
