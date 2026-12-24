import { z } from 'zod';

const map = z.record(z.string(), z.unknown());
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);

export const sierrainteractiveEndpointInputSchemas = {
	'users.list': z.strictObject({
		name: z.string().optional().describe('Search users by name.'),
		email: z
			.string()
			.optional()
			.describe('Search users by the specified email address.'),
		pondId: id.optional().describe('Search users by the pond they belong to.'),
		userIds: id
			.optional()
			.describe('Search users by comma separated list of unique identifiers.'),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of users to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'leads.find': z.strictObject({
		name: z.string().optional().describe('Search leads by name.'),
		email: z.string().optional().describe('Search leads by email address.'),
		phone: z.string().optional().describe('Search leads by phone number.'),
		leadStatus: z
			.enum([
				'New',
				'Qualify',
				'Active',
				'Prime',
				'Pending',
				'Closed',
				'Archived',
				'Junk',
				'DoNotContact',
				'Watch',
				'Blocked',
				'AllActive',
				'AllExceptDeleted',
			])
			.optional()
			.describe(
				'Search leads by status. Possible values: New, Qualify, Active, Prime, Pending, Closed, Archived, Junk, DoNotContact, Watch, Blocked, AllActive, AllExceptDeleted. AllExceptDeleted currently includes: AllActive, Closed, Archived, Junk, DoNotContact, Watch.',
			),
		agentId: id
			.optional()
			.describe('Search leads by the agent to whom they are assigned.'),
		agentEmail: z
			.string()
			.optional()
			.describe('Search leads by the agent to whom they are assigned.'),
		includeSavedSearches: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include the existing saved searches associated with the lead.',
			),
		includeTags: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include the tags associated with the lead.',
			),
		includeActionPlans: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include not completed (currently in progress or paused) action plans associated with the lead.',
			),
		tags: z
			.array(z.string())
			.optional()
			.describe('Search leads by the specified tags.'),
		anyOfTags: z
			.array(z.string())
			.optional()
			.describe('Search leads by any of the specified tags.'),
		leadSource: z.string().optional().describe('Search leads by source.'),
		anyOfLeadSources: z
			.array(z.string())
			.optional()
			.describe('Search leads by any of the specified sources.'),
		leadCreationDateFrom: z
			.string()
			.optional()
			.describe(
				'Search leads by their registration date ( in mm/dd/yyyy format ).',
			),
		leadUpdateDateFrom: z
			.string()
			.optional()
			.describe(
				'Search leads whose updateDate is greater or equal to specified date and time ( in ISO calendar date or combined date and time (with timezone designator)...',
			),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of leads to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
		noteUpdateDateFrom: z
			.string()
			.optional()
			.describe(
				'Search leads who have notes whose updatedDate is greater or equal to the specified date and time ( in ISO calendar date or combined date and time (with...',
			),
		noteIncludeSystemItems: z
			.boolean()
			.optional()
			.describe(
				'Option to consider system notes to select leads by the noteUpdateDateFrom param.',
			),
		noteFirst: z
			.number()
			.int()
			.optional()
			.describe(
				"The maximum number of lead's notes that will be included in response.",
			),
	}),
	'leads.get': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address or phone number.",
			),
		includeSavedSearches: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include the existing saved searches associated with the lead.',
			),
		includeTags: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include the tags associated with the lead.',
			),
		includeActionPlans: z
			.boolean()
			.optional()
			.describe(
				'When set to true, the response will include not completed (currently in progress or paused) action plans associated with the lead.',
			),
	}),
	'leads.create': z.strictObject({
		body: z.strictObject({
			firstName: z.string().optional().describe("Lead's first name."),
			lastName: z.string().optional().describe("Lead's last name."),
			password: z
				.string()
				.describe("Lead's preferred password for their account."),
			leadStatus: z
				.enum([
					'New',
					'Qualify',
					'Active',
					'Prime',
					'Pending',
					'Closed',
					'Archived',
					'Junk',
					'DoNotContact',
					'Watch',
					'Blocked',
				])
				.optional()
				.describe("Lead's status."),
			email: z.string().describe("Lead's email address."),
			emailStatus: z
				.enum([
					'Unknown',
					'WrongAddress',
					'ReportedAsSpam',
					'TwoWayEmailing',
					'ValidAddress',
					'OptedOut',
				])
				.optional()
				.describe("Lead's email address status."),
			phone: z.string().optional().describe("Lead's phone number."),
			phoneStatus: z
				.enum([
					'Unknown',
					'TalkingToProspect',
					'ValidNumber',
					'DoNotCall',
					'WrongNumber',
				])
				.optional()
				.describe("Lead's phone number status."),
			birthDate: z
				.string()
				.optional()
				.describe(
					"Lead's birth date ( in ISO calendar date extended format ).",
				),
			referralFee: z
				.boolean()
				.optional()
				.describe(
					'Specifies whether agent owes referral fee to account owner for lead.',
				),
			note: z
				.string()
				.optional()
				.describe(
					"Descriptive note about lead which will be added as Note to lead's history.",
				),
			siteId: id
				.optional()
				.describe(
					'For accounts with multiple sites, the ID of the site to which the lead should be assigned.',
				),
			leadType: z
				.number()
				.int()
				.optional()
				.describe(
					"A numerical value denoting the lead's Type. 1 -> Buyer, 2 -> Seller, 3 -> Both.",
				),
			source: z.string().optional().describe("Lead's source."),
			streetAddress: z.string().optional().describe("Lead's street address."),
			city: z.string().optional().describe("Lead's city."),
			state: z
				.string()
				.optional()
				.describe(
					"Lead's state / province from US or Canada (AB, AK, AL, AR, AZ, ..., YT) in form of abbreviation.",
				),
			zip: z.string().optional().describe("Lead's zip / postal code."),
			shortSummary: z.string().optional().describe("Lead's short summary."),
			tags: z
				.array(z.string())
				.optional()
				.describe('One or more Tags to assign to the lead.'),
			partnerLink: z
				.string()
				.optional()
				.describe("URL to identify the lead in the partner's system."),
			assignTo: z
				.strictObject({
					agentSiteId: id.optional(),
					agentUserId: id.optional(),
					agentUserEmail: z.string().optional(),
				})
				.optional()
				.describe('The agent to assign, by any one of these.'),
		}),
	}),
	'leads.update': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		body: z.strictObject({
			firstName: z.string().optional().describe("Lead's first name."),
			lastName: z.string().optional().describe("Lead's last name."),
			leadStatus: z
				.enum([
					'New',
					'Qualify',
					'Active',
					'Prime',
					'Pending',
					'Closed',
					'Archived',
					'Junk',
					'DoNotContact',
					'Watch',
					'Blocked',
				])
				.optional()
				.describe("Lead's status."),
			email: z.string().optional().describe("Lead's email address."),
			emailStatus: z
				.enum([
					'Unknown',
					'WrongAddress',
					'ReportedAsSpam',
					'TwoWayEmailing',
					'ValidAddress',
					'OptedOut',
				])
				.optional()
				.describe("Lead's email address status."),
			phone: z.string().optional().describe("Lead's phone number."),
			phoneStatus: z
				.enum([
					'Unknown',
					'TalkingToProspect',
					'ValidNumber',
					'DoNotCall',
					'WrongNumber',
				])
				.optional()
				.describe("Lead's phone-number status."),
			birthDate: z
				.string()
				.optional()
				.describe(
					"Lead's birth date ( in ISO calendar date extended format ).",
				),
			referralFee: z
				.boolean()
				.optional()
				.describe(
					'Specifies whether agent owes referral fee to account owner for lead.',
				),
			note: z
				.string()
				.optional()
				.describe(
					"Descriptive note about lead which will be added as Note to lead's history.",
				),
			leadType: z
				.number()
				.int()
				.optional()
				.describe(
					"A numerical value denoting the lead's Type. 1 -> Buyer, 2 -> Seller, 3 -> Both.",
				),
			source: z.string().optional().describe("Lead's source."),
			streetAddress: z.string().optional().describe("Lead's street address."),
			city: z.string().optional().describe("Lead's city."),
			state: z
				.string()
				.optional()
				.describe(
					"Lead's state / province from US or Canada (AB, AK, AL, AR, AZ, ..., YT) in form of abbreviation.",
				),
			zip: z.string().optional().describe("Lead's zip / postal code."),
			shortSummary: z.string().optional().describe("Lead's short summary."),
			tags: z
				.array(z.string())
				.optional()
				.describe('One or more Tags to assign to the lead.'),
			removeTags: z
				.array(z.string())
				.optional()
				.describe('One or more Tags to remove their from the lead.'),
			partnerLink: z
				.string()
				.optional()
				.describe("URL to identify the lead in the partner's system."),
			assignTo: z
				.strictObject({
					agentSiteId: id.optional(),
					agentUserId: id.optional(),
					agentUserEmail: z.string().optional(),
				})
				.optional()
				.describe('The agent to assign, by any one of these.'),
			homeAnniversaryDate: z
				.string()
				.optional()
				.describe(
					'Lead Home Anniversary ( in ISO calendar date extended format ).',
				),
		}),
	}),
	'leads.sendPasswordReset': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
	}),
	'leads.addNote': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		body: z.strictObject({
			message: z.string().describe('Content of the note.'),
		}),
	}),
	'leads.listNotes': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of notes to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
	}),
	'leads.logSiteVisit': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		body: z.strictObject({
			url: z.string().describe('URL of the site visited.'),
			visitDateTime: z
				.string()
				.describe(
					'The date / time of the site visited ( in ISO combined date and time extended format with Z designator ).',
				),
			referrer: z.string().optional().describe('Visit Referrer URL.'),
		}),
	}),
	'leads.logPropertyView': z
		.strictObject({
			body: z.strictObject({
				leadId: id
					.optional()
					.describe("Lead's Sierra Interactive unique identifier."),
				email: z.string().optional().describe("Lead's email address."),
				mlsNumber: z.string().describe('MLS number of the viewed property.'),
				mlsRegion: z
					.string()
					.optional()
					.describe(
						'Abbreviation of the area in which the specified property is located.',
					),
				partnerLink: z
					.string()
					.optional()
					.describe('Override the link to the viewed property detail page.'),
			}),
		})
		.refine((v) => Boolean(v.body.leadId !== undefined || v.body.email), {
			message: 'Give a leadId or an email',
			path: ['body'],
		}),
	'leads.requestInfo': z
		.strictObject({
			body: z.strictObject({
				leadId: id
					.optional()
					.describe("Lead's Sierra Interactive unique identifier."),
				name: z.string().optional().describe("Lead's full name."),
				email: z.string().optional().describe("Lead's email address."),
				phone: z.string().optional().describe("Lead's phone number."),
				mlsNumber: z
					.string()
					.describe(
						'MLS number of the property for which the more info request is to be submitted.',
					),
				mlsRegion: z
					.string()
					.optional()
					.describe(
						'Abbreviation of the area in which the specified property is located.',
					),
				contactPreference: z
					.enum(['Any', 'Email', 'Phone'])
					.optional()
					.describe("Lead's contact preference."),
				preferredTimeToContact: z
					.enum(['Any', 'Day', 'Evening'])
					.optional()
					.describe("Lead's preferred time to contact."),
				comments: z
					.string()
					.optional()
					.describe("Lead's additional comments / questions"),
				assignTo: z
					.strictObject({
						agentSiteId: id.optional(),
						agentUserId: id.optional(),
						agentUserEmail: z.string().optional(),
					})
					.optional()
					.describe('The agent to assign, by any one of these.'),
			}),
		})
		.refine(
			(v) =>
				Boolean(
					v.body.leadId !== undefined ||
						(v.body.name && v.body.email && v.body.phone),
				),
			{ message: 'Give a leadId, or a name, email and phone', path: ['body'] },
		),
	'leads.requestShowing': z
		.strictObject({
			body: z.strictObject({
				leadId: id
					.optional()
					.describe(
						"Lead's Sierra Interactive unique identifier. If leadId value is specified and matches a record in the Sierra Interactive system, the schedule showing request would be associated with the matching lead.",
					),
				name: z.string().optional().describe("Lead's full name."),
				email: z.string().optional().describe("Lead's email address."),
				phone: z.string().optional().describe("Lead's phone number."),
				mlsNumber: z
					.string()
					.describe(
						'MLS number of the property for which the schedule a showing request is to be submitted.',
					),
				mlsRegion: z
					.string()
					.optional()
					.describe(
						'Abbreviation of the area in which the specified property is located.',
					),
				contactPreference: z
					.enum(['Any', 'Email', 'Phone'])
					.optional()
					.describe("Lead's contact preference."),
				preferredTimeToContact: z
					.enum(['Any', 'Day', 'Evening'])
					.optional()
					.describe("Lead's preferred time to contact."),
				preferredAppointmentDay: z
					.enum(['Any', 'Weekday', 'Weekend'])
					.optional()
					.describe("Lead's preferred appointment day."),
				preferredAppointmentTime: z
					.enum(['Any', 'Morning', 'Afternoon', 'Evening'])
					.optional()
					.describe("Lead's preferred appointment time."),
				comments: z
					.string()
					.optional()
					.describe("Lead's additional comments / questions"),
				assignTo: z
					.strictObject({
						agentSiteId: id.optional(),
						agentUserId: id.optional(),
						agentUserEmail: z.string().optional(),
					})
					.optional()
					.describe('The agent to assign, by any one of these.'),
			}),
		})
		.refine(
			(v) =>
				Boolean(
					v.body.leadId !== undefined ||
						(v.body.name && v.body.email && v.body.phone),
				),
			{ message: 'Give a leadId, or a name, email and phone', path: ['body'] },
		),
	'leads.listSources': z.strictObject({
		custom: z
			.boolean()
			.optional()
			.describe('Select lead sources only with specified custom value.'),
		active: z
			.boolean()
			.optional()
			.describe('Select lead sources only with specified active value.'),
		namesAfter: z
			.string()
			.optional()
			.describe('Select lead sources with a name greater than specified.'),
		matchAny: z
			.array(z.string())
			.optional()
			.describe(
				'Select lead sources matching to at least one of specified (see anyOfLeadSources parameter of Find Leads method).',
			),
		sortBy: z.string().optional().describe('Name of the sorting.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of lead sources to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'leads.listTags': z.strictObject({
		name: z
			.string()
			.optional()
			.describe('Search leads tags which contains specified name text.'),
		names: z
			.array(z.string())
			.optional()
			.describe('Search lead tags by specified array of lead tag names.'),
		tagIds: z
			.array(id)
			.optional()
			.describe('Search lead tags by specified array of tag ids'),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of lead tags to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'leadPonds.list': z.strictObject({
		name: z.string().optional().describe('Search lead ponds by name.'),
		pondIds: id
			.optional()
			.describe('Search ponds by comma separated list of unique identifiers.'),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of lead ponds to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'tasks.listForLead': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		leadId: id
			.optional()
			.describe(
				"Search leads tasks by lead's Sierra Interactive unique identifier.",
			),
		taskId: id.optional().describe("Task's unique identifier."),
		taskIds: z
			.array(id)
			.optional()
			.describe('Search leads tasks by array of unique identifiers.'),
		byUserId: id
			.optional()
			.describe(
				'Search leads tasks by creator agent admin user unique identifier.',
			),
		toUserId: id
			.optional()
			.describe(
				'Search leads tasks by assigned agent admin user unique identifier.',
			),
		minDueOn: z
			.string()
			.optional()
			.describe(
				'Search leads tasks that have due time be more than or equal to specified ( in ISO combined date and time extended format with Z designator ).',
			),
		maxDueOn: z
			.string()
			.optional()
			.describe(
				'Search leads tasks that have due time be less than specified ( in ISO combined date and time extended format with Z designator ).',
			),
		taskType: z
			.enum(['Other', 'Email', 'PhoneCall', 'TextMessage', 'OnSiteMessage'])
			.optional()
			.describe('Search leads tasks that have specified task type.'),
		taskTypes: z
			.array(z.string())
			.optional()
			.describe(
				'Search leads tasks that have one of types specified in the form of an array.',
			),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of lead tasks to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'tasks.create': z
		.strictObject({
			leadIdOrEmail: z
				.string()
				.describe(
					"Lead's Sierra Interactive unique identifier or email address.",
				),
			body: z.strictObject({
				byUserId: id
					.optional()
					.describe(
						'The unique identifier for the admin user created the task.',
					),
				toUserId: id.describe(
					'The unique identifier for the admin user assigned on the task.',
				),
				dueOn: z
					.string()
					.describe(
						'Task due time ( in ISO combined date and time extended format with Z designator ).',
					),
				taskType: z
					.enum(['Other', 'Email', 'PhoneCall', 'TextMessage', 'OnSiteMessage'])
					.optional()
					.describe(
						'Possible values: Other, Email, PhoneCall, TextMessage, OnSiteMessage.',
					),
				contents: z.string().optional().describe('Task description'),
				isFavorite: z
					.boolean()
					.optional()
					.describe('Mark task as favorite for the user'),
			}),
		})
		.refine(
			(v) =>
				(v.body.taskType ?? 'Other') !== 'Other' || Boolean(v.body.contents),
			{
				message: 'A task of type Other needs contents',
				path: ['body', 'contents'],
			},
		),
	'tasks.update': z
		.strictObject({
			taskId: id.describe("Task's unique identifier."),
			body: z.strictObject({
				byUserId: id
					.optional()
					.describe(
						'The unique identifier for the admin user created the task.',
					),
				toUserId: id
					.optional()
					.describe(
						'The unique identifier for the admin user assigned on the task.',
					),
				dueOn: z
					.string()
					.optional()
					.describe(
						'Task due time ( in ISO combined date and time extended format with Z designator ).',
					),
				taskType: z
					.enum(['Other', 'Email', 'PhoneCall', 'TextMessage', 'OnSiteMessage'])
					.optional()
					.describe(
						'Possible values: Other, Email, PhoneCall, TextMessage, OnSiteMessage.',
					),
				contents: z.string().optional().describe('Task description'),
				isFavorite: z
					.boolean()
					.optional()
					.describe('Mark task as favorite for the user'),
			}),
		})
		.refine((v) => v.body.taskType !== 'Other' || Boolean(v.body.contents), {
			message: 'A task of type Other needs contents',
			path: ['body', 'contents'],
		}),
	'tasks.delete': z.strictObject({
		taskId: id.describe("Task's unique identifier."),
	}),
	'savedListings.list': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
	}),
	'savedListings.add': z.strictObject({
		body: z.strictObject({
			leadIdOrEmail: z
				.string()
				.describe(
					"Lead's Sierra Interactive unique identifier or email address.",
				),
			mlsNumber: z.string().describe('MLS number of the property to be saved.'),
			mlsRegion: z
				.string()
				.optional()
				.describe(
					'Abbreviation of the area in which the specified property is located.',
				),
		}),
	}),
	'savedListings.remove': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		mlsRegionAbbreviation: z
			.string()
			.describe(
				'Abbreviation of the area in which the specified property is located.',
			),
		mlsPropertyNumber: z
			.string()
			.describe(
				'MLS number of the property to be removed from list of saved properties.',
			),
	}),
	'listings.listPriceChanges': z.strictObject({
		mlsRegionAbbreviation: z
			.string()
			.describe(
				'Abbreviation of the area in which the specified property is located.',
			),
		mlsPropertyNumber: z
			.string()
			.describe(
				'MLS number of the property for which price change history is to be retrieved.',
			),
	}),
	'savedSearches.list': z.strictObject({
		leadId: id.optional().describe('Search saved-searches by the lead.'),
	}),
	'savedSearches.get': z.strictObject({
		savedSearchId: id.describe(
			"Sierra Interactive system's unique identifier for the saved-search.",
		),
	}),
	'savedSearches.delete': z.strictObject({
		savedSearchId: id.describe(
			"Saved-search's Sierra Interactive unique identifier.",
		),
	}),
	'agents.find': z.strictObject({
		name: z.string().optional().describe('Search agents by name.'),
		email: z.string().optional().describe('Search agents by email address.'),
		userName: z
			.string()
			.optional()
			.describe('Search agents by their user name / dpn.'),
		status: z
			.enum(['All', 'Active', 'OnHold', 'Delete'])
			.optional()
			.describe(
				'Search agents by status. Possible values: All, Active, OnHold, Delete',
			),
		officeName: z
			.string()
			.optional()
			.describe(
				'Search agents by the name of the office to which they belong.',
			),
		officeMlsId: id
			.optional()
			.describe(
				'Search agents by the MLS / Board ID of the office to which they belong.',
			),
		officeType: z
			.string()
			.optional()
			.describe('Search agents by the type of office.'),
		languageSpoken: z
			.string()
			.optional()
			.describe('Search agents by language.'),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of agents to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'offices.find': z.strictObject({
		officeType: z.string().optional().describe('Search offices by type.'),
		officeName: z.string().optional().describe('Search offices by name.'),
		officeMlsId: id
			.optional()
			.describe('Search offices by their MLS / Board ID.'),
		officeEmail: z
			.string()
			.optional()
			.describe('Search offices by email address.'),
	}),
	'actionPlans.get': z.strictObject({
		actionPlanIds: id.describe(
			"One or more action plan identifiers separated with ','.",
		),
	}),
	'phoneCalls.get': z.strictObject({
		id: id.describe('unique record identifier.'),
	}),
	'webhookSubscriptions.list': z.strictObject({
		banned: z
			.boolean()
			.optional()
			.describe('Select subscriptions only with specified ban state.'),
	}),
	'webhookSubscriptions.create': z.strictObject({
		body: z.strictObject({
			eventTypes: z.array(z.string()).describe("System's event types."),
			url: z
				.url({ protocol: /^https$/ })
				.describe("Subscriber's public URL (http, https schemes)."),
			exceptSystemName: z
				.string()
				.optional()
				.describe(
					'Setting to prevent the subscription to be called when Originating System Name was used in corresponding api call with the same value. Possible values: "Automations" - allows to exclude messages that were initiated by Automations service from subscriptions.',
				),
			autoDeleteByHttpStatuses: z
				.array(z.number().int())
				.optional()
				.describe(
					'The list of the HTTP status codes that make subscribtion to be deleted.',
				),
		}),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		subscriptionId: id.describe(
			"Sierra Interactive system's unique identifier for any newly added subscription.",
		),
	}),
	'users.get': z.strictObject({ userId: id }),
	'leadPonds.get': z.strictObject({ pondId: id }),
	'tasks.get': z.strictObject({ taskId: id }),
	'tasks.find': z.strictObject({
		leadId: id
			.optional()
			.describe(
				"Search leads tasks by lead's Sierra Interactive unique identifier.",
			),
		taskId: id.optional().describe('Search leads tasks by unique identifier.'),
		taskIds: z
			.array(id)
			.optional()
			.describe('Search leads tasks by array of unique identifiers.'),
		byUserId: id
			.optional()
			.describe(
				'Search leads tasks by creator agent admin user unique identifier.',
			),
		toUserId: id
			.optional()
			.describe(
				'Search leads tasks by assigned agent admin user unique identifier.',
			),
		minDueOn: z
			.string()
			.optional()
			.describe(
				'Search leads tasks that have due time be more than or equal to specified ( in ISO combined date and time extended format with Z designator ).',
			),
		maxDueOn: z
			.string()
			.optional()
			.describe(
				'Search leads tasks that have due time be less than specified ( in ISO combined date and time extended format with Z designator ).',
			),
		taskType: z
			.enum(['Other', 'Email', 'PhoneCall', 'TextMessage', 'OnSiteMessage'])
			.optional()
			.describe('Search leads tasks that have specified task type.'),
		taskTypes: z
			.array(z.string())
			.optional()
			.describe(
				'Search leads tasks that have one of types specified in the form of an array.',
			),
		sortColumn: z
			.string()
			.optional()
			.describe('Name of the field to sort results by.'),
		sortOrder: z.string().optional().describe('Sorting direction.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe('Number of lead tasks to include in the response.'),
		pageNumber: z
			.number()
			.int()
			.optional()
			.describe('Specify the page number.'),
	}),
	'leads.createAndWelcome': z.strictObject({
		body: z.strictObject({
			firstName: z.string().optional().describe("Lead's first name."),
			lastName: z.string().optional().describe("Lead's last name."),
			password: z
				.string()
				.describe("Lead's preferred password for their account."),
			leadStatus: z
				.enum([
					'New',
					'Qualify',
					'Active',
					'Prime',
					'Pending',
					'Closed',
					'Archived',
					'Junk',
					'DoNotContact',
					'Watch',
					'Blocked',
				])
				.optional()
				.describe("Lead's status."),
			email: z.string().describe("Lead's email address."),
			emailStatus: z
				.enum([
					'Unknown',
					'WrongAddress',
					'ReportedAsSpam',
					'TwoWayEmailing',
					'ValidAddress',
					'OptedOut',
				])
				.optional()
				.describe("Lead's email address status."),
			phone: z.string().optional().describe("Lead's phone number."),
			phoneStatus: z
				.enum([
					'Unknown',
					'TalkingToProspect',
					'ValidNumber',
					'DoNotCall',
					'WrongNumber',
				])
				.optional()
				.describe("Lead's phone number status."),
			birthDate: z
				.string()
				.optional()
				.describe(
					"Lead's birth date ( in ISO calendar date extended format ).",
				),
			referralFee: z
				.boolean()
				.optional()
				.describe(
					'Specifies whether agent owes referral fee to account owner for lead.',
				),
			note: z
				.string()
				.optional()
				.describe(
					"Descriptive note about lead which will be added as Note to lead's history.",
				),
			siteId: id
				.optional()
				.describe(
					'For accounts with multiple sites, the ID of the site to which the lead should be assigned.',
				),
			leadType: z
				.number()
				.int()
				.optional()
				.describe(
					"A numerical value denoting the lead's Type. 1 -> Buyer, 2 -> Seller, 3 -> Both.",
				),
			source: z.string().optional().describe("Lead's source."),
			streetAddress: z.string().optional().describe("Lead's street address."),
			city: z.string().optional().describe("Lead's city."),
			state: z
				.string()
				.optional()
				.describe(
					"Lead's state / province from US or Canada (AB, AK, AL, AR, AZ, ..., YT) in form of abbreviation.",
				),
			zip: z.string().optional().describe("Lead's zip / postal code."),
			shortSummary: z.string().optional().describe("Lead's short summary."),
			tags: z
				.array(z.string())
				.optional()
				.describe('One or more Tags to assign to the lead.'),
			partnerLink: z
				.string()
				.optional()
				.describe("URL to identify the lead in the partner's system."),
			assignTo: z
				.strictObject({
					agentSiteId: id.optional(),
					agentUserId: id.optional(),
					agentUserEmail: z.string().optional(),
				})
				.optional()
				.describe('The agent to assign, by any one of these.'),
		}),
	}),
	'leads.addNoteAndNotify': z.strictObject({
		leadIdOrEmail: z
			.string()
			.describe(
				"Lead's Sierra Interactive unique identifier or email address.",
			),
		body: z.strictObject({
			message: z.string().describe('Content of the note.'),
		}),
	}),
	'leads.requestInfoAndReply': z
		.strictObject({
			body: z.strictObject({
				leadId: id
					.optional()
					.describe("Lead's Sierra Interactive unique identifier."),
				name: z.string().optional().describe("Lead's full name."),
				email: z.string().optional().describe("Lead's email address."),
				phone: z.string().optional().describe("Lead's phone number."),
				mlsNumber: z
					.string()
					.describe(
						'MLS number of the property for which the more info request is to be submitted.',
					),
				mlsRegion: z
					.string()
					.optional()
					.describe(
						'Abbreviation of the area in which the specified property is located.',
					),
				contactPreference: z
					.enum(['Any', 'Email', 'Phone'])
					.optional()
					.describe("Lead's contact preference."),
				preferredTimeToContact: z
					.enum(['Any', 'Day', 'Evening'])
					.optional()
					.describe("Lead's preferred time to contact."),
				comments: z
					.string()
					.optional()
					.describe("Lead's additional comments / questions"),
				assignTo: z
					.strictObject({
						agentSiteId: id.optional(),
						agentUserId: id.optional(),
						agentUserEmail: z.string().optional(),
					})
					.optional()
					.describe('The agent to assign, by any one of these.'),
			}),
		})
		.refine(
			(v) =>
				Boolean(
					v.body.leadId !== undefined ||
						(v.body.name && v.body.email && v.body.phone),
				),
			{ message: 'Give a leadId, or a name, email and phone', path: ['body'] },
		),
	'leads.requestShowingAndReply': z
		.strictObject({
			body: z.strictObject({
				leadId: id
					.optional()
					.describe(
						"Lead's Sierra Interactive unique identifier. If leadId value is specified and matches a record in the Sierra Interactive system, the schedule showing request would be associated with the matching lead.",
					),
				name: z.string().optional().describe("Lead's full name."),
				email: z.string().optional().describe("Lead's email address."),
				phone: z.string().optional().describe("Lead's phone number."),
				mlsNumber: z
					.string()
					.describe(
						'MLS number of the property for which the schedule a showing request is to be submitted.',
					),
				mlsRegion: z
					.string()
					.optional()
					.describe(
						'Abbreviation of the area in which the specified property is located.',
					),
				contactPreference: z
					.enum(['Any', 'Email', 'Phone'])
					.optional()
					.describe("Lead's contact preference."),
				preferredTimeToContact: z
					.enum(['Any', 'Day', 'Evening'])
					.optional()
					.describe("Lead's preferred time to contact."),
				preferredAppointmentDay: z
					.enum(['Any', 'Weekday', 'Weekend'])
					.optional()
					.describe("Lead's preferred appointment day."),
				preferredAppointmentTime: z
					.enum(['Any', 'Morning', 'Afternoon', 'Evening'])
					.optional()
					.describe("Lead's preferred appointment time."),
				comments: z
					.string()
					.optional()
					.describe("Lead's additional comments / questions"),
				assignTo: z
					.strictObject({
						agentSiteId: id.optional(),
						agentUserId: id.optional(),
						agentUserEmail: z.string().optional(),
					})
					.optional()
					.describe('The agent to assign, by any one of these.'),
			}),
		})
		.refine(
			(v) =>
				Boolean(
					v.body.leadId !== undefined ||
						(v.body.name && v.body.email && v.body.phone),
				),
			{ message: 'Give a leadId, or a name, email and phone', path: ['body'] },
		),
} as const;
export const sierrainteractiveEndpointOutputSchemas = {
	'users.list': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageNumber: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								id: number.nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
								phone: z.string().nullish(),
								created: z.string().nullish(),
								status: z.string().nullish(),
								siteName: z.string().nullish(),
								role: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageNumber: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							id: number.nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							name: z.string().nullish(),
							email: z.string().nullish(),
							phone: z.string().nullish(),
							created: z.string().nullish(),
							status: z.string().nullish(),
							siteName: z.string().nullish(),
							role: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'leads.find': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageSize: number.nullish(),
					leads: z
						.array(
							z.looseObject({
								id: number.nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								leadStatus: z.string().nullish(),
								email: z.string().nullish(),
								emailStatus: z.string().nullish(),
								phone: z.string().nullish(),
								phoneStatus: z.string().nullish(),
								birthDate: z.string().nullish(),
								referralFee: z.boolean().nullish(),
								creationDate: z.string().nullish(),
								updateDate: z.string().nullish(),
								source: z.string().nullish(),
								marketingEmailOptOut: z.boolean().nullish(),
								textOptOut: z.boolean().nullish(),
								ealertOptOut: z.boolean().nullish(),
								streetAddress: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								zip: z.string().nullish(),
								shortSummary: z.string().nullish(),
								tags: z.array(z.string()).nullish(),
								partnerLink: z.string().nullish(),
								pondId: number.nullish(),
								pondStatus: z.string().nullish(),
								visits: number.nullish(),
								assignedTo: z
									.looseObject({
										agentSiteId: number.nullish(),
										agentUserId: number.nullish(),
										agentUserEmail: z.string().nullish(),
										agentUserPhone: z.string().nullish(),
										agentUserFirstName: z.string().nullish(),
										agentUserLastName: z.string().nullish(),
									})
									.nullish(),
								searchPreference: z
									.looseObject({
										city: z.string().nullish(),
										subdivision: z.string().nullish(),
										state: z.string().nullish(),
										zip: z.string().nullish(),
										minPrice: number.nullish(),
										maxPrice: number.nullish(),
										firstPropertyViewed: z.string().nullish(),
									})
									.nullish(),
								savedSearchesModel: z
									.looseObject({
										totalRecords: number.nullish(),
										savedSearches: z.array(map).nullish(),
									})
									.nullish(),
								activeActionPlans: z
									.looseObject({
										'123456': z
											.looseObject({
												planId: number.nullish(),
												state: z.string().nullish(),
												startDate: z.string().nullish(),
												pauseDate: z.string().nullish(),
											})
											.nullish(),
										'123457': z
											.looseObject({
												planId: number.nullish(),
												state: z.string().nullish(),
												startDate: z.string().nullish(),
											})
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageSize: number.nullish(),
				leads: z
					.array(
						z.looseObject({
							id: number.nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							leadStatus: z.string().nullish(),
							email: z.string().nullish(),
							emailStatus: z.string().nullish(),
							phone: z.string().nullish(),
							phoneStatus: z.string().nullish(),
							birthDate: z.string().nullish(),
							referralFee: z.boolean().nullish(),
							creationDate: z.string().nullish(),
							updateDate: z.string().nullish(),
							source: z.string().nullish(),
							marketingEmailOptOut: z.boolean().nullish(),
							textOptOut: z.boolean().nullish(),
							ealertOptOut: z.boolean().nullish(),
							streetAddress: z.string().nullish(),
							city: z.string().nullish(),
							state: z.string().nullish(),
							zip: z.string().nullish(),
							shortSummary: z.string().nullish(),
							tags: z.array(z.string()).nullish(),
							partnerLink: z.string().nullish(),
							pondId: number.nullish(),
							pondStatus: z.string().nullish(),
							visits: number.nullish(),
							assignedTo: z
								.looseObject({
									agentSiteId: number.nullish(),
									agentUserId: number.nullish(),
									agentUserEmail: z.string().nullish(),
									agentUserPhone: z.string().nullish(),
									agentUserFirstName: z.string().nullish(),
									agentUserLastName: z.string().nullish(),
								})
								.nullish(),
							searchPreference: z
								.looseObject({
									city: z.string().nullish(),
									subdivision: z.string().nullish(),
									state: z.string().nullish(),
									zip: z.string().nullish(),
									minPrice: number.nullish(),
									maxPrice: number.nullish(),
									firstPropertyViewed: z.string().nullish(),
								})
								.nullish(),
							savedSearchesModel: z
								.looseObject({
									totalRecords: number.nullish(),
									savedSearches: z.array(map).nullish(),
								})
								.nullish(),
							activeActionPlans: z
								.looseObject({
									'123456': z
										.looseObject({
											planId: number.nullish(),
											state: z.string().nullish(),
											startDate: z.string().nullish(),
											pauseDate: z.string().nullish(),
										})
										.nullish(),
									'123457': z
										.looseObject({
											planId: number.nullish(),
											state: z.string().nullish(),
											startDate: z.string().nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'leads.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					leadStatus: z.string().nullish(),
					email: z.string().nullish(),
					emailStatus: z.string().nullish(),
					phone: z.string().nullish(),
					phoneStatus: z.string().nullish(),
					birthDate: z.string().nullish(),
					referralFee: z.boolean().nullish(),
					creationDate: z.string().nullish(),
					updateDate: z.string().nullish(),
					source: z.string().nullish(),
					marketingEmailOptOut: z.boolean().nullish(),
					textOptOut: z.boolean().nullish(),
					ealertOptOut: z.boolean().nullish(),
					streetAddress: z.string().nullish(),
					city: z.string().nullish(),
					state: z.string().nullish(),
					zip: z.string().nullish(),
					shortSummary: z.string().nullish(),
					tags: z.array(z.string()).nullish(),
					partnerLink: z.string().nullish(),
					pondId: number.nullish(),
					pondStatus: z.string().nullish(),
					visits: number.nullish(),
					assignedTo: z
						.looseObject({
							agentSiteId: number.nullish(),
							agentUserId: number.nullish(),
							agentUserEmail: z.string().nullish(),
							agentUserPhone: z.string().nullish(),
							agentUserFirstName: z.string().nullish(),
							agentUserLastName: z.string().nullish(),
						})
						.nullish(),
					searchPreference: z
						.looseObject({
							city: z.string().nullish(),
							subdivision: z.string().nullish(),
							state: z.string().nullish(),
							zip: z.string().nullish(),
							minPrice: number.nullish(),
							maxPrice: number.nullish(),
							firstPropertyViewed: z.string().nullish(),
						})
						.nullish(),
					savedSearchesModel: z
						.looseObject({
							totalRecords: number.nullish(),
							savedSearches: z.array(map).nullish(),
						})
						.nullish(),
					activeActionPlans: z
						.looseObject({
							'123456': z
								.looseObject({
									planId: number.nullish(),
									state: z.string().nullish(),
									startDate: z.string().nullish(),
									pauseDate: z.string().nullish(),
								})
								.nullish(),
							'123457': z
								.looseObject({
									planId: number.nullish(),
									state: z.string().nullish(),
									startDate: z.string().nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				id: number.nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				leadStatus: z.string().nullish(),
				email: z.string().nullish(),
				emailStatus: z.string().nullish(),
				phone: z.string().nullish(),
				phoneStatus: z.string().nullish(),
				birthDate: z.string().nullish(),
				referralFee: z.boolean().nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				source: z.string().nullish(),
				marketingEmailOptOut: z.boolean().nullish(),
				textOptOut: z.boolean().nullish(),
				ealertOptOut: z.boolean().nullish(),
				streetAddress: z.string().nullish(),
				city: z.string().nullish(),
				state: z.string().nullish(),
				zip: z.string().nullish(),
				shortSummary: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				partnerLink: z.string().nullish(),
				pondId: number.nullish(),
				pondStatus: z.string().nullish(),
				visits: number.nullish(),
				assignedTo: z
					.looseObject({
						agentSiteId: number.nullish(),
						agentUserId: number.nullish(),
						agentUserEmail: z.string().nullish(),
						agentUserPhone: z.string().nullish(),
						agentUserFirstName: z.string().nullish(),
						agentUserLastName: z.string().nullish(),
					})
					.nullish(),
				searchPreference: z
					.looseObject({
						city: z.string().nullish(),
						subdivision: z.string().nullish(),
						state: z.string().nullish(),
						zip: z.string().nullish(),
						minPrice: number.nullish(),
						maxPrice: number.nullish(),
						firstPropertyViewed: z.string().nullish(),
					})
					.nullish(),
				savedSearchesModel: z
					.looseObject({
						totalRecords: number.nullish(),
						savedSearches: z.array(map).nullish(),
					})
					.nullish(),
				activeActionPlans: z
					.looseObject({
						'123456': z
							.looseObject({
								planId: number.nullish(),
								state: z.string().nullish(),
								startDate: z.string().nullish(),
								pauseDate: z.string().nullish(),
							})
							.nullish(),
						'123457': z
							.looseObject({
								planId: number.nullish(),
								state: z.string().nullish(),
								startDate: z.string().nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
	'leads.create': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					leadId: number.nullish(),
					agentUserId: number.nullish(),
					agentUserEmail: z.string().nullish(),
					agentSiteId: number.nullish(),
					agentUserPhone: z.string().nullish(),
					agentUserFirstName: z.string().nullish(),
					agentUserLastName: z.string().nullish(),
					updateDate: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.update': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'leads.sendPasswordReset': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'leads.addNote': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ id: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.listNotes': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.array(
					z.looseObject({
						leadId: number.nullish(),
						id: number.nullish(),
						dateCreated: z.string().nullish(),
						contents: z.string().nullish(),
						byUser: z
							.looseObject({
								id: number.nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								name: z.string().nullish(),
								email: z.string().nullish(),
							})
							.nullish(),
						isSystemItem: z.boolean().nullish(),
						isFavorite: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.array(
				z.looseObject({
					leadId: number.nullish(),
					id: number.nullish(),
					dateCreated: z.string().nullish(),
					contents: z.string().nullish(),
					byUser: z
						.looseObject({
							id: number.nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							name: z.string().nullish(),
							email: z.string().nullish(),
						})
						.nullish(),
					isSystemItem: z.boolean().nullish(),
					isFavorite: z.boolean().nullish(),
				}),
			),
		}),
	'leads.logSiteVisit': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'leads.logPropertyView': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'leads.requestInfo': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ leadId: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.requestShowing': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ leadId: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.listSources': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageNumber: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								name: z.string().nullish(),
								custom: z.boolean().nullish(),
								active: z.boolean().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageNumber: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							name: z.string().nullish(),
							custom: z.boolean().nullish(),
							active: z.boolean().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'leads.listTags': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageNumber: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								id: number.nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								category: z
									.looseObject({
										id: number.nullish(),
										name: z.string().nullish(),
										description: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageNumber: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							id: number.nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							category: z
								.looseObject({
									id: number.nullish(),
									name: z.string().nullish(),
									description: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'leadPonds.list': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageNumber: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								id: number.nullish(),
								name: z.string().nullish(),
								description: z.string().nullish(),
								defaultUserId: number.nullish(),
								userIds: z.array(number).nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageNumber: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							id: number.nullish(),
							name: z.string().nullish(),
							description: z.string().nullish(),
							defaultUserId: number.nullish(),
							userIds: z.array(number).nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'tasks.listForLead': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								id: number.nullish(),
								leadId: number.nullish(),
								byUserId: number.nullish(),
								toUserId: number.nullish(),
								dueOn: z.string().nullish(),
								taskType: z.string().nullish(),
								contents: z.string().nullish(),
								isFavorite: z.boolean().nullish(),
								dateCreated: z.string().nullish(),
								dateUpdated: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							id: number.nullish(),
							leadId: number.nullish(),
							byUserId: number.nullish(),
							toUserId: number.nullish(),
							dueOn: z.string().nullish(),
							taskType: z.string().nullish(),
							contents: z.string().nullish(),
							isFavorite: z.boolean().nullish(),
							dateCreated: z.string().nullish(),
							dateUpdated: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'tasks.create': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					leadId: number.nullish(),
					byUserId: number.nullish(),
					toUserId: number.nullish(),
					dueOn: z.string().nullish(),
					taskType: z.string().nullish(),
					contents: z.string().nullish(),
					isFavorite: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateUpdated: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'tasks.update': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					leadId: number.nullish(),
					byUserId: number.nullish(),
					toUserId: number.nullish(),
					dueOn: z.string().nullish(),
					taskType: z.string().nullish(),
					contents: z.string().nullish(),
					isFavorite: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateUpdated: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'tasks.delete': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					leadId: number.nullish(),
					byUserId: number.nullish(),
					toUserId: number.nullish(),
					dueOn: z.string().nullish(),
					taskType: z.string().nullish(),
					contents: z.string().nullish(),
					isFavorite: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateUpdated: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'savedListings.list': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.array(
					z.looseObject({
						mlsNumber: z.string().nullish(),
						mlsRegion: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.array(
				z.looseObject({
					mlsNumber: z.string().nullish(),
					mlsRegion: z.string().nullish(),
				}),
			),
		}),
	'savedListings.add': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'savedListings.remove': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'listings.listPriceChanges': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.array(
					z.looseObject({
						dateChanged: z.string().nullish(),
						oldPrice: number.nullish(),
						newPrice: number.nullish(),
						amountChange: number.nullish(),
						percentChange: number.nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.array(
				z.looseObject({
					dateChanged: z.string().nullish(),
					oldPrice: number.nullish(),
					newPrice: number.nullish(),
					amountChange: number.nullish(),
					percentChange: number.nullish(),
				}),
			),
		}),
	'savedSearches.list': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					savedSearches: z
						.array(
							z.looseObject({
								searchId: number.nullish(),
								leadId: number.nullish(),
								mlsRegions: z.string().nullish(),
								searchName: z.string().nullish(),
								sendEmailAlert: z.string().nullish(),
								propertyTypes: z
									.looseObject({
										singleFamily: z.string().nullish(),
										condo: z.string().nullish(),
										multiFamily: z.string().nullish(),
										vacantLand: z.string().nullish(),
										commercial: z.string().nullish(),
										commercialLease: z.string().nullish(),
										rental: z.string().nullish(),
										farm: z.string().nullish(),
										auction: z.string().nullish(),
									})
									.nullish(),
								propertySubTypes: z.string().nullish(),
								newConstruction: z.string().nullish(),
								foreclosures: z.string().nullish(),
								shortSales: z.string().nullish(),
								hud: z.string().nullish(),
								openHouseOnly: z.string().nullish(),
								propertyStatus: z
									.looseObject({
										active: z.string().nullish(),
										pending: z.string().nullish(),
										sold: z.string().nullish(),
										soldDays: number.nullish(),
									})
									.nullish(),
								price: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								beds: number.nullish(),
								bedsMax: number.nullish(),
								baths: number.nullish(),
								bathsMax: number.nullish(),
								sqFt: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								daysOnSite: number.nullish(),
								yearBuilt: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								lotSize: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								lotSizeSqFt: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								garageSpace: number.nullish(),
								sortBy: z.string().nullish(),
								hoaFees: z
									.looseObject({ min: number.nullish(), max: number.nullish() })
									.nullish(),
								basement: z.string().nullish(),
								pool: z.string().nullish(),
								waterfront: z.string().nullish(),
								cornerLot: z.string().nullish(),
								gatedCommunity: z.string().nullish(),
								'cul-de-sac': z.string().nullish(),
								wooded: z.string().nullish(),
								golfCourse: z.string().nullish(),
								masterOnMainLevel: z.string().nullish(),
								keywords: z.string().nullish(),
								searchBoxContents: z.string().nullish(),
								location: z
									.looseObject({
										city: z.string().nullish(),
										county: z.string().nullish(),
										zipCode: z.string().nullish(),
										subdivision: z.string().nullish(),
										township: z.string().nullish(),
										schoolSystem: z.string().nullish(),
										elementarySchool: z.string().nullish(),
										middleSchool: z.string().nullish(),
										highSchool: z.string().nullish(),
									})
									.nullish(),
								mapOptions: z
									.looseObject({
										coordinates: z.string().nullish(),
										boundaries: z.string().nullish(),
										mapMinMax: z.string().nullish(),
										locationDeltas: z
											.looseObject({
												latitudeDelta: z.string().nullish(),
												longitudeDelta: z.string().nullish(),
											})
											.nullish(),
										defaults: z
											.looseObject({
												coordinates: z.string().nullish(),
												zoomLevel: number.nullish(),
											})
											.nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				savedSearches: z
					.array(
						z.looseObject({
							searchId: number.nullish(),
							leadId: number.nullish(),
							mlsRegions: z.string().nullish(),
							searchName: z.string().nullish(),
							sendEmailAlert: z.string().nullish(),
							propertyTypes: z
								.looseObject({
									singleFamily: z.string().nullish(),
									condo: z.string().nullish(),
									multiFamily: z.string().nullish(),
									vacantLand: z.string().nullish(),
									commercial: z.string().nullish(),
									commercialLease: z.string().nullish(),
									rental: z.string().nullish(),
									farm: z.string().nullish(),
									auction: z.string().nullish(),
								})
								.nullish(),
							propertySubTypes: z.string().nullish(),
							newConstruction: z.string().nullish(),
							foreclosures: z.string().nullish(),
							shortSales: z.string().nullish(),
							hud: z.string().nullish(),
							openHouseOnly: z.string().nullish(),
							propertyStatus: z
								.looseObject({
									active: z.string().nullish(),
									pending: z.string().nullish(),
									sold: z.string().nullish(),
									soldDays: number.nullish(),
								})
								.nullish(),
							price: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							beds: number.nullish(),
							bedsMax: number.nullish(),
							baths: number.nullish(),
							bathsMax: number.nullish(),
							sqFt: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							daysOnSite: number.nullish(),
							yearBuilt: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							lotSize: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							lotSizeSqFt: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							garageSpace: number.nullish(),
							sortBy: z.string().nullish(),
							hoaFees: z
								.looseObject({ min: number.nullish(), max: number.nullish() })
								.nullish(),
							basement: z.string().nullish(),
							pool: z.string().nullish(),
							waterfront: z.string().nullish(),
							cornerLot: z.string().nullish(),
							gatedCommunity: z.string().nullish(),
							'cul-de-sac': z.string().nullish(),
							wooded: z.string().nullish(),
							golfCourse: z.string().nullish(),
							masterOnMainLevel: z.string().nullish(),
							keywords: z.string().nullish(),
							searchBoxContents: z.string().nullish(),
							location: z
								.looseObject({
									city: z.string().nullish(),
									county: z.string().nullish(),
									zipCode: z.string().nullish(),
									subdivision: z.string().nullish(),
									township: z.string().nullish(),
									schoolSystem: z.string().nullish(),
									elementarySchool: z.string().nullish(),
									middleSchool: z.string().nullish(),
									highSchool: z.string().nullish(),
								})
								.nullish(),
							mapOptions: z
								.looseObject({
									coordinates: z.string().nullish(),
									boundaries: z.string().nullish(),
									mapMinMax: z.string().nullish(),
									locationDeltas: z
										.looseObject({
											latitudeDelta: z.string().nullish(),
											longitudeDelta: z.string().nullish(),
										})
										.nullish(),
									defaults: z
										.looseObject({
											coordinates: z.string().nullish(),
											zoomLevel: number.nullish(),
										})
										.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'savedSearches.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					searchId: number.nullish(),
					leadId: number.nullish(),
					mlsRegions: z.string().nullish(),
					searchName: z.string().nullish(),
					sendEmailAlert: z.string().nullish(),
					propertyTypes: z
						.looseObject({
							singleFamily: z.string().nullish(),
							condo: z.string().nullish(),
							multiFamily: z.string().nullish(),
							vacantLand: z.string().nullish(),
							commercial: z.string().nullish(),
							commercialLease: z.string().nullish(),
							rental: z.string().nullish(),
							farm: z.string().nullish(),
							auction: z.string().nullish(),
						})
						.nullish(),
					propertySubTypes: z.string().nullish(),
					newConstruction: z.string().nullish(),
					foreclosures: z.string().nullish(),
					shortSales: z.string().nullish(),
					hud: z.string().nullish(),
					openHouseOnly: z.string().nullish(),
					propertyStatus: z
						.looseObject({
							active: z.string().nullish(),
							pending: z.string().nullish(),
							sold: z.string().nullish(),
							soldDays: number.nullish(),
						})
						.nullish(),
					price: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					beds: number.nullish(),
					bedsMax: number.nullish(),
					baths: number.nullish(),
					bathsMax: number.nullish(),
					sqFt: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					daysOnSite: number.nullish(),
					yearBuilt: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					lotSize: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					lotSizeSqFt: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					garageSpace: number.nullish(),
					sortBy: z.string().nullish(),
					hoaFees: z
						.looseObject({ min: number.nullish(), max: number.nullish() })
						.nullish(),
					basement: z.string().nullish(),
					pool: z.string().nullish(),
					waterfront: z.string().nullish(),
					cornerLot: z.string().nullish(),
					gatedCommunity: z.string().nullish(),
					'cul-de-sac': z.string().nullish(),
					wooded: z.string().nullish(),
					golfCourse: z.string().nullish(),
					masterOnMainLevel: z.string().nullish(),
					keywords: z.string().nullish(),
					searchBoxContents: z.string().nullish(),
					location: z
						.looseObject({
							city: z.string().nullish(),
							county: z.string().nullish(),
							zipCode: z.string().nullish(),
							subdivision: z.string().nullish(),
							township: z.string().nullish(),
							schoolSystem: z.string().nullish(),
							elementarySchool: z.string().nullish(),
							middleSchool: z.string().nullish(),
							highSchool: z.string().nullish(),
						})
						.nullish(),
					mapOptions: z
						.looseObject({
							coordinates: z.string().nullish(),
							boundaries: z.string().nullish(),
							mapMinMax: z.string().nullish(),
							locationDeltas: z
								.looseObject({
									latitudeDelta: z.string().nullish(),
									longitudeDelta: z.string().nullish(),
								})
								.nullish(),
							defaults: z
								.looseObject({
									coordinates: z.string().nullish(),
									zoomLevel: number.nullish(),
								})
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				searchId: number.nullish(),
				leadId: number.nullish(),
				mlsRegions: z.string().nullish(),
				searchName: z.string().nullish(),
				sendEmailAlert: z.string().nullish(),
				propertyTypes: z
					.looseObject({
						singleFamily: z.string().nullish(),
						condo: z.string().nullish(),
						multiFamily: z.string().nullish(),
						vacantLand: z.string().nullish(),
						commercial: z.string().nullish(),
						commercialLease: z.string().nullish(),
						rental: z.string().nullish(),
						farm: z.string().nullish(),
						auction: z.string().nullish(),
					})
					.nullish(),
				propertySubTypes: z.string().nullish(),
				newConstruction: z.string().nullish(),
				foreclosures: z.string().nullish(),
				shortSales: z.string().nullish(),
				hud: z.string().nullish(),
				openHouseOnly: z.string().nullish(),
				propertyStatus: z
					.looseObject({
						active: z.string().nullish(),
						pending: z.string().nullish(),
						sold: z.string().nullish(),
						soldDays: number.nullish(),
					})
					.nullish(),
				price: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				beds: number.nullish(),
				bedsMax: number.nullish(),
				baths: number.nullish(),
				bathsMax: number.nullish(),
				sqFt: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				daysOnSite: number.nullish(),
				yearBuilt: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				lotSize: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				lotSizeSqFt: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				garageSpace: number.nullish(),
				sortBy: z.string().nullish(),
				hoaFees: z
					.looseObject({ min: number.nullish(), max: number.nullish() })
					.nullish(),
				basement: z.string().nullish(),
				pool: z.string().nullish(),
				waterfront: z.string().nullish(),
				cornerLot: z.string().nullish(),
				gatedCommunity: z.string().nullish(),
				'cul-de-sac': z.string().nullish(),
				wooded: z.string().nullish(),
				golfCourse: z.string().nullish(),
				masterOnMainLevel: z.string().nullish(),
				keywords: z.string().nullish(),
				searchBoxContents: z.string().nullish(),
				location: z
					.looseObject({
						city: z.string().nullish(),
						county: z.string().nullish(),
						zipCode: z.string().nullish(),
						subdivision: z.string().nullish(),
						township: z.string().nullish(),
						schoolSystem: z.string().nullish(),
						elementarySchool: z.string().nullish(),
						middleSchool: z.string().nullish(),
						highSchool: z.string().nullish(),
					})
					.nullish(),
				mapOptions: z
					.looseObject({
						coordinates: z.string().nullish(),
						boundaries: z.string().nullish(),
						mapMinMax: z.string().nullish(),
						locationDeltas: z
							.looseObject({
								latitudeDelta: z.string().nullish(),
								longitudeDelta: z.string().nullish(),
							})
							.nullish(),
						defaults: z
							.looseObject({
								coordinates: z.string().nullish(),
								zoomLevel: number.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		}),
	'savedSearches.delete': z
		.looseObject({ success: z.boolean().nullish() })
		.extend({ success: z.boolean() }),
	'agents.find': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageSize: number.nullish(),
					agents: z
						.array(
							z.looseObject({
								id: number.nullish(),
								userId: number.nullish(),
								firstName: z.string().nullish(),
								lastName: z.string().nullish(),
								email: z.string().nullish(),
								userName: z.string().nullish(),
								billingId: number.nullish(),
								officePhone: z.string().nullish(),
								directPhone: z.string().nullish(),
								voiceMail: z.string().nullish(),
								fax: z.string().nullish(),
								website: z.string().nullish(),
								externalWebsite: z.string().nullish(),
								role: z.string().nullish(),
								photo: z.string().nullish(),
								mlsId: number.nullish(),
								nrdsId: number.nullish(),
								companyName: z.string().nullish(),
								dateAdded: z.string().nullish(),
								dateUpdated: z.string().nullish(),
								languageSpoken: z.string().nullish(),
								lastActivityDate: z.string().nullish(),
								status: z.string().nullish(),
								office: z
									.looseObject({
										mlsId: number.nullish(),
										name: z.string().nullish(),
										type: z.string().nullish(),
										phone: z.string().nullish(),
										fax: z.string().nullish(),
										address: z.string().nullish(),
										city: z.string().nullish(),
										state: z.string().nullish(),
										zip: z.string().nullish(),
									})
									.nullish(),
								team: z
									.looseObject({
										name: z.string().nullish(),
										leaderUserName: z.string().nullish(),
										role: z.string().nullish(),
										photo: z.string().nullish(),
									})
									.nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageSize: number.nullish(),
				agents: z
					.array(
						z.looseObject({
							id: number.nullish(),
							userId: number.nullish(),
							firstName: z.string().nullish(),
							lastName: z.string().nullish(),
							email: z.string().nullish(),
							userName: z.string().nullish(),
							billingId: number.nullish(),
							officePhone: z.string().nullish(),
							directPhone: z.string().nullish(),
							voiceMail: z.string().nullish(),
							fax: z.string().nullish(),
							website: z.string().nullish(),
							externalWebsite: z.string().nullish(),
							role: z.string().nullish(),
							photo: z.string().nullish(),
							mlsId: number.nullish(),
							nrdsId: number.nullish(),
							companyName: z.string().nullish(),
							dateAdded: z.string().nullish(),
							dateUpdated: z.string().nullish(),
							languageSpoken: z.string().nullish(),
							lastActivityDate: z.string().nullish(),
							status: z.string().nullish(),
							office: z
								.looseObject({
									mlsId: number.nullish(),
									name: z.string().nullish(),
									type: z.string().nullish(),
									phone: z.string().nullish(),
									fax: z.string().nullish(),
									address: z.string().nullish(),
									city: z.string().nullish(),
									state: z.string().nullish(),
									zip: z.string().nullish(),
								})
								.nullish(),
							team: z
								.looseObject({
									name: z.string().nullish(),
									leaderUserName: z.string().nullish(),
									role: z.string().nullish(),
									photo: z.string().nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'offices.find': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					offices: z
						.array(
							z.looseObject({
								mlsId: number.nullish(),
								name: z.string().nullish(),
								type: z.string().nullish(),
								phone: z.string().nullish(),
								fax: z.string().nullish(),
								address: z.string().nullish(),
								city: z.string().nullish(),
								state: z.string().nullish(),
								zip: z.string().nullish(),
								photo: z.string().nullish(),
								latitude: number.nullish(),
								longitude: number.nullish(),
								email: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				offices: z
					.array(
						z.looseObject({
							mlsId: number.nullish(),
							name: z.string().nullish(),
							type: z.string().nullish(),
							phone: z.string().nullish(),
							fax: z.string().nullish(),
							address: z.string().nullish(),
							city: z.string().nullish(),
							state: z.string().nullish(),
							zip: z.string().nullish(),
							photo: z.string().nullish(),
							latitude: number.nullish(),
							longitude: number.nullish(),
							email: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'actionPlans.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.array(
					z.looseObject({
						id: number.nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						type: z.string().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.array(
				z.looseObject({
					id: number.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					type: z.string().nullish(),
				}),
			),
		}),
	'phoneCalls.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					leadId: number.nullish(),
					note: z.string().nullish(),
					callStatus: z.string().nullish(),
					callType: z.string().nullish(),
					dateAdded: z.string().nullish(),
					callDuration: number.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				id: number.nullish(),
				leadId: number.nullish(),
				note: z.string().nullish(),
				callStatus: z.string().nullish(),
				callType: z.string().nullish(),
				dateAdded: z.string().nullish(),
				callDuration: number.nullish(),
			}),
		}),
	'webhookSubscriptions.list': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.array(
					z.looseObject({
						id: number.nullish(),
						eventTypes: z.array(z.string()).nullish(),
						url: z.string().nullish(),
						exceptSystemName: z.string().nullish(),
						failsCount: number.nullish(),
						firstFailDate: z.string().nullish(),
						lastFailDate: z.string().nullish(),
						lastFailReason: z.string().nullish(),
						lastFailDetails: z.string().nullish(),
						banned: z.boolean().nullish(),
					}),
				)
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.array(
				z.looseObject({
					id: number.nullish(),
					eventTypes: z.array(z.string()).nullish(),
					url: z.string().nullish(),
					exceptSystemName: z.string().nullish(),
					failsCount: number.nullish(),
					firstFailDate: z.string().nullish(),
					lastFailDate: z.string().nullish(),
					lastFailReason: z.string().nullish(),
					lastFailDetails: z.string().nullish(),
					banned: z.boolean().nullish(),
				}),
			),
		}),
	'webhookSubscriptions.create': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					eventTypes: z.array(z.string()).nullish(),
					url: z.string().nullish(),
					exceptSystemName: z.string().nullish(),
					failsCount: number.nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'webhookSubscriptions.delete': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					eventTypes: z.array(z.string()).nullish(),
					url: z.string().nullish(),
					exceptSystemName: z.string().nullish(),
					failsCount: number.nullish(),
					firstFailDate: z.string().nullish(),
					lastFailDate: z.string().nullish(),
					lastFailReason: z.string().nullish(),
					lastFailDetails: z.string().nullish(),
					banned: z.boolean().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'users.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					firstName: z.string().nullish(),
					lastName: z.string().nullish(),
					name: z.string().nullish(),
					email: z.string().nullish(),
					phone: z.string().nullish(),
					created: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				id: number.nullish(),
				firstName: z.string().nullish(),
				lastName: z.string().nullish(),
				name: z.string().nullish(),
				email: z.string().nullish(),
				phone: z.string().nullish(),
				created: z.string().nullish(),
				status: z.string().nullish(),
			}),
		}),
	'leadPonds.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					defaultUserId: number.nullish(),
					userIds: z.array(number).nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				id: number.nullish(),
				name: z.string().nullish(),
				description: z.string().nullish(),
				defaultUserId: number.nullish(),
				userIds: z.array(number).nullish(),
			}),
		}),
	'tasks.get': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					id: number.nullish(),
					leadId: number.nullish(),
					byUserId: number.nullish(),
					toUserId: number.nullish(),
					dueOn: z.string().nullish(),
					taskType: z.string().nullish(),
					contents: z.string().nullish(),
					isFavorite: z.boolean().nullish(),
					dateCreated: z.string().nullish(),
					dateUpdated: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				id: number.nullish(),
				leadId: number.nullish(),
				byUserId: number.nullish(),
				toUserId: number.nullish(),
				dueOn: z.string().nullish(),
				taskType: z.string().nullish(),
				contents: z.string().nullish(),
				isFavorite: z.boolean().nullish(),
				dateCreated: z.string().nullish(),
				dateUpdated: z.string().nullish(),
			}),
		}),
	'tasks.find': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					totalRecords: number.nullish(),
					totalPages: number.nullish(),
					pageSize: number.nullish(),
					records: z
						.array(
							z.looseObject({
								id: number.nullish(),
								leadId: number.nullish(),
								byUserId: number.nullish(),
								toUserId: number.nullish(),
								dueOn: z.string().nullish(),
								taskType: z.string().nullish(),
								contents: z.string().nullish(),
								isFavorite: z.boolean().nullish(),
								dateCreated: z.string().nullish(),
								dateUpdated: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.nullish(),
		})
		.extend({
			success: z.boolean(),
			data: z.looseObject({
				totalRecords: number.nullish(),
				totalPages: number.nullish(),
				pageSize: number.nullish(),
				records: z
					.array(
						z.looseObject({
							id: number.nullish(),
							leadId: number.nullish(),
							byUserId: number.nullish(),
							toUserId: number.nullish(),
							dueOn: z.string().nullish(),
							taskType: z.string().nullish(),
							contents: z.string().nullish(),
							isFavorite: z.boolean().nullish(),
							dateCreated: z.string().nullish(),
							dateUpdated: z.string().nullish(),
						}),
					)
					.nullish(),
			}),
		}),
	'leads.createAndWelcome': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z
				.looseObject({
					leadId: number.nullish(),
					agentUserId: number.nullish(),
					agentUserEmail: z.string().nullish(),
					agentSiteId: number.nullish(),
					agentUserPhone: z.string().nullish(),
					agentUserFirstName: z.string().nullish(),
					agentUserLastName: z.string().nullish(),
					updateDate: z.string().nullish(),
				})
				.nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.addNoteAndNotify': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ id: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.requestInfoAndReply': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ leadId: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
	'leads.requestShowingAndReply': z
		.looseObject({
			success: z.boolean().nullish(),
			data: z.looseObject({ leadId: number.nullish() }).nullish(),
		})
		.extend({ success: z.boolean() }),
} as const;
