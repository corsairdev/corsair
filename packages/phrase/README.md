# @corsair-dev/phrase

Manage Phrase Strings localization: projects, locales, keys, translations, branches, jobs, glossaries, screenshots, uploads and downloads, OTA distributions and releases, repo syncs, automations, members, teams and webhooks.

## Install

```bash
pnpm add @corsair-dev/phrase
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.get` | `phrase.api.accounts.get` | `read` | Get details on a single account. |
| `accounts.list` | `phrase.api.accounts.list` | `read` | List all accounts the current user has access to. |
| `accounts.locales.list` | `phrase.api.accounts.locales.list` | `read` | List all locales unique by locale code used across all projects within an account. |
| `accounts.search` | `phrase.api.accounts.search` | `read` | Search for keys and translations in all account projects *Note: Search is limited to 10000 results and may not include recently updated data depending on the project sizes.*. |
| `automationEvents.list` | `phrase.api.automationEvents.list` | `read` | Returns the run history across all automations in the account, newest-first. Use `automation_id` to narrow results to a single automation. Use `project_id` or `project_ids` to narrow by project. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.activate` | `phrase.api.automations.activate` | `destructive` | Activate an automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.create` | `phrase.api.automations.create` | `destructive` | Create a new automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.deactivate` | `phrase.api.automations.deactivate` | `write` | Deactivate an automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.delete` | `phrase.api.automations.delete` | `destructive` | Destroy an automation of an account. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.get` | `phrase.api.automations.get` | `read` | Get details of a single automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.list` | `phrase.api.automations.list` | `read` | List all automations for an account. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.listEvents` | `phrase.api.automations.listEvents` | `read` | Returns the run history for a specific automation, newest-first. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `automations.trigger` | `phrase.api.automations.trigger` | `destructive` | Runs an automation now, outside its schedule (for example creating jobs for new untranslated keys). Needs an active automation. |
| `automations.update` | `phrase.api.automations.update` | `destructive` | Update an existing automation. For feature availability, see Jobs (Strings) (https://support.phrase.com/hc/en-us/articles/5784100517788-Jobs-Strings). |
| `blockedKeys.create` | `phrase.api.blockedKeys.create` | `write` | Create a new rule for blocking keys. |
| `blockedKeys.delete` | `phrase.api.blockedKeys.delete` | `destructive` | Delete an existing rule for blocking keys. |
| `blockedKeys.get` | `phrase.api.blockedKeys.get` | `read` | Get details on a single rule for blocking keys for a given project. |
| `blockedKeys.list` | `phrase.api.blockedKeys.list` | `read` | List all rules for blocking keys for the given project. |
| `blockedKeys.update` | `phrase.api.blockedKeys.update` | `write` | Update an existing rule for blocking keys. |
| `branches.create` | `phrase.api.branches.create` | `write` | Create a new branch. Branch project provisioning runs asynchronously, so the newly created branch is returned in a transitional state (typically `creating_branch`) and only reaches `success` once the underlying project has been set up. Poll the branch resource until its `state` becomes `success` before performing further operations on it. Requires the Branching feature to be enabled on the account. *Note: Creating a new branch may take several minutes depending on the project size.*. |
| `branches.createComparison` | `phrase.api.branches.createComparison` | `write` | Starts building a comparison of a branch with the main branch in the background; read it with branches.getComparison once it is ready. direction is merge (the default) or sync (v2 branches only). |
| `branches.delete` | `phrase.api.branches.delete` | `destructive` | Delete an existing branch. A branch cannot be deleted while it still has open jobs or open translation orders attached to its branch project — in that case the request is rejected with `409 Conflict`. A branch whose current `state` does not allow deletion (for example, while a merge or sync is in progress) is rejected with `422 Unprocessable Entity`. Requires the Branching feature to be enabled on the account. |
| `branches.get` | `phrase.api.branches.get` | `read` | Get details on a single branch for a given project. Requires the Branching feature to be enabled on the account. |
| `branches.getComparison` | `phrase.api.branches.getComparison` | `read` | Returns the comparison of a branch with the main branch: keys and translations added, changed or deleted on either side. Build it first with branches.createComparison (Phrase builds it asynchronously, which can take minutes on large projects). Phrase answers 409 while a comparison is in progress and when the branch or main changed since the last one (seen live: 'The comparison for this branch is outdated, please create a new comparison.'). |
| `branches.list` | `phrase.api.branches.list` | `read` | List all branches of the current project. Requires the Branching feature to be enabled on the account. |
| `branches.merge` | `phrase.api.branches.merge` | `destructive` | Merge an existing branch back into its base branch. The merge runs asynchronously. The branch transitions to `merging_branch` and settles in `merged`, `merge_error`, or `merge_conflict` once the background job completes; the response body for this request is empty. Poll the branch resource to observe the final state. A branch cannot be merged while it still has open jobs or open translation orders attached to its branch project — in that case the request is rejected with `409 Conflict`. A branch whose current `state` does not allow a merge is rejected with `422 Unprocessable Entity`. Requires the Branching feature to be enabled on the account. *Note: Merging a branch may take several minutes depending on diff size.*. |
| `branches.sync` | `phrase.api.branches.sync` | `write` | Pull changes from the base branch into this branch, applying the chosen conflict-resolution strategy. The sync runs asynchronously. The branch transitions to `syncing_branch` and settles back into `success` (or `merge_conflict` / `branch_error`) once the background job completes; the response body for this request is empty. Poll the branch resource to observe the final state. Only branches created with the newer branching system can be synced. Requests against branches from the older system, or against branches whose current state does not allow a sync, are rejected with `422 Unprocessable Entity` and an empty body. Requires the Branching feature to be enabled on the account. |
| `branches.update` | `phrase.api.branches.update` | `write` | Update an existing branch. Only the branch name can be changed. Requires the Branching feature to be enabled on the account. |
| `checkIssues.dismiss` | `phrase.api.checkIssues.dismiss` | `write` | Note: The Checks API is still in development and might change in subsequent releases. Mark a check issue as dismissed so it no longer appears on the list of active check issues. |
| `checkIssues.list` | `phrase.api.checkIssues.list` | `read` | Note: The Checks API is still in development and might change in subsequent releases. List check issues for the given project. Results can be filtered by locale, check name, and state. |
| `commentReactions.create` | `phrase.api.commentReactions.create` | `write` | Create a new reaction for a comment. |
| `commentReactions.delete` | `phrase.api.commentReactions.delete` | `destructive` | Delete an existing reaction. |
| `commentReactions.get` | `phrase.api.commentReactions.get` | `read` | Get details on a single reaction. |
| `commentReactions.list` | `phrase.api.commentReactions.list` | `read` | List all reactions for a comment. |
| `commentReplies.create` | `phrase.api.commentReplies.create` | `write` | Create a new reply for a comment. |
| `commentReplies.delete` | `phrase.api.commentReplies.delete` | `destructive` | Delete an existing reply. |
| `commentReplies.get` | `phrase.api.commentReplies.get` | `read` | Get details on a single reply. |
| `commentReplies.list` | `phrase.api.commentReplies.list` | `read` | List all replies for a comment. |
| `commentReplies.markRead` | `phrase.api.commentReplies.markRead` | `write` | Marks a reply to a comment as read for the current user. |
| `commentReplies.markUnread` | `phrase.api.commentReplies.markUnread` | `write` | Marks a reply to a comment as unread for the current user. |
| `comments.checkRead` | `phrase.api.comments.checkRead` | `read` | Checks whether the current user has read a comment on a key: returns read true or false (Phrase answers 204 when read, 404 when unread, so a comment id that does not exist also reads as unread). |
| `comments.create` | `phrase.api.comments.create` | `write` | Create a new comment for a key. |
| `comments.delete` | `phrase.api.comments.delete` | `destructive` | Delete an existing comment. |
| `comments.get` | `phrase.api.comments.get` | `read` | Get details on a single comment. |
| `comments.list` | `phrase.api.comments.list` | `read` | List all comments for a key. |
| `comments.markRead` | `phrase.api.comments.markRead` | `write` | Marks a comment on a key as read for the current user. |
| `comments.markUnread` | `phrase.api.comments.markUnread` | `destructive` | Mark a comment as unread. |
| `comments.update` | `phrase.api.comments.update` | `write` | Update an existing comment. |
| `customMetadataProperties.create` | `phrase.api.customMetadataProperties.create` | `write` | Create a new custom metadata property. |
| `customMetadataProperties.delete` | `phrase.api.customMetadataProperties.delete` | `destructive` | Destroy a custom metadata property of an account. This endpoint is only available to accounts with advanced plans or above. |
| `customMetadataProperties.get` | `phrase.api.customMetadataProperties.get` | `read` | Get details of a single custom property. |
| `customMetadataProperties.list` | `phrase.api.customMetadataProperties.list` | `read` | List all custom metadata properties for an account. This endpoint is only available to accounts with advanced plans or above. |
| `customMetadataProperties.update` | `phrase.api.customMetadataProperties.update` | `write` | Update an existing custom metadata property. |
| `distributions.create` | `phrase.api.distributions.create` | `write` | Create a new distribution. |
| `distributions.delete` | `phrase.api.distributions.delete` | `destructive` | Delete an existing distribution. |
| `distributions.get` | `phrase.api.distributions.get` | `read` | Get details on a single distribution. |
| `distributions.list` | `phrase.api.distributions.list` | `read` | List all distributions for the given account. |
| `distributions.update` | `phrase.api.distributions.update` | `write` | Update an existing distribution. |
| `documents.delete` | `phrase.api.documents.delete` | `destructive` | Permanently deletes a document and all of its associated translation segments from the project. Use this when you want to remove a document that is no longer needed; the deletion cannot be reversed and all associated segments will be lost. |
| `documents.list` | `phrase.api.documents.list` | `read` | Returns all documents in a project that the authenticated user has read access to. A Document is a source file — an HTML or DOCX file — that has been uploaded to Phrase Strings and whose content is segmented into translation keys for localization. Use this endpoint to enumerate documents before downloading, previewing, or triggering translation workflows for individual files. The q parameter performs a prefix match on the document name (case-insensitive). For example, passing q=invoice returns documents whose names begin with "invoice" but not documents containing "invoice" elsewhere in the name. |
| `figmaAttachments.attachToKey` | `phrase.api.figmaAttachments.attachToKey` | `write` | Attach the Figma attachment to a key. |
| `figmaAttachments.create` | `phrase.api.figmaAttachments.create` | `write` | Create a new Figma attachment. |
| `figmaAttachments.delete` | `phrase.api.figmaAttachments.delete` | `destructive` | Delete an existing Figma attachment. |
| `figmaAttachments.detachFromKey` | `phrase.api.figmaAttachments.detachFromKey` | `destructive` | Detach the Figma attachment from a key. |
| `figmaAttachments.get` | `phrase.api.figmaAttachments.get` | `read` | Get details on a single Figma attachment for a given project. |
| `figmaAttachments.list` | `phrase.api.figmaAttachments.list` | `read` | List all Figma attachments for the given project. |
| `figmaAttachments.update` | `phrase.api.figmaAttachments.update` | `write` | Update an existing Figma attachment. |
| `formats.list` | `phrase.api.formats.list` | `read` | Returns all file formats that Phrase Strings supports. Use the api_name value from each format as the file_format parameter when uploading or downloading locale files. Not every format supports both directions: check the importable and exportable fields before using a format in a workflow. This endpoint does not require authentication and is not subject to rate limiting. |
| `glossaries.create` | `phrase.api.glossaries.create` | `write` | Create a new term base (previously: glossary). |
| `glossaries.delete` | `phrase.api.glossaries.delete` | `destructive` | Delete an existing term base (previously: glossary). |
| `glossaries.get` | `phrase.api.glossaries.get` | `read` | Get details on a single term base (previously: glossary). |
| `glossaries.list` | `phrase.api.glossaries.list` | `read` | List all term bases (previously: glossaries) the current user has access to. |
| `glossaries.update` | `phrase.api.glossaries.update` | `write` | Update an existing term base (previously: glossary). |
| `glossaryTerms.create` | `phrase.api.glossaryTerms.create` | `write` | Create a new term in a term base (previously: glossary). |
| `glossaryTerms.delete` | `phrase.api.glossaryTerms.delete` | `destructive` | Delete an existing term in a term base (previously: glossary). |
| `glossaryTerms.get` | `phrase.api.glossaryTerms.get` | `read` | Get details for a single term in the term base (previously: glossary). |
| `glossaryTerms.list` | `phrase.api.glossaryTerms.list` | `read` | List all terms in term bases (previously: glossary) that the current user has access to. |
| `glossaryTerms.update` | `phrase.api.glossaryTerms.update` | `write` | Update an existing term in a term base (previously: glossary). |
| `glossaryTermTranslations.create` | `phrase.api.glossaryTermTranslations.create` | `write` | Create a new translation for a term in a term base (previously: glossary). |
| `glossaryTermTranslations.delete` | `phrase.api.glossaryTermTranslations.delete` | `destructive` | Delete an existing translation of a term in a term base (previously: glossary). |
| `glossaryTermTranslations.update` | `phrase.api.glossaryTermTranslations.update` | `write` | Update an existing translation for a term in a term base (previously: glossary). |
| `icu.buildSkeletons` | `phrase.api.icu.buildSkeletons` | `read` | Generates ICU (International Components for Unicode) message format skeletons for a given source string across one or more locales. An ICU skeleton strips the literal text from a pluralized or select message while preserving its structural rules — argument names, plural categories, select cases, and ordinal forms — adjusted to the pluralization rules of each requested locale. Use this endpoint to normalize translation templates before importing them into locale files, or to validate that a source string carries the plural forms required by a target language. Either `content` or `id` must be provided — supplying both or neither returns 400. When `id` is used and the referenced translation does not exist, the endpoint returns 404. When the source string is not valid ICU message format syntax, the endpoint returns 422 with an `error` field describing the parse failure. |
| `invitations.create` | `phrase.api.invitations.create` | `destructive` | Invite a person to an account. Developers and translators need `project_ids` and `locale_ids` assigned to access them. Access token scope must include `team.manage`. |
| `invitations.delete` | `phrase.api.invitations.delete` | `destructive` | Delete an existing invitation (must not be accepted yet). Access token scope must include `team.manage`. |
| `invitations.get` | `phrase.api.invitations.get` | `read` | Get details on a single invitation. Access token scope must include `team.manage`. |
| `invitations.list` | `phrase.api.invitations.list` | `read` | List invitations for an account. It will also list the accessible resources like projects and locales the invited user has access to. In case nothing is shown the default access from the role is used. Access token scope must include `team.manage`. |
| `invitations.resend` | `phrase.api.invitations.resend` | `destructive` | Resend the invitation email (must not be accepted yet). Access token scope must include `team.manage`. |
| `invitations.update` | `phrase.api.invitations.update` | `destructive` | Update an existing invitation (must not be accepted yet). The `email` cannot be updated. Developers and translators need `project_ids` and `locale_ids` assigned to access them. Access token scope must include `team.manage`. |
| `invitations.updateProjectSettings` | `phrase.api.invitations.updateProjectSettings` | `destructive` | Update member's settings in the invitations. Access token scope must include `team.manage`. |
| `jobAnnotations.delete` | `phrase.api.jobAnnotations.delete` | `destructive` | Delete an annotation for a job. |
| `jobAnnotations.list` | `phrase.api.jobAnnotations.list` | `read` | Retrieve a list of annotations for a job. |
| `jobAnnotations.update` | `phrase.api.jobAnnotations.update` | `write` | Create or update an annotation for a job. If the annotation already exists, it will be updated; otherwise, a new annotation will be created. |
| `jobComments.create` | `phrase.api.jobComments.create` | `write` | Create a new comment for a job. |
| `jobComments.delete` | `phrase.api.jobComments.delete` | `destructive` | Delete an existing job comment. |
| `jobComments.get` | `phrase.api.jobComments.get` | `read` | Get details on a single job comment. |
| `jobComments.list` | `phrase.api.jobComments.list` | `read` | List all comments for a job. |
| `jobComments.update` | `phrase.api.jobComments.update` | `write` | Update an existing job comment. |
| `jobLocaleAnnotations.delete` | `phrase.api.jobLocaleAnnotations.delete` | `destructive` | Delete an annotation for a job locale. |
| `jobLocaleAnnotations.list` | `phrase.api.jobLocaleAnnotations.list` | `read` | Retrieve a list of annotations for a job locale. |
| `jobLocaleAnnotations.update` | `phrase.api.jobLocaleAnnotations.update` | `write` | Create or update an annotation for a job locale. If the annotation already exists, it will be updated; otherwise, a new annotation will be created. |
| `jobLocales.complete` | `phrase.api.jobLocales.complete` | `write` | Mark a job locale as completed. |
| `jobLocales.completeReview` | `phrase.api.jobLocales.completeReview` | `write` | Mark job locale as reviewed. |
| `jobLocales.create` | `phrase.api.jobLocales.create` | `write` | Adds a target locale to a job. |
| `jobLocales.delete` | `phrase.api.jobLocales.delete` | `destructive` | Removes a target locale from a job. |
| `jobLocales.get` | `phrase.api.jobLocales.get` | `read` | Get a single target locale for a given job. |
| `jobLocales.list` | `phrase.api.jobLocales.list` | `read` | List all target locales for a given job. |
| `jobLocales.reopen` | `phrase.api.jobLocales.reopen` | `destructive` | Mark a job locale as uncompleted. |
| `jobLocales.update` | `phrase.api.jobLocales.update` | `write` | Update an existing job target locale. |
| `jobs.complete` | `phrase.api.jobs.complete` | `destructive` | Marks a job as completed (optionally on a branch) and returns it. With a Repo Sync whose export_triggers include job_completed, completing the job also exports translations to the connected repository. jobs.reopen marks it uncompleted again; it does not undo an export. |
| `jobs.create` | `phrase.api.jobs.create` | `destructive` | Creates a translation job in draft state: a name, the source locale, the keys (translation_key_ids, or every key carrying the given tags), target locales, briefing, due dates, a ticket URL or a job template to start from. autotranslate fills it with machine translation (it uses the account's machine translation allowance). Returns the job; jobs.start sends it to its translators. |
| `jobs.delete` | `phrase.api.jobs.delete` | `destructive` | Deletes a job and its job locales. The keys and translations it covered stay in the project. |
| `jobs.get` | `phrase.api.jobs.get` | `read` | Get details on a single job for a given project. |
| `jobs.keys.add` | `phrase.api.jobs.keys.add` | `write` | Add multiple keys to a existing job. |
| `jobs.keys.remove` | `phrase.api.jobs.keys.remove` | `destructive` | Remove multiple keys from existing job. |
| `jobs.list` | `phrase.api.jobs.list` | `read` | List all jobs for the given project. |
| `jobs.listForAccount` | `phrase.api.jobs.listForAccount` | `read` | List all jobs for the given account. |
| `jobs.lock` | `phrase.api.jobs.lock` | `write` | If you are the job owner, you may lock a job using this API request. |
| `jobs.reopen` | `phrase.api.jobs.reopen` | `destructive` | Mark a job as uncompleted. |
| `jobs.start` | `phrase.api.jobs.start` | `destructive` | Starts an existing job in state draft. |
| `jobs.unlock` | `phrase.api.jobs.unlock` | `write` | If you are the job owner, you may unlock a locked job using this API request. |
| `jobs.update` | `phrase.api.jobs.update` | `destructive` | Updates a job's name, briefing, due dates, ticket URL, target locales or linked-child-key setting. autotranslate fills it with machine translation. Returns the job. |
| `jobTemplateLocales.create` | `phrase.api.jobTemplateLocales.create` | `write` | Create a new job template locale. |
| `jobTemplateLocales.delete` | `phrase.api.jobTemplateLocales.delete` | `destructive` | Delete an existing job template locale. |
| `jobTemplateLocales.get` | `phrase.api.jobTemplateLocales.get` | `read` | Get a single job template locale for a given job template. |
| `jobTemplateLocales.list` | `phrase.api.jobTemplateLocales.list` | `read` | List all job template locales for a given job template. |
| `jobTemplateLocales.update` | `phrase.api.jobTemplateLocales.update` | `write` | Update an existing job template locale. |
| `jobTemplates.create` | `phrase.api.jobTemplates.create` | `write` | Create a new job template. |
| `jobTemplates.delete` | `phrase.api.jobTemplates.delete` | `destructive` | Delete an existing job template. |
| `jobTemplates.get` | `phrase.api.jobTemplates.get` | `read` | Get details on a single job template for a given project. |
| `jobTemplates.list` | `phrase.api.jobTemplates.list` | `read` | List all job templates for the given project. |
| `jobTemplates.update` | `phrase.api.jobTemplates.update` | `write` | Update an existing job template. |
| `keyFormatAnnotations.list` | `phrase.api.keyFormatAnnotations.list` | `read` | Returns the format annotations stored on a translation key. Format annotations capture file-format data recorded when the key was imported — for example, an ARB placeholder block or an XLIFF note. Results are limited to 1,000 entries. |
| `keyLinks.create` | `phrase.api.keyLinks.create` | `write` | Designates a translation key as a parent and links one or more child keys to it. Once linked, child keys receive a special reference marker as their translation content, signalling that their translations are derived from the parent. Use this when you want to group related keys — for example, a short label and its long-form variant — so translators see them in context together. Pass an empty child_key_ids array to mark the key as a parent without linking any children yet. Both the parent key and every child key must belong to the main project; branch keys cannot participate in key links. A child key can have at most one parent at a time; attempting to link a child that already has a parent returns a 422 error with code CHILD_IS_ALREADY_LINKED. Parent and child key plurality must match — linking a plural child to a non-plural parent (or vice versa) also returns a 422. |
| `keyLinks.delete` | `phrase.api.keyLinks.delete` | `destructive` | Removes a single child key from a parent key's link group. A link group is the relationship model that keeps child keys synchronized with a parent: while linked, a child key's translations are derived from the parent's content. When you call this endpoint, the child key leaves the group and becomes independent — its existing translations are updated with the parent's current content and then marked unverified, signalling that reviewers should confirm the content is still appropriate for the child's context. Use this endpoint when you need to detach one specific child key while keeping other children linked. To detach multiple children at once, use the batch unlink endpoint. This operation is only available on main projects. It returns 422 when the child key is not currently linked to the specified parent key, or when a translation update fails during the unlink process. |
| `keyLinks.deleteMany` | `phrase.api.keyLinks.deleteMany` | `destructive` | Removes one or more child keys from a parent key's linked-key group, or dissolves the entire group by setting unlink_parent to true. Use this when you need to detach specific child keys from a shared translation source, or to fully break apart a linked-key group so each key manages its own translations independently. When child keys are unlinked, their translations are updated with a copy of the parent's current content (strategy keep_content, the default) or cleared (strategy remove_content). This operation is only available on main projects. It returns 422 when a child key in `child_key_ids` is not currently linked to the parent, or when a translation update fails while unlinking. |
| `keyLinks.list` | `phrase.api.keyLinks.list` | `read` | Returns the key link record for a parent key, including all child keys associated with it. Key linking lets translation keys share translations — a child key inherits content from its designated parent. Use this endpoint to inspect which keys are linked under a given parent before unlinking them or auditing translation consistency across related keys. The key identified by `id` must be designated as a parent key (it must have at least one child key linked to it). Listing the links of a key that is not a parent returns 400. |
| `keys.create` | `phrase.api.keys.create` | `destructive` | Creates a translation key in a project: a name, and optionally a description for translators, plural forms, data type, tags, a character limit, a screenshot, custom metadata and a branch. default_translation_content also creates the default locale's translation, and autotranslate then fills the other locales with machine translation (it uses the account's machine translation allowance). Returns the key. |
| `keys.delete` | `phrase.api.keys.delete` | `destructive` | Deletes a key and every translation of it (optionally on a branch). |
| `keys.deleteMany` | `phrase.api.keys.deleteMany` | `destructive` | Deletes every key matching the query q, with its translations (optionally on a branch, or with locale_id for the locale whose translation state q filters on). Phrase asks to keep it to about 1,000 keys per call, or the request may time out. The plugin requires q: with an empty one Phrase deletes every key of the project. ids:<key_id>,<key_id> deletes given keys. |
| `keys.exclude` | `phrase.api.keys.exclude` | `write` | Exclude a locale on keys matching query. Same constraints as list. |
| `keys.get` | `phrase.api.keys.get` | `read` | Get details on a single key for a given project. |
| `keys.include` | `phrase.api.keys.include` | `write` | Include a locale on keys matching query. Same constraints as list. |
| `keys.list` | `phrase.api.keys.list` | `read` | List all keys for the given project. Alternatively you can POST requests to /search. |
| `keys.search` | `phrase.api.keys.search` | `read` | Search keys for the given project matching query. |
| `keys.tag` | `phrase.api.keys.tag` | `write` | Tags all keys matching query. Same constraints as list. |
| `keys.untag` | `phrase.api.keys.untag` | `write` | Removes specified tags from keys matching query. |
| `keys.update` | `phrase.api.keys.update` | `write` | Updates a key's name, description, plural forms, data type, tags, character limit, screenshot, custom metadata or excluded locales (optionally on a branch). Returns the key. |
| `languages.list` | `phrase.api.languages.list` | `read` | Returns all languages/locale codes that Phrase Strings recognizes, mapped to their human-readable display name. This endpoint does not require authentication. |
| `localeDownloads.create` | `phrase.api.localeDownloads.create` | `write` | Prepare a locale for download in a specific file format. |
| `localeDownloads.get` | `phrase.api.localeDownloads.get` | `read` | Show status of already started async locale download. If the download is finished, the download link will be returned. |
| `locales.create` | `phrase.api.locales.create` | `destructive` | Creates a locale (language version) in a project: a name unique in the project, an ISO code, and whether it is the default or a main locale. Optional: source and fallback locale, branch, unverify rules for new and updated translations (Advanced Workflows) and autotranslate, which fills the locale with machine translation right after it is created (it uses the account's machine translation allowance). Returns the locale. |
| `locales.delete` | `phrase.api.locales.delete` | `destructive` | Delete an existing locale. |
| `locales.download` | `phrase.api.locales.download` | `read` | Download a locale in a specific file format. |
| `locales.get` | `phrase.api.locales.get` | `read` | Get details on a single locale for a given project. |
| `locales.list` | `phrase.api.locales.list` | `read` | List all locales for the given project. |
| `locales.update` | `phrase.api.locales.update` | `destructive` | Update an existing locale. |
| `machineTranslationMappings.create` | `phrase.api.machineTranslationMappings.create` | `write` | Creates a locale-pair-specific machine translation provider override for the account. When a mapping exists for a given source/target locale pair, that provider is used instead of the account default. Only one mapping may exist per source/target locale pair; attempting to create a duplicate returns a validation error. The source and target locale codes must differ. |
| `machineTranslationMappings.delete` | `phrase.api.machineTranslationMappings.delete` | `destructive` | Removes the machine translation provider override for the specified source and target locale pair. The mapping is identified by locale codes supplied as query parameters rather than a path ID. |
| `machineTranslationSettings.get` | `phrase.api.machineTranslationSettings.get` | `read` | Returns the machine translation configuration for the account, including the default translation service, current machine translation unit usage, and any locale-pair-specific provider mappings. |
| `machineTranslationSettings.update` | `phrase.api.machineTranslationSettings.update` | `write` | Sets the default machine translation service for the account. Requires write access to the account's machine translation settings. Passing an empty or absent value for `default_service` resets the account to its plan default (Microsoft Translate). |
| `members.delete` | `phrase.api.members.delete` | `destructive` | Remove a user from the account. The user will be removed from the account but not deleted from Phrase. Access token scope must include `team.manage`. |
| `members.get` | `phrase.api.members.get` | `read` | Get details on a single user in the account. Access token scope must include `team.manage`. |
| `members.list` | `phrase.api.members.list` | `read` | Get all users active in the account. It also lists resources like projects and locales the member has access to. In case nothing is shown the default access from the role is used. Access token scope must include `team.manage`. |
| `members.listForProject` | `phrase.api.members.listForProject` | `read` | Get all members active in the project. Access token scope must include `read`. |
| `members.update` | `phrase.api.members.update` | `destructive` | Update user permissions in the account. Developers and translators need `project_ids` and `locale_ids` assigned to access them. To grant account-wide language access instead of access scoped to specific projects, use `default_locale_codes`. Access token scope must include `team.manage`. |
| `members.updateProjectSettings` | `phrase.api.members.updateProjectSettings` | `destructive` | Update user settings in the project. Access token scope must include `team.manage`. |
| `notificationGroups.list` | `phrase.api.notificationGroups.list` | `read` | List all notification groups from the current user. |
| `notificationGroups.markAllRead` | `phrase.api.notificationGroups.markAllRead` | `write` | Mark all notification groups of the current user as read. |
| `notificationGroups.markRead` | `phrase.api.notificationGroups.markRead` | `write` | Mark a notifications group of the current user as read. |
| `notifications.get` | `phrase.api.notifications.get` | `read` | Get details on a single notification. |
| `notifications.list` | `phrase.api.notifications.list` | `read` | List all notifications from the current user. |
| `notifications.markAllRead` | `phrase.api.notifications.markAllRead` | `write` | Mark all notifications of the current user as read. |
| `orders.confirm` | `phrase.api.orders.confirm` | `destructive` | Confirm an existing order and send it to the provider for translation. Same constraints as for create. |
| `orders.create` | `phrase.api.orders.create` | `destructive` | Create a new order. Access token scope must include `orders.create`. |
| `orders.delete` | `phrase.api.orders.delete` | `destructive` | Cancel an existing order. Must not yet be confirmed. |
| `orders.get` | `phrase.api.orders.get` | `read` | Get details on a single order. |
| `orders.list` | `phrase.api.orders.list` | `read` | List all orders for the given project. |
| `organizationJobTemplateLocales.create` | `phrase.api.organizationJobTemplateLocales.create` | `write` | Create a new organization job template locale. |
| `organizationJobTemplateLocales.delete` | `phrase.api.organizationJobTemplateLocales.delete` | `destructive` | Delete an existing organization job template locale. |
| `organizationJobTemplateLocales.get` | `phrase.api.organizationJobTemplateLocales.get` | `read` | Get a single job template locale for a given organization job template. |
| `organizationJobTemplateLocales.list` | `phrase.api.organizationJobTemplateLocales.list` | `read` | List all job template locales for a given organization job template. |
| `organizationJobTemplateLocales.update` | `phrase.api.organizationJobTemplateLocales.update` | `write` | Update an existing organization job template locale. |
| `organizationJobTemplates.create` | `phrase.api.organizationJobTemplates.create` | `write` | Create a new organization job template. |
| `organizationJobTemplates.delete` | `phrase.api.organizationJobTemplates.delete` | `destructive` | Delete an existing organization job template. |
| `organizationJobTemplates.get` | `phrase.api.organizationJobTemplates.get` | `read` | Get details on a single organization job template for a given account. |
| `organizationJobTemplates.list` | `phrase.api.organizationJobTemplates.list` | `read` | List all job templates for the given account. |
| `organizationJobTemplates.update` | `phrase.api.organizationJobTemplates.update` | `write` | Update an existing organization job template. |
| `preTranslations.create` | `phrase.api.preTranslations.create` | `destructive` | Triggers a pre-translation job for a resource within a project, addressed by `translatable_type` (`locale`, `job`, `translation_key`, or `upload`) and `translatable_id` (its ID). Enqueues machine translation using the project's configured MT engine. |
| `preTranslations.get` | `phrase.api.preTranslations.get` | `read` | Returns a single pre-translation job identified by its ID. |
| `preTranslations.list` | `phrase.api.preTranslations.list` | `read` | Returns all pre-translation jobs scoped to a project, ordered by creation date descending. |
| `projectNotes.delete` | `phrase.api.projectNotes.delete` | `destructive` | Deletes the note associated with a project. This operation is idempotent — it succeeds silently even when no note exists. The note is resolved against the main project — branch projects delete the main project's note. Requires manage permissions on the project and the `write` OAuth scope. |
| `projectNotes.get` | `phrase.api.projectNotes.get` | `read` | Returns the Markdown-formatted note attached to a project. The note is resolved against the main project — branch projects return the main project's note. Returns 404 when no note has been created yet. Requires the `read` OAuth scope. |
| `projectNotes.update` | `phrase.api.projectNotes.update` | `write` | Creates or updates the Markdown-formatted note for a project. If a note already exists it is updated in place; otherwise a new note is created. The note is stored on the main project — branch projects write to the main project's note. `body` is required. Requires manage permissions on the project and the `write` OAuth scope. |
| `projects.create` | `phrase.api.projects.create` | `write` | Create a new project in the given account. When `source_project_id` is supplied, the new project is created as a clone of that project. All locales, keys, and translations are copied asynchronously after the response is returned, so they may not be available immediately. Settings from the source project are inherited unless explicitly overridden in the request; in clone mode, the `shares_translation_memory` field is ignored and inherited from the source. `shares_translation_memory` defaults to `true` when omitted on a non-clone create. |
| `projects.delete` | `phrase.api.projects.delete` | `destructive` | Delete an existing project. Associated repository syncs and OTA distributions are removed. A `project:delete` event is dispatched. |
| `projects.get` | `phrase.api.projects.get` | `read` | Get details on a single project. |
| `projects.list` | `phrase.api.projects.list` | `read` | List all projects the current user has access to. When the `account_id` query parameter is omitted, the response includes projects across every account the user is a member of. Pass `account_id` to scope the results to a single account. |
| `projects.update` | `phrase.api.projects.update` | `write` | Update an existing project, including its review workflow, pre-translation/autotranslate rules, and machine-translation configuration (see workflow, machine_translation_enabled, and the autotranslate_* fields below). |
| `releases.create` | `phrase.api.releases.create` | `destructive` | Creates an over-the-air (OTA) release in a distribution: a snapshot of the distribution's locales (or locale_ids) for the given platforms, optionally only keys carrying all given tags, app version bounds and a branch. Apps using the OTA SDK with this distribution can fetch the new translations. Returns the release. |
| `releases.delete` | `phrase.api.releases.delete` | `destructive` | Delete an existing release. |
| `releases.get` | `phrase.api.releases.get` | `read` | Get details on a single release. |
| `releases.list` | `phrase.api.releases.list` | `read` | List all releases for the given distribution. |
| `releases.publish` | `phrase.api.releases.publish` | `destructive` | Publish a release for production. |
| `releases.update` | `phrase.api.releases.update` | `write` | Update an existing release. |
| `releaseTriggers.create` | `phrase.api.releaseTriggers.create` | `destructive` | Create a new recurring release. New releases will be published automatically, based on the cron schedule provided. Currently, only one release trigger can exist per distribution. |
| `releaseTriggers.delete` | `phrase.api.releaseTriggers.delete` | `destructive` | Delete a single release trigger. |
| `releaseTriggers.get` | `phrase.api.releaseTriggers.get` | `read` | Get details of a single release trigger. |
| `releaseTriggers.list` | `phrase.api.releaseTriggers.list` | `read` | List all release triggers for the given distribution. Note: Currently only one release trigger can exist per distribution. |
| `releaseTriggers.update` | `phrase.api.releaseTriggers.update` | `destructive` | Update a recurring release. |
| `reports.get` | `phrase.api.reports.get` | `read` | Get report of a single project. |
| `reports.locales.list` | `phrase.api.reports.locales.list` | `read` | List all locale reports for the given project. Each report includes translation statistics per locale, including word count and character count fields (`source_word_count`, `word_count`, `word_count_unverified`, `word_count_missing`) as well as translation completion statistics (`keys_count`, `completed_translations_count`, `untranslated_keys_count`, `unverified_translations_count`, `reviewed_translations_count`, and their percentages). Use the `tag` parameter to scope the report to a specific job (e.g. its job tag) to get job-scoped word count statistics. |
| `repoSyncEvents.get` | `phrase.api.repoSyncEvents.get` | `read` | Shows a single Repo Sync event. |
| `repoSyncEvents.list` | `phrase.api.repoSyncEvents.list` | `read` | Get the history of a single Repo Sync. The history includes all imports and exports performed by the Repo Sync. |
| `repoSyncs.activate` | `phrase.api.repoSyncs.activate` | `destructive` | Activate a deactivated Repo Sync. Active syncs can be used to import and export translations, and imports to Phrase are automatically triggered by pushes to the repository, if configured. |
| `repoSyncs.create` | `phrase.api.repoSyncs.create` | `destructive` | Creates a Repo Sync between a project and a GitHub, GitLab or Bitbucket repository: the repository name, base branch, branch for pull requests, the git provider access token (a secret), automatic import on push and export triggers or schedule. Imports and exports follow the .phrase.yml file in the repository. Returns the Repo Sync. |
| `repoSyncs.deactivate` | `phrase.api.repoSyncs.deactivate` | `write` | Deactivate an active Repo Sync. Import and export can't be performed on deactivated syncs and the pushes to the repository won't trigger the import to Phrase. |
| `repoSyncs.export` | `phrase.api.repoSyncs.export` | `destructive` | Export translations from Phrase Strings to repository provider according to the .phrase.yml file within the code repository. *Export is done asynchronously and may take several seconds depending on the project size.*. |
| `repoSyncs.get` | `phrase.api.repoSyncs.get` | `read` | Shows a single Repo Sync setting. |
| `repoSyncs.import` | `phrase.api.repoSyncs.import` | `write` | Import translations from repository provider to Phrase Strings according to the .phrase.yml file within the code repository. _Import is done asynchronously and may take several seconds depending on the project size._. |
| `repoSyncs.list` | `phrase.api.repoSyncs.list` | `read` | Lists all Repo Syncs from an account. |
| `repoSyncs.update` | `phrase.api.repoSyncs.update` | `destructive` | Update settings for an existing Repo Sync. Sending `owner_id`, `export_triggers`, or `export_schedule` requires the caller to have `manage_github_sync?` permission on the project (returns `403` otherwise). Sending `export_triggers` or `export_schedule` when the automatic export feature is not enabled for the account returns `422`. |
| `screenshotMarkers.create` | `phrase.api.screenshotMarkers.create` | `write` | Create a new screenshot marker. |
| `screenshotMarkers.delete` | `phrase.api.screenshotMarkers.delete` | `destructive` | Delete an existing screenshot marker. |
| `screenshotMarkers.get` | `phrase.api.screenshotMarkers.get` | `read` | Get details on a single screenshot marker for a given project. |
| `screenshotMarkers.list` | `phrase.api.screenshotMarkers.list` | `read` | List all screenshot markers for the given project. |
| `screenshotMarkers.update` | `phrase.api.screenshotMarkers.update` | `write` | Update an existing screenshot marker. |
| `screenshots.create` | `phrase.api.screenshots.create` | `write` | Creates a screenshot in a project to provide visual context for in-context translation. Attach translation keys to regions of the uploaded image so translators can see where each string appears in your UI. This endpoint accepts a multipart/form-data request with a binary file upload, unlike most Phrase API endpoints that use JSON. Use a multipart form client or the -F flag in curl rather than a JSON body. The screenshot name must be unique within the project (case-insensitive). When name is omitted, it is derived from the uploaded filename. The account must have the Screenshots feature enabled; requests to projects on accounts without it return 403. Creating a screenshot requires a token with the write scope and manage access to the project. |
| `screenshots.delete` | `phrase.api.screenshots.delete` | `destructive` | Permanently removes a screenshot and all its associated markers from the project. Use this when you need to fully remove a screenshot that is no longer relevant — for example, after a UI redesign renders the captured screen obsolete. This is a hard delete: the screenshot record and every key-to-region marker linked to it are destroyed together and cannot be recovered. |
| `screenshots.get` | `phrase.api.screenshots.get` | `read` | Returns a single screenshot belonging to the specified project. Use this to retrieve the screenshot's name, description, hosted image URL, and marker count after uploading, or before creating, updating, or inspecting its markers. The response is a synchronous, idempotent read — repeated calls return the same record without side effects. The Attachable Screenshots feature must be enabled on the account. |
| `screenshots.list` | `phrase.api.screenshots.list` | `read` | List all screenshots for the given project. |
| `screenshots.update` | `phrase.api.screenshots.update` | `write` | Update an existing screenshot. |
| `spaces.create` | `phrase.api.spaces.create` | `write` | Creates a space (a group of projects in the account) with a name. Returns the space. |
| `spaces.delete` | `phrase.api.spaces.delete` | `destructive` | Delete the specified Space. |
| `spaces.get` | `phrase.api.spaces.get` | `read` | Show the specified Space. |
| `spaces.list` | `phrase.api.spaces.list` | `read` | List all Spaces for the given account. |
| `spaces.projects.add` | `phrase.api.spaces.projects.add` | `destructive` | Adds an existing project to the space. |
| `spaces.projects.list` | `phrase.api.spaces.projects.list` | `read` | List all projects for the specified Space. |
| `spaces.projects.remove` | `phrase.api.spaces.projects.remove` | `destructive` | Removes a specified project from the specified space. |
| `spaces.update` | `phrase.api.spaces.update` | `write` | Update the specified Space. |
| `styleguides.create` | `phrase.api.styleguides.create` | `write` | Create a new style guide. |
| `styleguides.delete` | `phrase.api.styleguides.delete` | `destructive` | Delete an existing style guide. |
| `styleguides.get` | `phrase.api.styleguides.get` | `read` | Get details on a single style guide. |
| `styleguides.list` | `phrase.api.styleguides.list` | `read` | List all styleguides for the given project. |
| `styleguides.update` | `phrase.api.styleguides.update` | `write` | Update an existing style guide. |
| `tags.create` | `phrase.api.tags.create` | `write` | Creates a tag in a project (optionally on a branch). Keys get tags through keys.create, keys.update or keys.tag. Returns the tag. |
| `tags.delete` | `phrase.api.tags.delete` | `destructive` | Deletes a tag by name from a project (optionally on a branch). The keys that carried it stay. |
| `tags.get` | `phrase.api.tags.get` | `read` | Get details and progress information on a single tag for a given project. |
| `tags.list` | `phrase.api.tags.list` | `read` | List all tags for the given project. |
| `teams.create` | `phrase.api.teams.create` | `write` | Creates a team (a group of users that can be given access to projects and spaces) with a name. Returns the team. |
| `teams.delete` | `phrase.api.teams.delete` | `destructive` | Delete the specified Team. |
| `teams.get` | `phrase.api.teams.get` | `read` | Returns a team by ID with its users, projects and spaces. |
| `teams.list` | `phrase.api.teams.list` | `read` | List all Teams for the given account. |
| `teams.projects.add` | `phrase.api.teams.projects.add` | `destructive` | Adds an existing project to the team. |
| `teams.projects.remove` | `phrase.api.teams.projects.remove` | `destructive` | Removes a specified project from the specified team. |
| `teams.spaces.add` | `phrase.api.teams.spaces.add` | `destructive` | Adds an existing space to the team. |
| `teams.spaces.remove` | `phrase.api.teams.spaces.remove` | `destructive` | Removes a specified space from the specified team. |
| `teams.update` | `phrase.api.teams.update` | `write` | Update the specified Team. |
| `teams.users.add` | `phrase.api.teams.users.add` | `destructive` | Adds an existing user to the team. |
| `teams.users.remove` | `phrase.api.teams.users.remove` | `destructive` | Removes a specified user from the specified team. |
| `translations.create` | `phrase.api.translations.create` | `destructive` | Creates the translation of a key in one locale: content (with plural_suffix for a plural key), and whether it is unverified, excluded from exports or reviewed. autotranslate (default locale only) machine-translates it into the other locales. Returns the translation. |
| `translations.exclude` | `phrase.api.translations.exclude` | `write` | Set exclude from export flag on an existing translation. |
| `translations.excludeMany` | `phrase.api.translations.excludeMany` | `write` | Exclude translations matching query from locale export. |
| `translations.get` | `phrase.api.translations.get` | `read` | Get details on a single translation. |
| `translations.getQualityScores` | `phrase.api.translations.getQualityScores` | `read` | Retrieves the quality scores for your Strings translations. Returns a score, measured by Phrase QPS. |
| `translations.include` | `phrase.api.translations.include` | `write` | Remove exclude from export flag from an existing translation. |
| `translations.includeMany` | `phrase.api.translations.includeMany` | `write` | Include translations matching query in locale export. |
| `translations.list` | `phrase.api.translations.list` | `read` | List translations for the given project. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint. |
| `translations.listForKey` | `phrase.api.translations.listForKey` | `read` | List translations for a specific key. |
| `translations.listForLocale` | `phrase.api.translations.listForLocale` | `read` | List translations for a specific locale. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint. |
| `translations.review` | `phrase.api.translations.review` | `write` | Mark an existing translation as reviewed. |
| `translations.reviewMany` | `phrase.api.translations.reviewMany` | `write` | Review translations matching query. |
| `translations.search` | `phrase.api.translations.search` | `read` | Search translations for the given project. Provides the same search interface as `translations#index` but allows POST requests to avoid limitations imposed by GET requests. If you want to download all translations for one locale we recommend to use the `locales#download` endpoint. |
| `translations.unreview` | `phrase.api.translations.unreview` | `write` | Mark a reviewed translation as translated. |
| `translations.unreviewMany` | `phrase.api.translations.unreviewMany` | `write` | Unreview translations matching query. |
| `translations.unverify` | `phrase.api.translations.unverify` | `write` | Mark an existing translation as unverified. |
| `translations.unverifyMany` | `phrase.api.translations.unverifyMany` | `write` | Mark translations matching query as unverified. To unverify the translations of specific keys, filter by key id (and optionally locale) directly, for example `key.id:KEY_ID_1,KEY_ID_2 locale.id:LOCALE_ID`. There is no need to look up translation ids first. |
| `translations.update` | `phrase.api.translations.update` | `write` | Update an existing translation. |
| `translations.verify` | `phrase.api.translations.verify` | `write` | Verify an existing translation. |
| `translations.verifyMany` | `phrase.api.translations.verifyMany` | `write` | Verify translations matching query. |
| `translationVersions.get` | `phrase.api.translationVersions.get` | `read` | Get details on a single version. |
| `translationVersions.list` | `phrase.api.translationVersions.list` | `read` | List all changes done to a given translation. |
| `uploadBatches.create` | `phrase.api.uploadBatches.create` | `write` | Groups multiple file uploads into a single batch. Optionally, launches the deletion of unmentioned translation keys after all uploads in the batch are completed. |
| `uploads.create` | `phrase.api.uploads.create` | `destructive` | Upload a new language file. Creates necessary resources in your project. The upload is processed asynchronously: this endpoint returns `201 Created` once the file has been accepted and enqueued, not once processing has finished. Poll `GET /projects/{project_id}/uploads/{id}` and check the `state` field — `error` means processing failed (for example, an unparseable file or a `file_format` that doesn't match the file's actual content). Note: be aware of upload limits (https://support.phrase.com/hc/en-us/articles/8548271212188-Phrase-Strings-Limits#file-size-upload-limits-0-0). |
| `uploads.get` | `phrase.api.uploads.get` | `read` | View details and summary for a single upload. Use this endpoint to poll for the outcome of an upload created via `POST /projects/{project_id}/uploads` — check the `state` field. |
| `uploads.list` | `phrase.api.uploads.list` | `read` | List all uploads for the given project. |
| `user.get` | `phrase.api.user.get` | `read` | Show details for current User. |
| `variables.create` | `phrase.api.variables.create` | `write` | Creates a project variable (a name and a value) that translations can reference as a placeholder. Returns the variable. |
| `variables.delete` | `phrase.api.variables.delete` | `destructive` | Delete an existing variable. |
| `variables.get` | `phrase.api.variables.get` | `read` | Get details on a single variable for a given project. |
| `variables.list` | `phrase.api.variables.list` | `read` | List all variables for the current project. |
| `variables.update` | `phrase.api.variables.update` | `write` | Update an existing variable. |
| `webhookDeliveries.get` | `phrase.api.webhookDeliveries.get` | `read` | Get all information about a single webhook delivery for the given ID. |
| `webhookDeliveries.list` | `phrase.api.webhookDeliveries.list` | `read` | List all webhook deliveries for the given webhook_id. |
| `webhookDeliveries.redeliver` | `phrase.api.webhookDeliveries.redeliver` | `destructive` | Trigger an individual webhook delivery to be redelivered. |
| `webhooks.create` | `phrase.api.webhooks.create` | `destructive` | Creates a project webhook: Phrase POSTs a JSON payload to callback_url for each of the listed events (comma-separated, such as keys:create,translations:update), optionally also for branch events. Set secret to the signing secret stored on the connected account (webhook_signature): Phrase signs each request with it (X-PhraseApp-Signature), and without one it uses the project's default secret, which the API never returns. Returns the webhook with its callback URL in full. |
| `webhooks.delete` | `phrase.api.webhooks.delete` | `destructive` | Delete an existing webhook. |
| `webhooks.get` | `phrase.api.webhooks.get` | `destructive` | Get details on a single webhook. |
| `webhooks.list` | `phrase.api.webhooks.list` | `destructive` | List all webhooks for the given project. |
| `webhooks.test` | `phrase.api.webhooks.test` | `destructive` | Perform a test request for a webhook. Sends a synthetic `test:event` payload to the webhook's `callback_url` and returns the webhook resource. |
| `webhooks.update` | `phrase.api.webhooks.update` | `destructive` | Update an existing webhook. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 52 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/phrase

## License

Apache-2.0
