# @corsair-dev/ninety

Run a company on EOS in Ninety: Rocks and milestones, To-Dos, Issues, Scorecard KPIs and scores, Headlines, meetings, the Vision, the Org Chart, teams and people.

## Install

```bash
pnpm add @corsair-dev/ninety
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `headlines.create` | `ninety.api.headlines.create` | `destructive` | Post a Headline to a team, or with isCascadedMessage a Cascading Message. The team sees it at once, its followers are notified, and it comes up in the next meeting. There is no call that takes it back: in Ninety it can be deleted. |
| `headlines.list` | `ninety.api.headlines.list` | `read` | List the Headlines of one team. Discussed and archived ones, and Cascading Messages, come only when you ask for them. |
| `headlines.listCompany` | `ninety.api.headlines.listCompany` | `read` | List the Headlines of all teams. Owners and Admins only. |
| `issues.addComment` | `ninety.api.issues.addComment` | `destructive` | Comment on an Issue. It is posted under your name and notifies everyone who follows the item. Nobody can edit or delete it afterwards, so agree the words first. |
| `issues.create` | `ninety.api.issues.create` | `write` | Add an Issue to a team. It is yours unless userId names somebody else. |
| `issues.delete` | `ninety.api.issues.delete` | `destructive` | Delete an Issue. The API reference calls this permanent. The help center says it stays in the Trash of the team for 90 days. To close an Issue, set completed with issues.update. |
| `issues.get` | `ninety.api.issues.get` | `read` | Get one Issue with its comments. |
| `issues.link` | `ninety.api.issues.link` | `write` | Link an Issue to a To-Do, Rock or milestone. A link that is there already is refused. |
| `issues.list` | `ninety.api.issues.list` | `read` | List Issues, or find them by team, kind or text. pageIndex counts from 0. |
| `issues.listCompany` | `ninety.api.issues.listCompany` | `read` | List the open Issues of the whole company. Owners and Admins only. |
| `issues.listPriorities` | `ninety.api.issues.listPriorities` | `read` | Get the names the company uses for the priorities of Issues. null means that it uses the numbers 1 to 5. |
| `issues.moveToTeam` | `ninety.api.issues.moveToTeam` | `destructive` | Move an Issue to another team. That team then sees it, and people who are only in the old one may not see it any more. |
| `issues.unlink` | `ninety.api.issues.unlink` | `write` | Remove the link between an Issue and another item. Both items stay. |
| `issues.update` | `ninety.api.issues.update` | `write` | Change or solve an Issue. What you leave out stays. completed marks it as solved. issues.moveToTeam moves it. |
| `kpis.list` | `ninety.api.kpis.list` | `read` | List KPIs with goal, owner and period, or find them by team, owner or text. Scores are not in it. |
| `kpis.listCompany` | `ninety.api.kpis.listCompany` | `read` | List the active KPIs of the whole company with their scores of up to 366 days, confidential ones too. Owners and Admins only. |
| `kpis.listGroups` | `ninety.api.kpis.listGroups` | `read` | List the KPI groups of all Scorecards with the ids of their KPIs. Owners and Admins only. |
| `meetings.get` | `ninety.api.meetings.get` | `read` | Get one past meeting with its notes and the Issues, To-Dos, Rocks and Headlines it worked on. |
| `meetings.getNext` | `ninety.api.meetings.getNext` | `read` | Get the next meeting of a team with its agenda and attendees. "No such record" means that nothing is planned for about a month. |
| `meetings.list` | `ninety.api.meetings.list` | `read` | List the past meetings of a team, one kind at a time, the newest first, with ratings and length. Left out, the kind is the Weekly Meeting (level10). |
| `meetings.listCompany` | `ninety.api.meetings.listCompany` | `read` | List the past meetings of all teams, one kind at a time. Owners and Admins only. |
| `milestones.create` | `ninety.api.milestones.create` | `write` | Add a milestone to a Rock. It is yours. |
| `milestones.get` | `ninety.api.milestones.get` | `read` | Get one milestone. |
| `milestones.listCompany` | `ninety.api.milestones.listCompany` | `read` | List the milestones of the whole company. Owners and Admins only. |
| `milestones.update` | `ninety.api.milestones.update` | `write` | Change or complete a milestone. What you leave out stays. followers replaces the list of people who are told about it, and an empty list removes them all: read milestones.get first and send everybody who stays. There is no call that deletes a milestone. |
| `orgChart.get` | `ninety.api.orgChart.get` | `read` | Read the Org Chart (Accountability Chart) of the company: every seat, what it is accountable for and who holds it. |
| `orgChart.listHolders` | `ninety.api.orgChart.listHolders` | `read` | List who holds which seat on all charts. A seat that is missing here is vacant. Owners and Admins only. |
| `orgChart.listSeats` | `ninety.api.orgChart.listSeats` | `read` | List the seats of all charts, personal and shared ones too, without their holders. Owners and Admins only. |
| `reviews.listCompany` | `ninety.api.reviews.listCompany` | `read` | List the Quarterly or Annual Reviews of the company: who reviews whom, when they are due and how far they are. What people wrote is never in it. Owners and Admins only. The plan has to include Quarterly Reviews. |
| `rocks.create` | `ninety.api.rocks.create` | `write` | Add a Rock to a team. It is yours: rocks.update can hand it to somebody else afterwards. additionalTeamIds lets those teams see it too. |
| `rocks.delete` | `ninety.api.rocks.delete` | `destructive` | Delete a Rock with its milestones. It can be restored from the Trash in Ninety, but without the links to other items. To keep it, set archived with rocks.update. |
| `rocks.get` | `ninety.api.rocks.get` | `read` | Get one Rock. |
| `rocks.link` | `ninety.api.rocks.link` | `write` | Link a Rock to a To-Do, Issue or milestone. A link that is there already is refused. |
| `rocks.list` | `ninety.api.rocks.list` | `read` | List Rocks with the total, or find them by team, owner, status, level or text. pageIndex counts from 0. You get 10 unless you ask for more. |
| `rocks.listCompany` | `ninety.api.rocks.listCompany` | `read` | List the Rocks of the whole company. Owners and Admins only. |
| `rocks.listMilestones` | `ninety.api.rocks.listMilestones` | `read` | List the milestones of one Rock. |
| `rocks.moveToTeam` | `ninety.api.rocks.moveToTeam` | `destructive` | Make another team the owner of a Rock. That team then sees it, and people of the old one may not see it any more. rocks.setTeams adds other teams without moving it. |
| `rocks.setTeams` | `ninety.api.rocks.setTeams` | `destructive` | Set which other teams can see a Rock. The list replaces the one there, so read rocks.get first. An empty list leaves only its own team. |
| `rocks.unlink` | `ninety.api.rocks.unlink` | `write` | Remove the link between a Rock and another item. Both items stay. |
| `rocks.update` | `ninety.api.rocks.update` | `write` | Change, complete or archive a Rock. What you leave out stays. The status DONE completes it. Another userId hands it to that person, who can get a notification. |
| `scores.create` | `ninety.api.scores.create` | `write` | Enter the score of a KPI for a period that has none. Give a day in the middle of the period: one at its edge can land in the period beside it. Ninety would overwrite a score that is there, so the plugin looks first and refuses. A score that somebody else enters in the same moment can still be lost. To replace one use scores.update. A calculated KPI takes no score. |
| `scores.delete` | `ninety.api.scores.delete` | `destructive` | Delete the score of a KPI for one period, for good. Take periodStartDate from scores.get: another day can delete the score of the period beside it. |
| `scores.deleteNote` | `ninety.api.scores.deleteNote` | `destructive` | Delete the note of a KPI for one period, for good. The score stays. Take periodStartDate from scores.get: another day can delete the note of the period beside it. |
| `scores.enterMany` | `ninety.api.scores.enterMany` | `destructive` | Enter up to 100 scores in one call. Each one replaces the score and note there are for its period, and the earlier values are not kept. Take each periodStartDate from scores.get, because a day at the edge of a period can land in the one beside it. They succeed or fail one by one: read summary.failed and the error of each result, and send only the failed ones again. |
| `scores.get` | `ninety.api.scores.get` | `read` | Get the score of one KPI for the period with date in it. value null means that nobody entered one yet. |
| `scores.getScorecard` | `ninety.api.scores.getScorecard` | `read` | Read the Scorecard of a team: its KPIs with their scores for the last 13 periods, or for the one with date in it. Match the label of a period, not its dates. |
| `scores.update` | `ninety.api.scores.update` | `destructive` | Replace the score, note or goal of a KPI for one period. The earlier value is not kept, so read scores.get first, and give the periodStartDate from there: another day can land in the period beside it. What you leave out stays, and null clears it. The goal counts for this period only. |
| `teams.getVision` | `ninety.api.teams.getVision` | `read` | Read the Vision (V/TO) of a team beside that of the leadership team: Core Values, Core Focus, 1-year and 3-year goals. Parts that were not shared come back empty. |
| `teams.list` | `ninety.api.teams.list` | `read` | List the teams you are on. |
| `teams.listAvailable` | `ninety.api.teams.listAvailable` | `read` | List the teams you can create work for or read, with whether you are a member. |
| `todos.addComment` | `ninety.api.todos.addComment` | `destructive` | Comment on a To-Do. It is posted under your name and notifies everyone who follows the item. Nobody can edit or delete it afterwards, so agree the words first. |
| `todos.assign` | `ninety.api.todos.assign` | `destructive` | Hand a To-Do to somebody else, who can get a notification. A private one can then be read by that person, and no longer by you, so you cannot look at it to check: ask them when the answer is unclear. |
| `todos.create` | `ninety.api.todos.create` | `write` | Add a To-Do. Without teamId it is private to its owner. It is yours unless userId names somebody else, and that person can get a notification. |
| `todos.delete` | `ninety.api.todos.delete` | `destructive` | Delete a To-Do. A private one is gone for good. One on a team stays in the Trash for 90 days, by the help center. It no longer counts in the completion rate. To keep it, set archived with todos.update. |
| `todos.get` | `ninety.api.todos.get` | `read` | Get one To-Do with its comments. |
| `todos.link` | `ninety.api.todos.link` | `write` | Link a To-Do to a Rock, Issue or milestone. A link that is there already is refused. |
| `todos.list` | `ninety.api.todos.list` | `read` | List To-Dos with the total. Without teamId and userIds you get your own, and only those on a team: isPersonal true gives your private ones. page counts from 1. Give sort when you read more than one page. |
| `todos.listCompany` | `ninety.api.todos.listCompany` | `read` | List the To-Dos of the whole company, without private ones. Owners and Admins only. |
| `todos.moveToTeam` | `ninety.api.todos.moveToTeam` | `destructive` | Move a To-Do to a team. Everyone in that team then sees it, also when it was private to its owner before. |
| `todos.unlink` | `ninety.api.todos.unlink` | `write` | Remove the link between a To-Do and another item. Both items stay. |
| `todos.update` | `ninety.api.todos.update` | `write` | Change, complete or archive a To-Do. What you leave out stays. todos.assign hands it to somebody else, and todos.moveToTeam puts it on a team. |
| `users.get` | `ninety.api.users.get` | `read` | Get one person. |
| `users.list` | `ninety.api.users.list` | `read` | List the people of the company with role and teams, or look one up by email. |
| `users.listForTeam` | `ninety.api.users.listForTeam` | `read` | List the people of one team. |

## Auth

In Ninety, click your name, then User Settings, Developer Settings and Generate New Token. Copy the token at once, as it is shown only then. It needs the Thrive or Legacy plan and any role but Observer. It works as you, in one company, and stops working after the time you chose, 90 days if you left that alone.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/ninety

## License

Apache-2.0
