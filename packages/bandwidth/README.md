# @corsair-dev/bandwidth

Bandwidth plugin for Corsair: calls, texts, phone numbers, porting, campaigns and call reports.

## Install

```bash
pnpm add @corsair-dev/bandwidth
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `account.countSeats` | `bandwidth.api.account.countSeats` | `read` | Count the seats for unified communications. |
| `account.get` | `bandwidth.api.account.get` | `read` | Read the account: company, contact, status and what it can do. |
| `account.getCallQueue` | `bandwidth.api.account.getCallQueue` | `read` | Read how many calls wait in the queue and how many fit. |
| `activation.check` | `bandwidth.api.activation.check` | `read` | See whether calls, texts and emergency calls work on numbers, and what is missing. |
| `activation.createOrder` | `bandwidth.api.activation.createOrder` | `destructive` | Switch calls, texts or emergency calls on or off for numbers. DEACTIVATE stops them, 911 too. This only places the order. Read activation.getOrder before you say that it worked. |
| `activation.getOrder` | `bandwidth.api.activation.getOrder` | `read` | Read an order that switched service on or off. |
| `activation.listOrders` | `bandwidth.api.activation.listOrders` | `read` | List the orders that switched service on or off. |
| `applications.create` | `bandwidth.api.applications.create` | `write` | Create an application for calls (Voice-V2) or texts (Messaging-V2). It does nothing before a location uses it. |
| `applications.delete` | `bandwidth.api.applications.delete` | `destructive` | Delete an application. No location may use it any more. It cannot be undone. |
| `applications.get` | `bandwidth.api.applications.get` | `read` | Read one application. The addresses show their host only. |
| `applications.list` | `bandwidth.api.applications.list` | `read` | List the voice and messaging applications. An application says which address on your server gets calls or texts. The addresses show their host only. |
| `applications.listLocations` | `bandwidth.api.applications.listLocations` | `read` | List the locations that use an application. |
| `applications.update` | `bandwidth.api.applications.update` | `destructive` | Change an application. Fields you leave out stay. A new address sends all calls or texts of its numbers there at once. When a login is saved for the old address, the new one most likely gets it: check that in the Bandwidth app. |
| `assignments.create` | `bandwidth.api.assignments.create` | `destructive` | Mark numbers as given to a customer, or as free again. Regulators ask for this in some countries. PARTIAL means that some failed, and errors says which. This only places the order. Read assignments.get before you say that it worked. |
| `assignments.get` | `bandwidth.api.assignments.get` | `read` | Read an order that marked numbers. |
| `assignments.list` | `bandwidth.api.assignments.list` | `read` | List the orders that marked numbers as given to a customer. |
| `availableNumbers.listExchanges` | `bandwidth.api.availableNumbers.listExchanges` | `read` | List the area codes and exchanges that have free numbers. |
| `availableNumbers.search` | `bandwidth.api.availableNumbers.search` | `read` | Find numbers you can order, by area code, city, state, ZIP or a word in the digits. Use one kind of place at a time. |
| `brands.get` | `bandwidth.api.brands.get` | `read` | Read one brand and whether its identity is confirmed. |
| `brands.list` | `bandwidth.api.brands.list` | `read` | List the brands: the companies behind the campaigns. |
| `brands.listVettings` | `bandwidth.api.brands.listVettings` | `read` | List the checks of a brand and their scores. |
| `calls.create` | `bandwidth.api.calls.create` | `destructive` | Call a phone number. The phone of a real person rings. When they answer, Bandwidth asks answerUrl on your server for BXML that says what to do. Automated calls need consent in many countries. A call lasts up to 24 hours unless your server ends it, and each minute is charged. Emergency numbers are not taken. |
| `calls.get` | `bandwidth.api.calls.get` | `read` | Read the state of one call. It can lag a few seconds behind. |
| `calls.list` | `bandwidth.api.calls.list` | `read` | List calls by number or time. next_page_token leads to the next page. |
| `calls.runBxml` | `bandwidth.api.calls.runBxml` | `destructive` | Replace what a running call does with a BXML document, such as a sentence to speak, a transfer or a hang-up. A transfer or a forward calls another phone. Bandwidth charges for it. Recording a call or streaming it to another address needs the consent of everybody on it in many places. |
| `calls.update` | `bandwidth.api.calls.update` | `destructive` | Hang up a call with state completed, or send it to new BXML at redirectUrl. The person on the phone notices it at once. |
| `campaigns.deactivate` | `bandwidth.api.campaigns.deactivate` | `destructive` | End a campaign for good. Texts from its numbers to US phones are blocked, and a new one costs fees and a review. It cannot be undone. |
| `campaigns.get` | `bandwidth.api.campaigns.get` | `read` | Read one campaign with its sample texts and how carriers see it. |
| `campaigns.getHistory` | `bandwidth.api.campaigns.getHistory` | `read` | List what happened to a campaign. |
| `campaigns.getNumber` | `bandwidth.api.campaigns.getNumber` | `read` | Read the campaign and status of a number for US texting. |
| `campaigns.getNumberHistory` | `bandwidth.api.campaigns.getNumberHistory` | `read` | List what happened to a number for US texting. |
| `campaigns.list` | `bandwidth.api.campaigns.list` | `read` | List the campaigns: what US carriers know about your texts. Texts from numbers without one are blocked. |
| `campaigns.listAllNumbers` | `bandwidth.api.campaigns.listAllNumbers` | `read` | List all numbers that are registered for US texting. |
| `campaigns.listNumbers` | `bandwidth.api.campaigns.listNumbers` | `read` | List the numbers of a campaign. |
| `campaigns.nudge` | `bandwidth.api.campaigns.nudge` | `destructive` | Ask the reviewer to look at a campaign that waits, or that was rejected and changed. |
| `codes.sendByCall` | `bandwidth.api.codes.sendByCall` | `destructive` | Call a person and read out a code, to check that the phone is theirs. codes.verify checks what they give back. Bandwidth charges for it. |
| `codes.sendByText` | `bandwidth.api.codes.sendByText` | `destructive` | Text a person a code, to check that the phone is theirs. codes.verify checks what they give back. Bandwidth charges for it. |
| `codes.verify` | `bandwidth.api.codes.verify` | `write` | Check a code a person gave back. valid false means that it is wrong or too old. Use the same scope as before. |
| `conferences.downloadRecording` | `bandwidth.api.conferences.downloadRecording` | `read` | Download a conference recording as WAV or MP3. |
| `conferences.get` | `bandwidth.api.conferences.get` | `read` | Read one conference with the people in it. |
| `conferences.getMember` | `bandwidth.api.conferences.getMember` | `read` | Read one person in a conference: muted, on hold or coaching. |
| `conferences.getRecording` | `bandwidth.api.conferences.getRecording` | `read` | Read length, format and status of a conference recording. |
| `conferences.list` | `bandwidth.api.conferences.list` | `read` | List conferences by name or time. |
| `conferences.listRecordings` | `bandwidth.api.conferences.listRecordings` | `read` | List the recordings of a conference. |
| `conferences.runBxml` | `bandwidth.api.conferences.runBxml` | `destructive` | Do something in a running conference with a BXML document, such as speak, or start and stop a recording. Everybody in it hears it. Recording a call or streaming it to another address needs the consent of everybody on it in many places. |
| `conferences.update` | `bandwidth.api.conferences.update` | `destructive` | End a conference for everybody with status completed, or send it to new BXML at redirectUrl. |
| `conferences.updateMember` | `bandwidth.api.conferences.updateMember` | `destructive` | Mute somebody in a conference, put them on hold, or change whom they coach. |
| `coverage.getRateCenter` | `bandwidth.api.coverage.getRateCenter` | `read` | Read one rate center with its ZIP codes, cities and free numbers. |
| `coverage.listCities` | `bandwidth.api.coverage.listCities` | `read` | List the cities of a US state or Canadian province that have numbers. |
| `coverage.listCountries` | `bandwidth.api.coverage.listCountries` | `read` | List the countries and cities where Bandwidth has numbers. |
| `coverage.listCoveredRateCenters` | `bandwidth.api.coverage.listCoveredRateCenters` | `read` | List the rate centers Bandwidth covers, by state, city, ZIP or area code. |
| `coverage.listRateCenters` | `bandwidth.api.coverage.listRateCenters` | `read` | List the rate centers of a US state or Canadian province. |
| `disconnects.create` | `bandwidth.api.disconnects.create` | `destructive` | Give numbers back, 100 at most in one call. Calls and texts to them stop, and 911 with them. For 60 days in the US and Canada, and longer elsewhere, your own account can order the same number again with numberOrders.create. After that anybody can. protected FALSE also takes the guard off numbers that are protected against this. This only places the order. Read disconnects.get before you say that it worked. |
| `disconnects.get` | `bandwidth.api.disconnects.get` | `read` | Read an order that gave numbers back. |
| `disconnects.list` | `bandwidth.api.disconnects.list` | `read` | List the orders that gave numbers back. |
| `insights.getAverageDurations` | `bandwidth.api.insights.getAverageDurations` | `read` | Read how long calls last, over time. Without timestamp it covers the last 7 days. |
| `insights.getCall` | `bandwidth.api.insights.getCall` | `read` | Read one call record. |
| `insights.getCallCounts` | `bandwidth.api.insights.getCallCounts` | `read` | Read counts, minutes and rates of calls together, over time. Without timestamp it covers the last 7 days. |
| `insights.getCallsPerSecond` | `bandwidth.api.insights.getCallsPerSecond` | `read` | Read how many calls start each second, over time. Without timestamp it covers the last 7 days. |
| `insights.getCompletedCalls` | `bandwidth.api.insights.getCompletedCalls` | `read` | Count the calls that worked, over time. Without timestamp it covers the last 7 days. |
| `insights.getConcurrentCalls` | `bandwidth.api.insights.getConcurrentCalls` | `read` | Read how many calls run at the same time, over time. Without timestamp it covers the last 7 days. |
| `insights.getConnectionRates` | `bandwidth.api.insights.getConnectionRates` | `read` | Read which share of calls was answered, over time. Without timestamp it covers the last 7 days. |
| `insights.getErrorRates` | `bandwidth.api.insights.getErrorRates` | `read` | Read which share of calls failed, over time. Without timestamp it covers the last 7 days. |
| `insights.getFailedCalls` | `bandwidth.api.insights.getFailedCalls` | `read` | Count the calls that failed, over time. Without timestamp it covers the last 7 days. |
| `insights.getMinutesOfUse` | `bandwidth.api.insights.getMinutesOfUse` | `read` | Count the minutes of calls, over time. Without timestamp it covers the last 7 days. |
| `insights.getNetworkEfficiency` | `bandwidth.api.insights.getNetworkEfficiency` | `read` | Read which share of calls the network delivered, over time. Without timestamp it covers the last 7 days. |
| `insights.getShortCalls` | `bandwidth.api.insights.getShortCalls` | `read` | Count very short calls, a sign of spam, over time. Without timestamp it covers the last 7 days. |
| `insights.listCalls` | `bandwidth.api.insights.listCalls` | `read` | Search the call records of all voice services with result, quality and who hung up. Without times it covers the last 24 hours. |
| `lineOptions.create` | `bandwidth.api.lineOptions.create` | `destructive` | Change options of numbers: texting, US campaign, call forwarding, caller name display or protection. This is how numbers join a campaign. This only places the order. Read lineOptions.get before you say that it worked. |
| `lineOptions.get` | `bandwidth.api.lineOptions.get` | `read` | Read an order that changed options. |
| `lineOptions.getHistory` | `bandwidth.api.lineOptions.getHistory` | `read` | List what happened to an order that changed options. |
| `lineOptions.list` | `bandwidth.api.lineOptions.list` | `read` | List the orders that changed options of numbers. |
| `locations.countNumbers` | `bandwidth.api.locations.countNumbers` | `read` | Count the numbers of a location. |
| `locations.get` | `bandwidth.api.locations.get` | `read` | Read one location with its hosts and routes. |
| `locations.getNumber` | `bandwidth.api.locations.getNumber` | `read` | Read forwarding, caller name and messaging settings of a number. lineOptions.create changes them. |
| `locations.list` | `bandwidth.api.locations.list` | `read` | List the locations of a sub-account, which Bandwidth also calls SIP peers. A location decides where calls go. |
| `locations.listNumbers` | `bandwidth.api.locations.listNumbers` | `read` | List the numbers of a location. |
| `lookups.getBulk` | `bandwidth.api.lookups.getBulk` | `read` | Read the result of lookups.startBulk. |
| `lookups.lookUp` | `bandwidth.api.lookups.lookUp` | `read` | Look up the carrier, the line type and whether a number works, for up to 100 numbers. Bandwidth charges for it. |
| `lookups.startBulk` | `bandwidth.api.lookups.startBulk` | `destructive` | Start a lookup of up to 15,000 numbers, each of which is charged. lookups.getBulk has the result. |
| `media.delete` | `bandwidth.api.media.delete` | `destructive` | Delete a file. Texts that use it lose the picture. It cannot be undone. |
| `media.download` | `bandwidth.api.media.download` | `read` | Download a file of a picture message. |
| `media.list` | `bandwidth.api.media.list` | `read` | List the files for picture messages with their size, up to 1,000. |
| `media.upload` | `bandwidth.api.media.upload` | `destructive` | Upload a file for picture messages. A file with the same name is replaced, and texts can then carry the wrong picture. |
| `messages.list` | `bandwidth.api.messages.list` | `read` | Find texts of the last 14 days by number, time, status or campaign. The text itself is not kept, only who, when and how it went. totalCount is a guess for large results. |
| `messages.send` | `bandwidth.api.messages.send` | `destructive` | Send a text or picture message to one or more people. The answer says that Bandwidth accepted it, not that it arrived: look with messages.list. A text is lost without an error when the application is not linked to the location of the number. Texts to US numbers need a registered campaign and the consent of the person. Each person and each part of about 160 characters is charged, 70 with emoji or accents. An account of Bandwidth Build sends text only, and in its trial only to the number that was verified. |
| `messages.sendMultiChannel` | `bandwidth.api.messages.sendMultiChannel` | `destructive` | Send a message over the first channel that works, in the order of channelList: RBM is RCS, then SMS or MMS. The person needs to have agreed to messages. The answer says that it was accepted, not that it arrived. Not on Bandwidth Build. Bandwidth charges for it. |
| `moves.check` | `bandwidth.api.moves.check` | `read` | Try out a move: it says which numbers could be moved and what is wrong with the others. Nothing is moved. |
| `moves.create` | `bandwidth.api.moves.create` | `destructive` | Move numbers to another sub-account and location. They take the settings of the new place, so calls can go elsewhere. One call takes up to 5,000. With sourceAccountId the numbers leave another account that this credential reaches, and e911ServiceAction DELETE then also removes the emergency address. Try moves.check first. This only places the order. Read moves.get before you say that it worked. |
| `moves.get` | `bandwidth.api.moves.get` | `read` | Read an order that moved numbers. PARTIAL means that some were not moved. |
| `moves.getHistory` | `bandwidth.api.moves.getHistory` | `read` | List what happened to an order that moved numbers. |
| `moves.list` | `bandwidth.api.moves.list` | `read` | List the orders that moved numbers between sub-accounts or locations. |
| `numberOrders.create` | `bandwidth.api.numberOrders.create` | `destructive` | Buy phone numbers, 100 at most in one call. orderType says which: numbers you found before, or any that fit a place. They cost a monthly fee until numbers are given back with disconnects.create. backOrderRequested true goes on buying later, whenever numbers turn up, without asking again. Service is switched on at once unless autoActivate is false. This only places the order. Read numberOrders.get before you say that it worked. |
| `numberOrders.get` | `bandwidth.api.numberOrders.get` | `read` | Read an order: how many numbers came, and which failed and why. |
| `numberOrders.getHistory` | `bandwidth.api.numberOrders.getHistory` | `read` | List what happened to an order. |
| `numberOrders.list` | `bandwidth.api.numberOrders.list` | `read` | List the orders for new numbers. page is the ID of the first order of a page, 1 for the start. |
| `numberOrders.listNumbers` | `bandwidth.api.numberOrders.listNumbers` | `read` | List the numbers an order brought. |
| `numberOrders.update` | `bandwidth.api.numberOrders.update` | `destructive` | Rename an order that waits for numbers, or end the wait with closeOrder true. |
| `phoneNumbers.count` | `bandwidth.api.phoneNumbers.count` | `read` | Count numbers of the account, in total and split by the fields you name. |
| `phoneNumbers.countDisconnected` | `bandwidth.api.phoneNumbers.countDisconnected` | `read` | Count the numbers the account gave back. |
| `phoneNumbers.countInService` | `bandwidth.api.phoneNumbers.countInService` | `read` | Count the numbers in service. |
| `phoneNumbers.get` | `bandwidth.api.phoneNumbers.get` | `read` | Read the status, account and last order of a number. |
| `phoneNumbers.getDetails` | `bandwidth.api.phoneNumbers.getDetails` | `read` | Read everything about a number: features, place, carrier, messaging and emergency settings. |
| `phoneNumbers.getEmergencyAddress` | `bandwidth.api.phoneNumbers.getEmergencyAddress` | `read` | Read the address where help goes when somebody calls 911 from a number. |
| `phoneNumbers.getLata` | `bandwidth.api.phoneNumbers.getLata` | `read` | Read the LATA, the phone region, of a number. |
| `phoneNumbers.getLocalCallingArea` | `bandwidth.api.phoneNumbers.getLocalCallingArea` | `read` | Read which places are a local call from a number. |
| `phoneNumbers.getLocation` | `bandwidth.api.phoneNumbers.getLocation` | `read` | Read the location a number belongs to. |
| `phoneNumbers.getRateCenter` | `bandwidth.api.phoneNumbers.getRateCenter` | `read` | Read the rate center of a number. |
| `phoneNumbers.getSubAccount` | `bandwidth.api.phoneNumbers.getSubAccount` | `read` | Read the sub-account a number belongs to. |
| `phoneNumbers.listDisconnected` | `bandwidth.api.phoneNumbers.listDisconnected` | `read` | List the numbers the account gave back. |
| `phoneNumbers.listInService` | `bandwidth.api.phoneNumbers.listInService` | `read` | List the numbers in service. |
| `phoneNumbers.listMessagingRoutes` | `bandwidth.api.phoneNumbers.listMessagingRoutes` | `read` | List the messaging routes a number can use. |
| `phoneNumbers.search` | `bandwidth.api.phoneNumbers.search` | `read` | Find numbers of the account by status, place, sub-account, location, tag or capability. Pass nextAfterCursor as afterCursor for the next page. This is the best way to list numbers. |
| `portIns.activate` | `bandwidth.api.portIns.activate` | `destructive` | Set when the numbers of an order switch over to Bandwidth. A time in the past does it now. From then on calls come in here. |
| `portIns.cancel` | `bandwidth.api.portIns.cancel` | `destructive` | Cancel an order that brings numbers over. A draft is deleted. Numbers that have moved stay. It cannot be undone. |
| `portIns.checkNumbers` | `bandwidth.api.portIns.checkNumbers` | `read` | Check whether numbers can move to Bandwidth from another carrier, up to 5,000. |
| `portIns.deleteDocument` | `bandwidth.api.portIns.deleteDocument` | `destructive` | Delete a paper from an order. It cannot be undone. |
| `portIns.downloadDocument` | `bandwidth.api.portIns.downloadDocument` | `read` | Download one paper, such as a signed letter. It holds personal data. |
| `portIns.get` | `bandwidth.api.portIns.get` | `read` | Read an order that brings numbers over: status, dates and errors. |
| `portIns.getActivation` | `bandwidth.api.portIns.getActivation` | `read` | See which numbers of an order work at Bandwidth already. |
| `portIns.getDocument` | `bandwidth.api.portIns.getDocument` | `read` | Read the status of one paper. |
| `portIns.getStatistics` | `bandwidth.api.portIns.getStatistics` | `read` | Count the orders that bring numbers over, by status. |
| `portIns.getStatusHistory` | `bandwidth.api.portIns.getStatusHistory` | `read` | List how the status of an order changed. Name the order or its PON. |
| `portIns.list` | `bandwidth.api.portIns.list` | `read` | List the orders that bring numbers over from other carriers. |
| `portIns.listCarriers` | `bandwidth.api.portIns.listCarriers` | `read` | List the carriers numbers can come from. |
| `portIns.listDates` | `bandwidth.api.portIns.listDates` | `read` | List the days on which the numbers of an order can move. |
| `portIns.listDocuments` | `bandwidth.api.portIns.listDocuments` | `read` | List the papers of an order and whether they were accepted. |
| `portIns.listLeadTimes` | `bandwidth.api.portIns.listLeadTimes` | `read` | List how long a move from another carrier takes, by country. |
| `portIns.listNeededDocuments` | `bandwidth.api.portIns.listNeededDocuments` | `read` | List the papers a move needs in a country. |
| `portIns.listNotes` | `bandwidth.api.portIns.listNotes` | `read` | List the notes on an order. |
| `portIns.listNumbers` | `bandwidth.api.portIns.listNumbers` | `read` | List the numbers of an order. |
| `portOuts.get` | `bandwidth.api.portOuts.get` | `read` | Read a request to take numbers away. |
| `portOuts.list` | `bandwidth.api.portOuts.list` | `read` | List the requests of other carriers to take numbers away. |
| `portOuts.listNotes` | `bandwidth.api.portOuts.listNotes` | `read` | List the notes on a request to take numbers away. |
| `recordings.delete` | `bandwidth.api.recordings.delete` | `destructive` | Delete a recording with its details and its transcription. It cannot be undone. |
| `recordings.deleteMedia` | `bandwidth.api.recordings.deleteMedia` | `destructive` | Delete the sound of a recording. Its details stay. It cannot be undone. |
| `recordings.deleteTranscription` | `bandwidth.api.recordings.deleteTranscription` | `destructive` | Delete the text of a recording. It cannot be undone. |
| `recordings.download` | `bandwidth.api.recordings.download` | `read` | Download a recording as WAV or MP3. |
| `recordings.get` | `bandwidth.api.recordings.get` | `read` | Read length, format and status of a recording. |
| `recordings.getTranscription` | `bandwidth.api.recordings.getTranscription` | `read` | Read the text of a recording. |
| `recordings.list` | `bandwidth.api.recordings.list` | `read` | List the recordings of all calls, up to 1,000, by number or time. Bandwidth keeps recordings and transcriptions for 30 days. |
| `recordings.listByCall` | `bandwidth.api.recordings.listByCall` | `read` | List the recordings of one call. |
| `recordings.setState` | `bandwidth.api.recordings.setState` | `destructive` | Pause or resume the recording of a running call. While it is paused nothing is kept. |
| `recordings.transcribe` | `bandwidth.api.recordings.transcribe` | `destructive` | Turn a recording into text. It takes a while, then recordings.getTranscription has it. The recording has to be longer than half a second and shorter than 4 hours. Bandwidth charges for it. |
| `reports.create` | `bandwidth.api.reports.create` | `write` | Make a report as a file. reports.get says when it is ready. Names and filters are in reports.listDefinitions. |
| `reports.createSchedule` | `bandwidth.api.reports.createSchedule` | `write` | Let a report run by itself again and again. It goes on until you turn it off. ownerAccountId is the ID in account.get. |
| `reports.deleteSchedule` | `bandwidth.api.reports.deleteSchedule` | `destructive` | Delete a schedule. Reports it made stay. It cannot be undone. |
| `reports.download` | `bandwidth.api.reports.download` | `read` | Download a report as a ZIP file. |
| `reports.get` | `bandwidth.api.reports.get` | `read` | Read whether a report is ready. |
| `reports.getDefinition` | `bandwidth.api.reports.getDefinition` | `read` | Read what one kind of report needs. |
| `reports.getSchedule` | `bandwidth.api.reports.getSchedule` | `read` | Read one schedule. |
| `reports.list` | `bandwidth.api.reports.list` | `read` | List the reports that were made. |
| `reports.listDefinitions` | `bandwidth.api.reports.listDefinitions` | `read` | List the kinds of report with their filters. |
| `reports.listSchedules` | `bandwidth.api.reports.listSchedules` | `read` | List the reports that run by themselves. |
| `reports.run` | `bandwidth.api.reports.run` | `read` | Run a report and read its rows at once. reports.getDefinition says which criteria it needs. |
| `reports.updateSchedule` | `bandwidth.api.reports.updateSchedule` | `destructive` | Change a schedule. Fields you leave out stay, but filters replaces all saved filters. |
| `reputation.createGroup` | `bandwidth.api.reputation.createGroup` | `write` | Create a group for watched numbers. intent says what the calls are for, and carriers see it. |
| `reputation.deleteGroup` | `bandwidth.api.reputation.deleteGroup` | `destructive` | Delete a group. Its numbers are no longer watched. It cannot be undone. |
| `reputation.getAccount` | `bandwidth.api.reputation.getAccount` | `read` | Read whether the account may have numbers watched for spam labels: status, type and features. reputation.getStats counts the numbers. |
| `reputation.getGroup` | `bandwidth.api.reputation.getGroup` | `read` | Read one group of watched numbers. |
| `reputation.getHistory` | `bandwidth.api.reputation.getHistory` | `read` | Read how carriers showed a number over time. |
| `reputation.getStats` | `bandwidth.api.reputation.getStats` | `read` | Count watched numbers by how carriers show them. |
| `reputation.listGroups` | `bandwidth.api.reputation.listGroups` | `read` | List the groups of watched numbers. |
| `reputation.listNumbers` | `bandwidth.api.reputation.listNumbers` | `read` | List watched numbers and whether carriers show them as spam. FLAGGED ones have a problem. |
| `reputation.setNumbers` | `bandwidth.api.reputation.setNumbers` | `destructive` | Add numbers to a group or take them out. Taken out, they are no longer watched. updatedPhoneNumbers shows which ones worked. Bandwidth charges for it. |
| `reputation.updateGroup` | `bandwidth.api.reputation.updateGroup` | `destructive` | Change the name, description or purpose of a group. Carriers see the purpose. |
| `reservations.create` | `bandwidth.api.reservations.create` | `write` | Hold an available number for 4 hours, so that nobody else orders it. The ID that comes back is for reservations.get, reservations.delete and reservationIds in numberOrders.create. |
| `reservations.delete` | `bandwidth.api.reservations.delete` | `destructive` | Let go of a held number. Somebody else can order it at once. |
| `reservations.get` | `bandwidth.api.reservations.get` | `read` | Read a held number and when the hold ends. |
| `shortCodes.get` | `bandwidth.api.shortCodes.get` | `read` | Read one short code. |
| `shortCodes.getCampaign` | `bandwidth.api.shortCodes.getCampaign` | `read` | Read one campaign of a short code. |
| `shortCodes.getCampaignHistory` | `bandwidth.api.shortCodes.getCampaignHistory` | `read` | List what happened to a campaign of a short code. |
| `shortCodes.getHistory` | `bandwidth.api.shortCodes.getHistory` | `read` | List what happened to a short code. |
| `shortCodes.list` | `bandwidth.api.shortCodes.list` | `read` | List the short codes with their lease and carriers. |
| `shortCodes.listCampaigns` | `bandwidth.api.shortCodes.listCampaigns` | `read` | List the campaigns of short codes. |
| `subAccounts.countNumbers` | `bandwidth.api.subAccounts.countNumbers` | `read` | Count the numbers of a sub-account. |
| `subAccounts.create` | `bandwidth.api.subAccounts.create` | `write` | Create a sub-account to keep numbers and locations apart. |
| `subAccounts.delete` | `bandwidth.api.subAccounts.delete` | `destructive` | Delete a sub-account. It must not have locations any more. It cannot be undone. |
| `subAccounts.get` | `bandwidth.api.subAccounts.get` | `read` | Read one sub-account. |
| `subAccounts.list` | `bandwidth.api.subAccounts.list` | `read` | List the sub-accounts, which Bandwidth also calls sites. |
| `tags.delete` | `bandwidth.api.tags.delete` | `destructive` | Take a tag off all numbers and delete it. It cannot be undone. |
| `tags.list` | `bandwidth.api.tags.list` | `read` | List the tags of phone numbers, with the numbers that have them. |
| `tags.update` | `bandwidth.api.tags.update` | `destructive` | Put a tag on numbers with MOVE, or take it off with REMOVE. MOVE replaces another value they have for the same tag. |
| `tollFree.deleteVerification` | `bandwidth.api.tollFree.deleteVerification` | `destructive` | Delete the request of a toll-free number. Without a verified one its texts are blocked. It cannot be undone. |
| `tollFree.getVerification` | `bandwidth.api.tollFree.getVerification` | `read` | Read whether a toll-free number may send texts, and why not. |
| `tollFree.listUseCases` | `bandwidth.api.tollFree.listUseCases` | `read` | List the uses you can name for a toll-free number. |
| `tollFree.requestVerification` | `bandwidth.api.tollFree.requestVerification` | `destructive` | Ask carriers to let toll-free numbers send texts. The company and contact details go to them, so they have to be true. |
| `tollFree.updateVerification` | `bandwidth.api.tollFree.updateVerification` | `destructive` | Send a refused request again with better details. It replaces the one before, so send all of it. tollFree.getVerification says in resubmitAllowed whether you can. |
| `transcriptions.delete` | `bandwidth.api.transcriptions.delete` | `destructive` | Delete a live transcription. It cannot be undone. |
| `transcriptions.get` | `bandwidth.api.transcriptions.get` | `read` | Read a live transcription. |
| `transcriptions.list` | `bandwidth.api.transcriptions.list` | `read` | List what was transcribed live during a call. |
| `whatsapp.getAccount` | `bandwidth.api.whatsapp.getAccount` | `read` | Read one WhatsApp Business account. |
| `whatsapp.getNumber` | `bandwidth.api.whatsapp.getNumber` | `read` | Read one number on WhatsApp. |
| `whatsapp.getNumberHistory` | `bandwidth.api.whatsapp.getNumberHistory` | `read` | List what happened to a number on WhatsApp. |
| `whatsapp.getPortfolio` | `bandwidth.api.whatsapp.getPortfolio` | `read` | Read one Meta business portfolio. |
| `whatsapp.listAccounts` | `bandwidth.api.whatsapp.listAccounts` | `read` | List the WhatsApp Business accounts. |
| `whatsapp.listNumbers` | `bandwidth.api.whatsapp.listNumbers` | `read` | List the numbers on WhatsApp with quality and limits. |
| `whatsapp.listPortfolios` | `bandwidth.api.whatsapp.listPortfolios` | `read` | List the Meta business portfolios. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/bandwidth

## License

Apache-2.0
