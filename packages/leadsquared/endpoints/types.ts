import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others. Take either.
const identifier = z.union([z.number(), z.string().min(1)]);
// The same in replies, where an empty text means that there is none.
const reference = z.union([z.number(), z.string()]);
// One part of a path. Anything that could lead to another route is refused, also
// when it is encoded already. The client encodes the rest once.
const segment = identifier.refine(
	(v) =>
		!/^\.{1,2}$/.test(String(v)) && !/[\\/%?#\s\x00-\x1f\x7f]/.test(String(v)),
);
// Amounts and counts come back as numbers or as decimal text.
const numeric = z.union([z.number(), z.string()]);
// 2026-02-30 would otherwise become March 2.
const exists = (v: string) => {
	const date = new Date(v.slice(0, 10) + 'T00:00:00Z');
	return (
		!Number.isNaN(date.getTime()) &&
		date.toISOString().startsWith(v.slice(0, 10))
	);
};
const day = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d$/)
	.refine(exists, 'Use a date that exists');
// A masked address such as a***@***.*** is refused, so it can't be saved back.
const email = z.string().regex(/^[^\s@*]+@[^\s@*.]+(\.[^\s@*.]+)+$/);
const recordId = z
	.string()
	.regex(/^[\w-]{6,64}$/)
	.describe('ID in LeadSquared, such as 5492ac10-3fc9-4114-8d07-04a5e8917b3e.');
const stamp = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d ([01]\d|2[0-3]):[0-5]\d:[0-5]\d$/)
	.refine(exists, 'Use a date that exists')
	.describe('YYYY-MM-DD HH:MM:SS in UTC.');
const value = z.union([z.string(), z.number(), z.boolean()]).nullable();
const part = z.strictObject({
	Attribute: z.string().trim().min(1),
	Value: value,
});
const attribute = part.extend({
	Fields: z
		.array(part)
		.min(1)
		.optional()
		.describe('Only for a custom field set: its own fields.'),
});
// Stage, consent and object type start automations, decide who gets messages, or can be
// set only once. They have an operation of their own.
const GUARDED =
	/^(ProspectStage|DoNot\w*|MailingPreferences|OptIn\w*|LeadType|IsStarredLead)$/i;
const plainAttribute = attribute.refine((v) => !GUARDED.test(v.Attribute), {
	path: ['Attribute'],
	message: 'leads.updateSettings changes this field',
});
const settingAttribute = attribute.refine((v) => GUARDED.test(v.Attribute), {
	path: ['Attribute'],
	message: 'leads.update changes this field',
});
const attributes = z.array(attribute).min(1);
const smallField = z.strictObject({
	SchemaName: z.string().trim().min(1),
	Value: value,
});
const later = stamp
	.refine(
		(v) => Date.parse(v.replace(' ', 'T') + 'Z') > Date.now(),
		'Give a time that is still to come',
	)
	.optional()
	.describe('When to send it, in UTC. Without it LeadSquared sends at once.');
// Two kinds of sender need no address beside them.
const sentBy = (type: string, sender?: string) =>
	['APICaller', 'LeadOwner'].includes(type) || Boolean(sender);
const SENDER =
	'UserId needs the ID of a user, UserEmailAddress an email address';
const activityFields = z
	.array(smallField.extend({ Fields: z.array(smallField).min(1).optional() }))
	.min(1)
	.describe(
		'Custom fields by their schema name, such as mx_Custom_1. activities.getType has them.',
	);
const Columns = z.strictObject({
	Include_CSV: z
		.string()
		.min(1)
		.describe(
			'Schema names of the fields to return, with commas between them.',
		),
});
const Sorting = z.strictObject({
	ColumnName: z.string().min(1),
	Direction: z
		.union([z.literal(0), z.literal(1), z.literal('0'), z.literal('1')])
		.optional()
		.describe('1 the highest or newest first, 0 the lowest first.'),
});
const count = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/),
]);
const Paging = z.strictObject({
	PageIndex: count.describe('Which page, from 1.'),
	PageSize: count.describe('How many on a page.'),
});
const range = { FromDate: stamp, ToDate: stamp };
const inOrder = (v: { FromDate: string; ToDate: string }) =>
	v.FromDate <= v.ToDate;
const eventCode = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.describe('Code of the activity type, from activities.listTypes.');
const opportunityCode = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.describe('Code of the opportunity type, from opportunities.listTypes.');

const accountGetInput = z.strictObject({});
const accountCountDueTasksInput = z.strictObject({});
const leadsSearchInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({
			LookupName: z
				.string()
				.min(1)
				.describe(
					'Schema name of a lead field, such as LastName. leads.listFields has them.',
				),
			LookupValue: z.string(),
			SqlOperator: z.enum(['=', 'LIKE', '>', '<', '<=', '>=', '<>']),
		}),
		Columns: Columns.optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const leadsQuickSearchInput = z.strictObject({ key: z.string().min(1) });
const leadsGetInput = z.strictObject({ lead_id: recordId });
const leadsGetByEmailInput = z.strictObject({ email: email });
const leadsGetByPhoneInput = z.strictObject({
	phone: z
		.string()
		.min(4)
		.describe('The number as LeadSquared has it, such as +91-9988776655.'),
});
const leadsListModifiedInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({ ...range })
			.refine(inOrder, 'FromDate comes before ToDate'),
		Columns: Columns.optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const leadsListByIdsInput = z.strictObject({
	body: z.strictObject({
		SearchParameters: z.strictObject({
			LeadIds: z.array(recordId).min(1).max(10000),
		}),
		Columns,
		Paging: Paging.optional(),
	}),
});
const leadsListFieldsInput = z.strictObject({
	schema_name: z.string().min(1).optional().describe('Only this field.'),
});
const leadsGetOwnerInput = z.strictObject({
	field: z
		.string()
		.min(1)
		.describe(
			'Lead field to find the lead by, such as EmailAddress or LeadId.',
		),
	value: z.string().min(1),
});
const leadsCreateInput = z.strictObject({ body: attributes });
const leadsCaptureInput = z.strictObject({ body: attributes });
const leadsUpdateInput = z.strictObject({
	lead_id: recordId,
	body: z.array(plainAttribute).min(1),
});
const leadsUpdateSettingsInput = z.strictObject({
	lead_id: recordId,
	start_automations: z
		.boolean()
		.transform((v) => v || undefined)
		.describe(
			'true starts the automations, webhooks and rules of the account that wait for a changed lead. They can message people. false starts none.',
		),
	body: z.array(settingAttribute).min(1),
});
const leadsCreateManyInput = z.strictObject({
	body: z.array(attributes).min(1).max(50),
});
const leadsUpdateManyInput = z.strictObject({
	body: z.strictObject({
		LeadIds: z.array(recordId).min(1).max(50),
		LeadFields: attributes,
	}),
});
const leadsMergeInput = z.strictObject({
	master_lead_id: recordId,
	child_lead_id: recordId,
});
const leadsResetInput = z.strictObject({
	body: z
		.strictObject({
			ProspectId: recordId,
			TaskTypeList: z.array(recordId).min(1).optional(),
			ActivityEventList: z.array(z.number().int()).min(1).optional(),
			ShouldDeleteProspectNotes: z
				.boolean()
				.optional()
				.describe('true deletes all notes.'),
			AuditActivityList: z
				.array(z.enum(['StageChange', 'OwnerChange']))
				.min(1)
				.optional(),
			...range,
		})
		.refine(inOrder, 'FromDate comes before ToDate')
		.refine(
			(v) =>
				Boolean(
					v.TaskTypeList ||
						v.ActivityEventList ||
						v.AuditActivityList ||
						v.ShouldDeleteProspectNotes,
				),
			{
				path: ['TaskTypeList'],
				message: 'Name what to delete: tasks, activities, notes or history',
			},
		),
});
const leadsDeleteInput = z.strictObject({ lead_id: recordId });
const leadsMarkInvalidInput = z.strictObject({
	body: z.strictObject({
		EmailAddress: email,
		Message: z.string().min(1).optional().describe('The reason.'),
	}),
});
const leadsMarkValidInput = z.strictObject({
	body: z.strictObject({
		EmailAddress: email,
		Message: z.string().min(1).optional().describe('The reason.'),
	}),
});
const leadsCreateFieldInput = z.strictObject({
	body: z.strictObject({
		DisplayName: z.string().min(1),
		DataType: z
			.string()
			.min(1)
			.describe('Such as Text, Number, Email, Phone, Date or Select.'),
		RenderTypeTextValue: z
			.string()
			.min(1)
			.describe('Such as Textbox or Dropdown.'),
		IsMandatory: z
			.boolean()
			.optional()
			.describe('true also refuses new leads from the API without it.'),
		ShowInImport: z.boolean().optional(),
		ShowInMailMerge: z.boolean().optional(),
		LockAfterCreate: z
			.union([z.literal(0), z.literal(1), z.boolean()])
			.optional(),
		UseInLeadClone: z.boolean().optional(),
		MaxLength: z.string().regex(/^\d+$/).optional(),
		OptionsJson: z
			.string()
			.optional()
			.describe('For Select: the choices as JSON text.'),
	}),
});
const leadsListTasksInput = z.strictObject({ lead_id: recordId });
const notesListInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({ RelatedId: recordId, Id: recordId.optional() }),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const notesCreateInput = z.strictObject({
	body: z.strictObject({
		RelatedProspectId: recordId,
		Note: z.string().min(1),
		AttachmentName: z.url().optional(),
	}),
});
const notesUpdateInput = z.strictObject({
	body: z
		.strictObject({
			RelatedProspectId: recordId,
			ProspectNoteId: recordId,
			Note: z.string().min(1).optional(),
			AttachmentName: z.string().min(1).optional(),
		})
		.refine((v) => v.Note !== undefined || v.AttachmentName !== undefined, {
			path: ['Note'],
			message: 'Send Note or AttachmentName',
		}),
});
const notesDeleteInput = z.strictObject({
	lead_id: recordId,
	note_id: recordId,
});
const listsListInput = z.strictObject({
	page: z.number().int().min(1).optional().describe('Which page, from 1.'),
	type: z
		.union([z.literal(0), z.literal(1), z.literal(2)])
		.optional()
		.describe('0 static, 1 dynamic, 2 refreshable.'),
	search: z.string().min(1).optional().describe('Part of the name.'),
});
const listsListLeadsInput = z.strictObject({
	body: z.strictObject({
		SearchParameters: z.strictObject({
			ListId: recordId,
			RetrieveBehaviour: z.enum(['0', '1']).optional(),
		}),
		Columns: Columns.optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const listsCountLeadsInput = z.strictObject({ list_id: recordId });
const listsListForLeadInput = z.strictObject({ lead_id: recordId });
const listsHasLeadInput = z.strictObject({
	list_id: recordId,
	lead_id: recordId,
});
const listsCreateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().min(1),
		Description: z.string().optional(),
	}),
});
const listsAddLeadsInput = z.strictObject({
	body: z.strictObject({ listId: recordId, leadIds: z.array(recordId).min(1) }),
});
const listsRemoveLeadInput = z.strictObject({
	list_id: recordId,
	lead_id: recordId,
});
const listsEmptyInput = z.strictObject({ list_id: recordId });
const activitiesListTypesInput = z.strictObject({});
const activitiesGetTypeInput = z.strictObject({ code: eventCode });
const activitiesListForLeadInput = z.strictObject({
	lead_id: recordId,
	body: z.strictObject({
		Parameter: z
			.strictObject({ ActivityEvent: eventCode.optional() })
			.optional(),
		Paging: z
			.strictObject({
				Offset: z.union([z.number().int().min(0), z.string().regex(/^\d+$/)]),
				RowCount: count,
			})
			.optional(),
	}),
});
const activitiesGetInput = z.strictObject({ activity_id: recordId });
const activitiesListByTypeInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({
				...range,
				ActivityEvent: eventCode,
				RemoveEmptyValue: z
					.boolean()
					.optional()
					.describe('true leaves empty custom fields out.'),
			})
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const activitiesListByDateInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({
				...range,
				IncludeCustomFields: z
					.union([z.literal(0), z.literal(1)])
					.optional()
					.describe('1 adds the custom fields.'),
			})
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const activitiesSearchInput = z.strictObject({
	body: z.strictObject({
		ActivityEvent: eventCode,
		AdvancedSearch: z.string().min(1),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
		Columns: Columns.optional(),
	}),
});
const activitiesListChangesInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({
				...range,
				ActivityID: recordId.optional(),
				ActivityEvents: z.array(eventCode).min(1).optional(),
			})
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
	}),
});
const activitiesListAttachmentsInput = z.strictObject({
	activity_id: recordId,
});
const activitiesCreateInput = z.strictObject({
	body: z.strictObject({
		RelatedProspectId: recordId.describe('The lead.'),
		ActivityEvent: eventCode,
		ActivityNote: z.string().optional(),
		RelatedOpportunityId: recordId
			.optional()
			.describe('An opportunity of that lead, when the activity is about it.'),
		ActivityDateTime: stamp.optional(),
		ProcessFilesAsync: z.boolean().optional(),
		Fields: activityFields.optional(),
	}),
});
const activitiesCreateManyInput = z.strictObject({
	body: z
		.array(
			z.strictObject({
				RelatedProspectId: recordId.describe('The lead.'),
				ActivityEvent: eventCode,
				ActivityNote: z.string().optional(),
				ActivityOwnerEmail: email.optional(),
				ActivityDateTime: stamp.optional(),
				Fields: activityFields.optional(),
			}),
		)
		.min(1)
		.max(25),
});
const activitiesUpdateInput = z.strictObject({
	body: z.strictObject({
		ProspectActivityId: recordId,
		ActivityEvent: eventCode,
		ActivityNote: z.string().optional(),
		ProcessFilesAsync: z.boolean().optional(),
		ValidateDropDownOptions: z.boolean().optional(),
		Fields: activityFields.optional(),
	}),
});
const activitiesCreateTypeInput = z.strictObject({
	body: z.strictObject({
		ActivityEventName: z.string().min(1),
		Score: z.number().int().optional(),
		Description: z.string().optional(),
		Direction: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('0 inbound, 1 outbound.'),
		TrackLocation: z.union([z.literal(0), z.literal(1)]).optional(),
		AllowAttachments: z.union([z.literal(0), z.literal(1)]).optional(),
		ShowInActivityGrid: z.union([z.literal(0), z.literal(1)]).optional(),
		CanDeleteActivity: z.boolean().optional().describe('false is the default.'),
		Fields: z
			.array(
				z.strictObject({
					SchemaName: z.string().regex(/^mx_Custom_([1-9]|[1-4]\d|50)$/),
					DisplayName: z.string().min(1),
					Value: z.string().nullable().optional(),
					DataType: z.string().min(1),
					IsMandatory: z.boolean().optional(),
					ShowInForm: z.boolean().optional(),
					Sequence: z.number().int().optional(),
					OptionSet: z.string().nullable().optional(),
				}),
			)
			.max(50)
			.optional(),
	}),
});
const activitiesLockInput = z.strictObject({ activity_id: recordId });
const activitiesUnlockInput = z.strictObject({ activity_id: recordId });
const activitiesDeleteInput = z.strictObject({ activity_id: recordId });
const activitiesDeleteManyInput = z.strictObject({
	body: z
		.strictObject({
			ProspectId: recordId,
			ActivityEventList: z.array(eventCode).min(1),
			...range,
		})
		.refine(inOrder, 'FromDate comes before ToDate'),
});
const opportunitiesListTypesInput = z.strictObject({});
const opportunitiesGetTypeInput = z.strictObject({ code: opportunityCode });
const opportunitiesGetInput = z.strictObject({ opportunity_id: recordId });
const opportunitiesListForLeadInput = z.strictObject({
	lead_id: recordId,
	opportunity_type: opportunityCode.optional(),
	body: z.strictObject({
		Columns: Columns.optional(),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const opportunitiesListByLeadFieldInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({
			LookupName: z.string().min(1),
			LookupValue: z.string().min(1),
			SqlOperator: z.literal('='),
		}),
		Columns: Columns.optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const opportunitiesSearchInput = z.strictObject({
	body: z.strictObject({
		OpportunityEventCode: opportunityCode,
		AdvancedSearch: z.string().min(1),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
		Columns: Columns.optional(),
	}),
});
const opportunitiesListActivitiesInput = z.strictObject({
	opportunity_id: recordId,
	body: z.strictObject({
		Columns: Columns.optional(),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const opportunitiesListTasksInput = z.strictObject({
	opportunity_id: recordId,
});
const opportunitiesListListsInput = z.strictObject({
	body: z.strictObject({
		ListType: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('0 static, 1 dynamic.'),
		SearchText: z.string().optional(),
		SortColumn: z.string().optional(),
		SortOrder: z.union([z.literal(0), z.literal(1)]).optional(),
		Columns: z.string().optional(),
		Paging: z
			.strictObject({
				PageIndex: count,
				PageSize: z.number().int().min(1).max(1000),
			})
			.optional(),
	}),
});
const opportunitiesCaptureInput = z.strictObject({
	body: z.strictObject({
		LeadDetails: attributes
			.refine(
				(v) => v.some((x) => x.Attribute === 'SearchBy' && Boolean(x.Value)),
				'Name the field to match the lead on, as the attribute SearchBy',
			)
			.describe(
				'At least one unique field, such as EmailAddress, and SearchBy with the name of the field to match on.',
			),
		Opportunity: z.strictObject({
			OpportunityEventCode: opportunityCode,
			OpportunityNote: z.string().optional(),
			OpportunityDateTime: stamp.optional(),
			OverwriteFields: z
				.boolean()
				.optional()
				.describe('true overwrites the fields of an opportunity that matches.'),
			UpdateEmptyFields: z
				.boolean()
				.optional()
				.describe('true fills only its empty fields.'),
			DoNotPostDuplicateActivity: z.boolean().optional(),
			DoNotChangeOwner: z.boolean().optional(),
			Fields: activityFields
				.describe(
					'Fields by their schema name. opportunities.getType has them. Status takes Open, Won or Lost.',
				)
				.optional(),
		}),
	}),
});
const opportunitiesUpdateInput = z.strictObject({
	body: z.strictObject({
		ProspectOpportunityId: recordId,
		OpportunityNote: z.string().optional(),
		Fields: activityFields.describe(
			'Fields by their schema name. opportunities.getType has them. Status takes Open, Won or Lost.',
		),
	}),
});
const opportunitiesUpdateManyInput = z.strictObject({
	body: z
		.array(
			z.strictObject({
				ProspectOpportunityId: recordId,
				OpportunityEventCode: opportunityCode,
				OpportunityNote: z.string().optional(),
				Fields: activityFields.describe(
					'Fields by their schema name. opportunities.getType has them. Status takes Open, Won or Lost.',
				),
			}),
		)
		.min(1)
		.max(25),
});
const opportunitiesDeleteInput = z.strictObject({ opportunity_id: recordId });
const tasksCreateInput = z.strictObject({
	body: z
		.strictObject({
			Name: z.string().min(1),
			Description: z.string().optional(),
			RelatedEntity: z
				.union([z.literal(0), z.literal(1), z.literal(5)])
				.describe('0 for nothing, 1 for a lead, 5 for an opportunity.'),
			RelatedEntityId: z
				.union([recordId, z.literal('')])
				.optional()
				.describe('ID of the lead or opportunity.'),
			DueDate: stamp
				.optional()
				.describe(
					'Without it the task is due today, for the usual time of its type.',
				),
			EndDate: stamp.optional(),
			OwnerId: recordId
				.optional()
				.describe('User who does it, from users.list.'),
			OwnerEmailAddress: z
				.string()
				.trim()
				.pipe(email)
				.optional()
				.describe('Email of that user, instead of OwnerId.'),
			TaskType: z.strictObject({
				Name: z
					.string()
					.min(1)
					.describe('Name of the type, from tasks.listTypes.'),
			}),
		})
		.refine((v) => v.RelatedEntity === 0 || Boolean(v.RelatedEntityId), {
			path: ['RelatedEntityId'],
			message: 'Give the ID of the lead or opportunity',
		}),
});
const tasksCreateWithReminderInput = z.strictObject({
	body: z
		.strictObject({
			Name: z.string().min(1),
			Description: z.string().optional(),
			RelatedEntity: z
				.union([z.literal(0), z.literal(1), z.literal(5)])
				.describe('0 for nothing, 1 for a lead, 5 for an opportunity.'),
			RelatedEntityId: z
				.union([recordId, z.literal('')])
				.optional()
				.describe('ID of the lead or opportunity.'),
			DueDate: stamp
				.optional()
				.describe(
					'Without it the task is due today, for the usual time of its type.',
				),
			EndDate: stamp.optional(),
			OwnerId: recordId
				.optional()
				.describe('User who does it, from users.list.'),
			OwnerEmailAddress: z
				.string()
				.trim()
				.pipe(email)
				.optional()
				.describe('Email of that user, instead of OwnerId.'),
			TaskType: z.strictObject({
				Name: z
					.string()
					.min(1)
					.describe('Name of the type, from tasks.listTypes.'),
			}),
			NotifyBy: z.literal('1100'),
			Reminder: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Minutes before it is due.'),
			ReminderBeforeDays: z.string().regex(/^\d+$/).optional(),
			ReminderTime: z
				.string()
				.regex(/^\d\d:\d\d:\d\d$/)
				.optional()
				.describe('HH:MM:SS.'),
		})
		.refine((v) => v.RelatedEntity === 0 || Boolean(v.RelatedEntityId), {
			path: ['RelatedEntityId'],
			message: 'Give the ID of the lead or opportunity',
		}),
});
const tasksUpdateInput = z.strictObject({
	body: z
		.strictObject({
			UserTaskId: recordId,
			Name: z.string().min(1),
			Description: z.string().optional(),
			RelatedEntity: z
				.union([z.literal(0), z.literal(1), z.literal(5)])
				.describe('0 for nothing, 1 for a lead, 5 for an opportunity.'),
			RelatedEntityId: z
				.union([recordId, z.literal('')])
				.optional()
				.describe('ID of the lead or opportunity.'),
			DueDate: stamp,
			EndDate: stamp.optional(),
			Reminder: z.number().int().min(0).optional(),
			NotifyBy: z.enum(['1000', '1100']),
			OwnerId: recordId
				.optional()
				.describe('User who does it, from users.list.'),
			OwnerEmailAddress: z
				.string()
				.trim()
				.pipe(email)
				.optional()
				.describe('Email of that user, instead of OwnerId.'),
		})
		.refine((v) => v.RelatedEntity === 0 || Boolean(v.RelatedEntityId), {
			path: ['RelatedEntityId'],
			message: 'Give the ID of the lead or opportunity',
		}),
});
const tasksCompleteInput = z.strictObject({ task_id: recordId });
const tasksDeleteInput = z.strictObject({ task_id: recordId });
const tasksGetInput = z.strictObject({ task_id: recordId });
const tasksListInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({
			LookupName: z.enum(['OwnerId', 'OwnerEmailAddress']),
			LookupValue: z.string().min(1),
			FromDate: stamp.optional(),
			ToDate: stamp.optional(),
			StatusCode: z.union([z.literal(0), z.literal(1)]).optional(),
			TypeName: z
				.string()
				.min(1)
				.optional()
				.describe('ID of a task type, from tasks.listTypes.'),
		}),
		Columns: z.strictObject({ Exclude_CSV: z.string().min(1) }).optional(),
		Sorting: Sorting.optional(),
		Paging: z
			.strictObject({
				Offset: z.number().int().min(0).describe('How many to skip.'),
				RowCount: z.number().int().min(1).describe('How many to return.'),
			})
			.optional(),
	}),
});
const tasksListTypesInput = z.strictObject({});
const tasksListAppointmentsInput = z.strictObject({
	body: z
		.strictObject({
			FromDate: day,
			ToDate: day,
			Users: z.array(recordId).min(1).describe('Users, from users.list.'),
			Paging: Paging.optional(),
		})
		.refine(
			(v) =>
				v.FromDate <= v.ToDate &&
				Date.parse(v.ToDate) - Date.parse(v.FromDate) <= 100 * 86_400_000,
			{
				path: ['ToDate'],
				message: 'ToDate comes after FromDate, at most 100 days later',
			},
		),
});
const tasksListTodosInput = z.strictObject({
	body: z
		.strictObject({
			FromDate: day,
			ToDate: day,
			Users: z.array(recordId).min(1).describe('Users, from users.list.'),
			Paging: Paging.optional(),
		})
		.refine(
			(v) =>
				v.FromDate <= v.ToDate &&
				Date.parse(v.ToDate) - Date.parse(v.FromDate) <= 100 * 86_400_000,
			{
				path: ['ToDate'],
				message: 'ToDate comes after FromDate, at most 100 days later',
			},
		),
});
const tasksListFreeSlotsInput = z.strictObject({
	body: z
		.strictObject({
			FromDate: day,
			ToDate: day,
			Users: z.array(recordId).min(1).describe('Users, from users.list.'),
			IncludeAllowedConflictSlots: z.boolean().optional(),
			Paging: Paging.optional(),
		})
		.refine(
			(v) =>
				v.FromDate <= v.ToDate &&
				Date.parse(v.ToDate) - Date.parse(v.FromDate) <= 100 * 86_400_000,
			{
				path: ['ToDate'],
				message: 'ToDate comes after FromDate, at most 100 days later',
			},
		),
});
const tasksCancelAppointmentsInput = z.strictObject({
	body: z.strictObject({ TaskIds: z.array(recordId).min(1) }),
});
const salesCreateInput = z.strictObject({
	body: z.strictObject({
		ProspectId: recordId,
		Status: z.enum(['Open', 'Won', 'Lost']),
		ProductSku: z
			.string()
			.min(1)
			.describe('SKU of a product, from products.list.'),
		Revenue: z.union([z.number(), z.string().regex(/^\d+(\.\d+)?$/)]),
		SalesOwnerEmail: email.optional(),
		SalesOwner: recordId.optional(),
		SalesDate: stamp,
		Fields: activityFields.optional(),
	}),
});
const salesUpdateInput = z.strictObject({
	body: z.strictObject({
		Id: recordId,
		ProspectId: recordId,
		ProductSku: z
			.string()
			.min(1)
			.describe('SKU of a product, from products.list.'),
		Revenue: z.union([z.number(), z.string().regex(/^\d+(\.\d+)?$/)]),
		SalesOwnerEmail: email.optional(),
		SalesOwner: recordId.optional(),
		SalesDate: stamp,
		Fields: activityFields.optional(),
	}),
});
const salesCancelInput = z.strictObject({
	body: z.strictObject({
		activityId: recordId,
		activityEventNote: z.string().optional().describe('The reason.'),
	}),
});
const salesGetInput = z.strictObject({ activity_id: recordId });
const salesListForLeadInput = z.strictObject({ lead_id: recordId });
const salesGetSettingsInput = z.strictObject({});
const productsListInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({ SearchText: z.string() }).optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const productsCreateInput = z.strictObject({
	body: z.strictObject({
		ProductSku: z.string().min(1).describe('Its unique SKU.'),
		Name: z.string().min(1),
		Description: z.string().optional(),
	}),
});
const productsUpdateInput = z.strictObject({
	body: z.strictObject({
		ProductId: recordId,
		ProductSku: z.string().min(1),
		Name: z.string().min(1),
		Description: z.string().optional(),
	}),
});
const productsDeleteInput = z.strictObject({ product_id: recordId });
const accountsSearchInput = z.strictObject({
	body: z.strictObject({
		Query: z.strictObject({
			CompanyType: z.strictObject({
				CompanyTypeName: z
					.string()
					.min(1)
					.describe('Name of an account type that exists.'),
			}),
			SearchText: z.string().optional(),
			DateRange: z
				.strictObject({ DateField: z.string().min(1), ...range })
				.optional(),
			FilterBy: z
				.strictObject({
					LookupName: z.string().min(1),
					LookupValue: z.string(),
					SqlOperator: z.string().min(1),
				})
				.optional(),
		}),
		Columns: Columns.optional(),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const accountsCreateInput = z.strictObject({
	body: z.strictObject({
		CompanyType: z.strictObject({
			CompanyTypeName: z
				.string()
				.min(1)
				.describe('Name of an account type that exists.'),
		}),
		CompanyProperties: z
			.array(part)
			.min(1)
			.refine(
				(v) => v.some((x) => x.Attribute === 'CompanyName' && Boolean(x.Value)),
				'CompanyName is needed',
			),
	}),
});
const accountsUpdateInput = z.strictObject({
	account_id: recordId,
	body: z.strictObject({ CompanyProperties: z.array(part).min(1) }),
});
const accountsDeleteInput = z.strictObject({
	account_id: recordId,
	with_leads: z
		.boolean()
		.describe('true deletes the leads of the account too.'),
});
const accountsListActivitiesInput = z.strictObject({
	account_id: recordId,
	body: z.strictObject({
		Parameter: z
			.strictObject({ ...range })
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
	}),
});
const accountsAddActivityInput = z.strictObject({
	body: z.strictObject({
		RelatedCompanyId: recordId,
		ActivityEvent: eventCode,
		ActivityNote: z.string().optional(),
		Fields: activityFields.optional(),
	}),
});
const usersListInput = z.strictObject({});
const usersGetInput = z.strictObject({ user_id: recordId });
const usersGetByEmailInput = z.strictObject({ email: email });
const usersSearchInput = z.strictObject({
	body: z.strictObject({
		Columns: Columns.optional(),
		GroupConditions: z
			.array(
				z.strictObject({
					Condition: z
						.array(
							z.strictObject({
								LookupName: z.string().min(1),
								Operator: z.string().min(1).describe('Such as eq or lik.'),
								LookupValue: z.string(),
								ConditionOperator: z.enum(['AND', 'OR']).nullable().optional(),
							}),
						)
						.min(1),
					GroupOperator: z.enum(['AND', 'OR']).nullable().optional(),
				}),
			)
			.min(1),
		GroupOperator: z.enum(['AND', 'OR']).nullable().optional(),
		Sorting: z.array(Sorting).optional(),
		Paging: Paging.optional(),
	}),
});
const usersListReportsInput = z.strictObject({ user_id: recordId });
const usersCreateInput = z.strictObject({
	body: z.strictObject({
		FirstName: z.string().min(1),
		LastName: z.string().optional(),
		EmailAddress: email,
		Role: z
			.enum(['Administrator', 'Marketing_User', 'Sales_Manager', 'Sales_User'])
			.describe('Administrator reaches everything.'),
		CustomFields: z.record(z.string().min(1), z.string()).optional(),
		AssociatedPhoneNumbers: z.string().optional(),
		IsPhoneCallAgent: z.boolean().optional(),
		UserType: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('0 web, 1 mobile.'),
		ManagerUserId: recordId.optional(),
		PhoneMobile: z.string().optional(),
		TimeZone: z.string().optional(),
		DateFormat: z.string().optional(),
		TeamId: recordId.optional(),
	}),
});
const usersActivateInput = z.strictObject({ user_id: recordId });
const usersDeactivateInput = z.strictObject({ user_id: recordId });
const usersNotifyInput = z.strictObject({
	body: z
		.strictObject({
			EmailContent: z.strictObject({
				From: email,
				Subject: z.string().min(1),
				ContentHTML: z.string().min(1),
			}),
			UserEmailAddresses: z.array(email).describe('[] when you give Roles.'),
			Roles: z
				.array(
					z.enum([
						'Administrator',
						'Marketing_User',
						'Sales_Manager',
						'Sales_User',
					]),
				)
				.describe('[] when you give addresses.'),
		})
		.refine((v) => v.UserEmailAddresses.length > 0 !== v.Roles.length > 0, {
			path: ['UserEmailAddresses'],
			message: 'Name addresses or roles, not both',
		}),
});
const teamsListInput = z.strictObject({
	hierarchical: z.boolean().optional().describe('true returns them as a tree.'),
});
const salesGroupsListInput = z.strictObject({ user_id: recordId.optional() });
const salesGroupsListUsersInput = z.strictObject({ group_id: recordId });
const emailsSendToLeadInput = z.strictObject({
	body: z
		.strictObject({
			SenderType: z
				.enum(['UserEmailAddress', 'UserId', 'APICaller', 'LeadOwner'])
				.describe(
					'Who it comes from: a user by email or ID in Sender, the user behind the keys, or the owner of the lead.',
				),
			Sender: z
				.string()
				.min(1)
				.optional()
				.describe('Email or ID of the user, for the first two types.'),
			CCEmailAddress: email
				.optional()
				.describe('A user of the account who gets a copy.'),
			RecipientType: z
				.enum(['LeadEmailAddress', 'LeadId', 'LeadNumber'])
				.describe('How Recipient is given.'),
			RecipientEmailFields: z
				.string()
				.min(1)
				.nullable()
				.transform((v) => v ?? undefined)
				.describe(
					'Schema name of the custom email field to send to, from leads.listFields. null sends it to every address on the lead, those in all custom fields too.',
				),
			Recipient: z.string().min(1),
			EmailType: z
				.enum(['Html', 'HTML', 'Template'])
				.describe(
					'Template needs EmailLibraryName, Html needs ContentHTML and ContentText.',
				),
			EmailLibraryName: z.string().optional().describe('Name of a template.'),
			ContentHTML: z.string().optional(),
			ContentText: z.string().optional(),
			Subject: z
				.string()
				.min(1)
				.optional()
				.describe('Needed with Html. A template brings its own.'),
			IncludeEmailFooter: z
				.boolean()
				.describe('true adds the footer with the link to unsubscribe.'),
			Schedule: later,
			EmailCategory: z.string().optional(),
		})
		.refine(
			(v) =>
				v.EmailType === 'Template'
					? Boolean(v.EmailLibraryName)
					: Boolean(v.ContentHTML && v.ContentText && v.Subject),
			{
				path: ['EmailType'],
				message:
					'Template needs EmailLibraryName, Html needs ContentHTML, ContentText and Subject',
			},
		)
		.refine((v) => sentBy(v.SenderType, v.Sender), {
			path: ['Sender'],
			message: SENDER,
		}),
});
const emailsSendCampaignInput = z.strictObject({
	body: z
		.strictObject({
			EmailLibraryName: z.string().min(1).describe('Name of a template.'),
			SenderType: z
				.enum(['UserEmailAddress', 'UserId', 'APICaller', 'LeadOwner', 'User'])
				.describe(
					'Who it comes from. The example of LeadSquared says User, its list of values does not have it.',
				),
			From_UserIdEmailAddress: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Email address of an administrator or marketing user, or an ID with the type UserId.',
				),
			ListId: recordId,
			Schedule: later,
			EmailCampaignName: z.string().min(1),
			IncludeEmailFooter: z
				.boolean()
				.describe('true adds the footer with the link to unsubscribe.'),
			EmailCategory: z.string().optional(),
		})
		.refine((v) => sentBy(v.SenderType, v.From_UserIdEmailAddress), {
			path: ['From_UserIdEmailAddress'],
			message: SENDER,
		}),
});
const emailsListSentInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({
				...range,
				EmailEvent: z
					.string()
					.min(1)
					.describe('Such as Sent, EmailOpen, EmailClick or EmailUnsubscribe.'),
			})
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
	}),
});
const emailsListCampaignStatsInput = z.strictObject({
	body: z.strictObject({
		Parameter: z
			.strictObject({ ...range })
			.refine(inOrder, 'FromDate comes before ToDate'),
		Paging: Paging.optional(),
		Sorting: Sorting.optional(),
	}),
});
const emailsGetTemplateInput = z.strictObject({ template_id: recordId });
const emailsCreateTemplateInput = z.strictObject({
	body: z.strictObject({
		Name: z.string().min(1),
		Description: z.string().optional(),
		Subject: z.string().min(1),
		Content_Html: z.string().min(1),
	}),
});
const landingPagesListInput = z.strictObject({
	body: z.strictObject({
		SearchParameters: z
			.strictObject({
				SearchText: z.string().optional(),
				StatusCode: z
					.number()
					.int()
					.optional()
					.describe('It needs StatusReason too.'),
				StatusReason: z.number().int().optional(),
				CreatedBy: z.string().optional(),
				ShowHidden: z
					.union([z.boolean(), z.enum(['true', 'false'])])
					.optional(),
			})
			.refine(
				(v) => (v.StatusCode === undefined) === (v.StatusReason === undefined),
				{
					path: ['StatusReason'],
					message: 'StatusCode and StatusReason go together',
				},
			),
		Sorting: Sorting.optional(),
		Paging: z
			.strictObject({
				PageIndex: z.union([
					z.number().int().min(0),
					z.string().regex(/^\d+$/),
				]),
				PageSize: count,
			})
			.optional(),
	}),
});
const webhooksListInput = z.strictObject({
	body: z.strictObject({
		Parameter: z.strictObject({
			Type: z.enum(['Webhook', 'Lapp']).optional(),
			WebhookEvent: z.string().optional().describe('Such as Lead_Post_Create.'),
			StatusCode: z
				.union([z.literal(0), z.literal(1)])
				.optional()
				.describe('0 on, 1 off.'),
			WebhookId: z.string().optional(),
			SearchText: z.string().optional(),
		}),
		Sorting: Sorting.optional(),
		Paging: Paging.optional(),
	}),
});
const webhooksCreateInput = z.strictObject({
	body: z.strictObject({
		Description: z.string().optional(),
		URL: z
			.url({ protocol: /^https$/ })
			.refine(
				(v) => !v.includes('***'),
				'Give the whole address. Reads show *** in its place',
			)
			.describe('An https address of yours, whole.'),
		Method: z.literal('POST'),
		ContentType: z.enum([
			'application/json',
			'application/x-www-form-urlencoded',
			'text/plain',
		]),
		WebhookEvent: z
			.string()
			.regex(/^\d+$/)
			.describe(
				'1 landing page, 2 new activity, 3 new lead, 4 new owner, 5 new stage, 6 changed lead, 7 new task, 8 task reminder, 9 new score, 15 changed activity, 16 completed task, 17 changed task, 26 changed lead field, 31 to 35 opportunities.',
			),
		LandingPageUrls: z.string().nullable().optional(),
		IsSpecificLandingPage: z.boolean().optional(),
		NotifyOnFailure: z
			.boolean()
			.describe('true emails all administrators when a delivery fails.'),
		WebhookProperties: z
			.string()
			.nullable()
			.optional()
			.describe(
				'For activities, opportunities and lead fields: which one, as JSON text.',
			),
		CustomHeaders: z
			.array(
				z.strictObject({
					Key: z.string().regex(/^[A-Za-z0-9-]{1,64}$/),
					Value: z.string().min(1),
				}),
			)
			.max(10)
			.optional()
			.describe(
				'Headers of your own. A secret in one is the only way to check the sender.',
			),
	}),
});
const webhooksUpdateInput = z.strictObject({
	body: z.strictObject({
		WebhookId: recordId,
		Description: z.string().optional(),
		URL: z
			.url({ protocol: /^https$/ })
			.refine(
				(v) => !v.includes('***'),
				'Give the whole address. Reads show *** in its place',
			)
			.describe('An https address of yours, whole.'),
		Method: z.literal('POST'),
		ContentType: z.enum([
			'application/json',
			'application/x-www-form-urlencoded',
			'text/plain',
		]),
		WebhookEvent: z
			.string()
			.regex(/^\d+$/)
			.describe(
				'1 landing page, 2 new activity, 3 new lead, 4 new owner, 5 new stage, 6 changed lead, 7 new task, 8 task reminder, 9 new score, 15 changed activity, 16 completed task, 17 changed task, 26 changed lead field, 31 to 35 opportunities.',
			),
		LandingPageUrls: z.string().nullable().optional(),
		IsSpecificLandingPage: z.boolean().optional(),
		NotifyOnFailure: z
			.boolean()
			.describe('true emails all administrators when a delivery fails.'),
		WebhookProperties: z
			.string()
			.nullable()
			.optional()
			.describe(
				'For activities, opportunities and lead fields: which one, as JSON text.',
			),
		CustomHeaders: z
			.array(
				z.strictObject({
					Key: z.string().regex(/^[A-Za-z0-9-]{1,64}$/),
					Value: z.string().min(1),
				}),
			)
			.max(10)
			.describe(
				'Headers of your own. A secret in one is the only way to check the sender. [] means that it has none.',
			),
	}),
});
const webhooksDeleteInput = z.strictObject({ webhook_id: recordId });
export const leadsquaredEndpointInputSchemas: {
	'account.get': typeof accountGetInput;
	'account.countDueTasks': typeof accountCountDueTasksInput;
	'leads.search': typeof leadsSearchInput;
	'leads.quickSearch': typeof leadsQuickSearchInput;
	'leads.get': typeof leadsGetInput;
	'leads.getByEmail': typeof leadsGetByEmailInput;
	'leads.getByPhone': typeof leadsGetByPhoneInput;
	'leads.listModified': typeof leadsListModifiedInput;
	'leads.listByIds': typeof leadsListByIdsInput;
	'leads.listFields': typeof leadsListFieldsInput;
	'leads.getOwner': typeof leadsGetOwnerInput;
	'leads.create': typeof leadsCreateInput;
	'leads.capture': typeof leadsCaptureInput;
	'leads.update': typeof leadsUpdateInput;
	'leads.updateSettings': typeof leadsUpdateSettingsInput;
	'leads.createMany': typeof leadsCreateManyInput;
	'leads.updateMany': typeof leadsUpdateManyInput;
	'leads.merge': typeof leadsMergeInput;
	'leads.reset': typeof leadsResetInput;
	'leads.delete': typeof leadsDeleteInput;
	'leads.markInvalid': typeof leadsMarkInvalidInput;
	'leads.markValid': typeof leadsMarkValidInput;
	'leads.createField': typeof leadsCreateFieldInput;
	'leads.listTasks': typeof leadsListTasksInput;
	'notes.list': typeof notesListInput;
	'notes.create': typeof notesCreateInput;
	'notes.update': typeof notesUpdateInput;
	'notes.delete': typeof notesDeleteInput;
	'lists.list': typeof listsListInput;
	'lists.listLeads': typeof listsListLeadsInput;
	'lists.countLeads': typeof listsCountLeadsInput;
	'lists.listForLead': typeof listsListForLeadInput;
	'lists.hasLead': typeof listsHasLeadInput;
	'lists.create': typeof listsCreateInput;
	'lists.addLeads': typeof listsAddLeadsInput;
	'lists.removeLead': typeof listsRemoveLeadInput;
	'lists.empty': typeof listsEmptyInput;
	'activities.listTypes': typeof activitiesListTypesInput;
	'activities.getType': typeof activitiesGetTypeInput;
	'activities.listForLead': typeof activitiesListForLeadInput;
	'activities.get': typeof activitiesGetInput;
	'activities.listByType': typeof activitiesListByTypeInput;
	'activities.listByDate': typeof activitiesListByDateInput;
	'activities.search': typeof activitiesSearchInput;
	'activities.listChanges': typeof activitiesListChangesInput;
	'activities.listAttachments': typeof activitiesListAttachmentsInput;
	'activities.create': typeof activitiesCreateInput;
	'activities.createMany': typeof activitiesCreateManyInput;
	'activities.update': typeof activitiesUpdateInput;
	'activities.createType': typeof activitiesCreateTypeInput;
	'activities.lock': typeof activitiesLockInput;
	'activities.unlock': typeof activitiesUnlockInput;
	'activities.delete': typeof activitiesDeleteInput;
	'activities.deleteMany': typeof activitiesDeleteManyInput;
	'opportunities.listTypes': typeof opportunitiesListTypesInput;
	'opportunities.getType': typeof opportunitiesGetTypeInput;
	'opportunities.get': typeof opportunitiesGetInput;
	'opportunities.listForLead': typeof opportunitiesListForLeadInput;
	'opportunities.listByLeadField': typeof opportunitiesListByLeadFieldInput;
	'opportunities.search': typeof opportunitiesSearchInput;
	'opportunities.listActivities': typeof opportunitiesListActivitiesInput;
	'opportunities.listTasks': typeof opportunitiesListTasksInput;
	'opportunities.listLists': typeof opportunitiesListListsInput;
	'opportunities.capture': typeof opportunitiesCaptureInput;
	'opportunities.update': typeof opportunitiesUpdateInput;
	'opportunities.updateMany': typeof opportunitiesUpdateManyInput;
	'opportunities.delete': typeof opportunitiesDeleteInput;
	'tasks.create': typeof tasksCreateInput;
	'tasks.createWithReminder': typeof tasksCreateWithReminderInput;
	'tasks.update': typeof tasksUpdateInput;
	'tasks.complete': typeof tasksCompleteInput;
	'tasks.delete': typeof tasksDeleteInput;
	'tasks.get': typeof tasksGetInput;
	'tasks.list': typeof tasksListInput;
	'tasks.listTypes': typeof tasksListTypesInput;
	'tasks.listAppointments': typeof tasksListAppointmentsInput;
	'tasks.listTodos': typeof tasksListTodosInput;
	'tasks.listFreeSlots': typeof tasksListFreeSlotsInput;
	'tasks.cancelAppointments': typeof tasksCancelAppointmentsInput;
	'sales.create': typeof salesCreateInput;
	'sales.update': typeof salesUpdateInput;
	'sales.cancel': typeof salesCancelInput;
	'sales.get': typeof salesGetInput;
	'sales.listForLead': typeof salesListForLeadInput;
	'sales.getSettings': typeof salesGetSettingsInput;
	'products.list': typeof productsListInput;
	'products.create': typeof productsCreateInput;
	'products.update': typeof productsUpdateInput;
	'products.delete': typeof productsDeleteInput;
	'accounts.search': typeof accountsSearchInput;
	'accounts.create': typeof accountsCreateInput;
	'accounts.update': typeof accountsUpdateInput;
	'accounts.delete': typeof accountsDeleteInput;
	'accounts.listActivities': typeof accountsListActivitiesInput;
	'accounts.addActivity': typeof accountsAddActivityInput;
	'users.list': typeof usersListInput;
	'users.get': typeof usersGetInput;
	'users.getByEmail': typeof usersGetByEmailInput;
	'users.search': typeof usersSearchInput;
	'users.listReports': typeof usersListReportsInput;
	'users.create': typeof usersCreateInput;
	'users.activate': typeof usersActivateInput;
	'users.deactivate': typeof usersDeactivateInput;
	'users.notify': typeof usersNotifyInput;
	'teams.list': typeof teamsListInput;
	'salesGroups.list': typeof salesGroupsListInput;
	'salesGroups.listUsers': typeof salesGroupsListUsersInput;
	'emails.sendToLead': typeof emailsSendToLeadInput;
	'emails.sendCampaign': typeof emailsSendCampaignInput;
	'emails.listSent': typeof emailsListSentInput;
	'emails.listCampaignStats': typeof emailsListCampaignStatsInput;
	'emails.getTemplate': typeof emailsGetTemplateInput;
	'emails.createTemplate': typeof emailsCreateTemplateInput;
	'landingPages.list': typeof landingPagesListInput;
	'webhooks.list': typeof webhooksListInput;
	'webhooks.create': typeof webhooksCreateInput;
	'webhooks.update': typeof webhooksUpdateInput;
	'webhooks.delete': typeof webhooksDeleteInput;
} = {
	'account.get': accountGetInput,
	'account.countDueTasks': accountCountDueTasksInput,
	'leads.search': leadsSearchInput,
	'leads.quickSearch': leadsQuickSearchInput,
	'leads.get': leadsGetInput,
	'leads.getByEmail': leadsGetByEmailInput,
	'leads.getByPhone': leadsGetByPhoneInput,
	'leads.listModified': leadsListModifiedInput,
	'leads.listByIds': leadsListByIdsInput,
	'leads.listFields': leadsListFieldsInput,
	'leads.getOwner': leadsGetOwnerInput,
	'leads.create': leadsCreateInput,
	'leads.capture': leadsCaptureInput,
	'leads.update': leadsUpdateInput,
	'leads.updateSettings': leadsUpdateSettingsInput,
	'leads.createMany': leadsCreateManyInput,
	'leads.updateMany': leadsUpdateManyInput,
	'leads.merge': leadsMergeInput,
	'leads.reset': leadsResetInput,
	'leads.delete': leadsDeleteInput,
	'leads.markInvalid': leadsMarkInvalidInput,
	'leads.markValid': leadsMarkValidInput,
	'leads.createField': leadsCreateFieldInput,
	'leads.listTasks': leadsListTasksInput,
	'notes.list': notesListInput,
	'notes.create': notesCreateInput,
	'notes.update': notesUpdateInput,
	'notes.delete': notesDeleteInput,
	'lists.list': listsListInput,
	'lists.listLeads': listsListLeadsInput,
	'lists.countLeads': listsCountLeadsInput,
	'lists.listForLead': listsListForLeadInput,
	'lists.hasLead': listsHasLeadInput,
	'lists.create': listsCreateInput,
	'lists.addLeads': listsAddLeadsInput,
	'lists.removeLead': listsRemoveLeadInput,
	'lists.empty': listsEmptyInput,
	'activities.listTypes': activitiesListTypesInput,
	'activities.getType': activitiesGetTypeInput,
	'activities.listForLead': activitiesListForLeadInput,
	'activities.get': activitiesGetInput,
	'activities.listByType': activitiesListByTypeInput,
	'activities.listByDate': activitiesListByDateInput,
	'activities.search': activitiesSearchInput,
	'activities.listChanges': activitiesListChangesInput,
	'activities.listAttachments': activitiesListAttachmentsInput,
	'activities.create': activitiesCreateInput,
	'activities.createMany': activitiesCreateManyInput,
	'activities.update': activitiesUpdateInput,
	'activities.createType': activitiesCreateTypeInput,
	'activities.lock': activitiesLockInput,
	'activities.unlock': activitiesUnlockInput,
	'activities.delete': activitiesDeleteInput,
	'activities.deleteMany': activitiesDeleteManyInput,
	'opportunities.listTypes': opportunitiesListTypesInput,
	'opportunities.getType': opportunitiesGetTypeInput,
	'opportunities.get': opportunitiesGetInput,
	'opportunities.listForLead': opportunitiesListForLeadInput,
	'opportunities.listByLeadField': opportunitiesListByLeadFieldInput,
	'opportunities.search': opportunitiesSearchInput,
	'opportunities.listActivities': opportunitiesListActivitiesInput,
	'opportunities.listTasks': opportunitiesListTasksInput,
	'opportunities.listLists': opportunitiesListListsInput,
	'opportunities.capture': opportunitiesCaptureInput,
	'opportunities.update': opportunitiesUpdateInput,
	'opportunities.updateMany': opportunitiesUpdateManyInput,
	'opportunities.delete': opportunitiesDeleteInput,
	'tasks.create': tasksCreateInput,
	'tasks.createWithReminder': tasksCreateWithReminderInput,
	'tasks.update': tasksUpdateInput,
	'tasks.complete': tasksCompleteInput,
	'tasks.delete': tasksDeleteInput,
	'tasks.get': tasksGetInput,
	'tasks.list': tasksListInput,
	'tasks.listTypes': tasksListTypesInput,
	'tasks.listAppointments': tasksListAppointmentsInput,
	'tasks.listTodos': tasksListTodosInput,
	'tasks.listFreeSlots': tasksListFreeSlotsInput,
	'tasks.cancelAppointments': tasksCancelAppointmentsInput,
	'sales.create': salesCreateInput,
	'sales.update': salesUpdateInput,
	'sales.cancel': salesCancelInput,
	'sales.get': salesGetInput,
	'sales.listForLead': salesListForLeadInput,
	'sales.getSettings': salesGetSettingsInput,
	'products.list': productsListInput,
	'products.create': productsCreateInput,
	'products.update': productsUpdateInput,
	'products.delete': productsDeleteInput,
	'accounts.search': accountsSearchInput,
	'accounts.create': accountsCreateInput,
	'accounts.update': accountsUpdateInput,
	'accounts.delete': accountsDeleteInput,
	'accounts.listActivities': accountsListActivitiesInput,
	'accounts.addActivity': accountsAddActivityInput,
	'users.list': usersListInput,
	'users.get': usersGetInput,
	'users.getByEmail': usersGetByEmailInput,
	'users.search': usersSearchInput,
	'users.listReports': usersListReportsInput,
	'users.create': usersCreateInput,
	'users.activate': usersActivateInput,
	'users.deactivate': usersDeactivateInput,
	'users.notify': usersNotifyInput,
	'teams.list': teamsListInput,
	'salesGroups.list': salesGroupsListInput,
	'salesGroups.listUsers': salesGroupsListUsersInput,
	'emails.sendToLead': emailsSendToLeadInput,
	'emails.sendCampaign': emailsSendCampaignInput,
	'emails.listSent': emailsListSentInput,
	'emails.listCampaignStats': emailsListCampaignStatsInput,
	'emails.getTemplate': emailsGetTemplateInput,
	'emails.createTemplate': emailsCreateTemplateInput,
	'landingPages.list': landingPagesListInput,
	'webhooks.list': webhooksListInput,
	'webhooks.create': webhooksCreateInput,
	'webhooks.update': webhooksUpdateInput,
	'webhooks.delete': webhooksDeleteInput,
};
const accountGetOutput = z.looseObject({
	Class: numeric.nullish(),
	Group: numeric.nullish(),
	SubRegionId: reference.nullish(),
	Id: reference.nullish(),
	Name: z.string().nullish(),
	PassPhrase: z.string().nullish(),
	Role: z.string().nullish(),
	EmailAddress: z.json().nullish(),
	SessionId: reference.nullish(),
	TimeZone: z.string().nullish(),
	TokenId: reference.nullish(),
	Type: z.string().nullish(),
	OrgDisplayName: z.string().nullish(),
	OrgId: reference.nullish(),
	OrgShortCode: numeric.nullish(),
	OrgUniqueName: z.string().nullish(),
	DefaultCountryCode: numeric.nullish(),
	Website: z.string().nullish(),
	Street1: z.string().nullish(),
	Street2: z.string().nullish(),
	City: z.string().nullish(),
	State: z.string().nullish(),
	Country: z.string().nullish(),
	Phone: z.string().nullish(),
	Fax: z.string().nullish(),
	Zip: z.string().nullish(),
	AssociatedPhoneNumbers: z.string().nullish(),
	RestrictedFeatures: z.json().nullish(),
	CustomerType: z.string().nullish(),
	Plan: z.json().nullish(),
	UserType: z.string().nullish(),
	MobileServiceURLs: z
		.looseObject({
			ReportsURL: z.string().nullish(),
			FileUploadURL: z.string().nullish(),
			MobileNotificationURL: z.string().nullish(),
			V1ServiceURL: z.string().nullish(),
			V2ServiceURL: z.string().nullish(),
			SalesTrackedURL: z.string().nullish(),
			MobileReportListURL: z.string().nullish(),
			AceURL: z.string().nullish(),
		})
		.nullish(),
	LSQCommonServiceURLs: z
		.looseObject({
			api: z.string().nullish(),
			app: z.string().nullish(),
			tracking: z.string().nullish(),
			telephony: z.string().nullish(),
			analyticsapi: z.string().nullish(),
			loginApp: z.string().nullish(),
		})
		.nullish(),
	AllowedClusters: z.json().nullish(),
	AllowedRegions: z.json().nullish(),
});
const accountCountDueTasksOutput = z.array(
	z.looseObject({ TaskFilter: z.string().nullish(), Count: numeric.nullish() }),
);
const leadsSearchOutput = z.array(
	z.looseObject({
		ProspectID: z.string().nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		LeadType: z.string().nullish(),
		ProspectAutoId: reference.nullish(),
		OwnerId: reference.nullish(),
		CreatedOn: z.string().nullish(),
	}),
);
const leadsQuickSearchOutput = z.array(
	z.looseObject({
		LeadType: z.string().nullish(),
		FirstLandingPageSubmissionDate: z.json().nullish(),
		Web_RefKeyword: z.json().nullish(),
		Web_Referrer: z.json().nullish(),
		ProspectActivityDate_Min: z.string().nullish(),
		ProspectActivityDate_Max: z.string().nullish(),
		ProspectActivityName_Max: z.string().nullish(),
		LeadLastModifiedOn: z.string().nullish(),
		FirstLandingPageSubmissionId: reference.nullish(),
		RelatedLandingPageId: reference.nullish(),
		LastVisitDate: z.string().nullish(),
		NotableEventdate: z.string().nullish(),
		NotableEvent: z.string().nullish(),
		SourceReferrer: z.json().nullish(),
		ProspectID: z.string().nullish(),
		Longitude: z.json().nullish(),
		Latitude: z.json().nullish(),
		SourceIPAddress: z.json().nullish(),
		SourceReferrerURL: z.json().nullish(),
		ConversionReferrerURL: z.json().nullish(),
		StatusCode: numeric.nullish(),
		ProspectActivityId_Min: z.string().nullish(),
		ProspectActivityId_Max: z.string().nullish(),
		StatusReason: numeric.nullish(),
		RelatedProspectId: reference.nullish(),
		ProspectAutoId: reference.nullish(),
		DeletionStatusCode: numeric.nullish(),
		IsLead: numeric.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Phone: z.string().nullish(),
		Company: z.json().nullish(),
		Website: z.json().nullish(),
		DoNotSMS: numeric.nullish(),
		DoNotTrack: numeric.nullish(),
		DoNotEmail: numeric.nullish(),
		DoNotCall: numeric.nullish(),
		Source: z.json().nullish(),
		SourceCampaign: z.json().nullish(),
		Mobile: z.json().nullish(),
		SourceMedium: z.json().nullish(),
		SourceContent: z.json().nullish(),
		JobTitle: z.json().nullish(),
		Notes: z.json().nullish(),
		Revenue: numeric.nullish(),
		EngagementScore: numeric.nullish(),
		Score: numeric.nullish(),
		QualityScore01: z.json().nullish(),
		ProspectStage: z.string().nullish(),
		OwnerId: reference.nullish(),
		CreatedByName: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		LeadConversionDate: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		TimeZone: z.json().nullish(),
		TotalVisits: z.json().nullish(),
		PageViewsPerVisit: z.json().nullish(),
		AvgTimePerVisit: z.json().nullish(),
		mx_Street1: z.json().nullish(),
		mx_Street2: z.json().nullish(),
		mx_City: z.json().nullish(),
		mx_State: z.json().nullish(),
		mx_Country: z.json().nullish(),
		mx_Zip: z.json().nullish(),
		OwnerIdName: z.string().nullish(),
		OwnerIdEmailAddress: z.string().nullish(),
		Origin: z.string().nullish(),
		MailingPreferences: z.json().nullish(),
		Groups: z.json().nullish(),
		PhotoUrl: z.json().nullish(),
		TwitterId: reference.nullish(),
		FacebookId: reference.nullish(),
		LinkedInId: reference.nullish(),
		SkypeId: reference.nullish(),
		GooglePlusId: reference.nullish(),
		GTalkId: reference.nullish(),
		CurrentOptInStatus: z.string().nullish(),
		OptInDate: z.json().nullish(),
		OptInDetails: z.json().nullish(),
		LastOptInEmailSentDate: z.json().nullish(),
		LeadAge: numeric.nullish(),
		mx_Residential_Address: z.string().nullish(),
		LeadTypeAssociation_OT_1_OT_2: z.json().nullish(),
		LeadTypeAssociation_OT_2_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_3: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_2: z.json().nullish(),
		mx_Portal_IsPortalUser: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_1_OT_3: z.json().nullish(),
		mx_Loan_Number: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_5_OT_4: z.json().nullish(),
		IsStarredLead: z.string().nullish(),
		CanUpdate: z.string().nullish(),
	}),
);
const leadsGetOutput = z.array(
	z.looseObject({
		LeadType: z.string().nullish(),
		FirstLandingPageSubmissionDate: z.json().nullish(),
		Web_RefKeyword: z.json().nullish(),
		Web_Referrer: z.json().nullish(),
		ProspectActivityDate_Min: z.string().nullish(),
		ProspectActivityDate_Max: z.string().nullish(),
		ProspectActivityName_Max: z.string().nullish(),
		LeadLastModifiedOn: z.string().nullish(),
		FirstLandingPageSubmissionId: reference.nullish(),
		RelatedLandingPageId: reference.nullish(),
		LastVisitDate: z.string().nullish(),
		NotableEventdate: z.string().nullish(),
		NotableEvent: z.string().nullish(),
		SourceReferrer: z.json().nullish(),
		ProspectID: z.string().nullish(),
		Longitude: z.json().nullish(),
		Latitude: z.json().nullish(),
		SourceIPAddress: z.json().nullish(),
		SourceReferrerURL: z.json().nullish(),
		ConversionReferrerURL: z.json().nullish(),
		StatusCode: numeric.nullish(),
		ProspectActivityId_Min: z.string().nullish(),
		ProspectActivityId_Max: z.string().nullish(),
		StatusReason: numeric.nullish(),
		RelatedProspectId: reference.nullish(),
		ProspectAutoId: reference.nullish(),
		DeletionStatusCode: numeric.nullish(),
		IsLead: numeric.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Phone: z.string().nullish(),
		Company: z.json().nullish(),
		Website: z.json().nullish(),
		DoNotSMS: numeric.nullish(),
		DoNotTrack: numeric.nullish(),
		DoNotEmail: numeric.nullish(),
		DoNotCall: numeric.nullish(),
		Source: z.json().nullish(),
		SourceCampaign: z.json().nullish(),
		Mobile: z.json().nullish(),
		SourceMedium: z.json().nullish(),
		SourceContent: z.json().nullish(),
		JobTitle: z.json().nullish(),
		Notes: z.json().nullish(),
		Revenue: numeric.nullish(),
		EngagementScore: numeric.nullish(),
		Score: numeric.nullish(),
		QualityScore01: z.json().nullish(),
		ProspectStage: z.string().nullish(),
		OwnerId: reference.nullish(),
		CreatedByName: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		LeadConversionDate: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		TimeZone: z.json().nullish(),
		TotalVisits: z.json().nullish(),
		PageViewsPerVisit: z.json().nullish(),
		AvgTimePerVisit: z.json().nullish(),
		mx_Street1: z.json().nullish(),
		mx_Street2: z.json().nullish(),
		mx_City: z.json().nullish(),
		mx_State: z.json().nullish(),
		mx_Country: z.json().nullish(),
		mx_Zip: z.json().nullish(),
		OwnerIdName: z.string().nullish(),
		OwnerIdEmailAddress: z.string().nullish(),
		Origin: z.string().nullish(),
		MailingPreferences: z.json().nullish(),
		Groups: z.json().nullish(),
		PhotoUrl: z.json().nullish(),
		TwitterId: reference.nullish(),
		FacebookId: reference.nullish(),
		LinkedInId: reference.nullish(),
		SkypeId: reference.nullish(),
		GooglePlusId: reference.nullish(),
		GTalkId: reference.nullish(),
		CurrentOptInStatus: z.string().nullish(),
		OptInDate: z.json().nullish(),
		OptInDetails: z.json().nullish(),
		LastOptInEmailSentDate: z.json().nullish(),
		LeadAge: numeric.nullish(),
		mx_Residential_Address: z.string().nullish(),
		LeadTypeAssociation_OT_1_OT_2: z.json().nullish(),
		LeadTypeAssociation_OT_2_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_3: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_2: z.json().nullish(),
		mx_Portal_IsPortalUser: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_1_OT_3: z.json().nullish(),
		mx_Loan_Number: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_5_OT_4: z.json().nullish(),
		CanUpdate: z.string().nullish(),
	}),
);
const leadsGetByEmailOutput = z.array(
	z.looseObject({
		LeadType: z.string().nullish(),
		FirstLandingPageSubmissionDate: z.json().nullish(),
		Web_RefKeyword: z.json().nullish(),
		Web_Referrer: z.json().nullish(),
		ProspectActivityDate_Min: z.string().nullish(),
		ProspectActivityDate_Max: z.string().nullish(),
		ProspectActivityName_Max: z.string().nullish(),
		LeadLastModifiedOn: z.string().nullish(),
		FirstLandingPageSubmissionId: reference.nullish(),
		RelatedLandingPageId: reference.nullish(),
		LastVisitDate: z.string().nullish(),
		NotableEventdate: z.string().nullish(),
		NotableEvent: z.string().nullish(),
		SourceReferrer: z.json().nullish(),
		ProspectID: z.string().nullish(),
		Longitude: z.json().nullish(),
		Latitude: z.json().nullish(),
		SourceIPAddress: z.json().nullish(),
		SourceReferrerURL: z.json().nullish(),
		ConversionReferrerURL: z.json().nullish(),
		StatusCode: numeric.nullish(),
		ProspectActivityId_Min: z.string().nullish(),
		ProspectActivityId_Max: z.string().nullish(),
		StatusReason: numeric.nullish(),
		RelatedProspectId: reference.nullish(),
		ProspectAutoId: reference.nullish(),
		DeletionStatusCode: numeric.nullish(),
		IsLead: numeric.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Phone: z.string().nullish(),
		Company: z.json().nullish(),
		Website: z.json().nullish(),
		DoNotSMS: numeric.nullish(),
		DoNotTrack: numeric.nullish(),
		DoNotEmail: numeric.nullish(),
		DoNotCall: numeric.nullish(),
		Source: z.json().nullish(),
		SourceCampaign: z.json().nullish(),
		Mobile: z.json().nullish(),
		SourceMedium: z.json().nullish(),
		SourceContent: z.json().nullish(),
		JobTitle: z.json().nullish(),
		Notes: z.json().nullish(),
		Revenue: numeric.nullish(),
		EngagementScore: numeric.nullish(),
		Score: numeric.nullish(),
		QualityScore01: z.json().nullish(),
		ProspectStage: z.string().nullish(),
		OwnerId: reference.nullish(),
		CreatedByName: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		LeadConversionDate: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		TimeZone: z.json().nullish(),
		TotalVisits: z.json().nullish(),
		PageViewsPerVisit: z.json().nullish(),
		AvgTimePerVisit: z.json().nullish(),
		mx_Street1: z.json().nullish(),
		mx_Street2: z.json().nullish(),
		mx_City: z.json().nullish(),
		mx_State: z.json().nullish(),
		mx_Country: z.json().nullish(),
		mx_Zip: z.json().nullish(),
		OwnerIdName: z.string().nullish(),
		OwnerIdEmailAddress: z.string().nullish(),
		Origin: z.string().nullish(),
		MailingPreferences: z.json().nullish(),
		Groups: z.json().nullish(),
		PhotoUrl: z.json().nullish(),
		TwitterId: reference.nullish(),
		FacebookId: reference.nullish(),
		LinkedInId: reference.nullish(),
		SkypeId: reference.nullish(),
		GooglePlusId: reference.nullish(),
		GTalkId: reference.nullish(),
		CurrentOptInStatus: z.string().nullish(),
		OptInDate: z.json().nullish(),
		OptInDetails: z.json().nullish(),
		LastOptInEmailSentDate: z.json().nullish(),
		LeadAge: numeric.nullish(),
		mx_Residential_Address: z.string().nullish(),
		LeadTypeAssociation_OT_1_OT_2: z.json().nullish(),
		LeadTypeAssociation_OT_2_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_3: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_2: z.json().nullish(),
		mx_Portal_IsPortalUser: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_1_OT_3: z.json().nullish(),
		mx_Loan_Number: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_5_OT_4: z.json().nullish(),
		IsStarredLead: z.string().nullish(),
		IsTaggedLead: numeric.nullish(),
		CanUpdate: z.string().nullish(),
	}),
);
const leadsGetByPhoneOutput = z.array(
	z.looseObject({
		LeadType: z.string().nullish(),
		FirstLandingPageSubmissionDate: z.json().nullish(),
		Web_RefKeyword: z.json().nullish(),
		Web_Referrer: z.json().nullish(),
		ProspectActivityDate_Min: z.string().nullish(),
		ProspectActivityDate_Max: z.string().nullish(),
		ProspectActivityName_Max: z.string().nullish(),
		LeadLastModifiedOn: z.string().nullish(),
		FirstLandingPageSubmissionId: reference.nullish(),
		RelatedLandingPageId: reference.nullish(),
		LastVisitDate: z.string().nullish(),
		NotableEventdate: z.string().nullish(),
		NotableEvent: z.string().nullish(),
		SourceReferrer: z.json().nullish(),
		ProspectID: z.string().nullish(),
		Longitude: z.json().nullish(),
		Latitude: z.json().nullish(),
		SourceIPAddress: z.json().nullish(),
		SourceReferrerURL: z.json().nullish(),
		ConversionReferrerURL: z.json().nullish(),
		StatusCode: numeric.nullish(),
		ProspectActivityId_Min: z.string().nullish(),
		ProspectActivityId_Max: z.string().nullish(),
		StatusReason: numeric.nullish(),
		RelatedProspectId: reference.nullish(),
		ProspectAutoId: reference.nullish(),
		DeletionStatusCode: numeric.nullish(),
		IsLead: numeric.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Phone: z.string().nullish(),
		Company: z.json().nullish(),
		Website: z.json().nullish(),
		DoNotSMS: numeric.nullish(),
		DoNotTrack: numeric.nullish(),
		DoNotEmail: numeric.nullish(),
		DoNotCall: numeric.nullish(),
		Source: z.json().nullish(),
		SourceCampaign: z.json().nullish(),
		Mobile: z.json().nullish(),
		SourceMedium: z.json().nullish(),
		SourceContent: z.json().nullish(),
		JobTitle: z.json().nullish(),
		Notes: z.json().nullish(),
		Revenue: numeric.nullish(),
		EngagementScore: numeric.nullish(),
		Score: numeric.nullish(),
		QualityScore01: z.json().nullish(),
		ProspectStage: z.string().nullish(),
		OwnerId: reference.nullish(),
		CreatedByName: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		LeadConversionDate: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		TimeZone: z.json().nullish(),
		TotalVisits: z.json().nullish(),
		PageViewsPerVisit: z.json().nullish(),
		AvgTimePerVisit: z.json().nullish(),
		mx_Street1: z.json().nullish(),
		mx_Street2: z.json().nullish(),
		mx_City: z.json().nullish(),
		mx_State: z.json().nullish(),
		mx_Country: z.json().nullish(),
		mx_Zip: z.json().nullish(),
		OwnerIdName: z.string().nullish(),
		OwnerIdEmailAddress: z.string().nullish(),
		Origin: z.string().nullish(),
		MailingPreferences: z.json().nullish(),
		Groups: z.json().nullish(),
		PhotoUrl: z.json().nullish(),
		TwitterId: reference.nullish(),
		FacebookId: reference.nullish(),
		LinkedInId: reference.nullish(),
		SkypeId: reference.nullish(),
		GooglePlusId: reference.nullish(),
		GTalkId: reference.nullish(),
		CurrentOptInStatus: z.string().nullish(),
		OptInDate: z.json().nullish(),
		OptInDetails: z.json().nullish(),
		LastOptInEmailSentDate: z.json().nullish(),
		LeadAge: numeric.nullish(),
		mx_Residential_Address: z.string().nullish(),
		LeadTypeAssociation_OT_1_OT_2: z.json().nullish(),
		LeadTypeAssociation_OT_2_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_3: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_2: z.json().nullish(),
		mx_Portal_IsPortalUser: z.json().nullish(),
		LeadTypeAssociation_OT_3_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_1: z.json().nullish(),
		LeadTypeAssociation_OT_1_OT_3: z.json().nullish(),
		mx_Loan_Number: z.json().nullish(),
		LeadTypeAssociation_OT_4_OT_4: z.json().nullish(),
		LeadTypeAssociation_OT_5_OT_4: z.json().nullish(),
		IsStarredLead: z.string().nullish(),
		CanUpdate: z.string().nullish(),
	}),
);
const leadsListModifiedOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Leads: z.array(
		z.looseObject({
			LeadPropertyList: z
				.array(
					z.looseObject({
						Attribute: z.string().nullish(),
						Value: z.string().nullish(),
						Fields: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const leadsListByIdsOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Leads: z.array(
		z.looseObject({
			CreatedOn: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			OwnerIdEmailAddress: z.string().nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			ProspectStage: z.string().nullish(),
			LeadType: z.string().nullish(),
		}),
	),
});
const leadsListFieldsOutput = z.array(
	z.looseObject({
		Entity: numeric.nullish(),
		SchemaName: z.string().nullish(),
		DisplayName: z.string().nullish(),
		DataType: z.string().nullish(),
		IsMandatory: z.boolean().nullish(),
		MaxLength: numeric.nullish(),
		EntityAttributeId: reference.nullish(),
		Name: z.string().nullish(),
		Description: z.string().nullish(),
		EntityAttributeType: numeric.nullish(),
		RenderTypeTextValue: z.string().nullish(),
		IsVisible: z.boolean().nullish(),
		IsSearchable: z.boolean().nullish(),
		DefaultValue: z.string().nullish(),
		RangeMin: numeric.nullish(),
		ShowInImport: z.boolean().nullish(),
		ValidationMessage: z.string().nullish(),
		Txt_Row: numeric.nullish(),
		Txt_Col: numeric.nullish(),
		OwnerID: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		OwnerIdName: z.string().nullish(),
		CreatedByName: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		IsLeadIdentifier: z.boolean().nullish(),
		LockAfterCreate: numeric.nullish(),
		UseInLeadClone: z.boolean().nullish(),
		ParentField: z.string().nullish(),
		IsSortable: z.boolean().nullish(),
		ShowInMailMerge: z.boolean().nullish(),
		AllowMultiple: z.boolean().nullish(),
		ShowInQuickAdd: z.boolean().nullish(),
		RenderType: numeric.nullish(),
		IsReadOnly: z.boolean().nullish(),
		DefaultMailMergeValue: z.string().nullish(),
		FieldProperties: z
			.looseObject({
				CustomObjectId: reference.nullish(),
				FormMetaData: z
					.array(
						z.looseObject({
							SchemaName: z.string().nullish(),
							DisplayName: z.string().nullish(),
							DataType: z.string().nullish(),
							IsMandatory: z.boolean().nullish(),
							ShowInForm: z.boolean().nullish(),
							Sequence: numeric.nullish(),
							ParentField: z.string().nullish(),
							DependentOptionSet: z.string().nullish(),
							IsReadOnly: z.boolean().nullish(),
							IsEncrypted: numeric.nullish(),
							OptionSet: z.string().nullish(),
							OptionsCSV: z.string().nullish(),
							DependentOptionsCSV: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.nullish(),
		Options: z.array(z.looseObject({ Value: z.string().nullish() })).nullish(),
		IsDerived: z.boolean().nullish(),
		IsUnique: z.boolean().nullish(),
		ShowInQuickSearch: z.boolean().nullish(),
		AllowAutoUpdateToOptions: z.boolean().nullish(),
	}),
);
const leadsGetOwnerOutput = z.array(
	z.looseObject({
		UserId: reference.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		AssociatedPhoneNumbers: z.string().nullish(),
		AssociatedWhatsAppNumbers: z.string().nullish(),
		DateFormat: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		TimeZone: z.string().nullish(),
		IsAdministrator: z.boolean().nullish(),
		Role: z.string().nullish(),
		IsPhoneCallAgent: z.boolean().nullish(),
		UserType: numeric.nullish(),
		StatusCode: numeric.nullish(),
		ManagerName: z.string().nullish(),
		CreatedByName: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		AutoUserId: reference.nullish(),
		IsCheckedIn: z.boolean().nullish(),
		AvailabilityStatus: z.string().nullish(),
		TeamId: reference.nullish(),
		TeamName: z.string().nullish(),
	}),
);
const leadsCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const leadsCaptureOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const leadsUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsUpdateSettingsOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsCreateManyOutput = z.array(
	z.looseObject({
		RowNumber: numeric.nullish(),
		LeadId: reference.nullish(),
		LeadCreated: z.boolean().nullish(),
	}),
);
const leadsUpdateManyOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsMergeOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsResetOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsMarkInvalidOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsMarkValidOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const leadsCreateFieldOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const leadsListTasksOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	TaskList: z.array(
		z.looseObject({
			TaskID: z.string().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			DueDate: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			OwnerID: z.string().nullish(),
			OwnerName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			Status: z.string().nullish(),
			Reminder: numeric.nullish(),
		}),
	),
});
const notesListOutput = z.looseObject({
	List: z.array(
		z.looseObject({
			ProspectNoteId: reference.nullish(),
			RelatedProspectId: reference.nullish(),
			Note: z.string().nullish(),
			AttachmentName: z.string().nullish(),
			AttachmentURL: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
		}),
	),
	RecordCount: numeric.nullish(),
});
const notesCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const notesUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const notesDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const listsListOutput = z.array(
	z.looseObject({
		ListId: reference.nullish(),
		ListName: z.string().nullish(),
		ListDescription: z.string().nullish(),
		ListType: z.string().nullish(),
		MemberCount: numeric.nullish(),
	}),
);
const listsListLeadsOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Leads: z.array(
		z.looseObject({
			LeadPropertyList: z
				.array(
					z.looseObject({
						Attribute: z.string().nullish(),
						Value: z.string().nullish(),
						Fields: z.json().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const listsCountLeadsOutput = z.looseObject({ Count: numeric.nullish() });
const listsListForLeadOutput = z.array(
	z.looseObject({ ID: z.string().nullish(), Name: z.string().nullish() }),
);
const listsHasLeadOutput = z.boolean();
const listsCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const listsAddLeadsOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const listsRemoveLeadOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const listsEmptyOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesListTypesOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		ActivityEventName: z.string().nullish(),
		DisplayName: z.string().nullish(),
		ActivityEvent: numeric.nullish(),
		Score: numeric.nullish(),
		EventType: numeric.nullish(),
		Description: z.string().nullish(),
		EventDirection: numeric.nullish(),
		Order: numeric.nullish(),
	}),
);
const activitiesGetTypeOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.json().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
			OptionSet: z.string().nullish(),
		}),
	),
	Score: numeric.nullish(),
	IsEditable: numeric.nullish(),
});
const activitiesListForLeadOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	ProspectActivities: z.array(
		z.looseObject({
			Id: reference.nullish(),
			EventCode: numeric.nullish(),
			EventName: z.string().nullish(),
			ActivityScore: numeric.nullish(),
			CreatedOn: z.string().nullish(),
			ActivityType: numeric.nullish(),
			IsEmailType: z.boolean().nullish(),
			Type: z.string().nullish(),
			SessionId: reference.nullish(),
			TrackLocation: numeric.nullish(),
			Latitude: numeric.nullish(),
			Longitude: numeric.nullish(),
			RelatedProspectId: reference.nullish(),
			Data: z
				.array(
					z.looseObject({
						Key: z.string().nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			ActivityFields: z
				.looseObject({
					mx_Custom_1: z.string().nullish(),
					Status: z.string().nullish(),
					Owner: z.string().nullish(),
				})
				.nullish(),
			ModifiedOn: z.string().nullish(),
		}),
	),
});
const activitiesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			InternalName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.string().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
			ParentField: z.string().nullish(),
			OptionSet: z.string().nullish(),
			DependentOptionSet: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
			IsReadOnly: z.boolean().nullish(),
			RenderType: z.string().nullish(),
			ExportAsPlainText: z.boolean().nullish(),
			IsMultiSelectDropdown: z.boolean().nullish(),
			IncludeOthersOption: z.boolean().nullish(),
			BehaviorOnMissingDropdownOption: numeric.nullish(),
			IsOthersValue: z.boolean().nullish(),
			InternalSchemaName: z.string().nullish(),
			CustomObjectType: numeric.nullish(),
			MaxFieldLength: numeric.nullish(),
		}),
	),
	CreatedByName: z.string().nullish(),
	CreatedOn: z.string().nullish(),
	RelatedProspectId: reference.nullish(),
	IsEditable: numeric.nullish(),
	ActivityEvent: numeric.nullish(),
	CreatedOnString: z.string().nullish(),
	ActivityEventType: numeric.nullish(),
	FormLayout: z
		.looseObject({
			AvailableFields: z
				.array(
					z.looseObject({
						Colspan: numeric.nullish(),
						SchemaName: z.string().nullish(),
					}),
				)
				.nullish(),
			Sections: z
				.array(
					z.looseObject({
						DisplayName: z.string().nullish(),
						Fields: z
							.array(
								z.looseObject({
									Colspan: numeric.nullish(),
									SchemaName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	AllowPreDatedActivity: z.boolean().nullish(),
	VCardFormLayout: z
		.looseObject({
			AvailableFields: z.array(z.json()).nullish(),
			Sections: z.array(z.json()).nullish(),
			VCardColor: z.json().nullish(),
		})
		.nullish(),
	ModifiedOn: z.string().nullish(),
	ModifiedBy: z.string().nullish(),
	ModifiedByName: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	LockActivity: z
		.looseObject({ CanLock: z.boolean().nullish(), Roles: z.json().nullish() })
		.nullish(),
	EntityType: numeric.nullish(),
	ActivityEventPluralName: z.string().nullish(),
	RelatedEntityType: numeric.nullish(),
});
const activitiesListByTypeOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProspectActivityId: reference.nullish(),
			RelatedProspectId: reference.nullish(),
			ActivityType: numeric.nullish(),
			ActivityEvent: numeric.nullish(),
			Status: z.string().nullish(),
			mx_Custom_3: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByEmailAddress: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByEmailAddress: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
		}),
	),
});
const activitiesListByDateOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	ProspectActivities: z.array(
		z.looseObject({
			Id: reference.nullish(),
			EventCode: numeric.nullish(),
			EventName: z.string().nullish(),
			ActivityScore: numeric.nullish(),
			CreatedOn: z.string().nullish(),
			ActivityType: numeric.nullish(),
			IsEmailType: z.boolean().nullish(),
			Type: z.string().nullish(),
			SessionId: reference.nullish(),
			TrackLocation: numeric.nullish(),
			Latitude: numeric.nullish(),
			Longitude: numeric.nullish(),
			RelatedProspectId: reference.nullish(),
			Data: z
				.array(
					z.looseObject({
						Key: z.string().nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			Fields: z
				.array(
					z.looseObject({
						Key: z.string().nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
			ModifiedOn: z.string().nullish(),
			RelatedOpportunityId: reference.nullish(),
		}),
	),
});
const activitiesSearchOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProspectActivityId: reference.nullish(),
			RelatedProspectId: reference.nullish(),
			ActivityEvent: numeric.nullish(),
			ActivityType: numeric.nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
		}),
	),
});
const activitiesListChangesOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Activities: z.array(
		z.looseObject({
			Activity: z
				.looseObject({
					ProspectActivityId: reference.nullish(),
					RelatedProspectId: reference.nullish(),
					ActivityType: numeric.nullish(),
					ActivityEvent: numeric.nullish(),
					Score: numeric.nullish(),
					CreatedOn: z.string().nullish(),
					CreatedBy: z.string().nullish(),
					ModifiedOn: z.string().nullish(),
					ModifiedBy: z.string().nullish(),
					ActivityDate: z.string().nullish(),
					mx_Custom_5: z.string().nullish(),
					Status: z.string().nullish(),
					CreatedWithInTimeRange: z.string().nullish(),
				})
				.nullish(),
			Audit: z
				.array(
					z.looseObject({
						ModifiedBy: z.string().nullish(),
						ModifiedOn: z.string().nullish(),
						New: z
							.looseObject({
								mx_Custom_5: z.string().nullish(),
								Status: z.string().nullish(),
							})
							.nullish(),
						Old: z
							.looseObject({
								mx_Custom_5: z.string().nullish(),
								Status: z.string().nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const activitiesListAttachmentsOutput = z.array(
	z.looseObject({
		AttachmentId: reference.nullish(),
		AttachmentAutoId: reference.nullish(),
		RelatedObjectType: numeric.nullish(),
		RelatedObjectId: reference.nullish(),
		Name: z.string().nullish(),
		Description: z.string().nullish(),
		AttachmentFile: z.string().nullish(),
		AttachmentLabel: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		CreatedByName: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
	}),
);
const activitiesCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesCreateManyOutput = z.looseObject({
	Response: z.array(
		z.looseObject({
			ProspectActivityId: reference.nullish(),
			RowNumber: numeric.nullish(),
			ActivityCreated: z.boolean().nullish(),
		}),
	),
});
const activitiesUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesCreateTypeOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesLockOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesUnlockOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const activitiesDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const activitiesDeleteManyOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const opportunitiesListTypesOutput = z.array(
	z.looseObject({
		AllowAttachments: z.boolean().nullish(),
		CanDelete: z.boolean().nullish(),
		Description: z.string().nullish(),
		DisplayName: z.string().nullish(),
		EventCode: numeric.nullish(),
		Fields: z.json().nullish(),
		FormLayout: z.json().nullish(),
		ID: z.string().nullish(),
		IsAuditEnable: z.boolean().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		Name: z.string().nullish(),
		PluralName: z.string().nullish(),
		Properties: z.json().nullish(),
		Score: numeric.nullish(),
		VCardFormLayout: z.json().nullish(),
	}),
);
const opportunitiesGetTypeOutput = z.looseObject({
	AllowAttachments: z.boolean().nullish(),
	CanDelete: z.boolean().nullish(),
	Description: z.string().nullish(),
	DisplayName: z.string().nullish(),
	EventCode: numeric.nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			InternalName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.json().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
			ParentField: z.string().nullish(),
			OptionSet: z.string().nullish(),
			DependentOptionSet: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
			IsReadOnly: z.boolean().nullish(),
			RenderType: z.string().nullish(),
			ExportAsPlainText: z.boolean().nullish(),
			IsMultiSelectDropdown: z.boolean().nullish(),
			IncludeOthersOption: z.boolean().nullish(),
			BehaviorOnMissingDropdownOption: numeric.nullish(),
			IsOthersValue: z.boolean().nullish(),
			InternalSchemaName: z.string().nullish(),
			CustomObjectType: numeric.nullish(),
			MaxFieldLength: numeric.nullish(),
			CustomObjectFormProperties: z
				.looseObject({
					FieldProperties: z
						.looseObject({
							CustomObjectId: reference.nullish(),
							FormMetaData: z
								.array(
									z.looseObject({
										AllowAutoUpdate: z.boolean().nullish(),
										BehaviorOnMissingDropdownOption: numeric.nullish(),
										CustomObjectFormProperties: z.json().nullish(),
										DataType: z.string().nullish(),
										DependentOptionSet: z.json().nullish(),
										DependentOptionsCSV: z.json().nullish(),
										DisplayName: z.string().nullish(),
										FileContentProperties: z
											.looseObject({
												AllowedExtensions: z.array(z.string()).nullish(),
												AllowedMaxFiles: numeric.nullish(),
												AllowedMaxSize: numeric.nullish(),
												BlockedExtensions: z.json().nullish(),
												Configuration: z.json().nullish(),
												PreSignedURLExpiry: z.json().nullish(),
												RelativePath: z.json().nullish(),
												ContentType: z.string().nullish(),
											})
											.nullish(),
										FileStorageVersion: numeric.nullish(),
										FileURL: z.json().nullish(),
										ImportOperationStatus: numeric.nullish(),
										IncludeOthersOption: z.boolean().nullish(),
										InternalName: z.json().nullish(),
										IsDefault: z.boolean().nullish(),
										IsDerived: z.boolean().nullish(),
										IsLargeOptionSetImportAttempted: z.boolean().nullish(),
										IsMandatory: z.boolean().nullish(),
										IsOthersValue: z.boolean().nullish(),
										IsReadOnly: z.boolean().nullish(),
										LargeOptionSetImportTransactionId: reference.nullish(),
										LeadFieldDetails: z.json().nullish(),
										LeadFieldProperties: z.json().nullish(),
										MaxFieldLength: numeric.nullish(),
										OptionSet: z.json().nullish(),
										OptionsCSV: z.json().nullish(),
										ParentField: z.json().nullish(),
										SchemaName: z.string().nullish(),
										Sequence: numeric.nullish(),
										ShowInForm: z.boolean().nullish(),
										Value: z.json().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					FormLayout: z
						.looseObject({
							AvailableFields: z.array(z.json()).nullish(),
							Sections: z
								.array(
									z.looseObject({
										DisplayName: z.string().nullish(),
										Fields: z
											.array(
												z.looseObject({
													Colspan: numeric.nullish(),
													SchemaName: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					FileStorageVersion: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	FormLayout: z.string().nullish(),
	ID: z.string().nullish(),
	IsAuditEnable: z.boolean().nullish(),
	ModifiedBy: z.string().nullish(),
	ModifiedOn: z.string().nullish(),
	Name: z.string().nullish(),
	PluralName: z.string().nullish(),
	Properties: z.json().nullish(),
	Score: numeric.nullish(),
	VCardFormLayout: z.string().nullish(),
});
const opportunitiesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			InternalName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.string().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
			ParentField: z.string().nullish(),
			OptionSet: z.string().nullish(),
			DependentOptionSet: z.string().nullish(),
			IsDefault: z.boolean().nullish(),
			IsReadOnly: z.boolean().nullish(),
			RenderType: z.string().nullish(),
			ExportAsPlainText: z.boolean().nullish(),
			IsMultiSelectDropdown: z.boolean().nullish(),
			IncludeOthersOption: z.boolean().nullish(),
			BehaviorOnMissingDropdownOption: numeric.nullish(),
			IsOthersValue: z.boolean().nullish(),
			InternalSchemaName: z.string().nullish(),
			CustomObjectType: numeric.nullish(),
			MaxFieldLength: numeric.nullish(),
			CustomObjectFormProperties: z
				.looseObject({
					FieldProperties: z
						.looseObject({
							CustomObjectId: reference.nullish(),
							FormMetaData: z
								.array(
									z.looseObject({
										AllowAutoUpdate: z.boolean().nullish(),
										BehaviorOnMissingDropdownOption: numeric.nullish(),
										CustomObjectFormProperties: z.json().nullish(),
										DataType: z.string().nullish(),
										DependentOptionSet: z.json().nullish(),
										DependentOptionsCSV: z.json().nullish(),
										DisplayName: z.string().nullish(),
										FileContentProperties: z
											.looseObject({
												AllowedExtensions: z.array(z.string()).nullish(),
												AllowedMaxFiles: numeric.nullish(),
												AllowedMaxSize: numeric.nullish(),
												BlockedExtensions: z.json().nullish(),
												Configuration: z.json().nullish(),
												PreSignedURLExpiry: z.json().nullish(),
												RelativePath: z.json().nullish(),
												ContentType: z.string().nullish(),
											})
											.nullish(),
										FileStorageVersion: numeric.nullish(),
										FileURL: z.string().nullish(),
										ImportOperationStatus: numeric.nullish(),
										IncludeOthersOption: z.boolean().nullish(),
										InternalName: z.json().nullish(),
										IsDefault: z.boolean().nullish(),
										IsDerived: z.boolean().nullish(),
										IsLargeOptionSetImportAttempted: z.boolean().nullish(),
										IsMandatory: z.boolean().nullish(),
										IsOthersValue: z.boolean().nullish(),
										IsReadOnly: z.boolean().nullish(),
										LargeOptionSetImportTransactionId: reference.nullish(),
										LeadFieldDetails: z.json().nullish(),
										LeadFieldProperties: z.json().nullish(),
										MaxFieldLength: numeric.nullish(),
										OptionSet: z.json().nullish(),
										OptionsCSV: z.json().nullish(),
										ParentField: z.json().nullish(),
										SchemaName: z.string().nullish(),
										Sequence: numeric.nullish(),
										ShowInForm: z.boolean().nullish(),
										Value: z.string().nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					FormLayout: z
						.looseObject({
							AvailableFields: z.array(z.json()).nullish(),
							Sections: z
								.array(
									z.looseObject({
										DisplayName: z.string().nullish(),
										Fields: z
											.array(
												z.looseObject({
													Colspan: numeric.nullish(),
													SchemaName: z.string().nullish(),
												}),
											)
											.nullish(),
									}),
								)
								.nullish(),
						})
						.nullish(),
					DisplayName: z.string().nullish(),
					CreatedOn: z.string().nullish(),
					CreatedByName: z.string().nullish(),
					ModifiedByName: z.string().nullish(),
					FileStorageVersion: numeric.nullish(),
				})
				.nullish(),
		}),
	),
	CreatedByName: z.string().nullish(),
	CreatedOn: z.string().nullish(),
	RelatedProspectId: reference.nullish(),
	OpportunityNote: z.string().nullish(),
	OpportunityEvent: numeric.nullish(),
	CreatedOnString: z.string().nullish(),
	OpportunityEventType: numeric.nullish(),
	FormLayout: z
		.looseObject({
			AvailableFields: z
				.array(
					z.looseObject({
						Colspan: numeric.nullish(),
						SchemaName: z.string().nullish(),
					}),
				)
				.nullish(),
			Sections: z
				.array(
					z.looseObject({
						DisplayName: z.string().nullish(),
						Fields: z
							.array(
								z.looseObject({
									Colspan: numeric.nullish(),
									SchemaName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	AuditOpportunity: z.boolean().nullish(),
	VCardFormLayout: z
		.looseObject({
			AvailableFields: z
				.array(
					z.looseObject({
						Colspan: numeric.nullish(),
						SchemaName: z.string().nullish(),
					}),
				)
				.nullish(),
			Sections: z
				.array(
					z.looseObject({
						DisplayName: z.string().nullish(),
						Fields: z
							.array(
								z.looseObject({
									Colspan: numeric.nullish(),
									SchemaName: z.string().nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
			VCardColor: z.string().nullish(),
		})
		.nullish(),
	ModifiedOn: z.string().nullish(),
	ModifiedBy: z.string().nullish(),
	ModifiedByName: z.string().nullish(),
	IsActive: z.boolean().nullish(),
	OpportunityEventPluralName: z.string().nullish(),
});
const opportunitiesListForLeadOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProspectId: reference.nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			Phone: z.string().nullish(),
			DoNotCall: numeric.nullish(),
			DoNotEmail: numeric.nullish(),
			LeadName: z.string().nullish(),
			LeadOwner: z.string().nullish(),
			OpportunityEventType: numeric.nullish(),
			OpportunityEvent: numeric.nullish(),
			OpportunityNote: z.string().nullish(),
			Score: numeric.nullish(),
			PACreatedOn: z.string().nullish(),
			PAModifiedOn: z.string().nullish(),
			IP_Latitude: z.json().nullish(),
			IP_Longitude: z.json().nullish(),
			PACreatedByName: z.string().nullish(),
			mx_Custom_1: z.string().nullish(),
			Status: z.string().nullish(),
			mx_Custom_2: z.string().nullish(),
			mx_Custom_6: z.string().nullish(),
			mx_Custom_8: z.string().nullish(),
			Owner: z.string().nullish(),
			OwnerName: z.string().nullish(),
			OpportunityId: reference.nullish(),
			Total: numeric.nullish(),
		}),
	),
});
const opportunitiesListByLeadFieldOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProspectId: reference.nullish(),
			FirstName: z.string().nullish(),
			RelatedProspectId: reference.nullish(),
			OpportunityEvent: numeric.nullish(),
			OpportunityEventType: numeric.nullish(),
			TrackingNormalized: z.json().nullish(),
			ProspectActivityAutoId: reference.nullish(),
			OpportunityNote: z.string().nullish(),
			Score: z.json().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			ProspectActivityExtensionId: reference.nullish(),
			RelatedProspectActivityId: reference.nullish(),
			Extension_CreatedOn: z.json().nullish(),
			Extension_CreatedBy: z.json().nullish(),
			StatusReason: z.json().nullish(),
			Extension_ModifiedOn: z.json().nullish(),
			Extension_ModifiedBy: z.json().nullish(),
			IP_Latitude: z.json().nullish(),
			IP_Longitude: z.json().nullish(),
			Propensity: z.json().nullish(),
			PropensityScore: z.json().nullish(),
			PreviousPropensityScore: z.json().nullish(),
			KeyPropensityInsights: z.json().nullish(),
			PropensityScoreCreatedOn: z.json().nullish(),
			RecommendedActionCode: z.json().nullish(),
			PropensityScoreModifiedOn: z.json().nullish(),
			PreviousPropensityScoreModifiedOn: z.json().nullish(),
			OpportunityAge: numeric.nullish(),
			P_ProspectID: z.string().nullish(),
			P_FirstName: z.string().nullish(),
			P_LastName: z.string().nullish(),
			P_EmailAddress: z.string().nullish(),
			P_OwnerIdName: z.string().nullish(),
			P_Phone: z.string().nullish(),
			P_DoNotCall: numeric.nullish(),
			P_DoNotEmail: numeric.nullish(),
			P_CreatedOn: z.string().nullish(),
			LastName: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			OwnerIdName: z.string().nullish(),
			Phone: z.string().nullish(),
			DoNotCall: numeric.nullish(),
			DoNotEmail: numeric.nullish(),
			LeadName: z.string().nullish(),
			PACreatedByName: z.string().nullish(),
			PACreatedByEmail: z.string().nullish(),
			PCreatedByEmail: z.string().nullish(),
			PModifiedByEmail: z.string().nullish(),
			POwnerEmail: z.string().nullish(),
			PAOwnerEmail: z.string().nullish(),
			ModifiedByEmail: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedByEmail: z.string().nullish(),
			LastRelatedActivityCreatedByEmail: z.string().nullish(),
			PACreatedOn: z.string().nullish(),
			PAModifiedOn: z.string().nullish(),
			OpportunityId: reference.nullish(),
		}),
	),
});
const opportunitiesSearchOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			OpportunityEventType: numeric.nullish(),
			OpportunityEvent: numeric.nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			mx_Custom_1: z.string().nullish(),
			Status: z.string().nullish(),
			mx_Custom_2: z.string().nullish(),
			mx_Custom_6: numeric.nullish(),
			mx_Custom_8: z.string().nullish(),
			Owner: z.string().nullish(),
			RelatedProspectId: reference.nullish(),
			OpportunityId: reference.nullish(),
		}),
	),
});
const opportunitiesListActivitiesOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProspectId: reference.nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			EmailAddress: z.string().nullish(),
			Phone: z.string().nullish(),
			DoNotCall: numeric.nullish(),
			DoNotEmail: numeric.nullish(),
			LeadName: z.string().nullish(),
			LeadOwner: z.string().nullish(),
			ProspectActivityId: reference.nullish(),
			ActivityType: numeric.nullish(),
			ActivityEvent: numeric.nullish(),
			Score: numeric.nullish(),
			PACreatedOn: z.string().nullish(),
			PAModifiedOn: z.string().nullish(),
			ActivityEvent_Note: z.json().nullish(),
			IP_Latitude: z.json().nullish(),
			IP_Longitude: z.json().nullish(),
			PACreatedByName: z.string().nullish(),
			Status: z.json().nullish(),
			O_ProspectActivityId: reference.nullish(),
			Total: numeric.nullish(),
			O_ActivityEventName: z.string().nullish(),
			O_ActivityEvent: z.string().nullish(),
			O_mx_Custom_1: z.string().nullish(),
			O_Status: z.string().nullish(),
			O_Owner: z.string().nullish(),
		}),
	),
});
const opportunitiesListTasksOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			TaskID: z.string().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			DueDate: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			OwnerID: z.string().nullish(),
			OwnerName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			Status: z.string().nullish(),
			Reminder: numeric.nullish(),
		}),
	),
});
const opportunitiesListListsOutput = z.looseObject({
	Lists: z.array(
		z.looseObject({
			ListId: reference.nullish(),
			Name: z.string().nullish(),
			MemberCount: numeric.nullish(),
			ListType: numeric.nullish(),
			CreatedOn: z.string().nullish(),
		}),
	),
	TotalCount: numeric.nullish(),
});
const opportunitiesCaptureOutput = z.looseObject({
	AdditionalDetails: z.array(
		z.looseObject({
			ActivityId: reference.nullish(),
			PostDeDupActionPerformed: numeric.nullish(),
		}),
	),
	ConflictedOpportunityId: reference.nullish(),
	CreatedOpportunityId: reference.nullish(),
	ExceptionMessage: z.json().nullish(),
	ExceptionType: z.json().nullish(),
	IsUnique: z.boolean().nullish(),
	PrimaryAction: numeric.nullish(),
	RelatedProspectId: reference.nullish(),
	RequestId: reference.nullish(),
	SecondaryAction: numeric.nullish(),
	Status: numeric.nullish(),
});
const opportunitiesUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const opportunitiesUpdateManyOutput = z.looseObject({
	Response: z.array(
		z.looseObject({
			RowNumber: numeric.nullish(),
			OpportunityUpdated: z.boolean().nullish(),
		}),
	),
});
const opportunitiesDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const tasksCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const tasksCreateWithReminderOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const tasksUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const tasksCompleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const tasksDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const tasksGetOutput = z.array(
	z.looseObject({
		UserTaskId: reference.nullish(),
		Name: z.string().nullish(),
		Description: z.string().nullish(),
		RelatedEntity: numeric.nullish(),
		RelatedEntityId: reference.nullish(),
		DueDate: z.string().nullish(),
		Reminder: numeric.nullish(),
		NotifyBy: numeric.nullish(),
		StatusCode: numeric.nullish(),
		StatusReason: numeric.nullish(),
		OwnerId: reference.nullish(),
		OwnerName: z.string().nullish(),
		CreatedBy: z.string().nullish(),
		CreatedByName: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedByName: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		RelatedEntityIdName: z.string().nullish(),
		CompletedOn: z.string().nullish(),
	}),
);
const tasksListOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			UserTaskId: reference.nullish(),
			Name: z.string().nullish(),
			Category: numeric.nullish(),
			Description: z.string().nullish(),
			RelatedEntity: numeric.nullish(),
			DueDate: z.string().nullish(),
			Reminder: numeric.nullish(),
			ReminderBeforeDays: numeric.nullish(),
			ReminderTime: z.string().nullish(),
			NotifyBy: numeric.nullish(),
			StatusCode: numeric.nullish(),
			OwnerId: reference.nullish(),
			OwnerName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			RelatedEntityIdName: z.string().nullish(),
			CompletedOn: z.string().nullish(),
			TaskType: z
				.looseObject({
					Category: numeric.nullish(),
					Color: z.string().nullish(),
					ColumnConfiguration: z.array(z.json()).nullish(),
					CreatedBy: z.string().nullish(),
					CreatedOn: z.string().nullish(),
					FormLayout: z.string().nullish(),
					Id: reference.nullish(),
					IsDefault: z.boolean().nullish(),
					IsDeleteable: z.boolean().nullish(),
					IsEditable: z.boolean().nullish(),
					ModifiedBy: z.string().nullish(),
					ModifiedOn: z.string().nullish(),
					Name: z.string().nullish(),
					OpenCompletedTasks: z.boolean().nullish(),
					PreventConflict: z.boolean().nullish(),
					ReminderConfiguration: z
						.looseObject({ IsEnable: z.boolean().nullish() })
						.nullish(),
					Sequence: numeric.nullish(),
					ShowLeadCalendarInvite: z.json().nullish(),
					ShowOrganiserCalendarInvite: z.json().nullish(),
					ShowOwnerCalendarInvite: z.json().nullish(),
					ShowParticipantCalendarInvite: z.json().nullish(),
					Status: numeric.nullish(),
					TaskTypeConfiguration: z
						.looseObject({
							BusinessWorkFlow: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Status: z
										.looseObject({
											Label: z.json().nullish(),
											Values: z.array(z.json()).nullish(),
										})
										.nullish(),
								})
								.nullish(),
							CalenderInvite: z
								.looseObject({
									Lead: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Organiser: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Owner: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									ParticipantUsers: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.json().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							Duration: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.string().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							EffortEstimate: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: numeric.nullish(),
									ValueUnit: z.string().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							Location: z
								.looseObject({
									GeofenceLocation: z.boolean().nullish(),
									GeofenceRange: numeric.nullish(),
									IsEnabled: z.boolean().nullish(),
									IsMandatory: z.boolean().nullish(),
									LocationValue: z.json().nullish(),
								})
								.nullish(),
							Priority: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.json().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							TaskCompleted: z
								.looseObject({ IsEnabled: z.boolean().nullish() })
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			OwnerEmailAddress: z.string().nullish(),
			EndDate: z.string().nullish(),
			PercentCompleted: numeric.nullish(),
			Priority: z.string().nullish(),
			Location: z.string().nullish(),
			CustomFields: z
				.looseObject({ mx_Custom_1: z.string().nullish() })
				.nullish(),
		}),
	),
});
const tasksListTypesOutput = z.array(
	z.looseObject({
		Category: numeric.nullish(),
		Color: z.string().nullish(),
		ColumnConfiguration: z
			.array(
				z.looseObject({
					DataType: numeric.nullish(),
					DisplayName: z.string().nullish(),
					InternalSchemaName: z.string().nullish(),
					IsDefault: z.boolean().nullish(),
					IsMandatoryConfigurable: z.boolean().nullish(),
					Mandatory: z.boolean().nullish(),
					Options: z.json().nullish(),
					RenderType: numeric.nullish(),
					SchemaName: z.string().nullish(),
				}),
			)
			.nullish(),
		CreatedBy: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		FormLayout: z.string().nullish(),
		Id: reference.nullish(),
		IsDefault: z.boolean().nullish(),
		IsDeleteable: z.boolean().nullish(),
		IsEditable: z.boolean().nullish(),
		ModifiedBy: z.string().nullish(),
		ModifiedOn: z.string().nullish(),
		Name: z.string().nullish(),
		OpenCompletedTasks: z.boolean().nullish(),
		PreventConflict: z.boolean().nullish(),
		ReminderConfiguration: z
			.looseObject({ IsEnable: z.boolean().nullish() })
			.nullish(),
		Sequence: numeric.nullish(),
		ShowLeadCalendarInvite: z.json().nullish(),
		ShowOrganiserCalendarInvite: z.json().nullish(),
		ShowOwnerCalendarInvite: z.json().nullish(),
		ShowParticipantCalendarInvite: z.json().nullish(),
		Status: numeric.nullish(),
		TaskTypeConfiguration: z
			.looseObject({
				BusinessWorkFlow: z
					.looseObject({
						IsEnabled: z.boolean().nullish(),
						Status: z
							.looseObject({
								Label: z.json().nullish(),
								Values: z.array(z.json()).nullish(),
							})
							.nullish(),
					})
					.nullish(),
				CalenderInvite: z
					.looseObject({
						Lead: z
							.looseObject({
								IsEnabled: z.boolean().nullish(),
								IsSent: z.json().nullish(),
								Subject: z.json().nullish(),
								TemplateContent: z.string().nullish(),
							})
							.nullish(),
						Organiser: z
							.looseObject({
								IsEnabled: z.boolean().nullish(),
								IsSent: z.json().nullish(),
								Subject: z.json().nullish(),
								TemplateContent: z.string().nullish(),
							})
							.nullish(),
						Owner: z
							.looseObject({
								IsEnabled: z.boolean().nullish(),
								IsSent: z.json().nullish(),
								Subject: z.json().nullish(),
								TemplateContent: z.string().nullish(),
							})
							.nullish(),
						ParticipantUsers: z
							.looseObject({
								IsEnabled: z.boolean().nullish(),
								IsSent: z.json().nullish(),
								Subject: z.json().nullish(),
								TemplateContent: z.json().nullish(),
							})
							.nullish(),
					})
					.nullish(),
				Duration: z
					.looseObject({
						IsEnabled: z.boolean().nullish(),
						Value: numeric.nullish(),
						Values: z.json().nullish(),
					})
					.nullish(),
				EffortEstimate: z
					.looseObject({
						IsEnabled: z.boolean().nullish(),
						Value: z.json().nullish(),
						ValueUnit: z.json().nullish(),
						Values: z.json().nullish(),
					})
					.nullish(),
				Location: z
					.looseObject({
						GeofenceLocation: z.boolean().nullish(),
						GeofenceRange: numeric.nullish(),
						IsEnabled: z.boolean().nullish(),
						IsMandatory: z.boolean().nullish(),
						LocationValue: z.json().nullish(),
					})
					.nullish(),
				Priority: z
					.looseObject({
						IsEnabled: z.boolean().nullish(),
						Value: z.json().nullish(),
						Values: z.json().nullish(),
					})
					.nullish(),
				TaskCompleted: z
					.looseObject({ IsEnabled: z.boolean().nullish() })
					.nullish(),
			})
			.nullish(),
	}),
);
const tasksListAppointmentsOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			UserTaskId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			RelatedEntity: numeric.nullish(),
			DueDate: z.string().nullish(),
			Reminder: numeric.nullish(),
			ReminderBeforeDays: numeric.nullish(),
			NotifyBy: numeric.nullish(),
			StatusCode: numeric.nullish(),
			OwnerId: reference.nullish(),
			OwnerName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			RelatedEntityIdName: z.string().nullish(),
			CompletedOn: z.string().nullish(),
			TaskType: z
				.looseObject({
					Category: numeric.nullish(),
					Color: z.string().nullish(),
					ColumnConfiguration: z.array(z.json()).nullish(),
					CreatedBy: z.string().nullish(),
					CreatedOn: z.string().nullish(),
					FormLayout: z.string().nullish(),
					Id: reference.nullish(),
					IsDefault: z.boolean().nullish(),
					IsDeleteable: z.boolean().nullish(),
					IsEditable: z.boolean().nullish(),
					ModifiedBy: z.string().nullish(),
					ModifiedOn: z.string().nullish(),
					Name: z.string().nullish(),
					OpenCompletedTasks: z.boolean().nullish(),
					PreventConflict: z.boolean().nullish(),
					ReminderConfiguration: z
						.looseObject({ IsEnable: z.boolean().nullish() })
						.nullish(),
					Sequence: numeric.nullish(),
					ShowLeadCalendarInvite: z.boolean().nullish(),
					ShowOrganiserCalendarInvite: z.boolean().nullish(),
					ShowOwnerCalendarInvite: z.boolean().nullish(),
					ShowParticipantCalendarInvite: z.json().nullish(),
					Status: numeric.nullish(),
					TaskTypeConfiguration: z
						.looseObject({
							BusinessWorkFlow: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Status: z
										.looseObject({
											Label: z.string().nullish(),
											Values: z.array(z.json()).nullish(),
										})
										.nullish(),
								})
								.nullish(),
							CalenderInvite: z
								.looseObject({
									Lead: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Organiser: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Owner: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									ParticipantUsers: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.json().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							Duration: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: numeric.nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							EffortEstimate: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.json().nullish(),
									ValueUnit: z.json().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							Location: z
								.looseObject({
									GeofenceLocation: z.boolean().nullish(),
									GeofenceRange: numeric.nullish(),
									IsEnabled: z.boolean().nullish(),
									IsMandatory: z.boolean().nullish(),
									LocationValue: z.string().nullish(),
								})
								.nullish(),
							Priority: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.json().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							TaskCompleted: z
								.looseObject({ IsEnabled: z.boolean().nullish() })
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			OwnerEmailAddress: z.string().nullish(),
			EndDate: z.string().nullish(),
			EffortEstimateUnit: z.string().nullish(),
			PercentCompleted: numeric.nullish(),
			Priority: z.string().nullish(),
			Location: z.string().nullish(),
			CustomFields: z.record(z.string(), z.json()).nullish(),
			RelatedEntityId: reference.nullish(),
			ReminderTime: z.string().nullish(),
		}),
	),
});
const tasksListTodosOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			UserTaskId: reference.nullish(),
			Name: z.string().nullish(),
			Category: numeric.nullish(),
			Description: z.string().nullish(),
			RelatedEntity: numeric.nullish(),
			DueDate: z.string().nullish(),
			Reminder: numeric.nullish(),
			ReminderBeforeDays: numeric.nullish(),
			NotifyBy: numeric.nullish(),
			StatusCode: numeric.nullish(),
			OwnerId: reference.nullish(),
			OwnerName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			RelatedEntityIdName: z.string().nullish(),
			CompletedOn: z.string().nullish(),
			TaskType: z
				.looseObject({
					Category: numeric.nullish(),
					Color: z.string().nullish(),
					ColumnConfiguration: z.array(z.json()).nullish(),
					CreatedBy: z.string().nullish(),
					CreatedOn: z.string().nullish(),
					FormLayout: z.string().nullish(),
					Id: reference.nullish(),
					IsDefault: z.boolean().nullish(),
					IsDeleteable: z.boolean().nullish(),
					IsEditable: z.boolean().nullish(),
					ModifiedBy: z.string().nullish(),
					ModifiedOn: z.string().nullish(),
					Name: z.string().nullish(),
					OpenCompletedTasks: z.boolean().nullish(),
					PreventConflict: z.boolean().nullish(),
					ReminderConfiguration: z
						.looseObject({ IsEnable: z.boolean().nullish() })
						.nullish(),
					Sequence: numeric.nullish(),
					ShowLeadCalendarInvite: z.boolean().nullish(),
					ShowOrganiserCalendarInvite: z.boolean().nullish(),
					ShowOwnerCalendarInvite: z.boolean().nullish(),
					ShowParticipantCalendarInvite: z.json().nullish(),
					Status: numeric.nullish(),
					TaskTypeConfiguration: z
						.looseObject({
							BusinessWorkFlow: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Status: z
										.looseObject({
											Label: z.json().nullish(),
											Values: z.array(z.json()).nullish(),
										})
										.nullish(),
								})
								.nullish(),
							CalenderInvite: z
								.looseObject({
									Lead: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Organiser: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									Owner: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.boolean().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
									ParticipantUsers: z
										.looseObject({
											IsEnabled: z.boolean().nullish(),
											IsSent: z.json().nullish(),
											Subject: z.json().nullish(),
											TemplateContent: z.json().nullish(),
										})
										.nullish(),
								})
								.nullish(),
							Duration: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.string().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							EffortEstimate: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: numeric.nullish(),
									ValueUnit: z.string().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							Location: z
								.looseObject({
									GeofenceLocation: z.boolean().nullish(),
									GeofenceRange: numeric.nullish(),
									IsEnabled: z.boolean().nullish(),
									IsMandatory: z.boolean().nullish(),
									LocationValue: z.json().nullish(),
								})
								.nullish(),
							Priority: z
								.looseObject({
									IsEnabled: z.boolean().nullish(),
									Value: z.json().nullish(),
									Values: z.json().nullish(),
								})
								.nullish(),
							TaskCompleted: z
								.looseObject({ IsEnabled: z.boolean().nullish() })
								.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			OwnerEmailAddress: z.string().nullish(),
			EndDate: z.string().nullish(),
			EffortEstimateUnit: z.string().nullish(),
			PercentCompleted: numeric.nullish(),
			Priority: z.string().nullish(),
			Location: z.string().nullish(),
			CustomFields: z.record(z.string(), z.json()).nullish(),
		}),
	),
});
const tasksListFreeSlotsOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			Date: z.string().nullish(),
			UserSlots: z
				.array(
					z.looseObject({
						UserId: reference.nullish(),
						EmailAddress: z.string().nullish(),
						UserTimeZone: z.string().nullish(),
						AvailableSlots: z
							.array(
								z.looseObject({
									StartTime: z.string().nullish(),
									EndTime: z.string().nullish(),
								}),
							)
							.nullish(),
						Breaks: z
							.array(
								z.looseObject({
									StartTime: z.string().nullish(),
									EndTime: z.string().nullish(),
								}),
							)
							.nullish(),
						BusySlots: z
							.array(
								z.looseObject({
									StartTime: z.string().nullish(),
									EndTime: z.string().nullish(),
								}),
							)
							.nullish(),
						WorkDayTemplateTimeZone: z.string().nullish(),
						NoSlotsReason: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const tasksCancelAppointmentsOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const salesCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const salesUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const salesCancelOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const salesGetOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	DefaultCurrencySymbol: z.string().nullish(),
	DefaultCurrencyAbbreviation: z.string().nullish(),
	DefaultCurrencyName: z.string().nullish(),
	CustomerStageName: z.string().nullish(),
	ConvertToCustomer: z.boolean().nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.string().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
			OptionSet: z.string().nullish(),
			IsDerived: z.boolean().nullish(),
		}),
	),
	CreatedBy: z.string().nullish(),
	CreatedByName: z.string().nullish(),
	CreatedOn: z.string().nullish(),
	CancelledBy: z.string().nullish(),
	CancelledByName: z.string().nullish(),
	CancellationNotes: z.string().nullish(),
});
const salesListForLeadOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		Name: z.string().nullish(),
		DisplayName: z.string().nullish(),
		Fields: z
			.array(
				z.looseObject({
					SchemaName: z.string().nullish(),
					InternalName: z.string().nullish(),
					DisplayName: z.string().nullish(),
					Value: z.string().nullish(),
					DataType: z.string().nullish(),
					IsMandatory: z.boolean().nullish(),
					ShowInForm: z.boolean().nullish(),
					Sequence: numeric.nullish(),
					ParentField: z.string().nullish(),
					OptionSet: z.string().nullish(),
					DependentOptionSet: z.string().nullish(),
					IsDefault: z.boolean().nullish(),
					IsReadOnly: z.boolean().nullish(),
					RenderType: z.json().nullish(),
					ExportAsPlainText: z.boolean().nullish(),
					IsMultiSelectDropdown: z.boolean().nullish(),
					IncludeOthersOption: z.boolean().nullish(),
					BehaviorOnMissingDropdownOption: numeric.nullish(),
					IsOthersValue: z.boolean().nullish(),
					StringRenderType: z.json().nullish(),
					IsDerived: z.boolean().nullish(),
				}),
			)
			.nullish(),
		CreatedBy: z.string().nullish(),
		CreatedByName: z.string().nullish(),
		CreatedOn: z.string().nullish(),
		CancelledBy: z.string().nullish(),
		CancelledByName: z.string().nullish(),
		CancellationNotes: z.string().nullish(),
		IsEditable: numeric.nullish(),
		AllowPreDatedActivity: z.boolean().nullish(),
		EntityType: numeric.nullish(),
		ActivityEventPluralName: z.json().nullish(),
		RelatedEntityType: numeric.nullish(),
		RestrictOperationsOnOpportunity: z.boolean().nullish(),
		DefaultCurrencySymbol: z.string().nullish(),
		DefaultCurrencyAbbreviation: z.string().nullish(),
		DefaultCurrencyName: z.string().nullish(),
		CustomerStageName: z.string().nullish(),
		ConvertToCustomer: z.boolean().nullish(),
	}),
);
const salesGetSettingsOutput = z.looseObject({
	ID: z.string().nullish(),
	Name: z.string().nullish(),
	DisplayName: z.string().nullish(),
	DefaultCurrencySymbol: z.string().nullish(),
	DefaultCurrencyAbbreviation: z.string().nullish(),
	DefaultCurrencyName: z.string().nullish(),
	CustomerStageName: z.string().nullish(),
	ConvertToCustomer: z.boolean().nullish(),
	Fields: z.array(
		z.looseObject({
			SchemaName: z.string().nullish(),
			DisplayName: z.string().nullish(),
			Value: z.json().nullish(),
			DataType: z.string().nullish(),
			IsMandatory: z.boolean().nullish(),
			ShowInForm: z.boolean().nullish(),
			Sequence: numeric.nullish(),
		}),
	),
});
const productsListOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			ProductId: reference.nullish(),
			ProductSku: z.string().nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
		}),
	),
});
const productsCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const productsUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const productsDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const accountsSearchOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Companies: z.array(
		z.looseObject({
			companyPropertyList: z
				.array(
					z.looseObject({
						Attribute: z.string().nullish(),
						Value: z.string().nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const accountsCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const accountsUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const accountsDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const accountsListActivitiesOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	CompanyActivities: z.array(
		z.looseObject({
			CompanyActivityId: reference.nullish(),
			RelatedCompanyId: reference.nullish(),
			ActivityEvent: numeric.nullish(),
			ActivityNote: z.string().nullish(),
			ActivityDateTime: z.string().nullish(),
			ActivityType: numeric.nullish(),
			CreatedByName: z.string().nullish(),
			ActivityDisplayName: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ActivityFields: z
				.looseObject({
					Status: z.string().nullish(),
					Owner: z.string().nullish(),
					mx_Custom_1: z.string().nullish(),
				})
				.nullish(),
		}),
	),
});
const accountsAddActivityOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const usersListOutput = z.array(
	z.looseObject({
		ID: z.string().nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		Role: z.string().nullish(),
		StatusCode: numeric.nullish(),
		MemberOfGroups: z.array(z.string()).nullish(),
		Tag: z.json().nullish(),
		IsPhoneCallAgent: z.boolean().nullish(),
	}),
);
const usersGetOutput = z.array(
	z.looseObject({
		UserId: reference.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		AssociatedPhoneNumbers: z.string().nullish(),
		DateFormat: z.string().nullish(),
		TimeZone: z.string().nullish(),
		Role: z.string().nullish(),
		IsPhoneCallAgent: z.boolean().nullish(),
		OrgId: reference.nullish(),
		CompanyName: z.string().nullish(),
		UserType: numeric.nullish(),
		ManagerUserId: reference.nullish(),
		Address: z.string().nullish(),
		City: z.string().nullish(),
		State: z.string().nullish(),
		Country: z.string().nullish(),
		ZipCode: numeric.nullish(),
		TelephonyAgentId: reference.nullish(),
		ManagerName: z.string().nullish(),
		PhoneMain: z.string().nullish(),
		PhoneMobile: z.string().nullish(),
		PhoneOthers: z.string().nullish(),
		IsCheckedIn: z.boolean().nullish(),
		LastCheckedOn: z.string().nullish(),
		LastCheckedIpAddress: z.string().nullish(),
		AvailabilityStatus: z.string().nullish(),
		Designation: z.string().nullish(),
		Department: z.string().nullish(),
		OfficeLocationName: z.string().nullish(),
		Skills: z.string().nullish(),
		SalesRegions: z.string().nullish(),
		mx_Custom_1: z.string().nullish(),
		mx_Custom_2: z.string().nullish(),
		mx_Custom_3: z.string().nullish(),
		mx_Custom_4: z.string().nullish(),
		mx_Custom_5: z.string().nullish(),
		mx_Custom_6: z.string().nullish(),
		mx_Custom_7: z.string().nullish(),
		mx_Custom_8: z.string().nullish(),
		mx_Custom_9: z.string().nullish(),
		mx_Custom_10: z.string().nullish(),
		Groups: z
			.array(
				z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
			)
			.nullish(),
		TeamId: reference.nullish(),
		TeamName: z.string().nullish(),
	}),
);
const usersGetByEmailOutput = z.array(
	z.looseObject({
		UserId: reference.nullish(),
		FirstName: z.string().nullish(),
		LastName: z.string().nullish(),
		EmailAddress: z.string().nullish(),
		AssociatedPhoneNumbers: z.string().nullish(),
		DateFormat: z.string().nullish(),
		TimeZone: z.string().nullish(),
		Role: z.string().nullish(),
		IsPhoneCallAgent: z.boolean().nullish(),
		OrgId: reference.nullish(),
		CompanyName: z.string().nullish(),
		UserType: numeric.nullish(),
		ManagerUserId: reference.nullish(),
		ManagerName: z.string().nullish(),
		mx_Custom_1: z.string().nullish(),
		mx_Custom_2: z.string().nullish(),
		mx_Custom_3: z.string().nullish(),
		mx_Custom_4: z.string().nullish(),
		mx_Custom_5: z.string().nullish(),
		mx_Custom_6: z.string().nullish(),
		mx_Custom_7: z.string().nullish(),
		mx_Custom_8: z.string().nullish(),
		mx_Custom_9: z.string().nullish(),
		mx_Custom_10: z.string().nullish(),
		Groups: z
			.array(
				z.looseObject({ Id: reference.nullish(), Name: z.string().nullish() }),
			)
			.nullish(),
		TeamId: reference.nullish(),
		TeamName: z.string().nullish(),
	}),
);
const usersSearchOutput = z.looseObject({
	SearchInfo: z.looseObject({ TotalUsers: numeric.nullish() }).nullish(),
	Users: z.array(
		z.looseObject({
			UserId: reference.nullish(),
			FirstName: z.string().nullish(),
			LastName: z.string().nullish(),
			EmailAddress: z.json().nullish(),
			Role: z.json().nullish(),
			StatusCode: z.json().nullish(),
			AssociatedPhoneNumbers: z.json().nullish(),
			DateFormat: z.json().nullish(),
			TimeZone: z.json().nullish(),
			IsPhoneCallAgent: z.json().nullish(),
			UserType: numeric.nullish(),
			CreatedBy: z.json().nullish(),
			CreatedOn: z.json().nullish(),
			ModifiedBy: z.json().nullish(),
			ModifiedOn: z.json().nullish(),
			IsBillingUser: z.string().nullish(),
			ManagerUserId: reference.nullish(),
			Groups: z.json().nullish(),
			IsEmailSender: z.json().nullish(),
			PhotoUrl: z.json().nullish(),
			Designation: z.json().nullish(),
			Team: z.json().nullish(),
			Department: z.json().nullish(),
			SalesRegions: z.json().nullish(),
			Skills: z.json().nullish(),
			AvailabilityStatus: z.json().nullish(),
			OfficeLocationName: z.json().nullish(),
			Address: z.json().nullish(),
			City: z.json().nullish(),
			State: z.json().nullish(),
			Country: z.json().nullish(),
			ZipCode: z.json().nullish(),
			TelephonyAgentId: reference.nullish(),
			RoleName: z.json().nullish(),
			ManagerName: z.json().nullish(),
			IsAdministrator: z.string().nullish(),
			CreatedByName: z.json().nullish(),
			ModifiedByName: z.json().nullish(),
			AutoUserId: reference.nullish(),
			PhoneMain: z.json().nullish(),
			PhoneMobile: z.json().nullish(),
			PhoneOthers: z.json().nullish(),
			IsCheckinEnabled: z.string().nullish(),
			IsCheckedIn: z.string().nullish(),
			LastCheckedOn: z.json().nullish(),
			LastCheckedIpAddress: z.json().nullish(),
			WorkDayTemplateId: reference.nullish(),
			WorkDayTemplateName: z.json().nullish(),
			HolidayCalendarId: reference.nullish(),
			HolidayCalendarName: z.json().nullish(),
			TeamId: reference.nullish(),
			TeamName: z.string().nullish(),
			IsHolidayCalendarDerived: z.string().nullish(),
			IsWorkDayTemplateDerived: z.string().nullish(),
			HolidayCalendarDerivedFromTeamId: reference.nullish(),
			HolidayCalendarDerivedFromTeamName: z.string().nullish(),
			WorkDayTemplateDerivedFromTeamId: reference.nullish(),
			WorkDayTemplateDerivedFromTeamName: z.string().nullish(),
		}),
	),
});
const usersListReportsOutput = z.array(z.string());
const usersCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const usersActivateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const usersDeactivateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const usersNotifyOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const teamsListOutput = z.looseObject({
	FetchedOn: z.string().nullish(),
	RecordCount: numeric.nullish(),
	Teams: z.array(
		z.looseObject({
			TeamId: reference.nullish(),
			Code: numeric.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			Sequence: numeric.nullish(),
			ParentId: reference.nullish(),
			ParentCode: numeric.nullish(),
			ParentName: z.json().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			WorkDayTemplateId: reference.nullish(),
			WorkdayTemplateCode: numeric.nullish(),
			WorkDayTemplateName: z.string().nullish(),
			IsWorkDayTemplateOverridden: z.boolean().nullish(),
			HolidayCalendarId: reference.nullish(),
			HolidayCalendarCode: numeric.nullish(),
			HolidayCalendarName: z.string().nullish(),
			IsHolidayCalendarOverridden: z.boolean().nullish(),
			UserCount: numeric.nullish(),
			Depth: numeric.nullish(),
			SmartViewId: reference.nullish(),
			SmartViewCode: numeric.nullish(),
			SmartViewName: z.string().nullish(),
			IsSmartViewOverridden: z.boolean().nullish(),
			ReplaceUserSmartView: z.string().nullish(),
			IsReplaceUserSmartViewOverridden: z.boolean().nullish(),
			ChildTeams: z
				.array(
					z.looseObject({
						TeamId: reference.nullish(),
						Code: numeric.nullish(),
						Name: z.string().nullish(),
						Description: z.string().nullish(),
						Sequence: numeric.nullish(),
						ParentId: reference.nullish(),
						ParentCode: numeric.nullish(),
						ParentName: z.string().nullish(),
						ModifiedBy: z.string().nullish(),
						ModifiedByName: z.string().nullish(),
						ModifiedOn: z.string().nullish(),
						WorkDayTemplateId: reference.nullish(),
						WorkdayTemplateCode: numeric.nullish(),
						WorkDayTemplateName: z.string().nullish(),
						IsWorkDayTemplateOverridden: z.boolean().nullish(),
						HolidayCalendarId: reference.nullish(),
						HolidayCalendarCode: numeric.nullish(),
						HolidayCalendarName: z.string().nullish(),
						IsHolidayCalendarOverridden: z.boolean().nullish(),
						UserCount: numeric.nullish(),
						Depth: numeric.nullish(),
						SmartViewId: reference.nullish(),
						SmartViewCode: numeric.nullish(),
						SmartViewName: z.string().nullish(),
						IsSmartViewOverridden: z.boolean().nullish(),
						ReplaceUserSmartView: z.string().nullish(),
						IsReplaceUserSmartViewOverridden: z.boolean().nullish(),
						ChildTeams: z
							.array(
								z.looseObject({
									TeamId: reference.nullish(),
									Code: numeric.nullish(),
									Name: z.string().nullish(),
									Description: z.string().nullish(),
									Sequence: numeric.nullish(),
									ParentId: reference.nullish(),
									ParentCode: numeric.nullish(),
									ParentName: z.string().nullish(),
									ModifiedBy: z.string().nullish(),
									ModifiedByName: z.string().nullish(),
									ModifiedOn: z.string().nullish(),
									WorkDayTemplateId: reference.nullish(),
									WorkdayTemplateCode: numeric.nullish(),
									WorkDayTemplateName: z.string().nullish(),
									IsWorkDayTemplateOverridden: z.boolean().nullish(),
									HolidayCalendarId: reference.nullish(),
									HolidayCalendarCode: numeric.nullish(),
									HolidayCalendarName: z.string().nullish(),
									IsHolidayCalendarOverridden: z.boolean().nullish(),
									UserCount: numeric.nullish(),
									Depth: numeric.nullish(),
									SmartViewId: reference.nullish(),
									SmartViewCode: numeric.nullish(),
									SmartViewName: z.string().nullish(),
									IsSmartViewOverridden: z.boolean().nullish(),
									ReplaceUserSmartView: z.string().nullish(),
									IsReplaceUserSmartViewOverridden: z.boolean().nullish(),
									ChildTeams: z
										.array(
											z.looseObject({
												TeamId: reference.nullish(),
												Code: numeric.nullish(),
												Name: z.string().nullish(),
												Description: z.string().nullish(),
												Sequence: numeric.nullish(),
												ParentId: reference.nullish(),
												ParentCode: numeric.nullish(),
												ParentName: z.string().nullish(),
												ModifiedBy: z.string().nullish(),
												ModifiedByName: z.string().nullish(),
												ModifiedOn: z.string().nullish(),
												WorkDayTemplateId: reference.nullish(),
												WorkdayTemplateCode: numeric.nullish(),
												WorkDayTemplateName: z.string().nullish(),
												IsWorkDayTemplateOverridden: z.boolean().nullish(),
												HolidayCalendarId: reference.nullish(),
												HolidayCalendarCode: numeric.nullish(),
												HolidayCalendarName: z.string().nullish(),
												IsHolidayCalendarOverridden: z.boolean().nullish(),
												UserCount: numeric.nullish(),
												Depth: numeric.nullish(),
												SmartViewId: reference.nullish(),
												SmartViewCode: numeric.nullish(),
												SmartViewName: z.string().nullish(),
												IsSmartViewOverridden: z.boolean().nullish(),
												ReplaceUserSmartView: z.string().nullish(),
												IsReplaceUserSmartViewOverridden: z.boolean().nullish(),
												ChildTeams: z.array(z.json()).nullish(),
												DashboardList: z
													.looseObject({
														Id: reference.nullish(),
														Dashboards: z
															.array(
																z.looseObject({
																	Id: reference.nullish(),
																	Name: z.string().nullish(),
																	IsDefault: z.boolean().nullish(),
																	Code: numeric.nullish(),
																}),
															)
															.nullish(),
													})
													.nullish(),
												IsDashboardListOverridden: z.boolean().nullish(),
											}),
										)
										.nullish(),
								}),
							)
							.nullish(),
					}),
				)
				.nullish(),
		}),
	),
});
const salesGroupsListOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	UserGroups: z.array(
		z.looseObject({
			GroupId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			UserCount: numeric.nullish(),
		}),
	),
});
const salesGroupsListUsersOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	GroupUsers: z.array(
		z.looseObject({
			GroupId: reference.nullish(),
			GroupName: z.string().nullish(),
			UserId: reference.nullish(),
			UserName: z.string().nullish(),
			ViewAllLeadsOfGroup: z.boolean().nullish(),
			ModifyAllLeadsOfGroup: z.boolean().nullish(),
			AddUsersToGroup: z.boolean().nullish(),
			CreateGroupAutomation: z.boolean().nullish(),
		}),
	),
});
const emailsSendToLeadOutput = z.looseObject({
	ID: z.string().nullish(),
	MemberCount: numeric.nullish(),
	TotalRecipient: numeric.nullish(),
});
const emailsSendCampaignOutput = z.looseObject({
	ID: z.string().nullish(),
	MemberCount: numeric.nullish(),
	TotalRecipient: numeric.nullish(),
});
const emailsListSentOutput = z.looseObject({
	TotalRecords: numeric.nullish(),
	Records: z.array(
		z.looseObject({
			EmailId: reference.nullish(),
			RelatedProspectId: reference.nullish(),
			FromEmail: z.string().nullish(),
			RecipientEmailFields: z.string().nullish(),
			RecipientEmailIds: z.string().nullish(),
			Subject: z.string().nullish(),
			Content_Html: z.string().nullish(),
			Content_Text: z.string().nullish(),
			SentOn: z.string().nullish(),
		}),
	),
});
const emailsListCampaignStatsOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			Id: reference.nullish(),
			CampaignName: z.string().nullish(),
			Subject: z.string().nullish(),
			TotalRecipients: numeric.nullish(),
			ScheduledOn: z.string().nullish(),
			NoAction: numeric.nullish(),
			Delivered: numeric.nullish(),
			Open: numeric.nullish(),
			Click: numeric.nullish(),
			Bounce: numeric.nullish(),
			Unsubscribed: numeric.nullish(),
			Spam: numeric.nullish(),
			FromUser: z.string().nullish(),
			FromUserName: z.string().nullish(),
			CreatedBy: z.string().nullish(),
			CreatedByName: z.string().nullish(),
		}),
	),
});
const emailsGetTemplateOutput = z.looseObject({
	ContentTemplateId: reference.nullish(),
	ContentTemplateAutoId: reference.nullish(),
	Name: z.string().nullish(),
	Description: z.string().nullish(),
	Type: numeric.nullish(),
	Subject: z.string().nullish(),
	Content_Html: z.string().nullish(),
	Content_Text: z.string().nullish(),
	Layout: z.string().nullish(),
	Subject_Published: z.string().nullish(),
	Content_Html_Published: z.string().nullish(),
	Content_Text_Published: z.string().nullish(),
	Layout_Published: z.string().nullish(),
	ThumbnailURL: z.string().nullish(),
	CanDelete: z.boolean().nullish(),
	StatusCode: numeric.nullish(),
	StatusReason: numeric.nullish(),
	OwnerId: reference.nullish(),
	OwnerName: z.string().nullish(),
	CreatedBy: z.string().nullish(),
	CreatedByName: z.string().nullish(),
	CreatedOn: z.string().nullish(),
	ModifiedBy: z.string().nullish(),
	ModifiedByName: z.string().nullish(),
	ModifiedOn: z.string().nullish(),
	Total: numeric.nullish(),
	ContentFooter: z.string().nullish(),
	StatusText: z.string().nullish(),
});
const emailsCreateTemplateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const landingPagesListOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	List: z.array(
		z.looseObject({
			LandingPageId: reference.nullish(),
			Name: z.string().nullish(),
			Description: z.string().nullish(),
			PublishedURL: z.string().nullish(),
		}),
	),
});
const webhooksListOutput = z.looseObject({
	RecordCount: numeric.nullish(),
	Response: z.array(
		z.looseObject({
			WebhookId: reference.nullish(),
			EventName: z.string().nullish(),
			EventCode: z.string().nullish(),
			Description: z.string().nullish(),
			URL: z.string().nullish(),
			Method: z.string().nullish(),
			ContentType: z.string().nullish(),
			LandingPageIds: z.json().nullish(),
			LandingPageUrls: z.json().nullish(),
			IsSpecificLandingPage: z.boolean().nullish(),
			NotifyOnFailure: z.boolean().nullish(),
			StatusCode: numeric.nullish(),
			StatusReason: numeric.nullish(),
			CreatedBy: z.string().nullish(),
			CreatedOn: z.string().nullish(),
			ModifiedBy: z.string().nullish(),
			ModifiedOn: z.string().nullish(),
			CreatedByName: z.string().nullish(),
			CreatedByEmail: z.string().nullish(),
			ModifiedByName: z.string().nullish(),
			WebhookProperties: z.json().nullish(),
			IsInternal: numeric.nullish(),
			ExecutionDelay: numeric.nullish(),
			CustomHeaders: z.string().nullish(),
			IsLappEnabled: z.boolean().nullish(),
			LappConfiguration: z.json().nullish(),
		}),
	),
});
const webhooksCreateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.looseObject({ Id: reference.nullish() }).nullish(),
});
const webhooksUpdateOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
const webhooksDeleteOutput = z.looseObject({
	Status: z.literal('Success'),
	Message: z.json().nullish(),
});
export const leadsquaredEndpointOutputSchemas: {
	'account.get': typeof accountGetOutput;
	'account.countDueTasks': typeof accountCountDueTasksOutput;
	'leads.search': typeof leadsSearchOutput;
	'leads.quickSearch': typeof leadsQuickSearchOutput;
	'leads.get': typeof leadsGetOutput;
	'leads.getByEmail': typeof leadsGetByEmailOutput;
	'leads.getByPhone': typeof leadsGetByPhoneOutput;
	'leads.listModified': typeof leadsListModifiedOutput;
	'leads.listByIds': typeof leadsListByIdsOutput;
	'leads.listFields': typeof leadsListFieldsOutput;
	'leads.getOwner': typeof leadsGetOwnerOutput;
	'leads.create': typeof leadsCreateOutput;
	'leads.capture': typeof leadsCaptureOutput;
	'leads.update': typeof leadsUpdateOutput;
	'leads.updateSettings': typeof leadsUpdateSettingsOutput;
	'leads.createMany': typeof leadsCreateManyOutput;
	'leads.updateMany': typeof leadsUpdateManyOutput;
	'leads.merge': typeof leadsMergeOutput;
	'leads.reset': typeof leadsResetOutput;
	'leads.delete': typeof leadsDeleteOutput;
	'leads.markInvalid': typeof leadsMarkInvalidOutput;
	'leads.markValid': typeof leadsMarkValidOutput;
	'leads.createField': typeof leadsCreateFieldOutput;
	'leads.listTasks': typeof leadsListTasksOutput;
	'notes.list': typeof notesListOutput;
	'notes.create': typeof notesCreateOutput;
	'notes.update': typeof notesUpdateOutput;
	'notes.delete': typeof notesDeleteOutput;
	'lists.list': typeof listsListOutput;
	'lists.listLeads': typeof listsListLeadsOutput;
	'lists.countLeads': typeof listsCountLeadsOutput;
	'lists.listForLead': typeof listsListForLeadOutput;
	'lists.hasLead': typeof listsHasLeadOutput;
	'lists.create': typeof listsCreateOutput;
	'lists.addLeads': typeof listsAddLeadsOutput;
	'lists.removeLead': typeof listsRemoveLeadOutput;
	'lists.empty': typeof listsEmptyOutput;
	'activities.listTypes': typeof activitiesListTypesOutput;
	'activities.getType': typeof activitiesGetTypeOutput;
	'activities.listForLead': typeof activitiesListForLeadOutput;
	'activities.get': typeof activitiesGetOutput;
	'activities.listByType': typeof activitiesListByTypeOutput;
	'activities.listByDate': typeof activitiesListByDateOutput;
	'activities.search': typeof activitiesSearchOutput;
	'activities.listChanges': typeof activitiesListChangesOutput;
	'activities.listAttachments': typeof activitiesListAttachmentsOutput;
	'activities.create': typeof activitiesCreateOutput;
	'activities.createMany': typeof activitiesCreateManyOutput;
	'activities.update': typeof activitiesUpdateOutput;
	'activities.createType': typeof activitiesCreateTypeOutput;
	'activities.lock': typeof activitiesLockOutput;
	'activities.unlock': typeof activitiesUnlockOutput;
	'activities.delete': typeof activitiesDeleteOutput;
	'activities.deleteMany': typeof activitiesDeleteManyOutput;
	'opportunities.listTypes': typeof opportunitiesListTypesOutput;
	'opportunities.getType': typeof opportunitiesGetTypeOutput;
	'opportunities.get': typeof opportunitiesGetOutput;
	'opportunities.listForLead': typeof opportunitiesListForLeadOutput;
	'opportunities.listByLeadField': typeof opportunitiesListByLeadFieldOutput;
	'opportunities.search': typeof opportunitiesSearchOutput;
	'opportunities.listActivities': typeof opportunitiesListActivitiesOutput;
	'opportunities.listTasks': typeof opportunitiesListTasksOutput;
	'opportunities.listLists': typeof opportunitiesListListsOutput;
	'opportunities.capture': typeof opportunitiesCaptureOutput;
	'opportunities.update': typeof opportunitiesUpdateOutput;
	'opportunities.updateMany': typeof opportunitiesUpdateManyOutput;
	'opportunities.delete': typeof opportunitiesDeleteOutput;
	'tasks.create': typeof tasksCreateOutput;
	'tasks.createWithReminder': typeof tasksCreateWithReminderOutput;
	'tasks.update': typeof tasksUpdateOutput;
	'tasks.complete': typeof tasksCompleteOutput;
	'tasks.delete': typeof tasksDeleteOutput;
	'tasks.get': typeof tasksGetOutput;
	'tasks.list': typeof tasksListOutput;
	'tasks.listTypes': typeof tasksListTypesOutput;
	'tasks.listAppointments': typeof tasksListAppointmentsOutput;
	'tasks.listTodos': typeof tasksListTodosOutput;
	'tasks.listFreeSlots': typeof tasksListFreeSlotsOutput;
	'tasks.cancelAppointments': typeof tasksCancelAppointmentsOutput;
	'sales.create': typeof salesCreateOutput;
	'sales.update': typeof salesUpdateOutput;
	'sales.cancel': typeof salesCancelOutput;
	'sales.get': typeof salesGetOutput;
	'sales.listForLead': typeof salesListForLeadOutput;
	'sales.getSettings': typeof salesGetSettingsOutput;
	'products.list': typeof productsListOutput;
	'products.create': typeof productsCreateOutput;
	'products.update': typeof productsUpdateOutput;
	'products.delete': typeof productsDeleteOutput;
	'accounts.search': typeof accountsSearchOutput;
	'accounts.create': typeof accountsCreateOutput;
	'accounts.update': typeof accountsUpdateOutput;
	'accounts.delete': typeof accountsDeleteOutput;
	'accounts.listActivities': typeof accountsListActivitiesOutput;
	'accounts.addActivity': typeof accountsAddActivityOutput;
	'users.list': typeof usersListOutput;
	'users.get': typeof usersGetOutput;
	'users.getByEmail': typeof usersGetByEmailOutput;
	'users.search': typeof usersSearchOutput;
	'users.listReports': typeof usersListReportsOutput;
	'users.create': typeof usersCreateOutput;
	'users.activate': typeof usersActivateOutput;
	'users.deactivate': typeof usersDeactivateOutput;
	'users.notify': typeof usersNotifyOutput;
	'teams.list': typeof teamsListOutput;
	'salesGroups.list': typeof salesGroupsListOutput;
	'salesGroups.listUsers': typeof salesGroupsListUsersOutput;
	'emails.sendToLead': typeof emailsSendToLeadOutput;
	'emails.sendCampaign': typeof emailsSendCampaignOutput;
	'emails.listSent': typeof emailsListSentOutput;
	'emails.listCampaignStats': typeof emailsListCampaignStatsOutput;
	'emails.getTemplate': typeof emailsGetTemplateOutput;
	'emails.createTemplate': typeof emailsCreateTemplateOutput;
	'landingPages.list': typeof landingPagesListOutput;
	'webhooks.list': typeof webhooksListOutput;
	'webhooks.create': typeof webhooksCreateOutput;
	'webhooks.update': typeof webhooksUpdateOutput;
	'webhooks.delete': typeof webhooksDeleteOutput;
} = {
	'account.get': accountGetOutput,
	'account.countDueTasks': accountCountDueTasksOutput,
	'leads.search': leadsSearchOutput,
	'leads.quickSearch': leadsQuickSearchOutput,
	'leads.get': leadsGetOutput,
	'leads.getByEmail': leadsGetByEmailOutput,
	'leads.getByPhone': leadsGetByPhoneOutput,
	'leads.listModified': leadsListModifiedOutput,
	'leads.listByIds': leadsListByIdsOutput,
	'leads.listFields': leadsListFieldsOutput,
	'leads.getOwner': leadsGetOwnerOutput,
	'leads.create': leadsCreateOutput,
	'leads.capture': leadsCaptureOutput,
	'leads.update': leadsUpdateOutput,
	'leads.updateSettings': leadsUpdateSettingsOutput,
	'leads.createMany': leadsCreateManyOutput,
	'leads.updateMany': leadsUpdateManyOutput,
	'leads.merge': leadsMergeOutput,
	'leads.reset': leadsResetOutput,
	'leads.delete': leadsDeleteOutput,
	'leads.markInvalid': leadsMarkInvalidOutput,
	'leads.markValid': leadsMarkValidOutput,
	'leads.createField': leadsCreateFieldOutput,
	'leads.listTasks': leadsListTasksOutput,
	'notes.list': notesListOutput,
	'notes.create': notesCreateOutput,
	'notes.update': notesUpdateOutput,
	'notes.delete': notesDeleteOutput,
	'lists.list': listsListOutput,
	'lists.listLeads': listsListLeadsOutput,
	'lists.countLeads': listsCountLeadsOutput,
	'lists.listForLead': listsListForLeadOutput,
	'lists.hasLead': listsHasLeadOutput,
	'lists.create': listsCreateOutput,
	'lists.addLeads': listsAddLeadsOutput,
	'lists.removeLead': listsRemoveLeadOutput,
	'lists.empty': listsEmptyOutput,
	'activities.listTypes': activitiesListTypesOutput,
	'activities.getType': activitiesGetTypeOutput,
	'activities.listForLead': activitiesListForLeadOutput,
	'activities.get': activitiesGetOutput,
	'activities.listByType': activitiesListByTypeOutput,
	'activities.listByDate': activitiesListByDateOutput,
	'activities.search': activitiesSearchOutput,
	'activities.listChanges': activitiesListChangesOutput,
	'activities.listAttachments': activitiesListAttachmentsOutput,
	'activities.create': activitiesCreateOutput,
	'activities.createMany': activitiesCreateManyOutput,
	'activities.update': activitiesUpdateOutput,
	'activities.createType': activitiesCreateTypeOutput,
	'activities.lock': activitiesLockOutput,
	'activities.unlock': activitiesUnlockOutput,
	'activities.delete': activitiesDeleteOutput,
	'activities.deleteMany': activitiesDeleteManyOutput,
	'opportunities.listTypes': opportunitiesListTypesOutput,
	'opportunities.getType': opportunitiesGetTypeOutput,
	'opportunities.get': opportunitiesGetOutput,
	'opportunities.listForLead': opportunitiesListForLeadOutput,
	'opportunities.listByLeadField': opportunitiesListByLeadFieldOutput,
	'opportunities.search': opportunitiesSearchOutput,
	'opportunities.listActivities': opportunitiesListActivitiesOutput,
	'opportunities.listTasks': opportunitiesListTasksOutput,
	'opportunities.listLists': opportunitiesListListsOutput,
	'opportunities.capture': opportunitiesCaptureOutput,
	'opportunities.update': opportunitiesUpdateOutput,
	'opportunities.updateMany': opportunitiesUpdateManyOutput,
	'opportunities.delete': opportunitiesDeleteOutput,
	'tasks.create': tasksCreateOutput,
	'tasks.createWithReminder': tasksCreateWithReminderOutput,
	'tasks.update': tasksUpdateOutput,
	'tasks.complete': tasksCompleteOutput,
	'tasks.delete': tasksDeleteOutput,
	'tasks.get': tasksGetOutput,
	'tasks.list': tasksListOutput,
	'tasks.listTypes': tasksListTypesOutput,
	'tasks.listAppointments': tasksListAppointmentsOutput,
	'tasks.listTodos': tasksListTodosOutput,
	'tasks.listFreeSlots': tasksListFreeSlotsOutput,
	'tasks.cancelAppointments': tasksCancelAppointmentsOutput,
	'sales.create': salesCreateOutput,
	'sales.update': salesUpdateOutput,
	'sales.cancel': salesCancelOutput,
	'sales.get': salesGetOutput,
	'sales.listForLead': salesListForLeadOutput,
	'sales.getSettings': salesGetSettingsOutput,
	'products.list': productsListOutput,
	'products.create': productsCreateOutput,
	'products.update': productsUpdateOutput,
	'products.delete': productsDeleteOutput,
	'accounts.search': accountsSearchOutput,
	'accounts.create': accountsCreateOutput,
	'accounts.update': accountsUpdateOutput,
	'accounts.delete': accountsDeleteOutput,
	'accounts.listActivities': accountsListActivitiesOutput,
	'accounts.addActivity': accountsAddActivityOutput,
	'users.list': usersListOutput,
	'users.get': usersGetOutput,
	'users.getByEmail': usersGetByEmailOutput,
	'users.search': usersSearchOutput,
	'users.listReports': usersListReportsOutput,
	'users.create': usersCreateOutput,
	'users.activate': usersActivateOutput,
	'users.deactivate': usersDeactivateOutput,
	'users.notify': usersNotifyOutput,
	'teams.list': teamsListOutput,
	'salesGroups.list': salesGroupsListOutput,
	'salesGroups.listUsers': salesGroupsListUsersOutput,
	'emails.sendToLead': emailsSendToLeadOutput,
	'emails.sendCampaign': emailsSendCampaignOutput,
	'emails.listSent': emailsListSentOutput,
	'emails.listCampaignStats': emailsListCampaignStatsOutput,
	'emails.getTemplate': emailsGetTemplateOutput,
	'emails.createTemplate': emailsCreateTemplateOutput,
	'landingPages.list': landingPagesListOutput,
	'webhooks.list': webhooksListOutput,
	'webhooks.create': webhooksCreateOutput,
	'webhooks.update': webhooksUpdateOutput,
	'webhooks.delete': webhooksDeleteOutput,
};
