# @corsair-dev/circleback

Read and organize Circleback meetings, transcripts, action items, and contacts.

## Install

```bash
pnpm add @corsair-dev/circleback
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.getCurrent` | `circleback.api.account.getCurrent` | `read` | Get the current account. |
| `actionItems.create` | `circleback.api.actionItems.create` | `write` | Creates an action item owned by the authenticated user. |
| `actionItems.delete` | `circleback.api.actionItems.delete` | `destructive` | Permanently deletes an action item. Returns the deleted action item. |
| `actionItems.list` | `circleback.api.actionItems.list` | `read` | Returns a page of action items across the authenticated user's meetings, filtered by assignee, status, tags, attendees, and attendee domains. |
| `actionItems.update` | `circleback.api.actionItems.update` | `write` | Updates the title, description, status, or assignee of an action item. Returns the updated action item. |
| `calendar.listEvents` | `circleback.api.calendar.listEvents` | `read` | Returns upcoming calendar events from the authenticated user's connected calendars, with pagination and a configurable time window. |
| `calendar.updateMeeting` | `circleback.api.calendar.updateMeeting` | `destructive` | Sets your private notes or tags on the Circleback meeting for a calendar event, creating the meeting if needed. Each field you provide replaces its current value, and fields you leave out stay the same. Returns the meeting. |
| `companies.get` | `circleback.api.companies.get` | `read` | Returns a company by its domain, including its people and external links. |
| `companies.list` | `circleback.api.companies.list` | `read` | Returns the companies whose people attend the authenticated user's meetings, with optional tag filters. |
| `folders.create` | `circleback.api.folders.create` | `destructive` | Creates a shared folder in a workspace, with optional rules that file new meetings into it. |
| `folders.delete` | `circleback.api.folders.delete` | `destructive` | Deletes a shared folder. Its meetings stay with their owners. Meetings that were only in this folder go back to their creators' Private. |
| `folders.get` | `circleback.api.folders.get` | `read` | Returns folders with their members, teams, and rules. Pending invitations are only listed to people who manage the folder. People who open a folder by its link get no members, teams, or rules. |
| `folders.list` | `circleback.api.folders.list` | `read` | Returns the folders the authenticated user can see, including closed folders they haven't joined and, for workspace admins, their workspace's hidden folders. |
| `folders.share` | `circleback.api.folders.share` | `destructive` | Shares a folder with people, teams, workspaces, or anyone with its link, changes their access, or removes them. People outside the folder's workspace, even without an account, can be added by email. On the workspace folder, only a workspace's access can change. Returns the updated folder. |
| `folders.update` | `circleback.api.folders.update` | `destructive` | Updates a folder's name, description, icon, icon color, visibility, or rules. Fields you leave out stay the same, and ruleGroups replaces all of the folder's rules. Returns the folder. |
| `meetings.delete` | `circleback.api.meetings.delete` | `destructive` | Deletes a meeting. Only the owner of the meeting can delete it. Returns the deleted meeting. |
| `meetings.get` | `circleback.api.meetings.get` | `read` | Returns a meeting by its ID, including the notes, attendees, and recording details the caller has permission to view. |
| `meetings.getTranscript` | `circleback.api.meetings.getTranscript` | `read` | Read the final transcript or poll the live transcript as JSON. Pass the returned cursor to read new segments and wait the returned retry interval before polling again. If the API returns 410, restart without the cursor. |
| `meetings.import` | `circleback.api.meetings.import` | `destructive` | Imports an existing meeting with notes, a transcript, and attendees. Imported meetings work like any other meeting in Circleback. |
| `meetings.list` | `circleback.api.meetings.list` | `read` | Returns a page of meetings for the authenticated user, optionally filtered by attendees, attendee domains, tags, ownership, status, creation time, and folder. |
| `meetings.search` | `circleback.api.meetings.search` | `read` | Searches the authenticated user's meetings by name, content, and transcripts, with optional filters for specific meetings, tags, and people. |
| `meetings.share` | `circleback.api.meetings.share` | `destructive` | Shares a meeting with people, teams, workspaces, or the link, or removes their access. Returns the updated meeting. |
| `meetings.update` | `circleback.api.meetings.update` | `destructive` | Updates a meeting's name, notes, private notes, tags, or folders. Each field you provide replaces its current value, and fields you leave out stay the same. To add to notes, tags, or folders, get the meeting first and include what's already there. Returns the meeting. |
| `people.get` | `circleback.api.people.get` | `read` | Returns a person by their profile ID, including their profile details and external links. |
| `people.list` | `circleback.api.people.list` | `read` | Returns the people who attend the authenticated user's meetings, ordered by most recent meeting, with optional company and tag filters. |
| `tags.create` | `circleback.api.tags.create` | `write` | Creates a new tag. If a tag with the same name already exists, a conflict error is returned. |
| `tags.delete` | `circleback.api.tags.delete` | `destructive` | Permanently deletes a tag and removes it from every meeting it was applied to. |
| `tags.list` | `circleback.api.tags.list` | `read` | Returns every tag available to the authenticated user. |
| `tags.update` | `circleback.api.tags.update` | `write` | Updates a tag's name or description. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

Handles 1 webhook event. See the reference for payloads and `webhookHooks`.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/circleback

## License

Apache-2.0
