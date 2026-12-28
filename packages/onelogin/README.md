# @corsair-dev/onelogin

OneLogin plugin for Corsair: users, roles, apps, policies, MFA and audit events.

## Install

```bash
pnpm add @corsair-dev/onelogin
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getRateLimit` | `onelogin.api.account.getRateLimit` | `read` | Read how many calls are left in this hour. All connections of the account share 5,000 calls an hour to the older routes. |
| `appRules.create` | `onelogin.api.appRules.create` | `destructive` | Create an app rule. appRules.listConditions and appRules.listActions show what it can look at and do. Rules only run when a person changes or when somebody reapplies the mappings in OneLogin, not at once. |
| `appRules.delete` | `onelogin.api.appRules.delete` | `destructive` | Delete an app rule. People can lose what it gave them: the reference does not say. It cannot be undone. |
| `appRules.get` | `onelogin.api.appRules.get` | `read` | Read an app rule with its conditions and actions. |
| `appRules.list` | `onelogin.api.appRules.list` | `read` | List the rules of an app, which set roles, groups or values for its users. Only the ones that are on come back: enabled false lists the ones that are off. |
| `appRules.listActions` | `onelogin.api.appRules.listActions` | `read` | List what an action can do. |
| `appRules.listActionValues` | `onelogin.api.appRules.listActionValues` | `read` | List the values an action can set. |
| `appRules.listConditions` | `onelogin.api.appRules.listConditions` | `read` | List what a condition can look at. |
| `appRules.listConditionValues` | `onelogin.api.appRules.listConditionValues` | `read` | List the values for something a condition can look at. Empty when any text will do. |
| `appRules.listOperators` | `onelogin.api.appRules.listOperators` | `read` | List the operators for something a condition can look at. |
| `appRules.sort` | `onelogin.api.appRules.sort` | `destructive` | Set the order in which they run. Send the IDs of all of them, or OneLogin refuses it. |
| `appRules.update` | `onelogin.api.appRules.update` | `destructive` | Replace an app rule. OneLogin needs all of it each time, so read it right before and send it back whole: what somebody else changed since then is overwritten. Rules only run when a person changes or when somebody reapplies the mappings in OneLogin, not at once. |
| `apps.create` | `onelogin.api.apps.create` | `destructive` | Add an app from a connector of connectors.list. Nobody can open it before a role has it. An OpenID Connect app comes back with its client secret, which apps.get does not show again. |
| `apps.delete` | `onelogin.api.apps.delete` | `destructive` | Delete an app. Nobody can open it through OneLogin any more, and its settings are gone. It cannot be undone. |
| `apps.deleteParameter` | `onelogin.api.apps.deleteParameter` | `destructive` | Delete a parameter that was added to an app. Its value is no longer sent when people sign in. It cannot be undone. |
| `apps.get` | `onelogin.api.apps.get` | `read` | Read one app with its sign-in settings, roles and parameters. A client secret is not shown. |
| `apps.list` | `onelogin.api.apps.list` | `read` | List the apps of the account. A name can hold *, such as workday*. auth_method: 0 password, 1 OpenID, 2 SAML, 3 API, 4 Google, 6 forms, 7 WS-Fed, 8 OpenID Connect. |
| `apps.listUsers` | `onelogin.api.apps.listUsers` | `read` | List the people who can open an app. |
| `apps.update` | `onelogin.api.apps.update` | `destructive` | Change an app. Fields you leave out stay. A wrong redirect address or sign-in setting stops everybody from opening it. A new name under parameters adds a parameter. |
| `authServers.addClaim` | `onelogin.api.authServers.addClaim` | `destructive` | Put a field of a person into every new token, where the receiving app can read it. |
| `authServers.addClient` | `onelogin.api.authServers.addClient` | `destructive` | Let an OpenID Connect app get tokens for your API, with these scopes. |
| `authServers.addScope` | `onelogin.api.authServers.addScope` | `write` | Add a scope to an authorization server. No app has it yet. |
| `authServers.create` | `onelogin.api.authServers.create` | `destructive` | Create an authorization server for one of your APIs. No app can get tokens from it before authServers.addClient. |
| `authServers.delete` | `onelogin.api.authServers.delete` | `destructive` | Delete an authorization server with its scopes, claims and clients. Apps can no longer get tokens from it. It cannot be undone. |
| `authServers.deleteClaim` | `onelogin.api.authServers.deleteClaim` | `destructive` | Take a claim out of every new token. Apps that need it can fail. It cannot be undone. |
| `authServers.deleteScope` | `onelogin.api.authServers.deleteScope` | `destructive` | Delete a scope. Apps can no longer ask for it. It cannot be undone. |
| `authServers.get` | `onelogin.api.authServers.get` | `read` | Read one authorization server. |
| `authServers.list` | `onelogin.api.authServers.list` | `read` | List the authorization servers that protect your own APIs. |
| `authServers.listClaims` | `onelogin.api.authServers.listClaims` | `read` | List the claims that go into the tokens of an authorization server. |
| `authServers.listClients` | `onelogin.api.authServers.listClients` | `read` | List the apps that can get tokens from an authorization server. |
| `authServers.listScopes` | `onelogin.api.authServers.listScopes` | `read` | List the scopes of an authorization server. |
| `authServers.removeClient` | `onelogin.api.authServers.removeClient` | `destructive` | Stop an app from getting tokens for your API. It cannot be undone. |
| `authServers.update` | `onelogin.api.authServers.update` | `destructive` | Change an authorization server. Apps that use another audience or address than the new ones stop working. |
| `authServers.updateClaim` | `onelogin.api.authServers.updateClaim` | `destructive` | Change what a claim holds in every new token. |
| `authServers.updateClient` | `onelogin.api.authServers.updateClient` | `destructive` | Replace the scopes an app can ask for. |
| `authServers.updateScope` | `onelogin.api.authServers.updateScope` | `destructive` | Change a scope. Apps that ask for the old value are refused. |
| `brands.create` | `onelogin.api.brands.create` | `destructive` | Create a brand. An app gets it with brand_id in apps.update. OneLogin calls this an early preview. |
| `brands.delete` | `onelogin.api.brands.delete` | `destructive` | Delete a brand. Apps that used it get the main one. It cannot be undone. OneLogin calls this an early preview. |
| `brands.get` | `onelogin.api.brands.get` | `read` | Read one brand. OneLogin calls this an early preview. |
| `brands.list` | `onelogin.api.brands.list` | `read` | List the brands: how sign-in pages, portal and messages look. OneLogin calls this an early preview. |
| `brands.listApps` | `onelogin.api.brands.listApps` | `read` | List the apps that use a brand. OneLogin calls this an early preview. |
| `brands.update` | `onelogin.api.brands.update` | `destructive` | Change a brand. People see it on the sign-in page at once. Fields you leave out stay. OneLogin calls this an early preview. |
| `childAccounts.get` | `onelogin.api.childAccounts.get` | `read` | Read one customer account of a reseller. Only resellers can use it. |
| `childAccounts.list` | `onelogin.api.childAccounts.list` | `read` | List the customer accounts of a reseller. Only resellers can use it. |
| `childAccounts.update` | `onelogin.api.childAccounts.update` | `destructive` | Change the name, address or contact details of a customer account. Fields you leave out stay. Only resellers can use it. |
| `connectors.list` | `onelogin.api.connectors.list` | `read` | List the connectors in the catalog of OneLogin, which apps are made from. A name can hold *. |
| `events.get` | `onelogin.api.events.get` | `read` | Read one event. |
| `events.list` | `onelogin.api.events.list` | `read` | Search what happened in the account, newest first: sign-ins, changes, failures. Filter by type, person, app, time, IP address or risk. A window from since to until can span 365 days. |
| `events.listTypes` | `onelogin.api.events.listTypes` | `read` | List the kinds of event with their IDs. |
| `groups.create` | `onelogin.api.groups.create` | `write` | Create a group without members. users.update puts people into it with group_id. |
| `groups.delete` | `onelogin.api.groups.delete` | `destructive` | Delete a group. The members stay, but lose the policy of the group. It cannot be undone. |
| `groups.get` | `onelogin.api.groups.get` | `read` | Read one group with its policy, members and admins. |
| `groups.list` | `onelogin.api.groups.list` | `read` | List the groups. A group decides which security policy its members have. |
| `groups.update` | `onelogin.api.groups.update` | `destructive` | Rename a group or give it another security policy, which counts for all members at once. Fields you leave out stay. |
| `hardwareTokens.delete` | `onelogin.api.hardwareTokens.delete` | `destructive` | Delete a hardware token. A person who uses it can no longer sign in with it. It cannot be undone. |
| `hardwareTokens.get` | `onelogin.api.hardwareTokens.get` | `read` | Read one hardware token. |
| `hardwareTokens.list` | `onelogin.api.hardwareTokens.list` | `read` | List the hardware tokens of the account. Their seeds are never shown. |
| `hooks.create` | `onelogin.api.hooks.create` | `destructive` | Create a pre-authentication Smart Hook. An account can have one. The code decides for each sign-in which policy counts, so it can pick a weaker one and skip the second factor. Code with a fault can stop everybody from signing in, so create it with disabled true and test it. |
| `hooks.createVariable` | `onelogin.api.hooks.createVariable` | `write` | Save a variable for Smart Hooks. A hook sees it once its name is in env_vars. |
| `hooks.delete` | `onelogin.api.hooks.delete` | `destructive` | Delete a Smart Hook with its code. OneLogin only queues it, so the hook can run for some minutes more: hooks.list shows when it is gone. It cannot be undone. |
| `hooks.deleteVariable` | `onelogin.api.hooks.deleteVariable` | `destructive` | Delete a variable for all Smart Hooks. Code that reads it can fail, and with it the sign-in. It cannot be undone. |
| `hooks.get` | `onelogin.api.hooks.get` | `read` | Read one Smart Hook with its code in base64. |
| `hooks.list` | `onelogin.api.hooks.list` | `read` | List the Smart Hooks: your own code that OneLogin runs when somebody signs in or is moved over from another directory. |
| `hooks.listVariables` | `onelogin.api.hooks.listVariables` | `read` | List the variables that Smart Hooks can use. Their values are never shown. |
| `hooks.setVariable` | `onelogin.api.hooks.setVariable` | `destructive` | Give a variable another value. Every Smart Hook that uses it gets the new one, and the old one is lost. |
| `hooks.update` | `onelogin.api.hooks.update` | `destructive` | Replace a Smart Hook. OneLogin takes the whole hook only, so read it first and send all of it back, conditions and options too. The code decides for each sign-in which policy counts, so it can pick a weaker one and skip the second factor. Code with a fault can stop everybody from signing in, so save it with disabled true and test it. |
| `mappings.create` | `onelogin.api.mappings.create` | `destructive` | Create a user mapping. mappings.listConditions and mappings.listActions show what it can look at and do. It can give or take roles, change the group and, with set_status, suspend everybody it fits, admins too. A new one does nothing at once. A mapping runs when a person is created or changed, or when somebody chooses Reapply Mappings in OneLogin, even weeks later. Create it with enabled false, check some people with mappings.test, then switch it on. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. |
| `mappings.delete` | `onelogin.api.mappings.delete` | `destructive` | Delete a user mapping. People can lose what it gave them: the reference does not say. It cannot be undone. |
| `mappings.get` | `onelogin.api.mappings.get` | `read` | Read a user mapping with its conditions and actions. |
| `mappings.list` | `onelogin.api.mappings.list` | `read` | List the user mappings, which set role, group or status of people by their attributes. Only the ones that are on come back: enabled false lists the ones that are off. |
| `mappings.listActions` | `onelogin.api.mappings.listActions` | `read` | List what an action can do. |
| `mappings.listActionValues` | `onelogin.api.mappings.listActionValues` | `read` | List the values an action can set. |
| `mappings.listConditions` | `onelogin.api.mappings.listConditions` | `read` | List what a condition can look at. |
| `mappings.listConditionValues` | `onelogin.api.mappings.listConditionValues` | `read` | List the values for something a condition can look at. Empty when any text will do. |
| `mappings.listOperators` | `onelogin.api.mappings.listOperators` | `read` | List the operators for something a condition can look at. |
| `mappings.sort` | `onelogin.api.mappings.sort` | `destructive` | Set the order in which they run. Send the IDs of all of them, or OneLogin refuses it. |
| `mappings.test` | `onelogin.api.mappings.test` | `read` | Check for some people whether a saved mapping would apply to them, also one that is off. Nothing is changed. |
| `mappings.update` | `onelogin.api.mappings.update` | `destructive` | Replace a user mapping. OneLogin needs all of it each time, so read it right before and send it back whole: what somebody else changed since then is overwritten. It can give or take roles, change the group and, with set_status, suspend everybody it fits, admins too. A mapping runs when a person is created or changed, or when somebody chooses Reapply Mappings in OneLogin, even weeks later. Do not switch off one that is on to test a change: people can lose what it gave them, and OneLogin does not document when. Test a copy that is off with mappings.test, then update this one. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. |
| `messageTemplates.create` | `onelogin.api.messageTemplates.create` | `destructive` | Create a message text for a brand. OneLogin sends it to people from then on. OneLogin calls this an early preview. |
| `messageTemplates.delete` | `onelogin.api.messageTemplates.delete` | `destructive` | Delete a message text. OneLogin sends its own again. It cannot be undone. OneLogin calls this an early preview. |
| `messageTemplates.get` | `onelogin.api.messageTemplates.get` | `read` | Read one message text. OneLogin calls this an early preview. |
| `messageTemplates.list` | `onelogin.api.messageTemplates.list` | `read` | List the texts of emails and text messages that OneLogin sends for a brand. master as the brand stands for the main one. OneLogin calls this an early preview. |
| `messageTemplates.update` | `onelogin.api.messageTemplates.update` | `destructive` | Replace a message text. OneLogin sends the new one from then on. OneLogin calls this an early preview. |
| `mfa.checkCode` | `onelogin.api.mfa.checkCode` | `write` | Check the code a person read out after mfa.sendChallenge. A wrong one is refused. |
| `mfa.confirmEnrollment` | `onelogin.api.mfa.confirmEnrollment` | `destructive` | Finish an enrolment with the code the person got. The factor works from then on. A code is good for 2 minutes unless mfa.enroll said more in expires_in. |
| `mfa.enroll` | `onelogin.api.mfa.enroll` | `destructive` | Enrol a person in a factor that gets its code by text message or email. OneLogin sends it, and mfa.confirmEnrollment takes it. Give expires_in 900, because that call can wait for an approval. An authenticator app, OneLogin Protect and a phone call need mfa.enrollAndShow. verified true skips the check that the phone or mailbox is really theirs. |
| `mfa.enrollAndShow` | `onelogin.api.mfa.enrollAndShow` | `destructive` | Enrol a person in an authenticator app, OneLogin Protect or a phone call, and show what they need to finish it in factor_data: the address behind the QR code, or the number to type into the phone. Whoever has it can set up the factor in their place, so give it to this person only. mfa.getEnrollment shows when they are done. An authenticator app also needs its first code in mfa.confirmEnrollment. |
| `mfa.getChallenge` | `onelogin.api.mfa.getChallenge` | `read` | See whether a person has answered a prompt or call after mfa.sendChallenge. |
| `mfa.getEnrollment` | `onelogin.api.mfa.getEnrollment` | `read` | See whether a person has confirmed an enrolment by phone call or app. The status goes from pending to accepted. |
| `mfa.listAvailable` | `onelogin.api.mfa.listAvailable` | `read` | List the factors a person can still enrol in. |
| `mfa.listDevices` | `onelogin.api.mfa.listDevices` | `read` | List the factors a person has enrolled in. |
| `mfa.listFactors` | `onelogin.api.mfa.listFactors` | `read` | List the kinds of second factor that are set up for the account. Their IDs go into a policy. |
| `mfa.removeDevice` | `onelogin.api.mfa.removeDevice` | `destructive` | Remove a factor from a person. Without another one they may sign in with the password alone or have to enrol again, as their policy says. It cannot be undone. |
| `mfa.sendChallenge` | `onelogin.api.mfa.sendChallenge` | `destructive` | Ask a person to prove who they are: OneLogin sends a code or a prompt to their device. A phone call asks them to type a number that is not shown here, so take another device. |
| `policies.create` | `onelogin.api.policies.create` | `destructive` | Create a security policy. It counts for nobody before a person, a group or an app gets it. These take the second factor away from everybody who has the policy: otp_auth_enabled false, an empty authentication_factor_ids, and ip_addresses, where nobody is asked for one. password_redirect_url sends people to that address to type a new password. This needs the Custom Security Policies feature. |
| `policies.delete` | `onelogin.api.policies.delete` | `destructive` | Delete a security policy. People, groups and apps that had it fall back to the default one. It cannot be undone. |
| `policies.get` | `onelogin.api.policies.get` | `read` | Read one security policy with its settings. Settings of the other kind are missing, which does not mean that they are off. |
| `policies.list` | `onelogin.api.policies.list` | `read` | List the security policies, in short. policies.get shows the settings. |
| `policies.setDefault` | `onelogin.api.policies.setDefault` | `destructive` | Make a user policy the default. It counts at once for everybody without a policy of their own, so a strict one can lock them out, and one without a second factor leaves them with the password alone. Read it first with policies.get. |
| `policies.update` | `onelogin.api.policies.update` | `destructive` | Change a security policy for everybody who has it, at once. Fields you leave out stay, but a list you send replaces the saved one. An IP restriction or a factor nobody has can lock people out, so check it first. These take the second factor away from everybody who has the policy: otp_auth_enabled false, an empty authentication_factor_ids, and ip_addresses, where nobody is asked for one. password_redirect_url sends people to that address to type a new password. |
| `privileges.addRoles` | `onelogin.api.privileges.addRoles` | `destructive` | Give an admin privilege to roles, and so to all their members. Read it first with privileges.get: with * as action and scope it makes super users. This needs the Delegated Administration feature. |
| `privileges.addUsers` | `onelogin.api.privileges.addUsers` | `destructive` | Give an admin privilege to people. Read it first with privileges.get: with * as action and scope it makes super users. This needs the Delegated Administration feature. |
| `privileges.create` | `onelogin.api.privileges.create` | `destructive` | Define an admin privilege. It gives nobody anything before a role or a person gets it. * as action and scope makes a super user of everybody who does. This needs the Delegated Administration feature. |
| `privileges.delete` | `onelogin.api.privileges.delete` | `destructive` | Delete an admin privilege. Everybody who had it loses the rights. It cannot be undone. This needs the Delegated Administration feature. |
| `privileges.get` | `onelogin.api.privileges.get` | `read` | Read one admin privilege. This needs the Delegated Administration feature. |
| `privileges.list` | `onelogin.api.privileges.list` | `read` | List the admin privileges that were defined. This needs the Delegated Administration feature. |
| `privileges.listRoles` | `onelogin.api.privileges.listRoles` | `read` | List the roles that have an admin privilege, up to 1,000 on a page. afterCursor leads to the next one. This needs the Delegated Administration feature. |
| `privileges.listUsers` | `onelogin.api.privileges.listUsers` | `read` | List the people that have an admin privilege, up to 1,000 on a page. afterCursor leads to the next one. This needs the Delegated Administration feature. |
| `privileges.removeRole` | `onelogin.api.privileges.removeRole` | `destructive` | Take an admin privilege from a role and its members. This needs the Delegated Administration feature. |
| `privileges.removeUser` | `onelogin.api.privileges.removeUser` | `destructive` | Take an admin privilege from a person. This needs the Delegated Administration feature. |
| `privileges.update` | `onelogin.api.privileges.update` | `destructive` | Replace an admin privilege. Everybody who has it gets the new rights at once. * as action and scope makes them super users. This needs the Delegated Administration feature. |
| `reports.emailResult` | `onelogin.api.reports.emailResult` | `destructive` | Run a saved report and have OneLogin email the result as a CSV file to one address. It can hold personal data of everybody, so check the address. |
| `reports.list` | `onelogin.api.reports.list` | `read` | List the saved reports of the account. All report calls need an API credential that a super user made. |
| `reports.run` | `onelogin.api.reports.run` | `read` | Run a saved report and read its rows. OneLogin stops after 20 seconds: a large report has to go by email with reports.emailResult. |
| `riskRules.create` | `onelogin.api.riskRules.create` | `destructive` | Raise or lower the risk score of sign-ins from some addresses or countries. A high score can make OneLogin ask for a factor or refuse the sign-in. It can take 10 minutes to count. |
| `riskRules.delete` | `onelogin.api.riskRules.delete` | `destructive` | Delete a risk rule. Sign-ins it stopped can work again. It can take 10 minutes to count. It cannot be undone. |
| `riskRules.get` | `onelogin.api.riskRules.get` | `read` | Read one risk rule. |
| `riskRules.getScores` | `onelogin.api.riskRules.getScores` | `read` | Count the sign-ins by risk, from minimal to very high. Without dates it covers the last 30 days, and no more than 90 days back. |
| `riskRules.list` | `onelogin.api.riskRules.list` | `read` | List the rules for the risk score of a sign-in. |
| `riskRules.update` | `onelogin.api.riskRules.update` | `destructive` | Change a risk rule. Fields you leave out stay, but filters replaces the saved list. It can take 10 minutes to count. |
| `roles.addAdmins` | `onelogin.api.roles.addAdmins` | `destructive` | Let people manage a role: they can add and remove its members. |
| `roles.addUsers` | `onelogin.api.roles.addUsers` | `destructive` | Add people to a role. They get access to its apps at once. |
| `roles.create` | `onelogin.api.roles.create` | `destructive` | Create a role. Its users get access to its apps at once. |
| `roles.delete` | `onelogin.api.roles.delete` | `destructive` | Delete a role. Its members lose the access it gave them. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. It cannot be undone. |
| `roles.get` | `onelogin.api.roles.get` | `read` | Read one role. Its apps, users and admins have calls of their own. |
| `roles.list` | `onelogin.api.roles.list` | `read` | List the roles. A role gives its members access to its apps. |
| `roles.listAdmins` | `onelogin.api.roles.listAdmins` | `read` | List the people who may manage a role. |
| `roles.listApps` | `onelogin.api.roles.listApps` | `read` | List the apps of a role. assigned false lists the ones it does not have. |
| `roles.listUsers` | `onelogin.api.roles.listUsers` | `read` | List the members of a role. include_unassigned true adds everybody else, with assigned false. |
| `roles.removeAdmins` | `onelogin.api.roles.removeAdmins` | `destructive` | Take the right to manage a role from people. |
| `roles.removeUsers` | `onelogin.api.roles.removeUsers` | `destructive` | Take people out of a role, and with it the access to its apps. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. |
| `roles.rename` | `onelogin.api.roles.rename` | `destructive` | Rename a role. Mappings of other tools that go by the name can stop working. |
| `roles.setApps` | `onelogin.api.roles.setApps` | `destructive` | Replace the apps of a role with this list. Apps that are not in it are taken from all members. Read roles.listApps first and send the whole list. An empty list takes all of them away. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. |
| `signUpForms.addField` | `onelogin.api.signUpForms.addField` | `write` | Ask for a custom attribute in a registration form. |
| `signUpForms.create` | `onelogin.api.signUpForms.create` | `destructive` | Create a form where people can register themselves. With enabled true and moderated false, everybody who has the address and can confirm an email gets an account, with the role in default_role_id and its apps. |
| `signUpForms.delete` | `onelogin.api.signUpForms.delete` | `destructive` | Delete a registration form. People who registered stay. It cannot be undone. |
| `signUpForms.get` | `onelogin.api.signUpForms.get` | `read` | Read one registration form. |
| `signUpForms.list` | `onelogin.api.signUpForms.list` | `read` | List the forms where people can register themselves. |
| `signUpForms.removeField` | `onelogin.api.signUpForms.removeField` | `write` | Take a custom attribute out of a registration form. |
| `signUpForms.update` | `onelogin.api.signUpForms.update` | `destructive` | Change a registration form, such as who can register and what they get. With enabled true and moderated false, everybody who has the address and can confirm an email gets an account, with the role in default_role_id and its apps. Fields you leave out stay. |
| `users.addRoles` | `onelogin.api.users.addRoles` | `destructive` | Give a person roles. They get access to every app of these roles at once. |
| `users.create` | `onelogin.api.users.create` | `destructive` | Create a person. OneLogin sends no invitation: users.sendInvite does that, and until they set a password they cannot sign in. Mappings can give them roles, and roles give access to apps. |
| `users.createCustomAttribute` | `onelogin.api.users.createCustomAttribute` | `write` | Add a custom attribute, so that people can have a value for it. |
| `users.delete` | `onelogin.api.users.delete` | `destructive` | Delete a person. They can no longer sign in to any app through OneLogin. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. It cannot be undone. |
| `users.deleteCustomAttribute` | `onelogin.api.users.deleteCustomAttribute` | `destructive` | Delete a custom attribute with the values of everybody. It cannot be undone. |
| `users.get` | `onelogin.api.users.get` | `read` | Read one person with status, group, roles and custom attributes. status 1 is active, 2 suspended, 3 locked, 7 waits for a password. |
| `users.getCustomAttribute` | `onelogin.api.users.getCustomAttribute` | `read` | Read one custom attribute definition. |
| `users.list` | `onelogin.api.users.list` | `read` | List people, or find them by email, name, app or your own ID. A * stands for any text, such as *@example.com. updated_since gives only those who changed. |
| `users.listApps` | `onelogin.api.users.listApps` | `read` | List the apps a person can open. ignore_visibility true adds the ones that are hidden in the portal. |
| `users.listCustomAttributes` | `onelogin.api.users.listCustomAttributes` | `read` | List the custom attributes a person can have. The values are in users.get. |
| `users.listEffectivePrivileges` | `onelogin.api.users.listEffectivePrivileges` | `read` | List all admin privileges of a person, also the ones that come from roles. This needs the Delegated Administration feature. |
| `users.listPrivileges` | `onelogin.api.users.listPrivileges` | `read` | List the admin privileges given to a person directly. This needs the Delegated Administration feature. |
| `users.lock` | `onelogin.api.users.lock` | `destructive` | Lock a person out for some minutes. 0 locks them for as long as their policy says, or until someone unlocks them when they have no policy. |
| `users.logOut` | `onelogin.api.users.logOut` | `destructive` | End the OneLogin session of a person. Apps they opened before stay open. |
| `users.logOutMany` | `onelogin.api.users.logOutMany` | `destructive` | End the OneLogin sessions of many people at once. role_id, group_id and status narrow it down together. all true logs out everybody in the account and takes no filter. |
| `users.removeRoles` | `onelogin.api.users.removeRoles` | `destructive` | Take roles from a person, and with them the access to their apps. Roles that came from a mapping or from provisioning stay. An app with provisioning can suspend or delete the account of the person there too, as its settings in OneLogin say. |
| `users.sendInvite` | `onelogin.api.users.sendInvite` | `destructive` | Email a person a link to set their password. The address has to be written with the same capital letters as in OneLogin. personal_email sends it somewhere else: whoever reads that mailbox can take over the account, so make sure that it is theirs. |
| `users.setState` | `onelogin.api.users.setState` | `destructive` | Set the approval of a person: 0 unapproved, 1 approved, 2 rejected, 3 unlicensed. Only this call takes a person out of 3. |
| `users.unlock` | `onelogin.api.users.unlock` | `destructive` | Unlock a person who was locked out. |
| `users.update` | `onelogin.api.users.update` | `destructive` | Change a person. Fields you leave out stay. Mappings run on every change, so even a new department can give or take roles and with them access to apps. status 2 suspends them, and an app with provisioning can suspend or delete their account there too. A new email address can hand the account over: password resets most likely go there, so make sure that the mailbox is theirs. For roles use users.addRoles and users.removeRoles. Passwords are not taken here: users.sendInvite lets the person set one. |
| `users.updateCustomAttribute` | `onelogin.api.users.updateCustomAttribute` | `destructive` | Rename a custom attribute. Mappings and app parameters use the shortname, so changing that can break them. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/onelogin

## License

Apache-2.0
