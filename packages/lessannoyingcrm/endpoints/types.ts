import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

// Accounts add their own fields to contacts and pipeline items, and a filter value depends on its operation.
const value = z.json();
const map = z.record(z.string(), value);
// A real id has 31 digits, more than a JavaScript number can hold.
const id = z.union([z.string().min(1), z.number().int()]);
const number = z.union([z.number(), z.string()]);

export const lessannoyingcrmEndpointInputSchemas = {
	'contacts.create': z
		.looseObject({
			IsCompany: z
				.boolean()
				.describe('Whether this record is a contact or company record.'),
			AssignedTo: id.describe(
				'The id of the user this contact should be assigned to.',
			),
			Name: z
				.string()
				.describe('The full name of the contact or company record.'),
			Email: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Text: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.optional()
				.describe('The email address(es) for this contact.'),
			Phone: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Text: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.optional()
				.describe('The phone number(s) for this contact.'),
			'Company Name': z
				.string()
				.optional()
				.describe('The name of the company this contact works at.'),
			'Job Title': z
				.string()
				.optional()
				.describe('The text to store in this field.'),
			Address: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Street: z.string().nullable().optional(),
								City: z.string().nullable().optional(),
								State: z.string().nullable().optional(),
								Zip: z.string().nullable().optional(),
								Country: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.optional()
				.describe('The address(es) for this contact.'),
			'Background Info': z
				.string()
				.optional()
				.describe('The text to store in this field.'),
			Website: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({ Text: z.string().nullable().optional() }),
						]),
					),
				])
				.optional()
				.describe('The website(s) for this contact.'),
			Birthday: z
				.string()
				.optional()
				.describe('The date value for this field.'),
		})
		.catchall(value),
	'contacts.update': z
		.looseObject({
			ContactId: id.describe('The id of the contact to edit.'),
			AssignedTo: id
				.nullable()
				.optional()
				.describe('The id of the user this contact should be assigned to.'),
			Name: z
				.string()
				.nullable()
				.optional()
				.describe('The full name of the contact or company record.'),
			Email: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Text: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.nullable()
				.optional()
				.describe('The email address(es) for this contact.'),
			Phone: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Text: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.nullable()
				.optional()
				.describe('The phone number(s) for this contact.'),
			'Company Name': z
				.string()
				.nullable()
				.optional()
				.describe('The name of the company this contact works at.'),
			'Job Title': z
				.string()
				.nullable()
				.optional()
				.describe('The text to store in this field.'),
			Address: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({
								Street: z.string().nullable().optional(),
								City: z.string().nullable().optional(),
								State: z.string().nullable().optional(),
								Zip: z.string().nullable().optional(),
								Country: z.string().nullable().optional(),
								Type: z.string().nullable().optional(),
							}),
						]),
					),
				])
				.nullable()
				.optional()
				.describe('The address(es) for this contact.'),
			'Background Info': z
				.string()
				.nullable()
				.optional()
				.describe('The text to store in this field.'),
			Website: z
				.union([
					z.string(),
					z.array(
						z.union([
							z.string(),
							z.strictObject({ Text: z.string().nullable().optional() }),
						]),
					),
				])
				.nullable()
				.optional()
				.describe('The website(s) for this contact.'),
			Birthday: z
				.string()
				.nullable()
				.optional()
				.describe('The date value for this field.'),
		})
		.catchall(value),
	'contacts.delete': z.strictObject({
		ContactId: id.describe('The Id for the contact you want to delete.'),
	}),
	'contacts.get': z.strictObject({
		ContactId: id.describe('The Id for the contact you want to get.'),
	}),
	'contacts.getMany': z.strictObject({
		ContactIds: z
			.array(id)
			.describe('List of Ids for the contacts you want to get.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'contacts.search': z.strictObject({
		SearchTerms: z
			.string()
			.optional()
			.describe('Values to search for in record fields.'),
		RequiresWriteAccess: z
			.boolean()
			.optional()
			.describe(
				'If true, only return contacts that the current user has permission to edit.',
			),
		RecordTypeFilter: z
			.enum(['Contacts', 'Companies'])
			.optional()
			.describe(
				'Limits the type of records that get returned from this function.',
			),
		OwnerFilter: z
			.array(id)
			.optional()
			.describe('Only returns contacts assigned to these UserIds.'),
		SortBy: z
			.enum([
				'Relevance',
				'FirstName',
				'LastName',
				'CompanyName',
				'DateCreated',
				'LastUpdate',
			])
			.optional()
			.describe(
				'Which field to sort by; by default, will use a ranking heuristic.',
			),
		SortDirection: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe('Direction for sort order.'),
		AdvancedFilters: z
			.array(
				z.strictObject({
					Name: z.string(),
					Operation: z.string(),
					Value: value.nullable().optional(),
				}),
			)
			.optional()
			.describe('List of filters to apply to search results.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'emails.log': z.strictObject({
		ContactIds: z.array(id).describe('Ids of contacts to log email on.'),
		UserIsSender: z
			.boolean()
			.optional()
			.describe(
				'Whether the email was sent by the user (as opposed to sent to the user). If this is false, the email will save as being sent by the contact where it was logged.',
			),
		From: z
			.strictObject({
				Address: z.string(),
				Name: z.string().nullable().optional(),
			})
			.describe("Object containing sender's email address and name."),
		To: z
			.array(
				z.strictObject({
					Address: z.string(),
					Name: z.string().nullable().optional(),
				}),
			)
			.describe('Array of recipients containing their email address and name.'),
		Cc: z
			.array(
				z.strictObject({
					Address: z.string(),
					Name: z.string().nullable().optional(),
				}),
			)
			.optional()
			.describe(
				"Array of Cc'd recipients containing their email address and name.",
			),
		Subject: z.string().optional().describe('Subject of the email.'),
		Body: z.string().describe('Body of the email.'),
		Date: z.string().describe('When the email was sent or received.'),
	}),
	'emails.get': z.strictObject({
		EmailId: id.describe('The Id for the email you want to get.'),
	}),
	'emails.list': z
		.strictObject({
			SortDirection: z
				.enum(['Ascending', 'Descending'])
				.optional()
				.describe(
					'The list of emails will be sorted by date - you can specify this parameter to set ascending or descending sorting.',
				),
			DateFilterStart: z
				.string()
				.optional()
				.describe('Only emails created after this date and time.'),
			DateFilterEnd: z
				.string()
				.optional()
				.describe('Only emails created before this date and time.'),
			UserFilter: z
				.array(id)
				.optional()
				.describe('Filters list based on given UserIds.'),
			ContactId: id
				.optional()
				.describe(
					'Filters list by the given ContactId - only emails attached to that contact will be shown, if specified.',
				),
			GetContactsAtCompanyEmails: z
				.boolean()
				.optional()
				.describe(
					'If ContactId is set and is a company, specifying this parameter will also return emails from contacts that work at this company.',
				),
			MaxNumberOfResults: z
				.number()
				.int()
				.optional()
				.describe(
					'How many results should be returned from a single API call?',
				),
			Page: z
				.number()
				.int()
				.optional()
				.describe(
					'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
				),
		})
		.refine(
			(v) =>
				(v.DateFilterStart === undefined) === (v.DateFilterEnd === undefined),
			{
				message: 'Send DateFilterStart and DateFilterEnd together',
				path: ['DateFilterStart'],
			},
		),
	'emails.listForContact': z.strictObject({
		ContactId: id.describe('The contact to get emails for.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'emails.delete': z.strictObject({
		EmailId: id.describe('The Id for the email you want to delete.'),
	}),
	'events.create': z.strictObject({
		Name: z.string().describe('The name of the event.'),
		StartDate: z.string().describe('The start date and time of the event.'),
		EndDate: z.string().describe('The end date and time of the event.'),
		IsAllDay: z
			.boolean()
			.optional()
			.describe('Whether or not this is an all day event.'),
		Location: z.string().optional().describe('The location of the event.'),
		Description: z.string().optional().describe('A description of the event.'),
		CalendarId: id
			.optional()
			.describe('The calendar that this event will be attached to.'),
		Attendees: z
			.array(
				z.strictObject({
					IsUser: z.boolean().nullable().optional(),
					AttendeeId: id.nullable().optional(),
					AttendanceStatus: z
						.enum(['IsAttending', 'Maybe', 'NotAttending', ''])
						.nullable()
						.optional(),
				}),
			)
			.optional()
			.describe(
				'An array of attendees with their Id, their corresponding attendance status and IsUser which denotes whether the attendee is a User, otherwise the attendee is a contact.',
			),
		IsRecurring: z
			.boolean()
			.optional()
			.describe(
				'Whether or not this is a repeating (recurring) event on your calendar.',
			),
		RecurrenceRule: z
			.string()
			.optional()
			.describe('The rule to determine how frequently this event recurs.'),
		EndRecurrenceRule: z
			.string()
			.optional()
			.describe(
				'The last date this recurring event should appear on your calendar.',
			),
	}),
	'events.update': z.strictObject({
		EventId: id.describe('The id of the event to update.'),
		Name: z.string().nullable().optional().describe('The name of the event.'),
		StartDate: z
			.string()
			.nullable()
			.optional()
			.describe('The start date and time of the event.'),
		EndDate: z
			.string()
			.nullable()
			.optional()
			.describe('The end date and time of the event.'),
		IsAllDay: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether or not this is an all day event.'),
		Location: z
			.string()
			.nullable()
			.optional()
			.describe('The location of the event.'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe('A description of the event.'),
		CalendarId: id
			.nullable()
			.optional()
			.describe('The calendar that this event will be attached to.'),
		Attendees: z
			.array(
				z.strictObject({
					IsUser: z.boolean().nullable().optional(),
					AttendeeId: id.nullable().optional(),
					AttendanceStatus: z
						.enum(['IsAttending', 'Maybe', 'NotAttending', ''])
						.nullable()
						.optional(),
				}),
			)
			.nullable()
			.optional()
			.describe(
				'An array of attendees with their Id, their corresponding attendance status and IsUser which denotes whether the attendee is a User, otherwise the attendee is a contact.',
			),
		RecurrenceRule: z
			.string()
			.nullable()
			.optional()
			.describe('The rule to determine how frequently this event recurs.'),
		EndRecurrenceRule: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The last date this recurring event should appear on your calendar.',
			),
	}),
	'events.delete': z.strictObject({
		EventId: id.describe('The Id of the event you want to delete.'),
	}),
	'events.get': z.strictObject({
		EventId: id.describe('The Id of the event you want to get.'),
	}),
	'events.list': z.strictObject({
		SortDirection: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe(
				'Whether the results should be sorted in ascending or descending order.',
			),
		StartDate: z
			.string()
			.optional()
			.describe(
				'The start date (inclusive) of the range of events you want to retrieve.',
			),
		EndDate: z
			.string()
			.optional()
			.describe(
				'The end date (inclusive) of the range of events you want to retrieve.',
			),
		UserFilter: z
			.array(id)
			.optional()
			.describe(
				"If you'd like to only see events assigned to specific users, pass their UserIds into this field and we'll filter the results to only show those users' events.",
			),
		CalendarFilter: z
			.array(id)
			.optional()
			.describe(
				'If you specify this parameter, only events matching the given CalendarIds will be returned.',
			),
		ContactId: id
			.optional()
			.describe(
				'If you specify this parameter, only events attached to this contact will be returned.',
			),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'events.listForContact': z.strictObject({
		ContactId: id.describe('The contact to get events for.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'files.get': z.strictObject({
		FileId: id.describe("The Id of the file you're trying to get."),
	}),
	'files.listForContact': z.strictObject({
		ContactId: id.describe('Id of the contact whose files we want to get'),
		ReturnPreviousVersions: z
			.boolean()
			.optional()
			.describe('If true, will return previous versions of the primary files'),
	}),
	'groups.addContact': z.strictObject({
		ContactId: id.describe(
			'The Id of the contact or company that will become a member of a group.',
		),
		GroupId: id
			.optional()
			.describe('The Id of the group the contact should be a member of.'),
		GroupName: z
			.string()
			.optional()
			.describe(
				"You can optionally identify groups by their name instead of GroupId , although we generally don't recommend it.",
			),
	}),
	'groups.removeContact': z.strictObject({
		ContactId: id.describe(
			'The Id of the contact or company that will become a member of a group.',
		),
		GroupId: id
			.optional()
			.describe('The Id of the group the contact should be a member of.'),
		GroupName: z
			.string()
			.optional()
			.describe(
				"You can optionally identify groups by their name instead of GroupId , although we generally don't recommend it.",
			),
	}),
	'groups.listForContact': z.strictObject({
		ContactId: id.describe(
			'The Id of the contact or company to whom the groups are attached.',
		),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'groups.listContacts': z.strictObject({
		GroupId: id
			.optional()
			.describe("The Id of the group you're getting the members of."),
		GroupName: z
			.string()
			.optional()
			.describe(
				"You can optionally identify groups by their name instead of GroupId , although we generally don't recommend it.",
			),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'notes.create': z.strictObject({
		ContactId: id.describe(
			'The Id of the contact or company you want to attach a note to.',
		),
		Note: z.string().describe('The note you want to attach to the contact.'),
		DateDisplayedInHistory: z
			.string()
			.optional()
			.describe(
				"The exact date and time the note should be shown in the contact's history.",
			),
	}),
	'notes.update': z.strictObject({
		NoteId: id.describe('The Id for the note you want to edit.'),
		Note: z
			.string()
			.nullable()
			.optional()
			.describe(
				"An updated note. This will completely overwrite the previous note unless you don't pass a note at all, in which case we'll leave whatever the previous note was.",
			),
		DateDisplayedInHistory: z
			.string()
			.nullable()
			.optional()
			.describe(
				"A new timestamp for this when this note should be shown on a contact's history.",
			),
	}),
	'notes.delete': z.strictObject({
		NoteId: id.describe('The Id for the note you want to edit.'),
	}),
	'notes.get': z.strictObject({
		NoteId: id.describe('The Id for the note you want to get.'),
	}),
	'notes.list': z.strictObject({
		SortDirection: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe('This list will always be sorted by the date of the notes.'),
		DateFilterStart: z
			.string()
			.optional()
			.describe(
				'If you specify this parameter, only notes entered on or after the date you choose will be returned.',
			),
		DateFilterEnd: z
			.string()
			.optional()
			.describe(
				'If you specify this parameter, only notes entered on or before the date you choose will be returned.',
			),
		UserFilter: z
			.array(id)
			.optional()
			.describe(
				"If you'd like to only see notes entered by specific users, pass their UserIds into this field and we'll filter the results to only show those users' notes.",
			),
		ContactId: id
			.optional()
			.describe(
				'If you specify this parameter, only notes attached to this contact will be returned.',
			),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'notes.listForContact': z.strictObject({
		ContactId: id.describe('The contact to get notes for.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'pipelineItems.create': z
		.looseObject({
			ContactId: id.describe(
				'The id of the contact this pipeline item will be attached to.',
			),
			PipelineId: id.describe(
				'The id of the pipeline this pipeline item should be added to.',
			),
			StatusId: id.describe(
				'The id of the status where this pipeline item should be placed.',
			),
			Note: z
				.string()
				.optional()
				.describe(
					'You can optionally add a note to this pipeline item, which will show up in the history for this pipeline item.',
				),
		})
		.catchall(value),
	'pipelineItems.update': z
		.looseObject({
			PipelineItemId: id.describe('The id of the pipeline item to edit.'),
			StatusId: id
				.nullable()
				.optional()
				.describe(
					'The id of the status where this pipeline item should be placed.',
				),
			Note: z
				.string()
				.nullable()
				.optional()
				.describe(
					'You can optionally add a note to this pipeline item, which will show up in the history for this pipeline item.',
				),
		})
		.catchall(value),
	'pipelineItems.delete': z.strictObject({
		PipelineItemId: id.describe(
			'The Id of the pipeline item you want to delete.',
		),
	}),
	'pipelineItems.deleteMany': z.strictObject({
		PipelineItemIds: z
			.array(id)
			.describe('Ids of pipeline items to delete, limit 5000.'),
		PipelineId: id.describe(
			'Id of associated pipeline (can only delete items from 1 pipeline at a time.)',
		),
	}),
	'pipelineItems.get': z.strictObject({
		PipelineItemId: id.describe('The id of the pipeline item to get.'),
	}),
	'pipelineItems.search': z.strictObject({
		PipelineId: id.describe(
			"The pipeline item you'd like to return pipeline items for.",
		),
		UserFilter: z
			.array(id)
			.optional()
			.describe(
				"If you'd like to only see pipeline items entered by specific users, pass their UserIds into this field and we'll filter the results to only show those users'... Passing an empty array will return results for all users whose contacts you have read access to.",
			),
		StatusFilter: z
			.array(id)
			.optional()
			.describe(
				"If you'd like to see pipeline items in a certain set of statuses, you can pass in the StatusId into this field we'll filter the results to only show pipeline...",
			),
		AdvancedFilters: z
			.array(
				z.strictObject({
					Name: z.string(),
					Operation: z.string(),
					Value: value.nullable().optional(),
				}),
			)
			.optional()
			.describe('List of filters to apply to search results.'),
		SortBy: z
			.enum(['Status', 'DateCreated', 'LastUpdate'])
			.optional()
			.describe('Which field to sort by; by default, will use status.'),
		SortDirection: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe('Direction for sort order.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'pipelineItems.listForContact': z.strictObject({
		ContactId: id.describe('The id of the contact to get pipeline items for.'),
	}),
	'relationships.create': z.strictObject({
		ContactId1: z
			.string()
			.optional()
			.describe('The Id of the first contact or company in the relationship.'),
		ContactId2: z
			.string()
			.optional()
			.describe('The Id of the first contact or company in the relationship.'),
		Note: z
			.string()
			.optional()
			.describe('A note to describe the nature of the relationship.'),
	}),
	'relationships.update': z.strictObject({
		RelationshipId: id.describe('The id of the relationship you want to edit.'),
		Note: z
			.string()
			.describe('A note to describe the nature of the relationship.'),
	}),
	'relationships.delete': z.strictObject({
		RelationshipId: id.describe(
			'The id of the relationship you want to delete.',
		),
	}),
	'relationships.get': z.strictObject({
		RelationshipId: id.describe('The id of the relationship you want to get.'),
	}),
	'relationships.listForContact': z.strictObject({
		ContactId: id.describe(
			'The id of the contact whose relationships you want to get.',
		),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'tasks.create': z.strictObject({
		Name: z.string().describe('The name of the task.'),
		DueDate: z
			.string()
			.optional()
			.describe(
				'The date a task should start appearing on the Workspace and in the daily agenda email.',
			),
		AssignedTo: id.optional().describe('Which user this task is assigned to.'),
		CalendarId: id
			.optional()
			.describe('Which calendar this task will be categorized under.'),
		Description: z
			.string()
			.optional()
			.describe(
				"Additional details you want to remember about the task that don't fit in the task name.",
			),
		ContactId: id
			.optional()
			.describe(
				'The Id for the contact or company you want to attach this task to.',
			),
	}),
	'tasks.update': z.strictObject({
		TaskId: id.describe('The Id of the task you want to edit.'),
		Name: z.string().nullable().optional().describe('The name of the task.'),
		DueDate: z
			.string()
			.nullable()
			.optional()
			.describe(
				'The date a task should start appearing on the Workspace and in the daily agenda email.',
			),
		AssignedTo: id
			.nullable()
			.optional()
			.describe('Which user this task is assigned to.'),
		CalendarId: id
			.nullable()
			.optional()
			.describe('Which calendar this task will be categorized under.'),
		Description: z
			.string()
			.nullable()
			.optional()
			.describe(
				"Additional details you want to remember about the task that don't fit in the task name.",
			),
		ContactId: id
			.nullable()
			.optional()
			.describe(
				'The Id for the contact or company you want to attach this task to.',
			),
		IsComplete: z
			.boolean()
			.nullable()
			.optional()
			.describe('Mark the task as complete ( true ) or incomplete ( false ).'),
	}),
	'tasks.delete': z.strictObject({
		TaskId: id.describe('The Id of the task you want to delete.'),
	}),
	'tasks.get': z.strictObject({
		TaskId: id.describe('The Id of the task you want to get.'),
	}),
	'tasks.list': z.strictObject({
		StartDate: z.string().describe('The lower bound of dates to fetch.'),
		EndDate: z.string().describe('The upper bound of dates to fetch.'),
		UserFilter: z
			.array(id)
			.optional()
			.describe(
				"If you'd like to only see tasks assigned to specific users, pass their UserIds into this field and we'll filter the results to only show those users' tasks.",
			),
		ContactId: id
			.optional()
			.describe(
				'If you specify this parameter, all past and future tasks will be returned for the corresponding Contact regardless of CompletionStatus.',
			),
		CompletionStatus: z
			.enum(['Both', 'Incomplete', 'Complete'])
			.optional()
			.describe('Get tasks based on task complete status'),
		SortDirection: z
			.enum(['Ascending', 'Descending'])
			.optional()
			.describe(
				'Whether the results should be sorted in ascending or descending order.',
			),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'tasks.listForContact': z.strictObject({
		ContactId: id.describe('The contact to get tasks for.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'calendars.list': z.strictObject({}),
	'customFields.create': z.strictObject({
		Name: z.string().describe('The name of the custom field'),
		RecordType: z
			.enum(['Contact', 'Company', 'Pipeline', 'PublicForm'])
			.optional()
			.describe('The type of record this field is associated with.'),
		Type: z
			.enum([
				'Dropdown',
				'RadioList',
				'Checkbox',
				'Number',
				'Date',
				'Text',
				'TextArea',
				'ContactLink',
				'FileLink',
				'Currency',
				'Section',
				'Signature',
				'SectionHeader',
				'TextBlock',
				'Website',
				'Email',
				'Phone',
				'Address',
			])
			.describe("The type of field you'd like to create."),
		PipelineId: id
			.optional()
			.describe(
				'If this is a pipeline field, the id of the pipeline this field is attached to.',
			),
		IsRequired: z.boolean().optional().describe('Whether a field is required.'),
		ShowOnActiveBadge: z
			.boolean()
			.optional()
			.describe(
				'Whether this field will display on active pipeline item badge.',
			),
		ShowOnClosedBadge: z
			.boolean()
			.optional()
			.describe(
				'Whether this field will display on closed pipeline item badge.',
			),
		ShowOnReport: z
			.boolean()
			.optional()
			.describe('Whether this field will display on pipeline report.'),
		UsesInternationalFormat: z
			.boolean()
			.optional()
			.describe(
				'Whether this field will use the International Format to display information.',
			),
		FormatNumber: z
			.boolean()
			.optional()
			.describe('Whether this field will format numbers.'),
		Options: z
			.array(z.string())
			.optional()
			.describe('The options for a dropdown or checkbox field.'),
		ShowOnCalendar: z
			.boolean()
			.optional()
			.describe(
				'For date fields only; indicates if the field should populate the calendar or not.',
			),
		AnnualDate: z
			.boolean()
			.optional()
			.describe(
				'For date fields only; indicates if the date is one-time or if it repeats annually.',
			),
		DateDisplaySettings: z
			.union([
				z.strictObject({
					Display: z.enum(['Text', 'Icon', 'IconText']),
					Icon: z.string(),
					Label: z.string(),
				}),
				z.array(
					z.strictObject({
						Display: z.enum(['Text', 'Icon', 'IconText']),
						Icon: z.string(),
						Label: z.string(),
					}),
				),
			])
			.optional()
			.describe(
				"For date fields, the settings to customize the appearance of the field on the user's calendar.",
			),
		IsSingleLink: z
			.boolean()
			.optional()
			.describe(
				'For field types that support multiple items (e.g. Contact link, Email, Phone, Address, and Website fields), indicates whether to restrict the field to a single...',
			),
		HideTypeLabels: z
			.boolean()
			.optional()
			.describe(
				'For custom Email, Phone, and Address fields, indicates whether to hide type labels such as Home and Work in the CRM.',
			),
		MultiFieldType: z
			.array(
				z.strictObject({ Value: z.string(), TypeId: id.nullable().optional() }),
			)
			.optional()
			.describe(
				'The list of available type labels, such as Home and Work, for this Email, Phone, or Address field.',
			),
		SectionDisplaySettings: z
			.union([
				z.strictObject({
					Icon: z.string().nullable().optional(),
					Color: z.string().nullable().optional(),
					IsCollapsedByDefault: z.boolean().nullable().optional(),
				}),
				z.array(
					z.strictObject({
						Icon: z.string().nullable().optional(),
						Color: z.string().nullable().optional(),
						IsCollapsedByDefault: z.boolean().nullable().optional(),
					}),
				),
			])
			.optional()
			.describe(
				'For field sections, the settings to customize the appearance of the section.',
			),
		CurrencyDisplaySettings: z
			.union([
				z.strictObject({
					CurrencyType: z.enum(['$', '€', '£', '¥', '₹', 'Custom']),
					CurrencySymbol: z.string(),
					NumberOfDecimalPlaces: z.enum(['0', '1', '2', '3']),
					SymbolPlacement: z.enum([
						'LeftNoSpace',
						'LeftWithSpace',
						'RightNoSpace',
						'RightWithSpace',
					]),
				}),
				z.array(
					z.strictObject({
						CurrencyType: z.enum(['$', '€', '£', '¥', '₹', 'Custom']),
						CurrencySymbol: z.string(),
						NumberOfDecimalPlaces: z.enum(['0', '1', '2', '3']),
						SymbolPlacement: z.enum([
							'LeftNoSpace',
							'LeftWithSpace',
							'RightNoSpace',
							'RightWithSpace',
						]),
					}),
				),
			])
			.optional()
			.describe(
				'For currency fields, the settings to customize the appearance of the field.',
			),
		DefaultValue: z
			.string()
			.optional()
			.describe(
				'For Text and TextArea fields only; the default value to populate when creating new records.',
			),
	}),
	'customFields.update': z.strictObject({
		CustomFieldId: id.describe("The Id of the custom field you'd like to edit"),
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the custom field'),
		IsRequired: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether a field is required.'),
		ShowOnActiveBadge: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether this field will display on active pipeline item badge.',
			),
		ShowOnClosedBadge: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether this field will display on closed pipeline item badge.',
			),
		ShowOnReport: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether this field will display on pipeline report.'),
		UsesInternationalFormat: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether this field will use the International Format to display information.',
			),
		FormatNumber: z
			.boolean()
			.nullable()
			.optional()
			.describe('Whether this field will format numbers.'),
		ShowOnCalendar: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For date fields only; indicates if the field should populate the calendar or not.',
			),
		AnnualDate: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For date fields only; indicates if the date is one-time or if it repeats annually.',
			),
		DateDisplaySettings: z
			.union([
				z.strictObject({
					Display: z.enum(['Text', 'Icon', 'IconText']),
					Icon: z.string(),
					Label: z.string(),
				}),
				z.array(
					z.strictObject({
						Display: z.enum(['Text', 'Icon', 'IconText']),
						Icon: z.string(),
						Label: z.string(),
					}),
				),
			])
			.nullable()
			.optional()
			.describe(
				"For date fields, the settings to customize the appearance of the field on the user's calendar.",
			),
		IsSingleLink: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For field types that support multiple items (e.g. Contact link, Email, Phone, Address, and Website fields), indicates whether to restrict the field to a single...',
			),
		HideTypeLabels: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'For custom Email, Phone, and Address fields, indicates whether to hide type labels such as Home and Work in the CRM.',
			),
		SectionDisplaySettings: z
			.union([
				z.strictObject({
					Icon: z.string().nullable().optional(),
					Color: z.string().nullable().optional(),
					IsCollapsedByDefault: z.boolean().nullable().optional(),
				}),
				z.array(
					z.strictObject({
						Icon: z.string().nullable().optional(),
						Color: z.string().nullable().optional(),
						IsCollapsedByDefault: z.boolean().nullable().optional(),
					}),
				),
			])
			.nullable()
			.optional()
			.describe(
				'For field sections, the settings to customize the appearance of the section.',
			),
		CurrencyDisplaySettings: z
			.union([
				z.strictObject({
					CurrencyType: z.enum(['$', '€', '£', '¥', '₹', 'Custom']),
					CurrencySymbol: z.string(),
					NumberOfDecimalPlaces: z.enum(['0', '1', '2', '3']),
					SymbolPlacement: z.enum([
						'LeftNoSpace',
						'LeftWithSpace',
						'RightNoSpace',
						'RightWithSpace',
					]),
				}),
				z.array(
					z.strictObject({
						CurrencyType: z.enum(['$', '€', '£', '¥', '₹', 'Custom']),
						CurrencySymbol: z.string(),
						NumberOfDecimalPlaces: z.enum(['0', '1', '2', '3']),
						SymbolPlacement: z.enum([
							'LeftNoSpace',
							'LeftWithSpace',
							'RightNoSpace',
							'RightWithSpace',
						]),
					}),
				),
			])
			.nullable()
			.optional()
			.describe(
				'For currency fields, the settings to customize the appearance of the field.',
			),
		DefaultValue: z
			.string()
			.nullable()
			.optional()
			.describe(
				'For Text and TextArea fields only; the default value to populate when creating new records.',
			),
	}),
	'customFields.delete': z.strictObject({
		CustomFieldId: id
			.optional()
			.describe("The ID for the custom field you'd like to delete"),
		SectionDeletesFields: z
			.boolean()
			.optional()
			.describe(
				'For Sections only, if the fields inside this section should be deleted too.',
			),
	}),
	'customFields.get': z.strictObject({
		CustomFieldId: id.describe("The ID for the custom field you'd like to get"),
	}),
	'customFields.list': z.strictObject({
		IncludeArchivedFields: z
			.boolean()
			.optional()
			.describe(
				'Whether deleted custom fields should be included in the result.',
			),
		RecordType: z
			.enum(['Contact', 'Company', 'Pipeline'])
			.nullable()
			.optional()
			.describe(
				'If you want fields for a specific record type, then you can set the record type here.',
			),
		PipelineId: id
			.optional()
			.describe(
				"If you are requesting pipeline fields, you can pass in a specific PipelineId for just one pipeline's custom fields.",
			),
		IncludeSections: z
			.boolean()
			.optional()
			.describe('If sections should be returned.'),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'groups.create': z.strictObject({
		Name: z.string().describe('The name of the group.'),
		Sharing: z
			.enum(['Public', 'Private', 'Teams'])
			.optional()
			.describe(
				"Who should be able to see this group? By default, groups are private and can only be seen by the user who creates the group (Note: This doesn't mean the contacts in the group are private, just the group and group memberships are private). If you're an admin, you can make it public so all users can see the group (again, this won't impact contact permissions) or assign the group to another user. If you're using the teams feature, you can limit group access to only members of specific teams.",
			),
		TeamIds: z
			.array(id)
			.optional()
			.describe(
				'If you passed Team as the sharing option, you must also pass at least one TeamId so we know which team(s) can see this group.',
			),
		Color: z
			.enum([
				'Blue',
				'LightBlue',
				'Cyan',
				'Teal',
				'Green',
				'LimeGreen',
				'Yellow',
				'Orange',
				'Red',
				'Pink',
				'Magenta',
				'Purple',
				'Indigo',
				'Gray',
			])
			.nullable()
			.optional()
			.describe('Color of the group.'),
	}),
	'groups.update': z.strictObject({
		GroupId: id.describe('The Id of the group you want to edit.'),
		Name: z.string().nullable().optional().describe('The name of the group.'),
		Color: z
			.enum([
				'Blue',
				'LightBlue',
				'Cyan',
				'Teal',
				'Green',
				'LimeGreen',
				'Yellow',
				'Orange',
				'Red',
				'Pink',
				'Magenta',
				'Purple',
				'Indigo',
				'Gray',
			])
			.nullable()
			.optional()
			.describe('Color of the group.'),
	}),
	'groups.delete': z.strictObject({
		GroupId: id.describe('The Id of the group you want to delete.'),
	}),
	'groups.get': z.strictObject({
		GroupId: id.describe('The Id of the group you want to retrieve.'),
	}),
	'groups.list': z.strictObject({
		ReturnNumberOfContacts: z
			.boolean()
			.optional()
			.describe(
				'If set to true, will also return the number of contacts in each group.',
			),
		MaxNumberOfResults: z
			.number()
			.int()
			.optional()
			.describe('How many results should be returned from a single API call?'),
		Page: z
			.number()
			.int()
			.optional()
			.describe(
				'If there are more results than MaxNumberOfResults , you can call this function again with an incremented Page value to get the next page of results.',
			),
	}),
	'pipelineStatuses.create': z.strictObject({
		PipelineId: id.describe('Which pipeline to add the status to.'),
		Name: z.string().describe('The name of the status.'),
		IsActive: z
			.boolean()
			.optional()
			.describe(
				'Whether the status indicates an active or closed step in the pipeline.',
			),
		Color: z.string().optional().describe('A color for the status.'),
	}),
	'pipelineStatuses.update': z.strictObject({
		StatusId: id.describe('The status to edit.'),
		Name: z.string().describe('The name of the status.'),
		IsActive: z
			.boolean()
			.nullable()
			.optional()
			.describe(
				'Whether the status indicates an active or closed step in the pipeline.',
			),
		Color: z.string().nullable().optional().describe('A color for the status.'),
	}),
	'pipelineStatuses.delete': z.strictObject({
		StatusId: id.describe('The id of the pipeline status to delete.'),
	}),
	'pipelineStatuses.list': z.strictObject({
		PipelineId: id
			.optional()
			.describe('If included, only fetch statuses for this pipeline.'),
	}),
	'pipelines.create': z.strictObject({
		Name: z.string().describe('The name of the pipeline.'),
		Icon: z.string().describe('The image associated with the pipeline.'),
		Permissions: z
			.enum(['Public', 'TeamSharing'])
			.optional()
			.describe(
				'Determines whether the pipeline will be shared with all users (Public) or only certain teams of users (TeamSharing). If Permissions is set to TeamSharing, TeamIds must be defined.',
			),
		TeamIds: z
			.array(id)
			.optional()
			.describe(
				'If Permissions are set to TeamSharing, this is the array of Team Ids that the pipeline should be shared with.',
			),
	}),
	'pipelines.update': z.strictObject({
		PipelineId: id.describe('The id of the pipeline to edit.'),
		Name: z
			.string()
			.nullable()
			.optional()
			.describe('The name of the pipeline.'),
		Icon: z
			.string()
			.nullable()
			.optional()
			.describe('The image associated with the pipeline.'),
	}),
	'pipelines.delete': z.strictObject({
		PipelineId: id.describe('The Id of the pipeline to be deleted'),
	}),
	'pipelines.get': z.strictObject({
		PipelineId: id.describe('The Id of the pipeline to get'),
	}),
	'pipelines.list': z.strictObject({
		IncludeArchivedPipelines: z
			.boolean()
			.optional()
			.describe(
				'Whether or not to include information on pipelines that have been deleted',
			),
		IncludeCustomFields: z
			.boolean()
			.optional()
			.describe(
				'Whether to fetch all of the custom fields associated with each pipeline',
			),
		IncludeHiddenPipelines: z
			.boolean()
			.optional()
			.describe(
				'Whether to fetch pipelines that the user does not have permission to see. For admins only',
			),
	}),
	'teams.create': z.strictObject({
		Name: z.string().describe('The name of the team.'),
		UserIdList: z
			.array(id)
			.optional()
			.describe(
				'If passed, this parameter will set the users in the team equal to the contents of the array. This means that if you pass an empty array, all users will be removed from that team.',
			),
	}),
	'teams.update': z.strictObject({
		TeamId: id.describe('The id of the team.'),
		Name: z.string().nullable().optional().describe('The name of the team.'),
		UserIdList: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'If passed, this parameter will set the users in the team equal to the contents of the array. This means that if you pass an empty array, all users will be removed from that team.',
			),
	}),
	'teams.delete': z.strictObject({
		TeamId: id.describe('The id of the team.'),
	}),
	'teams.get': z.strictObject({ TeamId: id.describe('The id of the team.') }),
	'teams.list': z.strictObject({}),
	'users.current': z.strictObject({}),
	'users.list': z.strictObject({}),
	'webhookSubscriptions.create': z.strictObject({
		EndpointUrl: z.string().describe('URL of webhook target.'),
		Events: z
			.array(z.string())
			.describe('List of events that will trigger send.'),
		WebhookScope: z
			.enum(['User', 'Account'])
			.describe(
				"'User' to report events for just this user, or 'Account' for all users on the account.",
			),
	}),
	'webhookSubscriptions.get': z.strictObject({
		WebhookId: id.describe('ID of webhook to get.'),
	}),
	'webhookSubscriptions.list': z.strictObject({
		IncludeArchived: z
			.boolean()
			.optional()
			.describe('If true, will include archived webhooks.'),
	}),
	'webhookSubscriptions.delete': z.strictObject({
		WebhookId: id.describe('ID of webhook to delete.'),
	}),
	'pipelineItems.createAndRunAutomation': z
		.looseObject({
			ContactId: id.describe(
				'The id of the contact this pipeline item will be attached to.',
			),
			PipelineId: id.describe(
				'The id of the pipeline this pipeline item should be added to.',
			),
			StatusId: id.describe(
				'The id of the status where this pipeline item should be placed.',
			),
			Note: z
				.string()
				.optional()
				.describe(
					'You can optionally add a note to this pipeline item, which will show up in the history for this pipeline item.',
				),
		})
		.catchall(value),
	'pipelineItems.updateAndRunAutomation': z
		.looseObject({
			PipelineItemId: id.describe('The id of the pipeline item to edit.'),
			StatusId: id.describe(
				'The id of the status where this pipeline item should be placed.',
			),
			Note: z
				.string()
				.nullable()
				.optional()
				.describe(
					'You can optionally add a note to this pipeline item, which will show up in the history for this pipeline item.',
				),
		})
		.catchall(value),
	'groups.share': z.strictObject({
		GroupId: id.describe('The Id of the group you want to edit.'),
		Sharing: z
			.enum(['Public', 'Private', 'Teams'])
			.nullable()
			.describe(
				"Who should be able to see this group? By default, groups are private and can only be seen by the user who creates the group (Note: This doesn't mean the contacts in the group are private, just the group and group memberships are private). If you're an admin, you can make it public so all users can see the group (again, this won't impact contact permissions) or assign the group to another user. If you're using the teams feature, you can limit group access to only members of specific teams.",
			),
		TeamIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'If you passed Team as the sharing option, you must also pass at least one TeamId so we know which team(s) can see this group.',
			),
	}),
	'pipelines.share': z.strictObject({
		PipelineId: id.describe('The id of the pipeline to edit.'),
		Permissions: z
			.enum(['Public', 'TeamSharing'])
			.describe(
				'Determines whether the pipeline will be shared with all users (Public) or only certain teams of users (TeamSharing). If Permissions is set to TeamSharing, TeamIds must be defined.',
			),
		TeamIds: z
			.array(id)
			.nullable()
			.optional()
			.describe(
				'If Permissions are set to TeamSharing, this is the array of Team Ids that the pipeline should be shared with.',
			),
	}),
	'customFields.replaceOptions': z.strictObject({
		CustomFieldId: id.describe("The Id of the custom field you'd like to edit"),
		Options: z
			.array(
				z.strictObject({
					Option: z.string(),
					OptionId: id.nullable().optional(),
				}),
			)
			.describe(
				'The options for a dropdown or checkbox field. To delete an existing option, leave its OptionId out of the array.',
			),
	}),
	'files.upload': z.strictObject({ ContactId: id, File: FileInputSchema }),
	'files.download': z.strictObject({ FileId: id }),
} as const;
export const lessannoyingcrmEndpointOutputSchemas = {
	'contacts.create': z.looseObject({ ContactId: number }),
	'contacts.update': z.null(),
	'contacts.delete': z.null(),
	'contacts.get': z.looseObject({
		ContactId: number,
		AssignedTo: number.nullish(),
		IsCompany: z.boolean().nullish(),
		CompanyId: number.nullish(),
		Name: z
			.looseObject({
				Salutation: z.string().nullish(),
				FirstName: z.string().nullish(),
				MiddleName: z.string().nullish(),
				LastName: z.string().nullish(),
				Suffix: z.string().nullish(),
			})
			.nullish(),
		Email: z
			.array(
				z.looseObject({
					Text: z.string().nullish(),
					Type: z.string().nullish(),
					TypeId: number.nullish(),
				}),
			)
			.nullish(),
		Phone: z
			.array(
				z.looseObject({
					Text: z.string().nullish(),
					Type: z.string().nullish(),
					TypeId: number.nullish(),
				}),
			)
			.nullish(),
		'Company Name': z.string().nullish(),
		'Job Title': z.string().nullish(),
		Address: z
			.array(
				z.looseObject({
					Street: z.string().nullish(),
					City: z.string().nullish(),
					State: z.string().nullish(),
					Zip: z.string().nullish(),
					Country: z.string().nullish(),
					Type: z.string().nullish(),
					TypeId: number.nullish(),
				}),
			)
			.nullish(),
		'Background Info': z.string().nullish(),
		Website: z.array(z.looseObject({ Text: z.string().nullish() })).nullish(),
		Birthday: z.string().nullish(),
		CompanyMetaData: z
			.looseObject({ CompanyName: z.string().nullish() })
			.nullish(),
		DateCreated: z.string().nullish(),
		LastUpdate: z.string().nullish(),
		UserMetaData: z
			.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
			})
			.nullish(),
	}),
	'contacts.getMany': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.union([
				z.looseObject({
					ContactId: number.nullish(),
					AssignedTo: number.nullish(),
					IsCompany: z.boolean().nullish(),
					CompanyId: number.nullish(),
					Name: z
						.looseObject({
							Salutation: z.string().nullish(),
							FirstName: z.string().nullish(),
							MiddleName: z.string().nullish(),
							LastName: z.string().nullish(),
							Suffix: z.string().nullish(),
						})
						.nullish(),
					Email: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Phone: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Company Name': z.string().nullish(),
					'Job Title': z.string().nullish(),
					Address: z
						.array(
							z.looseObject({
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Zip: z.string().nullish(),
								Country: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Background Info': z.string().nullish(),
					Website: z
						.array(z.looseObject({ Text: z.string().nullish() }))
						.nullish(),
					Birthday: z.string().nullish(),
					CompanyMetaData: z
						.looseObject({ CompanyName: z.string().nullish() })
						.nullish(),
					DateCreated: z.string().nullish(),
					LastUpdate: z.string().nullish(),
					UserMetaData: z
						.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					ContactId: number.nullish(),
					AssignedTo: number.nullish(),
					IsCompany: z.boolean().nullish(),
					'Company Name': z.string().nullish(),
					Email: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Phone: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Address: z
						.array(
							z.looseObject({
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Zip: z.string().nullish(),
								Country: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Background Info': z.string().nullish(),
					Website: z
						.array(z.looseObject({ Text: z.string().nullish() }))
						.nullish(),
					DateCreated: z.string().nullish(),
					LastUpdate: z.string().nullish(),
					UserMetaData: z
						.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
	}),
	'contacts.search': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.union([
				z.looseObject({
					ContactId: number.nullish(),
					AssignedTo: number.nullish(),
					IsCompany: z.boolean().nullish(),
					CompanyId: number.nullish(),
					Name: z
						.looseObject({
							Salutation: z.string().nullish(),
							FirstName: z.string().nullish(),
							MiddleName: z.string().nullish(),
							LastName: z.string().nullish(),
							Suffix: z.string().nullish(),
						})
						.nullish(),
					Email: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Phone: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Company Name': z.string().nullish(),
					'Job Title': z.string().nullish(),
					Address: z
						.array(
							z.looseObject({
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Zip: z.string().nullish(),
								Country: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Background Info': z.string().nullish(),
					Website: z
						.array(z.looseObject({ Text: z.string().nullish() }))
						.nullish(),
					Birthday: z.string().nullish(),
					CompanyMetaData: z
						.looseObject({ CompanyName: z.string().nullish() })
						.nullish(),
					DateCreated: z.string().nullish(),
					LastUpdate: z.string().nullish(),
					UserMetaData: z
						.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						})
						.nullish(),
				}),
				z.looseObject({
					ContactId: number.nullish(),
					AssignedTo: number.nullish(),
					IsCompany: z.boolean().nullish(),
					'Company Name': z.string().nullish(),
					Email: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Phone: z
						.array(
							z.looseObject({
								Text: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					Address: z
						.array(
							z.looseObject({
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Zip: z.string().nullish(),
								Country: z.string().nullish(),
								Type: z.string().nullish(),
								TypeId: number.nullish(),
							}),
						)
						.nullish(),
					'Background Info': z.string().nullish(),
					Website: z
						.array(z.looseObject({ Text: z.string().nullish() }))
						.nullish(),
					DateCreated: z.string().nullish(),
					LastUpdate: z.string().nullish(),
					UserMetaData: z
						.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						})
						.nullish(),
				}),
			]),
		),
	}),
	'emails.log': z.looseObject({ EmailId: number }),
	'emails.get': z.looseObject({
		EmailId: number,
		ContactIds: z.array(number).nullish(),
		ContactMetaData: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					AssignedTo: number.nullish(),
				}),
			)
			.nullish(),
		From: z
			.looseObject({
				Address: z.string().nullish(),
				Name: z.string().nullish(),
			})
			.nullish(),
		To: z
			.array(
				z.looseObject({
					Address: z.string().nullish(),
					Name: z.string().nullish(),
				}),
			)
			.nullish(),
		Cc: z
			.array(
				z.looseObject({
					Address: z.string().nullish(),
					Name: z.string().nullish(),
				}),
			)
			.nullish(),
		Subject: z.string().nullish(),
		Body: z.string().nullish(),
		Date: z.string().nullish(),
		UserId: number.nullish(),
	}),
	'emails.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				EmailId: number.nullish(),
				ContactIds: z.array(number).nullish(),
				ContactMetaData: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							AssignedTo: number.nullish(),
						}),
					)
					.nullish(),
				From: z
					.looseObject({
						Address: z.string().nullish(),
						Name: z.string().nullish(),
					})
					.nullish(),
				To: z
					.array(
						z.looseObject({
							Address: z.string().nullish(),
							Name: z.string().nullish(),
						}),
					)
					.nullish(),
				Cc: z
					.array(
						z.looseObject({
							Address: z.string().nullish(),
							Name: z.string().nullish(),
						}),
					)
					.nullish(),
				Subject: z.string().nullish(),
				Body: z.string().nullish(),
				Date: z.string().nullish(),
				UserId: number.nullish(),
			}),
		),
	}),
	'emails.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				EmailId: number.nullish(),
				ContactIds: z.array(number).nullish(),
				ContactMetaData: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							AssignedTo: number.nullish(),
						}),
					)
					.nullish(),
				From: z
					.looseObject({
						Address: z.string().nullish(),
						Name: z.string().nullish(),
					})
					.nullish(),
				To: z
					.array(
						z.looseObject({
							Address: z.string().nullish(),
							Name: z.string().nullish(),
						}),
					)
					.nullish(),
				Cc: z
					.array(
						z.looseObject({
							Address: z.string().nullish(),
							Name: z.string().nullish(),
						}),
					)
					.nullish(),
				Subject: z.string().nullish(),
				Body: z.string().nullish(),
				Date: z.string().nullish(),
				UserId: number.nullish(),
			}),
		),
	}),
	'emails.delete': z.null(),
	'events.create': z.looseObject({ EventId: number }),
	'events.update': z.null(),
	'events.delete': z.null(),
	'events.get': z.looseObject({
		EventId: number,
		Name: z.string().nullish(),
		StartDate: z.string().nullish(),
		EndDate: z.string().nullish(),
		OriginalStartDate: z.string().nullish(),
		OriginalEndDate: z.string().nullish(),
		Location: z.string().nullish(),
		Description: z.string().nullish(),
		IsAllDay: z.boolean().nullish(),
		IsRecurring: z.boolean().nullish(),
		RecurrenceEventId: number.nullish(),
		RecurrenceRule: z.string().nullish(),
		EndRecurrenceDate: z.string().nullish(),
		Status: z.string().nullish(),
		SeriesNumber: number.nullish(),
		IsException: z.boolean().nullish(),
		DateCreated: z.string().nullish(),
		DateUpdated: z.string().nullish(),
		ContactIds: z.array(number).nullish(),
		UserIds: z.array(number).nullish(),
		Attendees: z
			.array(
				z.looseObject({
					IsUser: z.boolean().nullish(),
					AttendeeId: number.nullish(),
					AttendanceStatus: z.string().nullish(),
				}),
			)
			.nullish(),
		CalendarId: number.nullish(),
		ContactMetaData: z
			.array(
				z.looseObject({
					Name: z.string().nullish(),
					AssignedTo: number.nullish(),
				}),
			)
			.nullish(),
		UserMetaData: z
			.array(
				z.looseObject({
					FirstName: z.string().nullish(),
					LastName: z.string().nullish(),
				}),
			)
			.nullish(),
		CalendarMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
	}),
	'events.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				EventId: number.nullish(),
				Name: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				OriginalStartDate: z.string().nullish(),
				OriginalEndDate: z.string().nullish(),
				Location: z.string().nullish(),
				Description: z.string().nullish(),
				IsAllDay: z.boolean().nullish(),
				IsRecurring: z.boolean().nullish(),
				RecurrenceEventId: number.nullish(),
				RecurrenceRule: z.string().nullish(),
				EndRecurrenceDate: z.string().nullish(),
				Status: z.string().nullish(),
				SeriesNumber: number.nullish(),
				IsException: z.boolean().nullish(),
				DateCreated: z.string().nullish(),
				DateUpdated: z.string().nullish(),
				ContactIds: z.array(number).nullish(),
				UserIds: z.array(number).nullish(),
				Attendees: z
					.array(
						z.looseObject({
							IsUser: z.boolean().nullish(),
							AttendeeId: number.nullish(),
							AttendanceStatus: z.string().nullish(),
						}),
					)
					.nullish(),
				CalendarId: number.nullish(),
				ContactMetaData: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							AssignedTo: number.nullish(),
						}),
					)
					.nullish(),
				UserMetaData: z
					.array(
						z.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						}),
					)
					.nullish(),
				CalendarMetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
			}),
		),
	}),
	'events.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				EventId: number.nullish(),
				Name: z.string().nullish(),
				StartDate: z.string().nullish(),
				EndDate: z.string().nullish(),
				OriginalStartDate: z.string().nullish(),
				OriginalEndDate: z.string().nullish(),
				Location: z.string().nullish(),
				Description: z.string().nullish(),
				IsAllDay: z.boolean().nullish(),
				IsRecurring: z.boolean().nullish(),
				RecurrenceEventId: number.nullish(),
				RecurrenceRule: z.string().nullish(),
				EndRecurrenceDate: z.string().nullish(),
				Status: z.string().nullish(),
				SeriesNumber: number.nullish(),
				IsException: z.boolean().nullish(),
				DateCreated: z.string().nullish(),
				DateUpdated: z.string().nullish(),
				ContactIds: z.array(number).nullish(),
				UserIds: z.array(number).nullish(),
				Attendees: z
					.array(
						z.looseObject({
							IsUser: z.boolean().nullish(),
							AttendeeId: number.nullish(),
							AttendanceStatus: z.string().nullish(),
						}),
					)
					.nullish(),
				CalendarId: number.nullish(),
				ContactMetaData: z
					.array(
						z.looseObject({
							Name: z.string().nullish(),
							AssignedTo: number.nullish(),
						}),
					)
					.nullish(),
				UserMetaData: z
					.array(
						z.looseObject({
							FirstName: z.string().nullish(),
							LastName: z.string().nullish(),
						}),
					)
					.nullish(),
				CalendarMetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
			}),
		),
	}),
	'files.get': z.looseObject({
		FileId: number,
		CreatedBy: number.nullish(),
		FileType: z.string().nullish(),
		DateCreated: z.string().nullish(),
		FileName: z.string().nullish(),
		DisplayName: z.string().nullish(),
		FileSize: number.nullish(),
		ParentId: number.nullish(),
		IsPrimary: z.boolean().nullish(),
		DateDeleted: z.string().nullish(),
		NumVersions: number.nullish(),
		FileUrl: z.string().nullish(),
	}),
	'files.listForContact': z.array(
		z.looseObject({
			FileId: number.nullish(),
			CreatedBy: number.nullish(),
			FileType: z.string().nullish(),
			DateCreated: z.string().nullish(),
			FileName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			FileSize: number.nullish(),
			ParentId: number.nullish(),
			IsPrimary: z.boolean().nullish(),
			DateDeleted: z.string().nullish(),
			NumVersions: number.nullish(),
			FileUrl: z.string().nullish(),
		}),
	),
	'groups.addContact': z.null(),
	'groups.removeContact': z.null(),
	'groups.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				ContactId: number.nullish(),
				GroupId: number.nullish(),
				GroupMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
			}),
		),
	}),
	'groups.listContacts': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				ContactId: number.nullish(),
				GroupId: number.nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'notes.create': z.looseObject({ NoteId: number }),
	'notes.update': z.null(),
	'notes.delete': z.null(),
	'notes.get': z.looseObject({
		NoteId: number,
		ContactId: number.nullish(),
		UserId: number.nullish(),
		DateCreated: z.string().nullish(),
		DateDisplayedInHistory: z.string().nullish(),
		Note: z.string().nullish(),
		ContactMetaData: z
			.looseObject({ Name: z.string().nullish(), AssignedTo: number.nullish() })
			.nullish(),
		UserMetaData: z
			.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
			})
			.nullish(),
		PipelineInfo: z
			.looseObject({
				PipelineId: number.nullish(),
				PipelineItemId: number.nullish(),
				StatusId: number.nullish(),
				PreviousStatusId: number.nullish(),
				PipelineMetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
				StatusMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
			})
			.nullish(),
		IsRichText: z.boolean().nullish(),
	}),
	'notes.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				NoteId: number.nullish(),
				ContactId: number.nullish(),
				UserId: number.nullish(),
				DateCreated: z.string().nullish(),
				DateDisplayedInHistory: z.string().nullish(),
				Note: z.string().nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
				UserMetaData: z
					.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
					})
					.nullish(),
				PipelineInfo: z
					.looseObject({
						PipelineId: number.nullish(),
						PipelineItemId: number.nullish(),
						StatusId: number.nullish(),
						PreviousStatusId: number.nullish(),
						PipelineMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
						StatusMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				IsRichText: z.boolean().nullish(),
			}),
		),
	}),
	'notes.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				NoteId: number.nullish(),
				ContactId: number.nullish(),
				UserId: number.nullish(),
				DateCreated: z.string().nullish(),
				DateDisplayedInHistory: z.string().nullish(),
				Note: z.string().nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
				UserMetaData: z
					.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
					})
					.nullish(),
				PipelineInfo: z
					.looseObject({
						PipelineId: number.nullish(),
						PipelineItemId: number.nullish(),
						StatusId: number.nullish(),
						PreviousStatusId: number.nullish(),
						PipelineMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
						StatusMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
					})
					.nullish(),
				IsRichText: z.boolean().nullish(),
			}),
		),
	}),
	'pipelineItems.create': z.looseObject({ PipelineItemId: number }),
	'pipelineItems.update': z.null(),
	'pipelineItems.delete': z.null(),
	'pipelineItems.deleteMany': z.looseObject({
		NumberProcessed: number,
		NumberSkipped: number.nullish(),
	}),
	'pipelineItems.get': z.looseObject({
		PipelineItemId: number,
		PipelineId: number.nullish(),
		StatusId: number.nullish(),
		ContactId: number.nullish(),
		DateCreated: z.string().nullish(),
		CreatedBy: number.nullish(),
		LastUpdate: z.string().nullish(),
		LastUpdatedBy: number.nullish(),
		NumberOfUpdates: number.nullish(),
		LastNote: z.string().nullish(),
		PipelineMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
		StatusMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
		ContactMetaData: z
			.looseObject({ Name: z.string().nullish(), AssignedTo: number.nullish() })
			.nullish(),
	}),
	'pipelineItems.search': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				PipelineItemId: number.nullish(),
				PipelineId: number.nullish(),
				StatusId: number.nullish(),
				ContactId: number.nullish(),
				DateCreated: z.string().nullish(),
				CreatedBy: number.nullish(),
				LastUpdate: z.string().nullish(),
				LastUpdatedBy: number.nullish(),
				NumberOfUpdates: number.nullish(),
				LastNote: z.string().nullish(),
				PipelineMetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
				StatusMetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'pipelineItems.listForContact': z.array(
		z.looseObject({
			PipelineId: number.nullish(),
			PipelineItems: z
				.array(
					z.looseObject({
						PipelineItemId: number.nullish(),
						PipelineId: number.nullish(),
						StatusId: number.nullish(),
						ContactId: number.nullish(),
						DateCreated: z.string().nullish(),
						CreatedBy: number.nullish(),
						LastUpdate: z.string().nullish(),
						LastUpdatedBy: number.nullish(),
						NumberOfUpdates: number.nullish(),
						LastNote: z.string().nullish(),
						PipelineMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
						StatusMetaData: z
							.looseObject({ Name: z.string().nullish() })
							.nullish(),
						ContactMetaData: z
							.looseObject({
								Name: z.string().nullish(),
								AssignedTo: number.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
	'relationships.create': z.looseObject({ RelationshipId: number }),
	'relationships.update': z.null(),
	'relationships.delete': z.null(),
	'relationships.get': z.looseObject({
		RelationshipId: number,
		ContactId1: number.nullish(),
		ContactId2: number.nullish(),
		Note: z.string().nullish(),
		CreatedBy: number.nullish(),
		DateCreated: z.string().nullish(),
		DateEdited: z.string().nullish(),
		Contact1MetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
		Contact2MetaData: z.looseObject({ Name: z.string().nullish() }).nullish(),
		CreatedByMetaData: z
			.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
			})
			.nullish(),
	}),
	'relationships.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				RelationshipId: number.nullish(),
				ContactId1: number.nullish(),
				ContactId2: number.nullish(),
				Note: z.string().nullish(),
				CreatedBy: number.nullish(),
				DateCreated: z.string().nullish(),
				DateEdited: z.string().nullish(),
				Contact1MetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
				Contact2MetaData: z
					.looseObject({ Name: z.string().nullish() })
					.nullish(),
				CreatedByMetaData: z
					.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'tasks.create': z.looseObject({ TaskId: number }),
	'tasks.update': z.null(),
	'tasks.delete': z.null(),
	'tasks.get': z.looseObject({
		TaskId: number,
		Name: z.string().nullish(),
		DueDate: z.string().nullish(),
		AssignedTo: number.nullish(),
		Description: z.string().nullish(),
		ContactId: number.nullish(),
		IsCompleted: z.boolean().nullish(),
		DateCompleted: z.string().nullish(),
		CalendarId: number.nullish(),
		DateCreated: z.string().nullish(),
		AssignedToMetaData: z
			.looseObject({
				FirstName: z.string().nullish(),
				LastName: z.string().nullish(),
			})
			.nullish(),
		ContactMetaData: z
			.looseObject({ Name: z.string().nullish(), AssignedTo: number.nullish() })
			.nullish(),
	}),
	'tasks.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				TaskId: number.nullish(),
				Name: z.string().nullish(),
				DueDate: z.string().nullish(),
				AssignedTo: number.nullish(),
				Description: z.string().nullish(),
				ContactId: number.nullish(),
				IsCompleted: z.boolean().nullish(),
				DateCompleted: z.string().nullish(),
				CalendarId: number.nullish(),
				DateCreated: z.string().nullish(),
				AssignedToMetaData: z
					.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
					})
					.nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'tasks.listForContact': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				TaskId: number.nullish(),
				Name: z.string().nullish(),
				DueDate: z.string().nullish(),
				AssignedTo: number.nullish(),
				Description: z.string().nullish(),
				ContactId: number.nullish(),
				IsCompleted: z.boolean().nullish(),
				DateCompleted: z.string().nullish(),
				CalendarId: number.nullish(),
				DateCreated: z.string().nullish(),
				AssignedToMetaData: z
					.looseObject({
						FirstName: z.string().nullish(),
						LastName: z.string().nullish(),
					})
					.nullish(),
				ContactMetaData: z
					.looseObject({
						Name: z.string().nullish(),
						AssignedTo: number.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'calendars.list': z.array(
		z.looseObject({
			CalendarId: number.nullish(),
			Name: z.string().nullish(),
			UserId: number.nullish(),
			IsPrimary: z.boolean().nullish(),
			Visibility: z.string().nullish(),
		}),
	),
	'customFields.create': z.looseObject({ CustomFieldId: number }),
	'customFields.update': z.null(),
	'customFields.delete': z.null(),
	'customFields.get': z.looseObject({
		CustomFieldId: number,
		Name: z.string().nullish(),
		RecordType: z.string().nullish(),
		IsDefaultField: z.boolean().nullish(),
		DateArchived: z.string().nullish(),
		Type: z.string().nullish(),
		IsRequired: z.boolean().nullish(),
		IsMultiField: z.boolean().nullish(),
		HideTypeLabels: z.boolean().nullish(),
		CompanyAutoComplete: z.boolean().nullish(),
		SectionId: number.nullish(),
		SectionDisplaySettings: z
			.array(
				z.looseObject({
					Icon: z.string().nullish(),
					Color: z.string().nullish(),
					IsCollapsedByDefault: z.boolean().nullish(),
				}),
			)
			.nullish(),
		FormColumn: number.nullish(),
		Options: z
			.array(
				z.looseObject({
					Option: z.string().nullish(),
					OptionId: number.nullish(),
				}),
			)
			.nullish(),
		UsesInternationalFormat: z.boolean().nullish(),
		IsTitle: z.boolean().nullish(),
		ShowOnActiveBadge: z.boolean().nullish(),
		ShowOnClosedBadge: z.boolean().nullish(),
		ShowOnReport: z.boolean().nullish(),
		PipelineId: number.nullish(),
		ShowOnCalendar: z.boolean().nullish(),
		DateDisplaySettings: z
			.array(
				z.looseObject({
					Display: z.string().nullish(),
					Icon: z.string().nullish(),
					Label: z.string().nullish(),
				}),
			)
			.nullish(),
		AnnualDate: z.boolean().nullish(),
		IsSingleLink: z.boolean().nullish(),
		CurrencyDisplaySettings: z
			.array(
				z.looseObject({
					CurrencyType: z.string().nullish(),
					CurrencySymbol: z.string().nullish(),
					NumberOfDecimalPlaces: number.nullish(),
					SymbolPlacement: z.string().nullish(),
				}),
			)
			.nullish(),
		MultiFieldType: z
			.array(
				z.looseObject({
					Value: z.string().nullish(),
					TypeId: number.nullish(),
				}),
			)
			.nullish(),
		DefaultValue: z.string().nullish(),
		Labels: z
			.looseObject({
				Street: z.string().nullish(),
				City: z.string().nullish(),
				State: z.string().nullish(),
				Zip: z.string().nullish(),
				Country: z.string().nullish(),
			})
			.nullish(),
	}),
	'customFields.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				CustomFieldId: number.nullish(),
				Name: z.string().nullish(),
				RecordType: z.string().nullish(),
				IsDefaultField: z.boolean().nullish(),
				DateArchived: z.string().nullish(),
				Type: z.string().nullish(),
				IsRequired: z.boolean().nullish(),
				IsMultiField: z.boolean().nullish(),
				HideTypeLabels: z.boolean().nullish(),
				CompanyAutoComplete: z.boolean().nullish(),
				SectionId: number.nullish(),
				SectionDisplaySettings: z
					.array(
						z.looseObject({
							Icon: z.string().nullish(),
							Color: z.string().nullish(),
							IsCollapsedByDefault: z.boolean().nullish(),
						}),
					)
					.nullish(),
				FormColumn: number.nullish(),
				Options: z
					.array(
						z.looseObject({
							Option: z.string().nullish(),
							OptionId: number.nullish(),
						}),
					)
					.nullish(),
				UsesInternationalFormat: z.boolean().nullish(),
				IsTitle: z.boolean().nullish(),
				ShowOnActiveBadge: z.boolean().nullish(),
				ShowOnClosedBadge: z.boolean().nullish(),
				ShowOnReport: z.boolean().nullish(),
				PipelineId: number.nullish(),
				ShowOnCalendar: z.boolean().nullish(),
				DateDisplaySettings: z
					.array(
						z.looseObject({
							Display: z.string().nullish(),
							Icon: z.string().nullish(),
							Label: z.string().nullish(),
						}),
					)
					.nullish(),
				AnnualDate: z.boolean().nullish(),
				IsSingleLink: z.boolean().nullish(),
				CurrencyDisplaySettings: z
					.array(
						z.looseObject({
							CurrencyType: z.string().nullish(),
							CurrencySymbol: z.string().nullish(),
							NumberOfDecimalPlaces: number.nullish(),
							SymbolPlacement: z.string().nullish(),
						}),
					)
					.nullish(),
				MultiFieldType: z
					.array(
						z.looseObject({
							Value: z.string().nullish(),
							TypeId: number.nullish(),
						}),
					)
					.nullish(),
				DefaultValue: z.string().nullish(),
				Labels: z
					.looseObject({
						Street: z.string().nullish(),
						City: z.string().nullish(),
						State: z.string().nullish(),
						Zip: z.string().nullish(),
						Country: z.string().nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'groups.create': z.looseObject({ GroupId: number }),
	'groups.update': z.null(),
	'groups.delete': z.null(),
	'groups.get': z.looseObject({
		GroupId: number,
		Name: z.string().nullish(),
		Sharing: z.string().nullish(),
		TeamIds: z.array(number).nullish(),
		Color: z.string().nullish(),
	}),
	'groups.list': z.looseObject({
		HasMoreResults: z.boolean(),
		Results: z.array(
			z.looseObject({
				GroupId: number.nullish(),
				Name: z.string().nullish(),
				Sharing: z.string().nullish(),
				TeamIds: z.array(number).nullish(),
				Color: z.string().nullish(),
			}),
		),
	}),
	'pipelineStatuses.create': z.looseObject({ StatusId: number }),
	'pipelineStatuses.update': z.null(),
	'pipelineStatuses.delete': z.null(),
	'pipelineStatuses.list': z.array(
		z.looseObject({
			StatusId: number.nullish(),
			PipelineId: number.nullish(),
			Name: z.string().nullish(),
			IsActive: z.boolean().nullish(),
			Color: z.string().nullish(),
			DateCreated: z.string().nullish(),
		}),
	),
	'pipelines.create': z.looseObject({ PipelineId: number }),
	'pipelines.update': z.null(),
	'pipelines.delete': z.null(),
	'pipelines.get': z.looseObject({
		PipelineId: number,
		Name: z.string().nullish(),
		Image: z.string().nullish(),
		DateCreated: z.string().nullish(),
		DateArchived: z.string().nullish(),
		Statuses: z
			.array(
				z.looseObject({
					StatusId: number.nullish(),
					Name: z.string().nullish(),
					IsActive: z.boolean().nullish(),
				}),
			)
			.nullish(),
		Permissions: z.string().nullish(),
		SharingTeamIds: z.array(number).nullish(),
	}),
	'pipelines.list': z.array(
		z.looseObject({
			PipelineId: number.nullish(),
			Name: z.string().nullish(),
			Image: z.string().nullish(),
			Color: z.string().nullish(),
			DateCreated: z.string().nullish(),
			DateArchived: z.string().nullish(),
			Statuses: z
				.array(
					z.looseObject({
						StatusId: number.nullish(),
						Name: z.string().nullish(),
						IsActive: z.boolean().nullish(),
						Color: z.string().nullish(),
					}),
				)
				.nullish(),
			Fields: z
				.array(
					z.looseObject({
						CustomFieldId: number.nullish(),
						Name: z.string().nullish(),
						RecordType: z.string().nullish(),
						IsDefaultField: z.boolean().nullish(),
						DateArchived: z.string().nullish(),
						Type: z.string().nullish(),
						IsRequired: z.boolean().nullish(),
						IsMultiField: z.boolean().nullish(),
						HideTypeLabels: z.boolean().nullish(),
						CompanyAutoComplete: z.boolean().nullish(),
						SectionId: number.nullish(),
						SectionDisplaySettings: z
							.array(
								z.looseObject({
									Icon: z.string().nullish(),
									Color: z.string().nullish(),
									IsCollapsedByDefault: z.boolean().nullish(),
								}),
							)
							.nullish(),
						SortOrder: number.nullish(),
						FormColumn: number.nullish(),
						Options: z
							.array(
								z.looseObject({
									Option: z.string().nullish(),
									OptionId: number.nullish(),
									Color: z.string().nullish(),
								}),
							)
							.nullish(),
						UsesInternationalFormat: z.boolean().nullish(),
						FormatNumber: z.boolean().nullish(),
						IsTitle: z.boolean().nullish(),
						ShowOnActiveBadge: z.boolean().nullish(),
						ShowOnClosedBadge: z.boolean().nullish(),
						ShowOnReport: z.boolean().nullish(),
						PipelineId: number.nullish(),
						ShowOnCalendar: z.boolean().nullish(),
						DateDisplaySettings: z
							.array(
								z.looseObject({
									Display: z.string().nullish(),
									Icon: z.string().nullish(),
									Label: z.string().nullish(),
								}),
							)
							.nullish(),
						AnnualDate: z.boolean().nullish(),
						IsSingleLink: z.boolean().nullish(),
						CurrencyDisplaySettings: z
							.array(
								z.looseObject({
									CurrencyType: z.string().nullish(),
									CurrencySymbol: z.string().nullish(),
									NumberOfDecimalPlaces: number.nullish(),
									SymbolPlacement: z.string().nullish(),
								}),
							)
							.nullish(),
						MultiFieldType: z
							.array(
								z.looseObject({
									Value: z.string().nullish(),
									TypeId: number.nullish(),
								}),
							)
							.nullish(),
						TextAreaFormattingOption: z.string().nullish(),
						Labels: z
							.looseObject({
								Street: z.string().nullish(),
								City: z.string().nullish(),
								State: z.string().nullish(),
								Zip: z.string().nullish(),
								Country: z.string().nullish(),
							})
							.nullish(),
						DefaultValue: z.string().nullish(),
					}),
				)
				.nullish(),
			IsHidden: z.boolean().nullish(),
			Permissions: z.string().nullish(),
			SharingTeamIds: z.array(number).nullish(),
		}),
	),
	'teams.create': z.looseObject({ TeamId: number }),
	'teams.update': z.null(),
	'teams.delete': z.null(),
	'teams.get': z.looseObject({
		TeamId: number,
		Name: z.string().nullish(),
		DateCreated: z.string().nullish(),
		UserIds: z.array(number).nullish(),
	}),
	'teams.list': z.array(
		z.looseObject({
			TeamId: number.nullish(),
			Name: z.string().nullish(),
			DateCreated: z.string().nullish(),
			UserIds: z.array(number).nullish(),
		}),
	),
	'users.current': z.looseObject({
		UserId: number,
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		Timezone: z.string().nullish(),
		Email: z.string().nullish(),
	}),
	'users.list': z.array(
		z.looseObject({
			UserId: number.nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			Timezone: z.string().nullish(),
		}),
	),
	'webhookSubscriptions.create': z.looseObject({ WebhookId: number }),
	'webhookSubscriptions.get': z.looseObject({
		WebhookId: number,
		EndpointUrl: z.string().nullish(),
		LastSendDate: z.string().nullish(),
		SubscribedEvents: z.array(z.string()).nullish(),
		DateArchived: z.string().nullish(),
	}),
	'webhookSubscriptions.list': z.array(
		z.looseObject({
			WebhookId: number.nullish(),
			EndpointUrl: z.string().nullish(),
			LastSendDate: z.string().nullish(),
			SubscribedEvents: z.array(z.string()).nullish(),
			DateArchived: z.string().nullish(),
		}),
	),
	'webhookSubscriptions.delete': z.null(),
	'pipelineItems.createAndRunAutomation': z.looseObject({
		PipelineItemId: number,
	}),
	'pipelineItems.updateAndRunAutomation': z.null(),
	'groups.share': z.null(),
	'pipelines.share': z.null(),
	'customFields.replaceOptions': z.null(),
	'files.upload': z.looseObject({ FileId: number }),
	'files.download': FileOutputSchema,
} as const;
