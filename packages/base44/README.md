# @corsair-dev/base44

Build and run Base44 apps: chat with the AI builder, manage data, publish, and handle domains, payments and your team.

## Install

```bash
pnpm add @corsair-dev/base44
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accessRequests.decide` | `base44.api.accessRequests.decide` | `destructive` | Approve or deny a request to join an app. Approving emails the person. |
| `accessRequests.list` | `base44.api.accessRequests.list` | `read` | List people who asked to join an app or were invited and have not joined yet. |
| `agents.create` | `base44.api.agents.create` | `write` | Add an AI agent to an app. People get it with the next deploy. To let visitors chat with it without signing in, use agents.replace. |
| `agents.get` | `base44.api.agents.get` | `read` | Get one agent with its instructions, tools and settings. |
| `agents.getConversation` | `base44.api.agents.getConversation` | `read` | Read one conversation with an agent. |
| `agents.getUsage` | `base44.api.agents.getUsage` | `read` | Get the credits each agent of an app used. |
| `agents.list` | `base44.api.agents.list` | `read` | List the AI agents inside an app. |
| `agents.listConversations` | `base44.api.agents.listConversations` | `read` | List the people who talked to the agents of an app, with their conversations. |
| `agents.listMemories` | `base44.api.agents.listMemories` | `read` | List what an agent remembers. |
| `agents.remove` | `base44.api.agents.remove` | `destructive` | Delete an agent from an app. |
| `agents.replace` | `base44.api.agents.replace` | `destructive` | Replace the settings of an agent. Most fields you leave out go back to their default, so read it first and send everything back. access.visitors, or allow_anonymous_access on an agent of the older format, lets anyone chat with it without signing in, on your credits. |
| `analytics.getBreakdown` | `base44.api.analytics.getBreakdown` | `read` | Count events of an app by a property. |
| `analytics.getTimeseries` | `base44.api.analytics.getTimeseries` | `read` | Count events of an app over time. |
| `analytics.getUserStats` | `base44.api.analytics.getUserStats` | `read` | Get active, new and returning users of an app. |
| `analytics.listEvents` | `base44.api.analytics.listEvents` | `read` | List the events an app tracks, with how often each happened. |
| `analytics.listProperties` | `base44.api.analytics.listProperties` | `read` | List the properties of an event. |
| `analytics.query` | `base44.api.analytics.query` | `read` | Read single events of an app. |
| `apps.build` | `base44.api.apps.build` | `destructive` | Have the AI build a new app from a prompt. It runs in the background and uses credits of the workspace. Follow it with apps.get. |
| `apps.checkDelete` | `base44.api.apps.checkDelete` | `read` | See what deleting an app would affect. |
| `apps.create` | `base44.api.apps.create` | `write` | Make an empty app. It counts toward the app limit of the plan. To have the AI build one, use apps.build. |
| `apps.deploy` | `base44.api.apps.deploy` | `destructive` | Publish an app, so its users get the latest version. checkpoint_id publishes an earlier one. |
| `apps.deployBuiltSite` | `base44.api.apps.deployBuiltSite` | `destructive` | Publish a site you built yourself from a .tar.gz archive. It goes live on the address of the app right away. |
| `apps.exportCode` | `base44.api.apps.exportCode` | `read` | Download the source code of an app as a zip file. |
| `apps.generateLogo` | `base44.api.apps.generateLogo` | `destructive` | Have the AI draw a logo for an app. It can use credits. |
| `apps.get` | `base44.api.apps.get` | `read` | Get one app: its status, address, visibility and settings. While the AI builds, read status again until it changes. |
| `apps.getApiReference` | `base44.api.apps.getApiReference` | `read` | Get the reference of the app's own API: its entities, functions and agents. |
| `apps.getPreviewUrl` | `base44.api.apps.getPreviewUrl` | `read` | Get the address of the preview of an app, with unpublished changes. To look at it, open the preview in the Base44 editor, because opening the address needs a sign-in token that is left out here. |
| `apps.getRemixRequirements` | `base44.api.apps.getRemixRequirements` | `read` | See which secrets and connectors a copy of an app needs. |
| `apps.list` | `base44.api.apps.list` | `read` | List your apps in a workspace, by name or folder. |
| `apps.remix` | `base44.api.apps.remix` | `write` | Copy an app into your workspace and become its owner. |
| `apps.remove` | `base44.api.apps.remove` | `destructive` | Move an app to the trash. The live app goes offline right away. Bringing it back does not reconnect its custom domains and connected accounts. |
| `apps.requestDeploy` | `base44.api.apps.requestDeploy` | `destructive` | Ask the owners and admins of the workspace by email to publish an app for you. |
| `apps.restore` | `base44.api.apps.restore` | `destructive` | Bring an app back from the trash. If it was published, it goes live again. Custom domains and connected accounts are not reconnected: read reconnect_needed in the reply. |
| `apps.setLogo` | `base44.api.apps.setLogo` | `write` | Set the logo of an app from a public link. The published app shows it after the next deploy. |
| `apps.setSlug` | `base44.api.apps.setSlug` | `destructive` | Change the .base44.app address of an app. The old address stops working at once, and nothing redirects it. |
| `apps.setSocialImage` | `base44.api.apps.setSocialImage` | `destructive` | Set the picture that shows when someone shares a link to the app. Send null to remove it. It is live within moments. |
| `apps.unpublish` | `base44.api.apps.unpublish` | `destructive` | Take a published app offline. Visitors see a notice instead. |
| `apps.update` | `base44.api.apps.update` | `write` | Change the name or description of an app, or turn its development environment on or off. |
| `apps.updateAccess` | `base44.api.apps.updateAccess` | `destructive` | Change who can open an app, how people sign in, and whether others may copy it. It applies to the live app right away. |
| `assets.create` | `base44.api.assets.create` | `write` | Add a file that is already online to the media library. |
| `assets.import` | `base44.api.assets.import` | `destructive` | Copy a file from a public link to the media library. Anyone with its new address can open it. |
| `assets.list` | `base44.api.assets.list` | `read` | List the files in the media library of an app. |
| `assets.remove` | `base44.api.assets.remove` | `destructive` | Delete a file from the media library for good. Its address stops working, also inside the app. |
| `assets.rename` | `base44.api.assets.rename` | `write` | Rename a file in the media library. |
| `assets.upload` | `base44.api.assets.upload` | `destructive` | Upload a file to the media library. Anyone with its address can open it. |
| `billing.get` | `base44.api.billing.get` | `read` | Get invoices, payment methods and the billing contact. Only for the workspace owner. |
| `billing.listPlans` | `base44.api.billing.listPlans` | `read` | List the plans and their prices. |
| `branches.create` | `base44.api.branches.create` | `write` | Make a branch of an app from main. |
| `branches.get` | `base44.api.branches.get` | `read` | Get one branch. |
| `branches.getSyncStatus` | `base44.api.branches.getSyncStatus` | `read` | See how far a branch is behind main and whether an update would conflict. |
| `branches.list` | `base44.api.branches.list` | `read` | List the branches of an app, newest first. |
| `branches.merge` | `base44.api.branches.merge` | `destructive` | Merge a branch into main. |
| `branches.remove` | `base44.api.branches.remove` | `destructive` | Delete a branch. Changes that are only on it are gone. |
| `branches.setMainProtection` | `base44.api.branches.setMainProtection` | `destructive` | Choose whether changes to main have to go through a branch. |
| `branches.updateFromMain` | `base44.api.branches.updateFromMain` | `destructive` | Bring the latest changes of main into a branch. The AI does it, so it uses credits. |
| `brands.get` | `base44.api.brands.get` | `read` | Get one brand with its colors, fonts and design system. |
| `brands.list` | `base44.api.brands.list` | `read` | List the brands of a workspace. |
| `brands.remove` | `base44.api.brands.remove` | `destructive` | Delete a brand for good. Apps that use it stop using it. |
| `brands.replace` | `base44.api.brands.replace` | `destructive` | Replace a brand. Leaving out design_system clears it, so read the brand first and send everything back. |
| `brands.setDefault` | `base44.api.brands.setDefault` | `write` | Make a brand the default for new apps. |
| `chat.answer` | `base44.api.chat.answer` | `destructive` | Approve or reject something the AI waits for, such as a plan or a question. The turn goes on and uses credits. |
| `chat.clearQueue` | `base44.api.chat.clearQueue` | `destructive` | Remove all waiting messages. |
| `chat.editAndResend` | `base44.api.chat.editAndResend` | `destructive` | Replace an earlier message and build again from there. Changes made after it are gone, and it uses credits. |
| `chat.getQueue` | `base44.api.chat.getQueue` | `read` | List messages that wait for the AI. |
| `chat.list` | `base44.api.chat.list` | `read` | Read the chat of an app with its AI, oldest first. |
| `chat.pauseQueue` | `base44.api.chat.pauseQueue` | `write` | Pause waiting messages. |
| `chat.removeQueued` | `base44.api.chat.removeQueued` | `destructive` | Remove a waiting message. |
| `chat.reorderQueue` | `base44.api.chat.reorderQueue` | `write` | Change the order of waiting messages. |
| `chat.resumeQueue` | `base44.api.chat.resumeQueue` | `destructive` | Let waiting messages run. Each one changes the app and uses credits. |
| `chat.send` | `base44.api.chat.send` | `destructive` | Send a message to the AI that builds an app. Each turn changes the app and uses credits. Send the same idempotencyKey when you retry, so it isn't charged twice. |
| `chat.stop` | `base44.api.chat.stop` | `write` | Stop the turn that is running. Work done so far is charged. |
| `chat.undo` | `base44.api.chat.undo` | `destructive` | Take back a message and the changes the AI made after it. The live app keeps them until you deploy. |
| `chat.updateQueued` | `base44.api.chat.updateQueued` | `destructive` | Replace the text of a waiting message. The AI follows the new text, changes the app and uses credits when its turn comes. |
| `checkpoints.create` | `base44.api.checkpoints.create` | `write` | Save the current state of an app as a version you can return to. |
| `checkpoints.getFiles` | `base44.api.checkpoints.getFiles` | `read` | Read the source files of a saved version. |
| `checkpoints.list` | `base44.api.checkpoints.list` | `read` | List the saved versions of an app, newest first. |
| `checkpoints.restore` | `base44.api.checkpoints.restore` | `destructive` | Put the code of an app back to a saved version. Later versions stay in the list, but chat messages after this one are dropped and do not come back. |
| `checkpoints.retryBuild` | `base44.api.checkpoints.retryBuild` | `write` | Build the preview of a saved version again. |
| `code.editFile` | `base44.api.code.editFile` | `destructive` | Replace exact pieces of text in a source file. dry_run shows the result without saving. |
| `code.getFile` | `base44.api.code.getFile` | `read` | Read one source file. |
| `code.getFiles` | `base44.api.code.getFiles` | `read` | Read up to 32 source files. |
| `code.listFiles` | `base44.api.code.listFiles` | `read` | List the source files of an app. |
| `code.removeFile` | `base44.api.code.removeFile` | `destructive` | Delete a source file of an app. For a function, entity, agent or workflow that takes effect right away. |
| `code.runCommand` | `base44.api.code.runCommand` | `destructive` | Run a shell command in the sandbox of an app. It can change or delete files and print secrets, and it can go on after a timeout. |
| `code.saveFile` | `base44.api.code.saveFile` | `destructive` | Save a source file. It replaces the whole file, so read it first and send its hash as expected_content_sha256. The file of a function, entity, agent or workflow takes effect right away. Other files are live after the next deploy. |
| `code.search` | `base44.api.code.search` | `read` | Find text in the source files of an app. |
| `collaborators.list` | `base44.api.collaborators.list` | `read` | List the people who can edit an app. |
| `collaborators.remove` | `base44.api.collaborators.remove` | `destructive` | Take away a person's right to edit an app. |
| `comments.create` | `base44.api.comments.create` | `write` | Leave a comment on an app for its other editors. Nobody gets an email. |
| `comments.list` | `base44.api.comments.list` | `read` | List the comments editors left on an app. |
| `comments.removeReply` | `base44.api.comments.removeReply` | `destructive` | Delete a reply you wrote. |
| `comments.removeThread` | `base44.api.comments.removeThread` | `destructive` | Delete a comment thread with all replies for good. |
| `comments.reopen` | `base44.api.comments.reopen` | `write` | Open a comment thread again. |
| `comments.reply` | `base44.api.comments.reply` | `write` | Reply to a comment. |
| `comments.resolve` | `base44.api.comments.resolve` | `write` | Close a comment thread. |
| `comments.update` | `base44.api.comments.update` | `write` | Change a comment you wrote. |
| `connectors.disconnect` | `base44.api.connectors.disconnect` | `destructive` | Disconnect an outside account from an app. Its functions and agents can't use it any more. |
| `connectors.getFields` | `base44.api.connectors.getFields` | `read` | See what a connector needs before it can be connected. |
| `connectors.getStatus` | `base44.api.connectors.getStatus` | `read` | Check one connected account. |
| `connectors.list` | `base44.api.connectors.list` | `read` | List the outside accounts connected to an app. |
| `connectors.start` | `base44.api.connectors.start` | `destructive` | Get a link where a person connects an outside account to an app. The app can use that account afterwards. Give the link only to that person. |
| `dataHistory.getRestore` | `base44.api.dataHistory.getRestore` | `read` | Check whether a restore has finished. |
| `dataHistory.getSnapshot` | `base44.api.dataHistory.getSnapshot` | `read` | Read all records of an entity as they were at a point in time. |
| `dataHistory.getStatus` | `base44.api.dataHistory.getStatus` | `read` | See whether an app keeps a history of its data, and how far back it goes. |
| `dataHistory.list` | `base44.api.dataHistory.list` | `read` | List the points in time you can return the data to. |
| `dataHistory.restore` | `base44.api.dataHistory.restore` | `destructive` | Put the records of entities back to an earlier point. Changes made since then are gone from the live app. |
| `domains.add` | `base44.api.domains.add` | `destructive` | Attach a domain you own to an app. |
| `domains.checkAvailability` | `base44.api.domains.checkAvailability` | `read` | Check whether a domain can be bought. |
| `domains.get` | `base44.api.domains.get` | `read` | Get one custom domain. |
| `domains.link` | `base44.api.domains.link` | `destructive` | Start serving an app on a domain and check its DNS. |
| `domains.list` | `base44.api.domains.list` | `read` | List the custom domains of an app. |
| `domains.listDnsRecords` | `base44.api.domains.listDnsRecords` | `read` | List the DNS records to set at your provider for a domain. |
| `domains.listRegistrations` | `base44.api.domains.listRegistrations` | `read` | List the domains the workspace bought, with their renewal dates. |
| `domains.refreshStatus` | `base44.api.domains.refreshStatus` | `write` | Ask the hosting provider whether the DNS of a domain is right, and save the answer. |
| `domains.remove` | `base44.api.domains.remove` | `destructive` | Remove a domain from an app for good. Its email setup is deleted too. |
| `domains.setAutoRenew` | `base44.api.domains.setAutoRenew` | `destructive` | Turn the yearly renewal of a bought domain on or off. Turning it on can charge the workspace. |
| `domains.setRedirect` | `base44.api.domains.setRedirect` | `destructive` | Send all visitors of a domain to another domain of the app. null stops that. |
| `domains.unlink` | `base44.api.domains.unlink` | `destructive` | Stop serving an app on a domain. Its email stops too. |
| `emailDomains.disable` | `base44.api.emailDomains.disable` | `destructive` | Stop sending email from a domain and remove its setup. |
| `emailDomains.enable` | `base44.api.emailDomains.enable` | `destructive` | Let an app send email from its own domain. |
| `emailDomains.list` | `base44.api.emailDomains.list` | `read` | List the domains an app sends email from. |
| `emailDomains.replace` | `base44.api.emailDomains.replace` | `destructive` | Move the emails of an app to another domain. |
| `emailDomains.retry` | `base44.api.emailDomains.retry` | `destructive` | Try the setup of an email domain again. |
| `emailDomains.update` | `base44.api.emailDomains.update` | `destructive` | Change the sender name and address of the emails of an app. |
| `emails.customizeSystem` | `base44.api.emails.customizeSystem` | `destructive` | Give an app its own version of an email it sends by itself. The app uses it from then on. |
| `emails.get` | `base44.api.emails.get` | `read` | Get one email template with its HTML. |
| `emails.getStats` | `base44.api.emails.getStats` | `read` | Get how many emails an app sent, and how many were delivered, opened and clicked. |
| `emails.list` | `base44.api.emails.list` | `read` | List the email templates of an app. |
| `emails.previewSystem` | `base44.api.emails.previewSystem` | `read` | See an email the app sends by itself, such as a password reset. |
| `emails.remove` | `base44.api.emails.remove` | `destructive` | Delete an email template for good. Workflows and functions that send it will fail. |
| `emails.sendTest` | `base44.api.emails.sendTest` | `destructive` | Send yourself a test of an email template. |
| `entities.create` | `base44.api.entities.create` | `destructive` | Add an entity to the live data model of an app. |
| `entities.get` | `base44.api.entities.get` | `read` | Get the fields and access rules of one entity. |
| `entities.list` | `base44.api.entities.list` | `read` | List the entities of an app, which are its data tables, with their fields and access rules. |
| `entities.remove` | `base44.api.entities.remove` | `destructive` | Remove an entity from the live data model of an app. |
| `entities.replace` | `base44.api.entities.replace` | `destructive` | Replace the fields and access rules of an entity in the live app. What you leave out is dropped, so read it with entities.get first and send that whole reply back as entity_schema, with your changes. |
| `folders.addApps` | `base44.api.folders.addApps` | `write` | Put apps in a folder. |
| `folders.create` | `base44.api.folders.create` | `write` | Make a folder for apps. |
| `folders.list` | `base44.api.folders.list` | `read` | List the folders of a workspace with their apps. |
| `folders.remove` | `base44.api.folders.remove` | `destructive` | Delete a folder. Its apps stay. With mode cascade, the folders inside it go too. |
| `folders.removeApp` | `base44.api.folders.removeApp` | `write` | Take an app out of a folder. The app stays. |
| `folders.update` | `base44.api.folders.update` | `write` | Rename or move a folder, or change its look. |
| `functions.deploy` | `base44.api.functions.deploy` | `destructive` | Save and run new code for a backend function. Workflows and automations use the new code right away. The published app gets it with the next deploy. |
| `functions.getLogs` | `base44.api.functions.getLogs` | `read` | Read recent log lines of a backend function, newest first. |
| `functions.list` | `base44.api.functions.list` | `read` | List the backend functions of an app with their code. |
| `functions.remove` | `base44.api.functions.remove` | `destructive` | Delete a backend function. The published app keeps it until the next deploy. |
| `github.connect` | `base44.api.github.connect` | `destructive` | Make a private GitHub repository for an app and push its code there. |
| `github.disconnect` | `base44.api.github.disconnect` | `destructive` | Stop syncing an app with GitHub. |
| `github.getConnection` | `base44.api.github.getConnection` | `read` | Get the GitHub repository of an app. |
| `github.listOrganizations` | `base44.api.github.listOrganizations` | `read` | List the GitHub organizations you can connect. |
| `github.pull` | `base44.api.github.pull` | `destructive` | Bring the latest commits from GitHub into an app. |
| `github.push` | `base44.api.github.push` | `destructive` | Push the latest saved version of an app to GitHub. |
| `github.resolveConflicts` | `base44.api.github.resolveConflicts` | `destructive` | Have the AI settle conflicts between an app and GitHub. It uses credits. |
| `github.setAutoSync` | `base44.api.github.setAutoSync` | `destructive` | Turn the automatic sync with GitHub on or off. |
| `groups.addMembers` | `base44.api.groups.addMembers` | `destructive` | Add people to a group. They get its role and apps. |
| `groups.create` | `base44.api.groups.create` | `destructive` | Make a group with a role. Its members get that role. |
| `groups.list` | `base44.api.groups.list` | `read` | List the groups of a workspace. |
| `groups.listMembers` | `base44.api.groups.listMembers` | `read` | List the members of a group. |
| `groups.remove` | `base44.api.groups.remove` | `destructive` | Delete a group. Its members lose the role and the apps shared with it. |
| `groups.removeMembers` | `base44.api.groups.removeMembers` | `destructive` | Take people out of a group. They lose its role and apps. |
| `groups.update` | `base44.api.groups.update` | `destructive` | Change a group. A new role applies to all its members. |
| `groupShares.create` | `base44.api.groupShares.create` | `destructive` | Share an app with groups. Every member gets access and an invitation by email. |
| `groupShares.list` | `base44.api.groupShares.list` | `read` | List the workspace groups an app is shared with. |
| `groupShares.remove` | `base44.api.groupShares.remove` | `destructive` | Stop sharing an app with a group. |
| `groupShares.update` | `base44.api.groupShares.update` | `destructive` | Change the role a group has in an app. |
| `media.generateImages` | `base44.api.media.generateImages` | `destructive` | Make images with AI. It uses credits. dry_run true only gives the price. |
| `media.generateMusic` | `base44.api.media.generateMusic` | `destructive` | Make music with AI. It uses credits. dry_run true only gives the price. |
| `media.generateSpeech` | `base44.api.media.generateSpeech` | `destructive` | Turn text into speech with AI. It uses credits. dry_run true only gives the price. |
| `media.generateVideo` | `base44.api.media.generateVideo` | `destructive` | Make a video with AI. It uses credits. dry_run true only gives the price. |
| `media.getVideo` | `base44.api.media.getVideo` | `read` | Check whether a video is ready, and get its address. |
| `media.listModels` | `base44.api.media.listModels` | `read` | List the AI models that make images, video, speech and music, with prices. |
| `members.invite` | `base44.api.members.invite` | `destructive` | Invite a person to a workspace by email. |
| `members.list` | `base44.api.members.list` | `read` | List the members of a workspace with role, credit use and limits. |
| `members.remove` | `base44.api.members.remove` | `destructive` | Remove a person from a workspace. Their apps go to the workspace owner, and their tokens and the accounts they connected stop working. |
| `members.resendInvitation` | `base44.api.members.resendInvitation` | `destructive` | Send a workspace invitation again. The old link stops working. |
| `members.setCreditLimit` | `base44.api.members.setCreditLimit` | `destructive` | Limit the credits a member can use each month. null removes the limit. |
| `members.setDefaultCreditLimit` | `base44.api.members.setDefaultCreditLimit` | `destructive` | Limit the monthly credits of every member without an own limit. null removes it. |
| `members.setRole` | `base44.api.members.setRole` | `destructive` | Change the role of a workspace member. |
| `ownership.cancel` | `base44.api.ownership.cancel` | `destructive` | Cancel handing over an app. |
| `ownership.check` | `base44.api.ownership.check` | `read` | Check whether an app can be handed to someone, and what goes with it. |
| `ownership.getPending` | `base44.api.ownership.getPending` | `read` | See whether an app is being handed to a new owner. |
| `ownership.start` | `base44.api.ownership.start` | `destructive` | Invite a new owner for an app by email. They own it once they accept. In another workspace, its collaborators then lose access and its AI chat is cleared. |
| `ownership.transferToMember` | `base44.api.ownership.transferToMember` | `destructive` | Make a member of the workspace the owner of an app right away. The old owner loses direct access unless keep_sender_as_collaborator is true. |
| `payments.createPrice` | `base44.api.payments.createPrice` | `destructive` | Add a Stripe price. With live keys, customers can pay it. |
| `payments.createProduct` | `base44.api.payments.createProduct` | `destructive` | Add a Stripe product. With live keys, it is in the live catalog. |
| `payments.exportTransactions` | `base44.api.payments.exportTransactions` | `read` | Download payments as a CSV file. It stops at 10,000 rows without saying so. |
| `payments.getAnalytics` | `base44.api.payments.getAnalytics` | `read` | Get revenue, payments and refunds of an app in a period. |
| `payments.getProduct` | `base44.api.payments.getProduct` | `read` | Get one Stripe product. |
| `payments.getStripeStatus` | `base44.api.payments.getStripeStatus` | `read` | See whether Stripe is set up for an app, in test or live mode. |
| `payments.getTransaction` | `base44.api.payments.getTransaction` | `read` | Get one payment in full. |
| `payments.getWixPayout` | `base44.api.payments.getWixPayout` | `read` | Get one Wix Payments payout. |
| `payments.getWixStatus` | `base44.api.payments.getWixStatus` | `read` | See whether Wix Payments is set up for an app. |
| `payments.installStripe` | `base44.api.payments.installStripe` | `destructive` | Add Stripe to an app in test mode. |
| `payments.listPrices` | `base44.api.payments.listPrices` | `read` | List the Stripe prices of an app. |
| `payments.listProducts` | `base44.api.payments.listProducts` | `read` | List the Stripe products of an app. |
| `payments.listTopCustomers` | `base44.api.payments.listTopCustomers` | `read` | List the customers who paid the most. |
| `payments.listTransactions` | `base44.api.payments.listTransactions` | `read` | List payments with customer and state. |
| `payments.listWixPayouts` | `base44.api.payments.listWixPayouts` | `read` | List Wix Payments payouts. |
| `payments.refund` | `base44.api.payments.refund` | `destructive` | Refund a payment. In live mode the money goes back to the customer, and that can't be undone. |
| `payments.removeStripe` | `base44.api.payments.removeStripe` | `destructive` | Remove Stripe from an app, with its saved keys. |
| `payments.setWixTestMode` | `base44.api.payments.setWixTestMode` | `destructive` | Switch the checkout between test and live. In test mode, real customers can't pay. |
| `payments.updatePrice` | `base44.api.payments.updatePrice` | `destructive` | Turn a Stripe price on or off, or change its label. |
| `payments.updateProduct` | `base44.api.payments.updateProduct` | `destructive` | Change a Stripe product. With live keys, customers see it. |
| `records.aggregate` | `base44.api.records.aggregate` | `read` | Count, add up or average records, grouped by fields or dates. |
| `records.count` | `base44.api.records.count` | `read` | Count the records of an entity. |
| `records.create` | `base44.api.records.create` | `write` | Add a record to an entity. The app's workflows can run on it and message people. |
| `records.createMany` | `base44.api.records.createMany` | `write` | Add several records to an entity. The app's workflows do not run on it. |
| `records.get` | `base44.api.records.get` | `read` | Get one record. |
| `records.importCsv` | `base44.api.records.importCsv` | `write` | Add records from a CSV file. A file that can not be imported still answers 200, so read status first: error means nothing was added, and details says why. The app's workflows do not run on it. |
| `records.list` | `base44.api.records.list` | `read` | List the records of an entity, a page at a time. q filters by field, such as {"status":"open"}. |
| `records.listDeleted` | `base44.api.records.listDeleted` | `read` | List deleted records that are still in the trash. |
| `records.purge` | `base44.api.records.purge` | `destructive` | Erase a deleted record for good. |
| `records.remove` | `base44.api.records.remove` | `destructive` | Delete a record. It goes to the trash. The app's workflows can run on it and message people. |
| `records.removeWhere` | `base44.api.records.removeWhere` | `destructive` | Delete every record that matches a filter. They go to the trash. Check the filter with records.count first. |
| `records.restore` | `base44.api.records.restore` | `write` | Bring back a deleted record. The app's workflows do not run on it. |
| `records.update` | `base44.api.records.update` | `write` | Change fields of a record. Fields you leave out stay. The app's workflows can run on it and message people. |
| `records.updateMany` | `base44.api.records.updateMany` | `write` | Change fields of several records by ID. Fields you leave out stay. The app's workflows do not run on it. |
| `records.updateWhere` | `base44.api.records.updateWhere` | `destructive` | Make the same change to up to 500 records that match a filter. Check the filter with records.count first. |
| `records.upsert` | `base44.api.records.upsert` | `write` | Add records, or update the ones that have the same key. The app's workflows do not run on it. |
| `redirects.create` | `base44.api.redirects.create` | `destructive` | Send visitors from one path of the published site to another. |
| `redirects.list` | `base44.api.redirects.list` | `read` | List the redirects of the published site. |
| `redirects.remove` | `base44.api.redirects.remove` | `destructive` | Remove a redirect of the published site. |
| `redirects.update` | `base44.api.redirects.update` | `destructive` | Change a redirect of the published site. |
| `secrets.list` | `base44.api.secrets.list` | `read` | List the names of the secrets of an app. The values are never returned. |
| `secrets.remove` | `base44.api.secrets.remove` | `destructive` | Delete a secret for good. The functions are deployed again without it. |
| `secrets.set` | `base44.api.secrets.set` | `destructive` | Save secrets for the backend functions of an app. A name that exists is overwritten, and the functions are deployed again with the new value. |
| `security.fixAccessRules` | `base44.api.security.fixAccessRules` | `destructive` | Replace the access rules of entities with the ones the scan recommends. It changes who can read and edit live data. |
| `security.getHeaders` | `base44.api.security.getHeaders` | `read` | Get the security headers of the published app. |
| `security.getScan` | `base44.api.security.getScan` | `read` | Get the last security scan of an app. |
| `security.ignoreFinding` | `base44.api.security.ignoreFinding` | `destructive` | Hide a security finding from later scans. |
| `security.restoreFinding` | `base44.api.security.restoreFinding` | `write` | Show an ignored security finding again. |
| `security.scan` | `base44.api.security.scan` | `destructive` | Scan the code and access rules of an app for problems. An AI model reads the code in the background. |
| `security.updateHeaders` | `base44.api.security.updateHeaders` | `destructive` | Change the security headers of the published app right away. |
| `seo.fix` | `base44.api.seo.fix` | `destructive` | Apply a fix from a search scan. It can replace texts someone wrote by hand on the live site. |
| `seo.getCompetitorGap` | `base44.api.seo.getCompetitorGap` | `read` | Get search words a competitor ranks for and you do not. |
| `seo.getKeywordIdeas` | `base44.api.seo.getKeywordIdeas` | `read` | Get ideas for search words from a starting word. |
| `seo.getLastScan` | `base44.api.seo.getLastScan` | `read` | Get the last search scan of an app. |
| `seo.getScore` | `base44.api.seo.getScore` | `read` | Get the search score of an app. |
| `seo.getSearchPerformance` | `base44.api.seo.getSearchPerformance` | `read` | Get clicks and positions in Google Search. |
| `seo.getSettings` | `base44.api.seo.getSettings` | `read` | Get how an app shows up in search engines. |
| `seo.getTopResults` | `base44.api.seo.getTopResults` | `read` | Get the first ten Google results for a search word. |
| `seo.scan` | `base44.api.seo.scan` | `write` | Check how an app does in search engines, and save the result. |
| `seo.updatePage` | `base44.api.seo.updatePage` | `destructive` | Hide a page of the live site from search engines, or show it again. |
| `seo.updateSettings` | `base44.api.seo.updateSettings` | `destructive` | Change how the live site shows up in search engines. |
| `skills.create` | `base44.api.skills.create` | `write` | Add a skill to a workspace. |
| `skills.get` | `base44.api.skills.get` | `read` | Get one skill with its instructions. |
| `skills.list` | `base44.api.skills.list` | `read` | List the skills of a workspace, which are instructions its AI can use. |
| `skills.remove` | `base44.api.skills.remove` | `destructive` | Delete a skill. |
| `skills.update` | `base44.api.skills.update` | `destructive` | Change a skill. Every app that uses it gets the new instructions. |
| `sso.get` | `base44.api.sso.get` | `read` | Get the company sign-in settings of an app. The client secret is left out. |
| `sso.update` | `base44.api.sso.update` | `destructive` | Change the company sign-in of a published app right away. A mistake can lock people out, and a new provider deletes the settings of the old one. |
| `superagents.create` | `base44.api.superagents.create` | `destructive` | Make a Superagent, an AI agent of its own in the workspace. |
| `superagents.getConversation` | `base44.api.superagents.getConversation` | `read` | Read a conversation with a Superagent. |
| `superagents.listConversations` | `base44.api.superagents.listConversations` | `read` | List your conversations with a Superagent. |
| `superagents.listMemories` | `base44.api.superagents.listMemories` | `read` | List what a Superagent remembers about you. |
| `superagents.openConversation` | `base44.api.superagents.openConversation` | `write` | Get your conversation with a Superagent. The first call starts it. |
| `superagents.removeMemory` | `base44.api.superagents.removeMemory` | `destructive` | Delete something a Superagent remembers. |
| `superagents.send` | `base44.api.superagents.send` | `destructive` | Send a message to a Superagent and wait for its answer. It can act in its connected apps, and uses credits each time, also when you retry. |
| `users.count` | `base44.api.users.count` | `read` | Count the users of an app. |
| `users.deprovision` | `base44.api.users.deprovision` | `destructive` | Take away the access of a person you added by email. |
| `users.get` | `base44.api.users.get` | `read` | Get one user of an app. |
| `users.invite` | `base44.api.users.invite` | `destructive` | Invite people to an app by email. collaborator_role editor lets them change the app itself. Check success for each address, because the call also answers 200 when an invitation failed. |
| `users.list` | `base44.api.users.list` | `read` | List the users of an app. |
| `users.provision` | `base44.api.users.provision` | `destructive` | Give a person access to an app before they first sign in. |
| `users.remove` | `base44.api.users.remove` | `destructive` | Take away a user's access to an app. |
| `users.setRole` | `base44.api.users.setRole` | `destructive` | Change the role of a user in an app. |
| `workflows.archive` | `base44.api.workflows.archive` | `destructive` | Archive a workflow, so it stops running. |
| `workflows.cancelRun` | `base44.api.workflows.cancelRun` | `destructive` | Stop a workflow run. |
| `workflows.create` | `base44.api.workflows.create` | `destructive` | Make a workflow and start it running. |
| `workflows.get` | `base44.api.workflows.get` | `read` | Get one workflow with its full definition. |
| `workflows.getRun` | `base44.api.workflows.getRun` | `read` | Get one run with its log, step by step. |
| `workflows.getStats` | `base44.api.workflows.getStats` | `read` | Get how often workflows ran, failed and what they cost. |
| `workflows.getVersion` | `base44.api.workflows.getVersion` | `read` | Get an earlier version of a workflow. |
| `workflows.list` | `base44.api.workflows.list` | `read` | List the workflows of an app. |
| `workflows.listAllRuns` | `base44.api.workflows.listAllRuns` | `read` | List the runs of all workflows of an app. |
| `workflows.listRuns` | `base44.api.workflows.listRuns` | `read` | List the runs of one workflow. |
| `workflows.listVersions` | `base44.api.workflows.listVersions` | `read` | List earlier versions of a workflow. |
| `workflows.restore` | `base44.api.workflows.restore` | `destructive` | Bring back an archived workflow. |
| `workflows.run` | `base44.api.workflows.run` | `destructive` | Run a workflow now. It does what the workflow says, such as sending emails, and uses credits. |
| `workflows.setStatus` | `base44.api.workflows.setStatus` | `destructive` | Turn a workflow on or off. |
| `workflows.update` | `base44.api.workflows.update` | `destructive` | Change a workflow. It runs the new version from then on. |
| `workflows.validate` | `base44.api.workflows.validate` | `read` | Check a workflow definition without saving it. |

## Auth

In Base44, open Workspace settings, then API keys and tokens, then Personal access tokens, and click Create access token. Choose Full access to make changes. A token reaches the apps of one workspace. A workspace API key from an Enterprise workspace works too.

## Webhooks

Handles 9 webhook events. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/base44

## License

Apache-2.0
