# @corsair-dev/stytch

Manage Stytch users, organizations, members, roles and sessions across consumer and B2B projects.

## Install

```bash
pnpm add @corsair-dev/stytch
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `b2bMagic.invite` | `stytch.api.b2bMagic.invite` | `destructive` | Invite b2b magic |
| `b2bPassword.requireReset` | `stytch.api.b2bPassword.requireReset` | `destructive` | Require Reset b2b password |
| `b2bRbac.getOrgPolicy` | `stytch.api.b2bRbac.getOrgPolicy` | `read` | Get Org Policy b2b rbac |
| `b2bRbac.policy` | `stytch.api.b2bRbac.policy` | `read` | Policy b2b rbac |
| `b2bRbac.setOrgPolicy` | `stytch.api.b2bRbac.setOrgPolicy` | `destructive` | Set Org Policy b2b rbac |
| `b2bScim.delete` | `stytch.api.b2bScim.delete` | `destructive` | Delete b2b scim |
| `b2bScim.get` | `stytch.api.b2bScim.get` | `read` | Get b2b scim |
| `b2bScim.getGroups` | `stytch.api.b2bScim.getGroups` | `read` | Get Groups b2b scim |
| `b2bScim.update` | `stytch.api.b2bScim.update` | `destructive` | Update b2b scim |
| `b2bSession.get` | `stytch.api.b2bSession.get` | `read` | Get b2b session |
| `b2bSession.revoke` | `stytch.api.b2bSession.revoke` | `destructive` | Revoke b2b session |
| `connectedapps.delete` | `stytch.api.connectedapps.delete` | `destructive` | Delete connectedapps |
| `connectedapps.get` | `stytch.api.connectedapps.get` | `read` | Get connectedapps |
| `connectedapps.search` | `stytch.api.connectedapps.search` | `read` | Search connectedapps |
| `connectedapps.update` | `stytch.api.connectedapps.update` | `destructive` | Update connectedapps |
| `consumerRbac.policy` | `stytch.api.consumerRbac.policy` | `read` | Policy consumer rbac |
| `debug.whoami` | `stytch.api.debug.whoami` | `read` | Whoami debug |
| `m2m.delete` | `stytch.api.m2m.delete` | `destructive` | Delete m2m |
| `m2m.get` | `stytch.api.m2m.get` | `read` | Get m2m |
| `m2m.search` | `stytch.api.m2m.search` | `read` | Search m2m |
| `m2m.update` | `stytch.api.m2m.update` | `destructive` | Update m2m |
| `magic.invite` | `stytch.api.magic.invite` | `destructive` | Invite magic |
| `magic.revokeInvite` | `stytch.api.magic.revokeInvite` | `destructive` | Revoke Invite magic |
| `members.create` | `stytch.api.members.create` | `destructive` | Create members |
| `members.delete` | `stytch.api.members.delete` | `destructive` | Delete members |
| `members.deleteExternalId` | `stytch.api.members.deleteExternalId` | `destructive` | Delete External Id members |
| `members.deleteMFAPhoneNumber` | `stytch.api.members.deleteMFAPhoneNumber` | `destructive` | Delete MFAPhone Number members |
| `members.deletePassword` | `stytch.api.members.deletePassword` | `destructive` | Delete Password members |
| `members.deleteTOTP` | `stytch.api.members.deleteTOTP` | `destructive` | Delete TOTP members |
| `members.get` | `stytch.api.members.get` | `read` | Get members |
| `members.getConnectedApps` | `stytch.api.members.getConnectedApps` | `read` | Get Connected Apps members |
| `members.reactivate` | `stytch.api.members.reactivate` | `destructive` | Reactivate members |
| `members.revoke` | `stytch.api.members.revoke` | `destructive` | Revoke members |
| `members.search` | `stytch.api.members.search` | `read` | Search members |
| `members.startEmailUpdate` | `stytch.api.members.startEmailUpdate` | `destructive` | Start Email Update members |
| `members.unlinkRetiredEmail` | `stytch.api.members.unlinkRetiredEmail` | `destructive` | Unlink Retired Email members |
| `members.update` | `stytch.api.members.update` | `destructive` | Update members |
| `organization.connectedApps` | `stytch.api.organization.connectedApps` | `read` | Connected Apps organization |
| `organization.create` | `stytch.api.organization.create` | `destructive` | Create organization |
| `organization.delete` | `stytch.api.organization.delete` | `destructive` | Delete organization |
| `organization.deleteExternalId` | `stytch.api.organization.deleteExternalId` | `destructive` | Delete External Id organization |
| `organization.get` | `stytch.api.organization.get` | `read` | Get organization |
| `organization.getConnectedApp` | `stytch.api.organization.getConnectedApp` | `read` | Get Connected App organization |
| `organization.metrics` | `stytch.api.organization.metrics` | `read` | Metrics organization |
| `organization.search` | `stytch.api.organization.search` | `read` | Search organization |
| `organization.update` | `stytch.api.organization.update` | `destructive` | Update organization |
| `project.metrics` | `stytch.api.project.metrics` | `read` | Metrics project |
| `session.get` | `stytch.api.session.get` | `read` | Get session |
| `session.revoke` | `stytch.api.session.revoke` | `destructive` | Revoke session |
| `sso.deleteConnection` | `stytch.api.sso.deleteConnection` | `destructive` | Delete Connection sso |
| `sso.getConnections` | `stytch.api.sso.getConnections` | `read` | Get Connections sso |
| `ssoExternal.createConnection` | `stytch.api.ssoExternal.createConnection` | `destructive` | Create Connection sso external |
| `ssoExternal.updateConnection` | `stytch.api.ssoExternal.updateConnection` | `destructive` | Update Connection sso external |
| `ssoOidc.createConnection` | `stytch.api.ssoOidc.createConnection` | `destructive` | Create Connection sso oidc |
| `ssoOidc.updateConnection` | `stytch.api.ssoOidc.updateConnection` | `destructive` | Update Connection sso oidc |
| `ssoSaml.createConnection` | `stytch.api.ssoSaml.createConnection` | `destructive` | Create Connection sso saml |
| `ssoSaml.deleteEncryptionPrivateKey` | `stytch.api.ssoSaml.deleteEncryptionPrivateKey` | `destructive` | Delete Encryption Private Key sso saml |
| `ssoSaml.deleteVerificationCertificate` | `stytch.api.ssoSaml.deleteVerificationCertificate` | `destructive` | Delete Verification Certificate sso saml |
| `ssoSaml.updateByURL` | `stytch.api.ssoSaml.updateByURL` | `destructive` | Update By URL sso saml |
| `ssoSaml.updateConnection` | `stytch.api.ssoSaml.updateConnection` | `destructive` | Update Connection sso saml |
| `user.connectedApps` | `stytch.api.user.connectedApps` | `read` | Connected Apps user |
| `user.create` | `stytch.api.user.create` | `destructive` | Create user |
| `user.delete` | `stytch.api.user.delete` | `destructive` | Delete user |
| `user.deleteBiometricRegistration` | `stytch.api.user.deleteBiometricRegistration` | `destructive` | Delete Biometric Registration user |
| `user.deleteCryptoWallet` | `stytch.api.user.deleteCryptoWallet` | `destructive` | Delete Crypto Wallet user |
| `user.deleteEmail` | `stytch.api.user.deleteEmail` | `destructive` | Delete Email user |
| `user.deleteExternalId` | `stytch.api.user.deleteExternalId` | `destructive` | Delete External Id user |
| `user.deleteOAuthRegistration` | `stytch.api.user.deleteOAuthRegistration` | `destructive` | Delete OAuth Registration user |
| `user.deletePassword` | `stytch.api.user.deletePassword` | `destructive` | Delete Password user |
| `user.deletePhoneNumber` | `stytch.api.user.deletePhoneNumber` | `destructive` | Delete Phone Number user |
| `user.deleteTOTP` | `stytch.api.user.deleteTOTP` | `destructive` | Delete TOTP user |
| `user.deleteWebAuthnRegistration` | `stytch.api.user.deleteWebAuthnRegistration` | `destructive` | Delete Web Authn Registration user |
| `user.get` | `stytch.api.user.get` | `read` | Get user |
| `user.revoke` | `stytch.api.user.revoke` | `destructive` | Revoke user |
| `user.search` | `stytch.api.user.search` | `read` | Search user |
| `user.update` | `stytch.api.user.update` | `destructive` | Update user |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/stytch

## License

Apache-2.0
