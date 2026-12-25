# @corsair-dev/runsignup

Run races on RunSignup: find races, manage participants, bibs, divisions, corrals, teams, coupons, questions and registration periods, post results, and read donations, fundraisers, volunteers and store purchases.

## Install

```bash
pnpm add @corsair-dev/runsignup
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `clubs.get` | `runsignup.api.clubs.get` | `read` | Get one club, with its membership levels, questions and officers when asked. |
| `clubs.listMembers` | `runsignup.api.clubs.listMembers` | `read` | List the members of a club. |
| `clubs.listMyMemberships` | `runsignup.api.clubs.listMyMemberships` | `read` | List the club memberships of the person who signed in. |
| `clubs.listMyMembershipsIn` | `runsignup.api.clubs.listMyMembershipsIn` | `read` | List the memberships of the person who signed in at one club. |
| `corrals.delete` | `runsignup.api.corrals.delete` | `destructive` | Delete start corrals. |
| `corrals.list` | `runsignup.api.corrals.list` | `read` | List the start corrals of a race year. |
| `corrals.save` | `runsignup.api.corrals.save` | `write` | Add start corrals, or edit them by race_corral_id. Give sort_order for all of them or for none. |
| `countries.list` | `runsignup.api.countries.list` | `read` | List the country and state codes RunSignup takes. |
| `coupons.list` | `runsignup.api.coupons.list` | `read` | List the coupons of a race. |
| `coupons.save` | `runsignup.api.coupons.save` | `destructive` | Add up to 100 coupons, or edit them by coupon_id. People can use them from start_date on. RunSignup does not say what an edit does with fields you leave out, so send the whole coupon. |
| `customResults.delete` | `runsignup.api.customResults.delete` | `destructive` | Delete a custom result page. |
| `customResults.list` | `runsignup.api.customResults.list` | `read` | List the custom result pages of a race. |
| `customResults.save` | `runsignup.api.customResults.save` | `destructive` | Create a custom result page, such as awards. Everyone can see it at once. A page with the same year and id is deleted and replaced, unless metadata.update is true. |
| `divisions.delete` | `runsignup.api.divisions.delete` | `destructive` | Delete divisions of an event. |
| `divisions.list` | `runsignup.api.divisions.list` | `read` | List the divisions of an event, such as age groups, in order of priority. |
| `divisions.listGroupings` | `runsignup.api.divisions.listGroupings` | `read` | List how the divisions of an event are grouped into result columns. |
| `divisions.replaceAssignments` | `runsignup.api.divisions.replaceAssignments` | `destructive` | Set the divisions of participants, by registration id. They replace all divisions a person had, and an empty list removes them. Divisions that select people by themselves cannot be assigned. |
| `divisions.replaceGroupings` | `runsignup.api.divisions.replaceGroupings` | `destructive` | Set how divisions are grouped into result columns. All old groupings are removed. |
| `divisions.save` | `runsignup.api.divisions.save` | `write` | Add divisions to an event, or edit them by race_division_id. Each needs a division_priority. Placements in the results can change with them. |
| `donations.getSummary` | `runsignup.api.donations.getSummary` | `read` | Get the donation goal and total of a race, by charity. |
| `donations.list` | `runsignup.api.donations.list` | `read` | List the donations to a race. |
| `donations.listPeriods` | `runsignup.api.donations.listPeriods` | `read` | List the donation periods of a race. |
| `fundraisers.list` | `runsignup.api.fundraisers.list` | `read` | List the fundraisers of a race. |
| `giveaways.listInventory` | `runsignup.api.giveaways.listInventory` | `read` | List how many of each giveaway option, such as shirt sizes, are left. |
| `giveaways.replace` | `runsignup.api.giveaways.replace` | `destructive` | Set the giveaway of an event with all its options and extra costs. Options you leave out are deleted, and no options at all switches giveaways off. Give giveaway_option_id for the ones that stay. |
| `notifications.getSetting` | `runsignup.api.notifications.getSetting` | `read` | Get whether result notifications are off. |
| `notifications.getSplitSetting` | `runsignup.api.notifications.getSplitSetting` | `read` | Get whether split notifications are off. |
| `notifications.getStats` | `runsignup.api.notifications.getStats` | `read` | Get how many result notifications were sent. |
| `notifications.setSetting` | `runsignup.api.notifications.setSetting` | `destructive` | Switch result notifications on or off. While they are on, runners who signed up get a message when their result comes in. |
| `notifications.setSplitSetting` | `runsignup.api.notifications.setSplitSetting` | `destructive` | Switch split notifications on or off. While they are on, people who follow a runner get a message at each split. |
| `participants.assignBibs` | `runsignup.api.participants.assignBibs` | `write` | Give participants bib and chip numbers, by registration id. |
| `participants.count` | `runsignup.api.participants.count` | `read` | Count the participants of one or more events. |
| `participants.delete` | `runsignup.api.participants.delete` | `destructive` | Delete up to 250 registrations. This cannot be undone. Only imported ones are deleted unless allow_non_imports is T. |
| `participants.findCurrentRegistrations` | `runsignup.api.participants.findCurrentRegistrations` | `read` | Find the registration id people have now, after they moved to another event. |
| `participants.list` | `runsignup.api.participants.list` | `read` | List the participants of an event with their contact details, bib, team and payment. For what is new since last time, use after_registration_id or modified_after_timestamp. |
| `participants.listBibRanges` | `runsignup.api.participants.listBibRanges` | `read` | List the bib ranges of the events of one year. |
| `participants.listBibs` | `runsignup.api.participants.listBibs` | `read` | List the bib and chip numbers of an event. |
| `participants.listCheckins` | `runsignup.api.participants.listCheckins` | `read` | List when participants checked in. |
| `participants.listRemoved` | `runsignup.api.participants.listRemoved` | `read` | List people who were removed from an event, such as refunds and transfers. |
| `participants.save` | `runsignup.api.participants.save` | `destructive` | Add people to an event, or edit them by registration_id. Adding one takes no payment. In user, a field you leave out stays and null clears it. A question answer, membership or add-on can fail for one person while the others are saved, so read the error of each participant in the reply. After an unclear answer look with participants.list first, because a second call without registration_id adds the person again. |
| `participants.switchEvents` | `runsignup.api.participants.switchEvents` | `destructive` | Move participants to another event of the race. Their registration ids change. Bibs and teams are lost unless transfer_bibs and preserve_teams are T. |
| `races.get` | `runsignup.api.races.get` | `read` | Get one race with its events, registration periods and prices. Ask for questions, add-ons, giveaways and waivers with the include fields. |
| `races.getTheme` | `runsignup.api.races.getTheme` | `read` | Get the colors and images of a race page. |
| `races.getUserPurchases` | `runsignup.api.races.getUserPurchases` | `read` | Get what one person bought in the store of a race. |
| `races.list` | `runsignup.api.races.list` | `read` | Find races by name, place, distance, date and kind. Without dates it lists coming races. |
| `races.listStorePurchases` | `runsignup.api.races.listStorePurchases` | `read` | List what was bought in the store of a race. |
| `races.setDescription` | `runsignup.api.races.setDescription` | `write` | Replace the description of a race. Everyone can see it at once. |
| `races.setSafeSync` | `runsignup.api.races.setSafeSync` | `destructive` | Switch safe sync on or off. While it is on, no API call can change the name, address or date of birth of a participant. |
| `races.setUrls` | `runsignup.api.races.setUrls` | `destructive` | Set the website, results and Facebook addresses of a race and its events. An alternate registration address switches off registration on RunSignup for that event. An empty text removes an address. RunSignup does not say what happens to addresses you leave out: check races.get after it. |
| `registration.replaceAgePricing` | `runsignup.api.registration.replaceAgePricing` | `destructive` | Set the prices of an event by age. All age prices are removed and replaced by these. |
| `registration.replacePeriods` | `runsignup.api.registration.replacePeriods` | `destructive` | Set when registration for an event is open and what it costs. All periods are removed and replaced by these. |
| `registration.saveQuestions` | `runsignup.api.registration.saveQuestions` | `destructive` | Set the questions people answer when they register. With append_questions F, every question that is not in the request is deleted. Give question_id for the ones that stay. |
| `results.clear` | `runsignup.api.results.clear` | `destructive` | Delete all results of a result set. This cannot be undone. |
| `results.clearAllExcept` | `runsignup.api.results.clearAllExcept` | `destructive` | Delete all results of a result set but those of the registration ids you give. This cannot be undone. |
| `results.clearFor` | `runsignup.api.results.clearFor` | `destructive` | Delete the results of some people from a result set, by registration id. This cannot be undone. |
| `results.clearPlacements` | `runsignup.api.results.clearPlacements` | `destructive` | Clear the division places of a result set. |
| `results.disablePlacements` | `runsignup.api.results.disablePlacements` | `destructive` | Stop RunSignup from working out the division places of a result set. |
| `results.enablePlacements` | `runsignup.api.results.enablePlacements` | `destructive` | Let RunSignup work out the division places of a result set. |
| `results.getSettings` | `runsignup.api.results.getSettings` | `read` | Get the result settings of a race. |
| `results.getStartTime` | `runsignup.api.results.getStartTime` | `read` | Get the real start time of an event. |
| `results.importCsv` | `runsignup.api.results.importCsv` | `destructive` | Make a new result set from the text of a CSV file. The first line holds the column names, and the _col fields say which column is which, counted from 0. RunSignup can notify runners by text message or email when their result comes in. |
| `results.list` | `runsignup.api.results.list` | `read` | List the results of an event. Give individual_result_set_id, because without it the pages count for each result set separately. Results of events older than a year come only to people who manage the race. |
| `results.listDeleted` | `runsignup.api.results.listDeleted` | `read` | List the ids of deleted results of a result set. |
| `results.recalculatePlacements` | `runsignup.api.results.recalculatePlacements` | `destructive` | Work out the division places of a result set again. |
| `results.save` | `runsignup.api.results.save` | `destructive` | Post results of an event, or edit them by result_id. Match people by registration_id, bib_num or chip_num, or give first_name and last_name. Without individual_result_set_id a new result set can be made. RunSignup can notify runners by text message or email when their result comes in. |
| `results.savePlacements` | `runsignup.api.results.savePlacements` | `destructive` | Set division places by hand. Use results.disablePlacements first, or RunSignup works them out again. |
| `results.saveVirtual` | `runsignup.api.results.saveVirtual` | `destructive` | Post results for a virtual event, by registration id or bib number. |
| `results.setSettings` | `runsignup.api.results.setSettings` | `destructive` | Switch result notifications for a race on or off as a feature. |
| `results.setStartTime` | `runsignup.api.results.setStartTime` | `destructive` | Set the real start time of an event. It overwrites the one before. |
| `resultSets.allowOtherEdits` | `runsignup.api.resultSets.allowOtherEdits` | `destructive` | Let people change the results of a set outside the API again. |
| `resultSets.create` | `runsignup.api.resultSets.create` | `destructive` | Create a result set for an event. With public_results T everyone sees it. Results in it send notifications to runners unless disable_notifications is T. |
| `resultSets.delete` | `runsignup.api.resultSets.delete` | `destructive` | Delete a result set with its results. This cannot be undone. |
| `resultSets.deleteField` | `runsignup.api.resultSets.deleteField` | `destructive` | Delete a custom field of a result set for good. |
| `resultSets.exist` | `runsignup.api.resultSets.exist` | `read` | Check whether events have results. |
| `resultSets.hide` | `runsignup.api.resultSets.hide` | `destructive` | Hide a result set from the public. |
| `resultSets.list` | `runsignup.api.resultSets.list` | `read` | List the result sets of an event. |
| `resultSets.listColumns` | `runsignup.api.resultSets.listColumns` | `read` | List the columns of a result set and which are hidden. |
| `resultSets.listFields` | `runsignup.api.resultSets.listFields` | `read` | List the custom fields of a result set. |
| `resultSets.listSplits` | `runsignup.api.resultSets.listSplits` | `read` | List the splits of a result set. |
| `resultSets.listUpdated` | `runsignup.api.resultSets.listUpdated` | `read` | List public result sets of all races that changed since a time. |
| `resultSets.preventOtherEdits` | `runsignup.api.resultSets.preventOtherEdits` | `write` | Stop people from changing the results of a set outside the API. resultSets.allowOtherEdits undoes it. |
| `resultSets.replaceColumns` | `runsignup.api.resultSets.replaceColumns` | `destructive` | Set the columns of a result set and their order. A column you leave out goes back to its default, so a hidden one can show again. |
| `resultSets.replaceSplits` | `runsignup.api.resultSets.replaceSplits` | `destructive` | Set the splits of a result set. They replace all splits it had. Give split_id for the ones that stay. |
| `resultSets.saveFields` | `runsignup.api.resultSets.saveFields` | `write` | Add custom fields to a result set, or rename them by custom_field_id. Their type cannot change later. |
| `resultSets.show` | `runsignup.api.resultSets.show` | `destructive` | Make a result set public. |
| `resultSets.update` | `runsignup.api.resultSets.update` | `destructive` | Change the name, visibility or settings of a result set. RunSignup does not say what happens to fields you leave out, so send the settings resultSets.list shows, without results, results_headers and the counts. |
| `teams.assignBibs` | `runsignup.api.teams.assignBibs` | `write` | Give teams their bib numbers. |
| `teams.list` | `runsignup.api.teams.list` | `read` | List the teams and groups of an event. |
| `teams.listCorporate` | `runsignup.api.teams.listCorporate` | `read` | List the corporate teams of a race year. |
| `teams.listRemoved` | `runsignup.api.teams.listRemoved` | `read` | List teams that were removed. |
| `teams.listTypes` | `runsignup.api.teams.listTypes` | `read` | List the team types of a race year. |
| `teams.replaceTypes` | `runsignup.api.teams.replaceTypes` | `destructive` | Set the team types of a race year. Types that are not in the request are deleted. Give team_type_id for the ones that stay. |
| `teams.save` | `runsignup.api.teams.save` | `destructive` | Add teams, edit them by team_id, or delete those in deleted_team_ids. Fields you leave out of a team are cleared, so send the whole team. |
| `users.getMe` | `runsignup.api.users.getMe` | `read` | Get the person who signed in, with their address, date of birth and phone number. |
| `users.listMyRaces` | `runsignup.api.users.listMyRaces` | `read` | List the races the person who signed in is registered for. |
| `users.listTimers` | `runsignup.api.users.listTimers` | `read` | List the timer accounts of the person who signed in. |
| `virtualRaces.addActivities` | `runsignup.api.virtualRaces.addActivities` | `destructive` | Log activities for a participant of a virtual event. They count in the results. A second call logs them again. |
| `virtualRaces.deleteActivity` | `runsignup.api.virtualRaces.deleteActivity` | `destructive` | Delete one activity of a participant of a virtual event. |
| `virtualRaces.getSettings` | `runsignup.api.virtualRaces.getSettings` | `read` | Get the result settings of a virtual event. |
| `virtualRaces.listActivities` | `runsignup.api.virtualRaces.listActivities` | `read` | List the activities a participant logged for a virtual event. |
| `virtualRaces.listActivityTypes` | `runsignup.api.virtualRaces.listActivityTypes` | `read` | List the activity types of a virtual event. |
| `volunteers.list` | `runsignup.api.volunteers.list` | `read` | List the volunteers of a race with their tasks. |
| `volunteers.listCheckins` | `runsignup.api.volunteers.listCheckins` | `read` | List when volunteers checked in and out. |
| `volunteers.listQuestions` | `runsignup.api.volunteers.listQuestions` | `read` | List the questions volunteers answer. |
| `volunteers.listRemoved` | `runsignup.api.volunteers.listRemoved` | `read` | List volunteers who were removed. |
| `volunteers.listTasks` | `runsignup.api.volunteers.listTasks` | `read` | List the volunteer tasks of a race. |
| `volunteers.saveCheckins` | `runsignup.api.volunteers.saveCheckins` | `write` | Check up to 250 volunteers in (type 1) or out (type 2). RunSignup sets the time. |
| `volunteers.update` | `runsignup.api.volunteers.update` | `write` | Mark volunteers as checked in or not, by assignment id. |

## Auth

RunSignup is connected with OAuth. Sign in to RunSignup, open https://runsignup.com/Profile/OAuth2/DeveloperGuide and register an app with your redirect address. You get a client ID and a client secret. The plugin acts as the person who signs in, so race operations need a race director, timer or partner account.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/runsignup

## License

Apache-2.0
