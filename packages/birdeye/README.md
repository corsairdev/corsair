# @corsair-dev/birdeye

Manage reviews, listings, surveys, social posts, contacts, tickets and reports across your Birdeye locations.

## Install

```bash
pnpm add @corsair-dev/birdeye
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `aiSearch.getAccuracy` | `birdeye.api.aiSearch.getAccuracy` | `read` | Check how well AI search knows your name, address and phone. |
| `aiSearch.getCitationShare` | `birdeye.api.aiSearch.getCitationShare` | `read` | Get how often each AI search tool names you as a source. |
| `aiSearch.getCitationShareByCompetitor` | `birdeye.api.aiSearch.getCitationShareByCompetitor` | `read` | Compare how often AI search names you and your competitors as sources over time. |
| `aiSearch.getCitationShareOverTime` | `birdeye.api.aiSearch.getCitationShareOverTime` | `read` | Get how often each AI search tool names you as a source over time. |
| `aiSearch.getSentiment` | `birdeye.api.aiSearch.getSentiment` | `read` | Get the strengths and weaknesses AI search sees in your business. |
| `aiSearch.getSetup` | `birdeye.api.aiSearch.getSetup` | `read` | Get the themes and prompts Birdeye checks in AI search, and your quota. |
| `aiSearch.getShareOfVoice` | `birdeye.api.aiSearch.getShareOfVoice` | `read` | Get your share and rank among competitors in AI search over time. |
| `aiSearch.getVisibility` | `birdeye.api.aiSearch.getVisibility` | `read` | Get how visible you are in each AI search tool. |
| `aiSearch.getVisibilityByCompetitor` | `birdeye.api.aiSearch.getVisibilityByCompetitor` | `read` | Compare your visibility in AI search with competitors over time. |
| `aiSearch.getVisibilityOverTime` | `birdeye.api.aiSearch.getVisibilityOverTime` | `read` | Get how visible you are in each AI search tool over time. |
| `aiSearch.listBrands` | `birdeye.api.aiSearch.listBrands` | `read` | List the brand names other AI search reports accept. |
| `aiSearch.listBusinesses` | `birdeye.api.aiSearch.listBusinesses` | `read` | List the businesses AI search recommends for your prompts. |
| `aiSearch.listCitations` | `birdeye.api.aiSearch.listCitations` | `read` | List the pages AI search names as sources in its answers. |
| `aiSearch.listRuns` | `birdeye.api.aiSearch.listRuns` | `read` | List the dates on which AI search was checked. |
| `business.create` | `birdeye.api.business.create` | `destructive` | Create a live business account under a reseller. It is not a test, and calling it twice creates two. |
| `business.get` | `birdeye.api.business.get` | `read` | Get the profile of one business or location, with the features it has. |
| `business.getHierarchy` | `birdeye.api.business.getHierarchy` | `read` | Get a business with its parents and children, with full details of each. business.getTree is much smaller. |
| `business.getTree` | `birdeye.api.business.getTree` | `read` | Get the hierarchy of an account with the ID and long number of every location. Use it to find the IDs other operations need. |
| `business.listChildren` | `birdeye.api.business.listChildren` | `read` | List every business under a reseller or enterprise account. |
| `business.listTimezones` | `birdeye.api.business.listTimezones` | `read` | List the time zones Birdeye accepts. |
| `business.remove` | `birdeye.api.business.remove` | `destructive` | Delete a business account or location. |
| `business.search` | `birdeye.api.business.search` | `read` | Find a business by part of its name or by its number. |
| `business.setHierarchyLevel` | `birdeye.api.business.setHierarchyLevel` | `destructive` | Place a location in the hierarchy. Send the value of every level, because the ones you send replace what is there. |
| `business.setProfileTabs` | `birdeye.api.business.setProfileTabs` | `destructive` | Set the tabs on the public profile of a business, and where each one shows. |
| `business.setStatus` | `birdeye.api.business.setStatus` | `destructive` | Turn a business on or off. An inactive business stops working in Birdeye. |
| `business.update` | `birdeye.api.business.update` | `destructive` | Change the profile of a business, which its public Birdeye page shows. Birdeye doesn't say what happens to fields you leave out, so read it with business.get first and send back everything you want to keep. Fields it can not change are accepted and left out. That includes the description and category, and Birdeye does not say whether those stay. |
| `campaigns.getRequestUrl` | `birdeye.api.campaigns.getRequestUrl` | `write` | Get the short link of a review or survey request for one customer. It sends nothing. |
| `competitors.addBrand` | `birdeye.api.competitors.addBrand` | `destructive` | Start following a competitor. The API can't remove one. |
| `competitors.addLocation` | `birdeye.api.competitors.addLocation` | `destructive` | Add a location to a competitor you follow. The API can't remove one. |
| `competitors.addReviewSource` | `birdeye.api.competitors.addReviewSource` | `destructive` | Add a review page to a competitor location. |
| `competitors.getCategoryScores` | `birdeye.api.competitors.getCategoryScores` | `read` | Compare how customers feel about you and your competitors by category. |
| `competitors.getKeywords` | `birdeye.api.competitors.getKeywords` | `read` | Get the words people use in competitor reviews. |
| `competitors.getRanking` | `birdeye.api.competitors.getRanking` | `read` | Compare your rating and rank with competitors in a period. |
| `competitors.getReviewMetrics` | `birdeye.api.competitors.getReviewMetrics` | `read` | Get the average rating and number of reviews of each competitor location. |
| `competitors.getThemes` | `birdeye.api.competitors.getThemes` | `read` | Get the topics people mention in competitor reviews. |
| `competitors.listBrandReviews` | `birdeye.api.competitors.listBrandReviews` | `read` | List the reviews of one competitor brand by its business ID. |
| `competitors.listBrands` | `birdeye.api.competitors.listBrands` | `read` | List the competitor brands an account follows. |
| `competitors.listByLocation` | `birdeye.api.competitors.listByLocation` | `read` | List the competitors of each location. |
| `competitors.listLocations` | `birdeye.api.competitors.listLocations` | `read` | List the locations of a competitor brand. |
| `competitors.listReviews` | `birdeye.api.competitors.listReviews` | `read` | List competitor reviews by location, brand and date. |
| `contacts.checkIn` | `birdeye.api.contacts.checkIn` | `destructive` | Record a visit of a customer at one location. Birdeye can then send them a review request by text or email. Without smsEnabled, Birdeye records that the customer agreed to texts, so send 0 if they did not. |
| `contacts.getActivity` | `birdeye.api.contacts.getActivity` | `read` | List what happened with a contact: requests, check-ins, reviews and surveys. |
| `contacts.listOptedOut` | `birdeye.api.contacts.listOptedOut` | `read` | List contacts who opted out or were blocked in a period. |
| `contacts.remove` | `birdeye.api.contacts.remove` | `destructive` | Take a contact off some locations, or delete it. businessIds are the locations that lose the contact, and the others keep it. Without businessIds every location loses it, and it is deleted for good. An empty list is refused. |
| `contacts.save` | `birdeye.api.contacts.save` | `write` | Add a contact, or update the one with the same ID, email or phone. For a new one, send businessIds with an email or a phone. To change what they agreed to receive or block them, use contacts.saveWithConsent. The account's automations may message the customer. |
| `contacts.saveWithConsent` | `birdeye.api.contacts.saveWithConsent` | `destructive` | Add or update a contact together with what they agreed to receive by email and text, or block them. Record only what the person agreed to. The account's automations may message the customer. |
| `contacts.setPreferences` | `birdeye.api.contacts.setPreferences` | `destructive` | Change what contacts agreed to receive by email and text. Record only what each person agreed to. |
| `contacts.submitForm` | `birdeye.api.contacts.submitForm` | `destructive` | Send a message to your Birdeye Inbox as if a customer had filled in the contact form. The account can answer the customer automatically. |
| `customFields.create` | `birdeye.api.customFields.create` | `write` | Add a custom field to the business. |
| `customFields.get` | `birdeye.api.customFields.get` | `read` | Get one custom field. Add a location to see its value. |
| `customFields.list` | `birdeye.api.customFields.list` | `read` | List custom fields. Add a location to see its values. |
| `customFields.remove` | `birdeye.api.customFields.remove` | `destructive` | Delete a custom field and its values for good. |
| `customFields.setValue` | `birdeye.api.customFields.setValue` | `write` | Set the value of a custom field on one location. |
| `customFields.update` | `birdeye.api.customFields.update` | `destructive` | Change a custom field. dropDownOptions replaces the whole list, so an option you leave out is removed. |
| `employees.list` | `birdeye.api.employees.list` | `read` | List the active employees of an account. |
| `googleQuestions.answer` | `birdeye.api.googleQuestions.answer` | `destructive` | Publish the answer of the business to a question. Each question takes one. |
| `googleQuestions.create` | `birdeye.api.googleQuestions.create` | `destructive` | Publish a question with its answer on a Google profile. |
| `googleQuestions.list` | `birdeye.api.googleQuestions.list` | `read` | List the questions and answers on the Google profile of a location. |
| `googleQuestions.listAll` | `birdeye.api.googleQuestions.listAll` | `read` | List all questions and answers of an account across locations. |
| `googleQuestions.listUnanswered` | `birdeye.api.googleQuestions.listUnanswered` | `read` | List the questions on a Google profile that nobody from the business answered. |
| `googleQuestions.remove` | `birdeye.api.googleQuestions.remove` | `destructive` | Delete a published question with its answers. Only one the business asked. |
| `googleQuestions.removeAnswer` | `birdeye.api.googleQuestions.removeAnswer` | `destructive` | Delete a published answer. Only one the business gave. |
| `googleQuestions.update` | `birdeye.api.googleQuestions.update` | `destructive` | Change a published question. Only one the business asked. |
| `googleQuestions.updateAnswer` | `birdeye.api.googleQuestions.updateAnswer` | `destructive` | Change a published answer. Only one the business gave. |
| `googleServices.create` | `birdeye.api.googleServices.create` | `destructive` | Add a service to the Google profile of an account. |
| `googleServices.list` | `birdeye.api.googleServices.list` | `read` | List the services on the Google profiles of an account. |
| `googleServices.listMapping` | `birdeye.api.googleServices.listMapping` | `read` | List which services belong to which Google category at a location. |
| `googleServices.remove` | `birdeye.api.googleServices.remove` | `destructive` | Delete services from Google for good, on every location that has them. |
| `googleServices.setMapping` | `birdeye.api.googleServices.setMapping` | `destructive` | Choose which services belong to a Google category at a location. Birdeye doesn't say whether a service you leave out loses the category, so read googleServices.listMapping first and send every service it should keep. The change shows on every location that has the service. |
| `googleServices.update` | `birdeye.api.googleServices.update` | `destructive` | Replace a service on every location that has it. Fields you leave out are cleared, so read it with googleServices.list first and send everything back. The name can't change, so send it as it is. |
| `insights.getExperienceBenchmark` | `birdeye.api.insights.getExperienceBenchmark` | `read` | Compare your experience, sentiment, reputation and listing scores with your industry. |
| `insights.getExperienceByLocation` | `birdeye.api.insights.getExperienceByLocation` | `read` | Get the experience scores of each location and how they changed. |
| `insights.getExperienceOverTime` | `birdeye.api.insights.getExperienceOverTime` | `read` | Get your experience score over time. |
| `insights.getReputationBenchmark` | `birdeye.api.insights.getReputationBenchmark` | `read` | Compare your reputation score with your industry. |
| `insights.getReputationByLocation` | `birdeye.api.insights.getReputationByLocation` | `read` | Get the reputation score, rating and reviews of each location. |
| `insights.getReputationBySource` | `birdeye.api.insights.getReputationBySource` | `read` | Get the reputation score, rating and reviews of each source. |
| `insights.getReputationOverTime` | `birdeye.api.insights.getReputationOverTime` | `read` | Get your reputation score over time. |
| `insights.getSentiment` | `birdeye.api.insights.getSentiment` | `read` | Get the sentiment score and mentions of the whole account. |
| `insights.getSentimentBenchmark` | `birdeye.api.insights.getSentimentBenchmark` | `read` | Compare your sentiment score with your industry. |
| `insights.getSentimentByCategory` | `birdeye.api.insights.getSentimentByCategory` | `read` | Get the sentiment score of each review category. |
| `insights.getSentimentByLocation` | `birdeye.api.insights.getSentimentByLocation` | `read` | Get the sentiment score and mentions of each location. |
| `insights.getSentimentOverTime` | `birdeye.api.insights.getSentimentOverTime` | `read` | Get your sentiment score over time. |
| `insights.rankByExperience` | `birdeye.api.insights.rankByExperience` | `read` | List the locations with the best or worst experience score. |
| `insights.rankByReputation` | `birdeye.api.insights.rankByReputation` | `read` | List the locations with the best or worst reputation score. |
| `insights.rankBySentiment` | `birdeye.api.insights.rankBySentiment` | `read` | List the locations with the best or worst sentiment score. |
| `integrations.addLocation` | `birdeye.api.integrations.addLocation` | `destructive` | Connect a location to an integration and turn it on or off. The other app can then exchange data with that location. |
| `listings.create` | `birdeye.api.listings.create` | `destructive` | Create the listing of a location and publish it on more than 50 directories at once. |
| `listings.deactivate` | `birdeye.api.listings.deactivate` | `destructive` | Stop publishing a location on the listing sites. listings.publish turns it on again. |
| `listings.get` | `birdeye.api.listings.get` | `read` | Get the listing profile of a location: hours, categories, photos, links and each site. |
| `listings.getChart` | `birdeye.api.listings.getChart` | `read` | Get one listing report as dates and values for a chart. |
| `listings.getGoogleKeywords` | `birdeye.api.listings.getGoogleKeywords` | `read` | Get the words people searched for on Google when they found you. |
| `listings.getInsights` | `birdeye.api.listings.getInsights` | `read` | Get searches, map views, calls, website visits and direction requests from Google listings. |
| `listings.getMenus` | `birdeye.api.listings.getMenus` | `read` | Get the menus of your locations. |
| `listings.getStatus` | `birdeye.api.listings.getStatus` | `read` | Get the state of a location on each listing site. |
| `listings.listAppleActionLinks` | `birdeye.api.listings.listAppleActionLinks` | `read` | List the action links Apple Maps accepts. |
| `listings.listAppleAttributes` | `birdeye.api.listings.listAppleAttributes` | `read` | List the attributes Apple Maps accepts. |
| `listings.listCategories` | `birdeye.api.listings.listCategories` | `read` | List the business categories a listing site accepts in a country. |
| `listings.listGoogleAttributes` | `birdeye.api.listings.listGoogleAttributes` | `read` | List the attributes Google accepts for a category. |
| `listings.listHotelAttributes` | `birdeye.api.listings.listHotelAttributes` | `read` | List the hotel attributes set up for a business. |
| `listings.listMoreHoursTypes` | `birdeye.api.listings.listMoreHoursTypes` | `read` | List the extra kinds of opening hours a location can set. |
| `listings.publish` | `birdeye.api.listings.publish` | `destructive` | Publish the saved details of a location again on every directory. |
| `listings.update` | `birdeye.api.listings.update` | `destructive` | Change the listing of a location on every directory. Birdeye doesn't say what happens to fields you leave out, so read it with listings.get first and send back everything you want to keep. Fields it can not change are accepted and left out. |
| `media.add` | `birdeye.api.media.add` | `destructive` | Publish photos or videos on the live profile of a location. |
| `media.list` | `birdeye.api.media.list` | `read` | List the photos and videos on the profile of a location. |
| `media.remove` | `birdeye.api.media.remove` | `destructive` | Delete photos or videos from a profile for good. |
| `media.setCategory` | `birdeye.api.media.setCategory` | `destructive` | Change the category of a photo or video on a live profile. COVER and PROFILE change what people see first. |
| `products.addToListing` | `birdeye.api.products.addToListing` | `destructive` | Publish products on Google for the business. |
| `products.connectMerchant` | `birdeye.api.products.connectMerchant` | `destructive` | Connect a Google Merchant Center account to the business. |
| `products.create` | `birdeye.api.products.create` | `destructive` | Publish a Google Merchant product. Google shows it on the locations you name. |
| `products.createDraft` | `birdeye.api.products.createDraft` | `write` | Save a Google Merchant product as a draft. It is not published. |
| `products.get` | `birdeye.api.products.get` | `read` | Get one Google Merchant product. |
| `products.list` | `birdeye.api.products.list` | `read` | List Google Merchant products by title, status or location. |
| `products.remove` | `birdeye.api.products.remove` | `destructive` | Delete products from Birdeye and Google Merchant for good, at every location. |
| `products.removeFromListing` | `birdeye.api.products.removeFromListing` | `destructive` | Take products off Google without deleting them. |
| `products.update` | `birdeye.api.products.update` | `destructive` | Replace a Google Merchant product, live or draft. Read it with products.get first and send back everything you want to keep, plus businessNumbers, which the read leaves out. |
| `profileCards.create` | `birdeye.api.profileCards.create` | `destructive` | Add a custom card to the public profile of a location. |
| `profileCards.list` | `birdeye.api.profileCards.list` | `read` | List the custom cards on the public profile of a location. |
| `profileCards.remove` | `birdeye.api.profileCards.remove` | `destructive` | Delete a custom card from a public profile for good. |
| `profileCards.update` | `birdeye.api.profileCards.update` | `destructive` | Replace a custom card on a public profile. Send every field you want to keep. |
| `reports.getActiveConversations` | `birdeye.api.reports.getActiveConversations` | `read` | Get how many Inbox conversations were active over time. |
| `reports.getAudienceGrowth` | `birdeye.api.reports.getAudienceGrowth` | `read` | Get how your followers grew on each social channel. |
| `reports.getCategoriesByLocation` | `birdeye.api.reports.getCategoriesByLocation` | `read` | Get how customers feel about each category, by location. |
| `reports.getCountByEmployee` | `birdeye.api.reports.getCountByEmployee` | `read` | Get how many reviews of each star rating mention each employee. |
| `reports.getCountByRating` | `birdeye.api.reports.getCountByRating` | `read` | Get how many reviews had each star rating. |
| `reports.getDashboard` | `birdeye.api.reports.getDashboard` | `read` | Get the overview of a business: reviews, rating, sentiment and the last 30 days. |
| `reports.getListingCompleteness` | `birdeye.api.reports.getListingCompleteness` | `read` | Get how complete your profile is on each listing site. |
| `reports.getNpsByLocation` | `birdeye.api.reports.getNpsByLocation` | `read` | Get the Net Promoter Score worked out from reviews for each location. It is not the score from surveys. |
| `reports.getNpsOverTime` | `birdeye.api.reports.getNpsOverTime` | `read` | Get the Net Promoter Score worked out from reviews over time. It is not the score from surveys. |
| `reports.getProfileViews` | `birdeye.api.reports.getProfileViews` | `read` | Get how often the public Birdeye profiles of your locations were seen. |
| `reports.getQrScans` | `birdeye.api.reports.getQrScans` | `read` | Get how often your review QR codes were scanned over time. |
| `reports.getRatingByLocation` | `birdeye.api.reports.getRatingByLocation` | `read` | Get the number of reviews and the average rating of each location. |
| `reports.getRatingOverTime` | `birdeye.api.reports.getRatingOverTime` | `read` | Get the number of reviews and the average rating over time. |
| `reports.getRequestConversion` | `birdeye.api.reports.getRequestConversion` | `read` | Get how many review requests by email and text were opened, clicked and turned into reviews. |
| `reports.getResponseRateByLocation` | `birdeye.api.reports.getResponseRateByLocation` | `read` | Get the share of reviews each location replied to. |
| `reports.getResponseRateOverTime` | `birdeye.api.reports.getResponseRateOverTime` | `read` | Get the share of reviews you replied to over time. |
| `reports.getResponseTimeByLocation` | `birdeye.api.reports.getResponseTimeByLocation` | `read` | Get how fast each location replies to reviews. |
| `reports.getResponseTimeOverTime` | `birdeye.api.reports.getResponseTimeOverTime` | `read` | Get how fast you reply to reviews over time. |
| `reports.getReviewsBySource` | `birdeye.api.reports.getReviewsBySource` | `read` | Get the number of reviews and the average rating of each source. |
| `reports.getUsage` | `birdeye.api.reports.getUsage` | `read` | Get how many review requests were sent, opened and clicked. |
| `reports.getVisitors` | `birdeye.api.reports.getVisitors` | `read` | Get the visitors of your profiles by where they came from. |
| `reviews.getSummary` | `birdeye.api.reviews.getSummary` | `read` | Get the number of reviews and the average rating for each source. |
| `reviews.list` | `birdeye.api.reviews.list` | `read` | List reviews with their rating, text, reviewer, source and reply. Without statuses you get published reviews only. Add parked for the others. |
| `reviews.listArchived` | `birdeye.api.reviews.listArchived` | `read` | List reviews that were archived because their source removed them. |
| `reviews.listResponses` | `birdeye.api.reviews.listResponses` | `read` | List only the replies to reviews: review ID, text and date. Without statuses you get published reviews only. Add parked for the others. |
| `reviews.reply` | `birdeye.api.reviews.reply` | `destructive` | Reply to a review. The reply is public, except on sources such as Facebook that take a private one. |
| `reviewSources.add` | `birdeye.api.reviewSources.add` | `write` | Add a review page to a location, so Birdeye starts collecting its reviews. |
| `reviewSources.list` | `birdeye.api.reviewSources.list` | `read` | List the review pages Birdeye watches for a location. |
| `reviewSources.listAliases` | `birdeye.api.reviewSources.listAliases` | `read` | List the short names of the review sources of a location, such as google. |
| `reviewSources.remove` | `birdeye.api.reviewSources.remove` | `destructive` | Stop collecting reviews from a page and remove it from the location. |
| `reviewSources.setDefaults` | `birdeye.api.reviewSources.setDefaults` | `destructive` | Overwrite the review sources in the default request templates of businesses under a reseller with Google and Facebook. |
| `reviewTags.assign` | `birdeye.api.reviewTags.assign` | `write` | Put a tag on reviews, chosen by ID or by a filter. A filter can match many reviews, so check it with reviews.list first. The tag has to exist. |
| `reviewTags.create` | `birdeye.api.reviewTags.create` | `write` | Add review tags that every location can use. |
| `reviewTags.list` | `birdeye.api.reviewTags.list` | `read` | List the review tags of the account. |
| `reviewTags.remove` | `birdeye.api.reviewTags.remove` | `destructive` | Delete a review tag. It disappears from every review that has it. |
| `reviewTags.unassign` | `birdeye.api.reviewTags.unassign` | `destructive` | Take a tag off reviews, chosen by ID or by a filter. A filter can match many reviews, so check it with reviews.list first. |
| `reviewTags.unassignAll` | `birdeye.api.reviewTags.unassignAll` | `destructive` | Take tags off every review of the account. |
| `social.createPost` | `birdeye.api.social.createPost` | `destructive` | Publish a post on a connected channel, or schedule it. Without scheduleTimestamp it goes live after about 5 minutes. The reply can have the trackingId that the other post operations need. If it has none, look in Birdeye before you post again. |
| `social.getMediaUpload` | `birdeye.api.social.getMediaUpload` | `read` | Check a media upload. Repeat until pending_count is 0. |
| `social.getPerformance` | `birdeye.api.social.getPerformance` | `read` | Get reach, engagement and other results of each social channel in a period. |
| `social.getPost` | `birdeye.api.social.getPost` | `read` | Get the status of a post at each location by its tracking ID. |
| `social.removePost` | `birdeye.api.social.removePost` | `destructive` | Delete a post that this API created, scheduled or live. A live one can only be deleted on Facebook, Google and LinkedIn. |
| `social.updatePublishedPost` | `birdeye.api.social.updatePublishedPost` | `destructive` | Change the text of a live post that this API created. Facebook, Google and LinkedIn only. |
| `social.updateScheduledPost` | `birdeye.api.social.updateScheduledPost` | `destructive` | Change a scheduled post that this API created. Locations you add get the post too, and it is taken off the schedule at locations you leave out. |
| `social.uploadMedia` | `birdeye.api.social.uploadMedia` | `write` | Copy 1 to 50 images or videos from public links into the media library. It returns a batch ID for social.getMediaUpload. |
| `subscriptions.create` | `birdeye.api.subscriptions.create` | `destructive` | Send one kind of event to an address. The event can hold customer details. Birdeye does not sign it, so add a secret header to tell its calls apart. It can send the same event more than once, with the same eventId. |
| `subscriptions.list` | `birdeye.api.subscriptions.list` | `read` | List where Birdeye sends events. Header values and passwords are hidden. |
| `subscriptions.remove` | `birdeye.api.subscriptions.remove` | `destructive` | Stop sending events to an address. |
| `surveys.create` | `birdeye.api.surveys.create` | `write` | Create a survey with its pages and questions. It sends nothing. |
| `surveys.get` | `birdeye.api.surveys.get` | `read` | Get one survey with its pages, questions and choices. |
| `surveys.getUsageByChannel` | `birdeye.api.surveys.getUsageByChannel` | `read` | Get how many survey requests were sent, opened, clicked and completed, by email and text. |
| `surveys.getUsageByLocation` | `birdeye.api.surveys.getUsageByLocation` | `read` | Get how many survey requests each location sent and its response rate. |
| `surveys.list` | `birdeye.api.surveys.list` | `read` | List the surveys of a business. |
| `surveys.listResponses` | `birdeye.api.surveys.listResponses` | `read` | List the answers people gave to a survey. For more than a few thousand, set deepPagination to true. |
| `surveys.submitResponse` | `birdeye.api.surveys.submitResponse` | `destructive` | Submit an answer to a survey. It counts in your results and can't be taken back. |
| `surveys.updateAppearance` | `birdeye.api.surveys.updateAppearance` | `write` | Change the title, logo, progress bar and colors of a survey. For its emails and who can open it, use surveys.updateSettings. |
| `surveys.updateSettings` | `birdeye.api.surveys.updateSettings` | `destructive` | Change the emails, the look and the access of a survey. enableThankyouEmail sends an email to each person who answers, and accessControl decides who in Birdeye can open or edit it. |
| `tickets.addComment` | `birdeye.api.tickets.addComment` | `write` | Add a comment to a ticket, in the name of a Birdeye user. |
| `tickets.create` | `birdeye.api.tickets.create` | `write` | Open a ticket for a location: on its own, about a review, or about a survey response. The account's automations may message the customer. |
| `tickets.list` | `birdeye.api.tickets.list` | `read` | List tickets by status, assignee, source, type or date. |
| `tickets.update` | `birdeye.api.tickets.update` | `write` | Change the status or the assignee of one or more tickets. The account's automations may message the customer. |
| `users.create` | `birdeye.api.users.create` | `destructive` | Give someone access to the business. They get an invitation by email unless sendInvite is false. userRole owner can do everything. |
| `users.get` | `birdeye.api.users.get` | `read` | Get one Birdeye user by email, with their role and locations. |
| `users.remove` | `birdeye.api.users.remove` | `destructive` | Take away a user's access to a business. |
| `users.sendPasswordReset` | `birdeye.api.users.sendPasswordReset` | `destructive` | Email a user a link to reset their password. |
| `users.update` | `birdeye.api.users.update` | `destructive` | Change what a user can reach, their role and their alerts. locationsNumberAccess replaces the whole list. Birdeye takes an empty list as every location, so this refuses one: set entUser to true for that. |

## Auth

Copy your API key from the Birdeye dashboard, or ask Birdeye support for one. The business number is the long number of your account, usually 15 digits. Birdeye support can tell you both.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/birdeye

## License

Apache-2.0
