# clickup

Corsair integration plugin for clickup.

## Auth

Auth: API key, OAuth 2.0, Managed OAuth (default API key). Set `authType` on the plugin factory to pick one.

A personal API token (`pk_…`) is sent raw in `Authorization`; OAuth 2.0 and Managed OAuth access tokens are sent as `Bearer` tokens. ClickUp OAuth has no scopes: on the consent page the user picks the Workspaces the app may reach.
