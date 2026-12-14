# @corsair-dev/mural

Mural Public API integration for Corsair.

## Install

```bash
pnpm add @corsair-dev/mural
```

## Authentication

Mural uses OAuth 2.0 Authorization Code Grant with PKCE and Bearer access tokens. Register a Mural app with its redirect URL and required scopes, then connect a Mural user through Corsair. Mural access tokens expire after 15 minutes; the OAuth connection refreshes tokens through Mural's documented token endpoint. The Authentication guide documents form-encoded client credentials, and the OpenAPI security scheme points to `/authorization/oauth2/token` for token and refresh requests.

The plugin requests the documented read and write scopes by default. Pass `scopes` to request a smaller scope set. The optional `MURAL_API_KEY` live-test variable is an already-issued OAuth access token, not a Mural API key.

The provider's Postman refresh walkthrough and OAuth sample app instead show `/authorization/oauth2/refresh`; Postman also uses HTTP Basic with JSON there. The generated OAuth config follows the Authentication guide/OpenAPI flow (`/authorization/oauth2/token` with form-body client credentials). Confirm with Mural if your registered app requires the alternate route or client-auth method.

## Endpoint coverage

All 87 documented request/response operations in the Mural Public API v1 reference are included. next is an opaque pagination token; pass it back with the next request. Mural documents limits of 25 requests/user/second and 10,000 requests/app/minute; rate-limited 429 responses are handled by Corsair's transport and respect Retry-After when supplied.

| Operation | Method and path | OAuth scope | Source |
|---|---|---|---|
| `murals.createMural` | `POST /murals` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createmural>) |
| `murals.getMuralById` | `GET /murals/{muralId}` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralbyid>) |
| `murals.deleteMuralById` | `DELETE /murals/{muralId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/deletemuralbyid>) |
| `murals.updateMuralById` | `PATCH /murals/{muralId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatemuralbyid>) |
| `murals.muralAccessInfo` | `POST /murals/{muralId}/access-info` | none (public) | [OpenAPI](<https://developers.mural.co/public/reference/muralaccessinfo>) |
| `murals.duplicateMural` | `POST /murals/{muralId}/duplicate` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/duplicatemural>) |
| `murals.exportMural` | `POST /murals/{muralId}/export` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/exportmural>) |
| `murals.exportURLMural` | `GET /murals/{muralId}/exports/{exportId}` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/exporturlmural>) |
| `murals.getWorkspaceMurals` | `GET /workspaces/{workspaceId}/murals` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspacemurals>) |
| `murals.sendRequestAccessToMural` | `POST /murals/{muralId}/send-request-access` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/sendrequestaccesstomural>) |
| `murals.getWorkspaceRecentMurals` | `GET /workspaces/{workspaceId}/murals/recent` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspacerecentmurals>) |
| `murals.getRoomMurals` | `GET /rooms/{roomId}/murals` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getroommurals>) |
| `murals.updateMuralVisitorSettings` | `PATCH /murals/{muralId}/visitor-settings` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatemuralvisitorsettings>) |
| `murals.resetVisitorLink` | `POST /murals/{muralId}/visitor-settings/reset-link` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/resetvisitorlink>) |
| `contents.createAsset` | `POST /murals/{muralId}/assets` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createasset>) |
| `contents.getMuralTags` | `GET /murals/{muralId}/tags` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuraltags>) |
| `contents.startPrivateMode` | `POST /murals/{muralId}/private-mode/start` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/startprivatemode>) |
| `contents.createMuralTag` | `POST /murals/{muralId}/tags` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createmuraltag>) |
| `contents.getPrivateMode` | `GET /murals/{muralId}/private-mode` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getprivatemode>) |
| `contents.getTagById` | `GET /murals/{muralId}/tags/{tagId}` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/gettagbyid>) |
| `contents.stopPrivateMode` | `POST /murals/{muralId}/private-mode/end` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/stopprivatemode>) |
| `contents.updateTagById` | `PATCH /murals/{muralId}/tags/{tagId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatetagbyid>) |
| `contents.deleteTagById` | `DELETE /murals/{muralId}/tags/{tagId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/deletetagbyid>) |
| `contents.getMuralVotingSessions` | `GET /murals/{muralId}/voting-sessions` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralvotingsessions>) |
| `contents.getMuralTimer` | `GET /murals/{muralId}/timer` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuraltimer>) |
| `contents.getMuralVotingSessionById` | `GET /murals/{muralId}/voting-sessions/{votingSessionId}` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralvotingsessionbyid>) |
| `contents.startMuralTimer` | `POST /murals/{muralId}/timer/start` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/startmuraltimer>) |
| `contents.getMuralVotingSessionResults` | `GET /murals/{muralId}/voting-sessions/{votingSessionId}/results` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralvotingsessionresults>) |
| `contents.stopMuralTimer` | `POST /murals/{muralId}/timer/end` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/stopmuraltimer>) |
| `contents.getMuralWidgets` | `GET /murals/{muralId}/widgets` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralwidgets>) |
| `contents.updateMuralTimer` | `PATCH /murals/{muralId}/timer` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatemuraltimer>) |
| `contents.getMuralFileWidgets` | `GET /murals/{muralId}/widgets/files` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralfilewidgets>) |
| `contents.getMuralWidget` | `GET /murals/{muralId}/widgets/{widgetId}` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralwidget>) |
| `contents.deleteWidgetById` | `DELETE /murals/{muralId}/widgets/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/deletewidgetbyid>) |
| `contents.createArea` | `POST /murals/{muralId}/widgets/area` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createarea>) |
| `contents.updateArea` | `PATCH /murals/{muralId}/widgets/area/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatearea>) |
| `contents.createArrow` | `POST /murals/{muralId}/widgets/arrow` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createarrow>) |
| `contents.deleteMuralVotingSessionById` | `DELETE /murals/{muralId}/voting-sessions/{votingSessionId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/deletemuralvotingsessionbyid>) |
| `contents.updateArrow` | `PATCH /murals/{muralId}/widgets/arrow/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatearrow>) |
| `contents.voteWidgetMuralVotingSession` | `POST /murals/{muralId}/voting-sessions/vote/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/votewidgetmuralvotingsession>) |
| `contents.createFile` | `POST /murals/{muralId}/widgets/file` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createfile>) |
| `contents.updateFile` | `PATCH /murals/{muralId}/widgets/file/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatefile>) |
| `contents.startMuralVotingSession` | `POST /murals/{muralId}/voting-sessions/start` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/startmuralvotingsession>) |
| `contents.createImage` | `POST /murals/{muralId}/widgets/image` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createimage>) |
| `contents.endMuralVotingSession` | `POST /murals/{muralId}/voting-sessions/end` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/endmuralvotingsession>) |
| `contents.updateImage` | `PATCH /murals/{muralId}/widgets/image/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updateimage>) |
| `contents.createShapeWidget` | `POST /murals/{muralId}/widgets/shape` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createshapewidget>) |
| `contents.updateShapeWidget` | `PATCH /murals/{muralId}/widgets/shape/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updateshapewidget>) |
| `contents.createStickyNote` | `POST /murals/{muralId}/widgets/sticky-note` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createstickynote>) |
| `contents.updateStickyNote` | `PATCH /murals/{muralId}/widgets/sticky-note/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatestickynote>) |
| `contents.createTable` | `POST /murals/{muralId}/widgets/table` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createtable>) |
| `contents.createTitle` | `POST /murals/{muralId}/widgets/title` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createtitle>) |
| `contents.updateTitle` | `PATCH /murals/{muralId}/widgets/title/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatetitle>) |
| `contents.createTextbox` | `POST /murals/{muralId}/widgets/textbox` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createtextbox>) |
| `contents.updateTextbox` | `PATCH /murals/{muralId}/widgets/textbox/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatetextbox>) |
| `contents.createComment` | `POST /murals/{muralId}/widgets/comment` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createcomment>) |
| `contents.updateComment` | `PATCH /murals/{muralId}/widgets/comment/{widgetId}` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatecomment>) |
| `users.getMuralUsers` | `GET /murals/{muralId}/users` | users:read | [OpenAPI](<https://developers.mural.co/public/reference/getmuralusers>) |
| `users.updateMuralMemberPermissions` | `PATCH /murals/{muralId}/users/{userId}/permissions` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/updatemuralmemberpermissions>) |
| `users.inviteUsersToMural` | `POST /murals/{muralId}/users/invite` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/inviteuserstomural>) |
| `users.removeMuralUsers` | `POST /murals/{muralId}/users/remove` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/removemuralusers>) |
| `users.getRoomMembers` | `GET /rooms/{roomId}/users` | users:read | [OpenAPI](<https://developers.mural.co/public/reference/getroommembers>) |
| `users.updateRoomMemberPermissions` | `PATCH /rooms/{roomId}/users/permissions` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/updateroommemberpermissions>) |
| `users.inviteUsersToRoom` | `POST /rooms/{roomId}/users/invite` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/inviteuserstoroom>) |
| `users.removeRoomUsers` | `POST /rooms/{roomId}/users/remove` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/removeroomusers>) |
| `users.getCurrentMember` | `GET /users/me` | identity:read | [OpenAPI](<https://developers.mural.co/public/reference/getcurrentmember>) |
| `users.inviteUsersToWorkspace` | `POST /workspaces/{workspaceId}/users/invite` | workspaces:write | [OpenAPI](<https://developers.mural.co/public/reference/inviteuserstoworkspace>) |
| `rooms.createRoom` | `POST /rooms` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/createroom>) |
| `rooms.getRoomInfoById` | `GET /rooms/{roomId}` | rooms:read | [OpenAPI](<https://developers.mural.co/public/reference/getroominfobyid>) |
| `rooms.deleteRoomById` | `DELETE /rooms/{roomId}` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/deleteroombyid>) |
| `rooms.updateRoomById` | `PATCH /rooms/{roomId}` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/updateroombyid>) |
| `rooms.createRoomFolder` | `POST /rooms/{roomId}/folders` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/createroomfolder>) |
| `rooms.getRoomFolders` | `GET /rooms/{roomId}/folders` | rooms:read | [OpenAPI](<https://developers.mural.co/public/reference/getroomfolders>) |
| `rooms.deleteFolderById` | `DELETE /rooms/{roomId}/folders/{folderId}` | rooms:write | [OpenAPI](<https://developers.mural.co/public/reference/deletefolderbyid>) |
| `rooms.getWorkspaceRooms` | `GET /workspaces/{workspaceId}/rooms` | rooms:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspacerooms>) |
| `rooms.getWorkspaceOpenRooms` | `GET /workspaces/{workspaceId}/rooms/open` | rooms:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspaceopenrooms>) |
| `templates.getDefaultTemplates` | `GET /templates` | templates:read | [OpenAPI](<https://developers.mural.co/public/reference/getdefaulttemplates>) |
| `templates.createCustomTemplate` | `POST /templates` | templates:write | [OpenAPI](<https://developers.mural.co/public/reference/createcustomtemplate>) |
| `templates.deleteTemplateById` | `DELETE /templates/{templateId}` | templates:write | [OpenAPI](<https://developers.mural.co/public/reference/deletetemplatebyid>) |
| `templates.createMuralFromTemplate` | `POST /templates/{templateId}/murals` | murals:write | [OpenAPI](<https://developers.mural.co/public/reference/createmuralfromtemplate>) |
| `templates.getTemplatesByWorkspace` | `GET /workspaces/{workspaceId}/templates` | templates:read | [OpenAPI](<https://developers.mural.co/public/reference/gettemplatesbyworkspace>) |
| `templates.getRecentTemplates` | `GET /workspaces/{workspaceId}/templates/recent` | templates:read | [OpenAPI](<https://developers.mural.co/public/reference/getrecenttemplates>) |
| `workspaces.getWorkspaces` | `GET /workspaces` | workspaces:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspaces>) |
| `workspaces.getWorkspace` | `GET /workspaces/{workspaceId}` | workspaces:read | [OpenAPI](<https://developers.mural.co/public/reference/getworkspace>) |
| `search.searchMurals` | `GET /search/{workspaceId}/murals` | murals:read | [OpenAPI](<https://developers.mural.co/public/reference/searchmurals>) |
| `search.searchRooms` | `GET /search/{workspaceId}/rooms` | rooms:read | [OpenAPI](<https://developers.mural.co/public/reference/searchrooms>) |
| `search.searchTemplates` | `GET /search/{workspaceId}/templates` | templates:read | [OpenAPI](<https://developers.mural.co/public/reference/searchtemplates>) |

## Exclusions

- The separate Mural Enterprise API is excluded; it is an admin API with a different API-key authentication model.
- Webhooks are excluded. The Public API reference documents request/response operations only and does not define a webhook contract.
- Mural's authorization, token, and refresh endpoints are managed by Corsair's OAuth connection, not exposed as agent operations.
- The Public API currently documents v1 only. Undocumented routes, including any routes inferred only from unused scope names, are not exposed.

Mural describes the Public API as beta. Review the [Public API reference](https://developers.mural.co/public/reference/) before production rollout.

## License

Apache-2.0
