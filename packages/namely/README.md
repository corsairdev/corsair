# @corsair-dev/namely

Work with Namely employee profiles, org units, teams, announcements and company resources.

## Install

```bash
pnpm add @corsair-dev/namely
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `announcements.create` | `namely.api.announcements.create` | `destructive` | Creates an announcement. Other event types are auto-generated and cannot be manually created. The file parameters allow you to include a file which is located in the announcement. As with uploading a file to a profile, the file must be previously uploaded via the file create endpoint. |
| `announcements.delete` | `namely.api.announcements.delete` | `destructive` | Delete a particular event. |
| `commentLikes.create` | `namely.api.commentLikes.create` | `destructive` | Like a particular comment simply by POSTing to the endpoint with its id in the path parameters. |
| `commentLikes.delete` | `namely.api.commentLikes.delete` | `destructive` | Delete your like from a particular comment. You can only delete your own like (from the profile related to the token). |
| `commentLikes.list` | `namely.api.commentLikes.list` | `read` | Returns a list of profiles that liked a particular comment on a particular event. |
| `comments.create` | `namely.api.comments.create` | `destructive` | Creates a comment on a particular event. |
| `comments.delete` | `namely.api.comments.delete` | `destructive` | Delete a particular comment on an event. |
| `comments.list` | `namely.api.comments.list` | `read` | Returns all comments associated with a particular event. |
| `company.get` | `namely.api.company.get` | `read` | Read the company name, permalink, login methods and branding for the connected Namely subdomain. |
| `countries.get` | `namely.api.countries.get` | `read` | Returns one country, as well as a list of a country’s subdivisions (e.g. a list of its states or provinces). |
| `countries.list` | `namely.api.countries.list` | `read` | Returns all valid countries in Namely. A country is universal and may not be modified. |
| `eventLikes.create` | `namely.api.eventLikes.create` | `destructive` | Like a particular event simply by POSTing to the endpoint with its id in the path parameters. |
| `eventLikes.delete` | `namely.api.eventLikes.delete` | `destructive` | Delete a particular like from an event. |
| `eventLikes.list` | `namely.api.eventLikes.list` | `read` | Returns a list of profiles that liked a particular event. |
| `events.get` | `namely.api.events.get` | `read` | Returns information about a single event. |
| `events.list` | `namely.api.events.list` | `read` | Returns all events, paginated. Linked to the event is an array of any profiles that commented on the event. Only events associated with the profiles of active employees are eligible to appear. |
| `folders.create` | `namely.api.folders.create` | `write` | To create a folder, a title is required. An array of folders will be returned upon success, similar to folders index endpoint. |
| `folders.delete` | `namely.api.folders.delete` | `destructive` | You must pass in the folder id to delete a specific folder. |
| `folders.list` | `namely.api.folders.list` | `read` | This endpoint returns a list of folders and their information. |
| `folders.update` | `namely.api.folders.update` | `write` | Updates the name of a folder. |
| `groups.get` | `namely.api.groups.get` | `read` | Get one organizational group and the profiles linked to it. |
| `groups.list` | `namely.api.groups.list` | `read` | Returns an array of all groups. Every group must belong to one and only one group type. Each group type can have zero to many associated groups. Although not present in this endpoint, each group can also have zero to many associated profiles (i.e. people within groups). Office Locations and Departments are groups. |
| `groups.listByType` | `namely.api.groups.listByType` | `read` | Returns an array of all groups associated with the id of the group_type. |
| `groupTypes.get` | `namely.api.groupTypes.get` | `read` | Get one group type and its linked profiles. |
| `groupTypes.list` | `namely.api.groupTypes.list` | `read` | Returns an array of all group types. Although not present in this endpoint, every group must belong to one and only one group type. Each group type can have zero to many associated groups. Each group type can also have zero to many associated profiles (i.e. people within groups that belong to those group types). |
| `jobTiers.create` | `namely.api.jobTiers.create` | `write` | Creates a job tier. |
| `jobTiers.get` | `namely.api.jobTiers.get` | `read` | Returns information about a single job tier. |
| `jobTiers.list` | `namely.api.jobTiers.list` | `read` | Returns an array of all job tiers. Each job tier can have zero to many linked job titles (while each job title must have one and only one linked job tier). |
| `jobTiers.update` | `namely.api.jobTiers.update` | `write` | Rename a job tier. Use the ID returned by jobTiers.list. |
| `jobTitles.create` | `namely.api.jobTitles.create` | `write` | Create a job title with its parent job tier. Use a parent ID from jobTiers.list. |
| `jobTitles.get` | `namely.api.jobTitles.get` | `read` | Get one job title and its linked job tier. |
| `jobTitles.list` | `namely.api.jobTitles.list` | `read` | List job titles and their linked job tiers. A profile can refer to a title by ID or exact title. |
| `jobTitles.update` | `namely.api.jobTitles.update` | `write` | Replace the title and parent job tier for a job title. Supply the current value for either field you want to keep. |
| `notifications.list` | `namely.api.notifications.list` | `read` | List notifications for the token owner, including time off, mentions and other notifications. |
| `notifications.listForProfile` | `namely.api.notifications.listForProfile` | `read` | List notifications for one employee profile. Namely defaults to 30 per page and allows up to 50. |
| `profileFields.create` | `namely.api.profileFields.create` | `write` | Creates a profile field within a profile field section. |
| `profileFields.get` | `namely.api.profileFields.get` | `read` | Returns information about a single Profile Field. |
| `profileFields.list` | `namely.api.profileFields.list` | `read` | List standard and custom profile field definitions available through the API. |
| `profileFields.update` | `namely.api.profileFields.update` | `write` | Updates a profile field within a profile field section. Supports changing the label and the profile field section in which it sits. |
| `profileFieldSections.get` | `namely.api.profileFieldSections.get` | `read` | Returns information about a single Profile Field Section. |
| `profileFieldSections.list` | `namely.api.profileFieldSections.list` | `read` | List profile field sections and the fields linked to them. |
| `profileFieldSections.update` | `namely.api.profileFieldSections.update` | `write` | Updates the name/label of a profile field section. |
| `profiles.create` | `namely.api.profiles.create` | `destructive` | Create an employee profile or a draft onboarding session. Draft onboarding requires the company to have Onboarding enabled. Creating an active profile can affect access, compensation or tax jurisdiction. |
| `profiles.get` | `namely.api.profiles.get` | `read` | Get a single employee profile by ID. |
| `profiles.getCurrent` | `namely.api.profiles.getCurrent` | `read` | Get the employee profile that owns the access token. |
| `profiles.list` | `namely.api.profiles.list` | `read` | List active and inactive employee profiles. Use page and per_page to page through results. Namely returns meta.count and meta.total_count when available. |
| `profiles.update` | `namely.api.profiles.update` | `destructive` | Update the supplied fields of one employee profile. A salary start date must be at least two days after the prior salary start date. Email, address, status and compensation changes can affect access or payroll. |
| `resources.get` | `namely.api.resources.get` | `read` | Specify the id of the resource to get a complete description. Please see "Download Resource" documentation to actually download a specific resource. |
| `resources.listInFolder` | `namely.api.resources.listInFolder` | `read` | This method returns an array of resources, whose format and content will be the same as the show resource endpoint. |
| `resources.listUnfiled` | `namely.api.resources.listUnfiled` | `read` | List company resources outside folders and read the accepted file extensions. |
| `teams.get` | `namely.api.teams.get` | `read` | Get one team by ID and read its linked records. |
| `teams.list` | `namely.api.teams.list` | `read` | Returns an array of all teams as well as linked, a list of team categories. Every team can belong to zero to many team categories. Each team category can have zero to many associated teams. Although not present in this endpoint, each team can also have zero to many associated profiles (i.e. people within teams). |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/namely

## License

Apache-2.0
