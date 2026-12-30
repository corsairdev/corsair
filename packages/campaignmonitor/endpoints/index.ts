import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { call } from '../client';
import type { CampaignMonitorContext } from '../index';
import { inputError } from './input-error';
import * as r from './resources';

const id = z.string().regex(/^[A-Za-z0-9_-]{1,200}$/);
const text = z.string().trim().min(1);
const email = z.email();
const url = z.url({ protocol: /^https$/ }).refine((v) => {
	if (!URL.canParse(v)) return false;
	const u = new URL(v);
	return !u.username && !u.password && !u.hash;
});
const paging = {
	page: z.int().positive().optional(),
	pagesize: z.int().min(10).max(1000).optional(),
	orderdirection: z.enum(['asc', 'desc']).optional(),
};
const sent = {
	...paging,
	pagesize: z.int().min(1).max(1000).optional(),
	sentFromDate: z.iso.date().optional(),
	sentToDate: z.iso.date().optional(),
	tags: z
		.array(text.regex(/^[^,]+$/))
		.min(1)
		.optional(),
};
const localTime = z
	.string()
	.regex(/^\d{4}-\d\d-\d\d (?:[01]\d|2[0-3]):[0-5]\d$/)
	.refine((v) => z.iso.date().safeParse(v.slice(0, 10)).success);
const reports = {
	...paging,
	date: z.union([z.iso.date(), localTime]).optional(),
};
const listMembers = {
	...paging,
	date: z.iso.date().optional(),
	orderfield: z.enum(['email', 'name', 'date']).optional(),
	includetrackingpreference: z.boolean().optional(),
};
const listSettings = z.strictObject({
	Title: text,
	UnsubscribePage: url.optional(),
	UnsubscribeSetting: z.enum(['AllClientLists', 'OnlyThisList']),
	ConfirmedOptIn: z.boolean(),
	ConfirmationSuccessPage: url.optional(),
});
const fieldKey = z.string().regex(/^\[[^\[\]\\/?#%]+\]$/);
const fieldName = { FieldName: text, VisibleInPreferenceCenter: z.boolean() };
const choices = z.array(text).min(1);
const field = z
	.strictObject({
		...fieldName,
		DataType: z.enum([
			'Text',
			'Number',
			'MultiSelectOne',
			'MultiSelectMany',
			'Date',
			'Country',
			'USState',
		]),
		Options: choices.optional(),
	})
	.refine((v) => v.DataType.startsWith('MultiSelect') === !!v.Options);
const consent = z.enum(['Yes', 'No', 'Unchanged']);
const subscriber = z.strictObject({
	EmailAddress: email,
	Name: z.string().optional(),
	MobileNumber: z
		.string()
		.regex(/^(?:\+[1-9]\d{1,14})?$/)
		.optional(),
	CustomFields: z
		.array(
			z
				.strictObject({
					Key: text,
					Value: z.string().optional(),
					Clear: z.boolean().optional(),
				})
				.refine((v) => v.Clear === true || v.Value !== undefined),
		)
		.optional(),
	ConsentToTrack: consent,
	ConsentToSendSms: consent.optional(),
});
const flags = {
	Resubscribe: z.boolean().optional(),
	RestartSubscriptionBasedAutoresponders: z.boolean().optional(),
};
const single = subscriber.extend(flags);
const batch = z.strictObject({
	Subscribers: z.array(subscriber).min(1).max(1000),
	...flags,
	QueueSubscriptionBasedAutoResponders: z.boolean().optional(),
});
const group = z.strictObject({
	Rules: z.array(z.strictObject({ RuleType: text, Clause: text })).min(1),
});
const segment = z.strictObject({
	Title: text,
	RuleGroups: z.array(group).min(1),
});
const draft = z
	.strictObject({
		Name: text,
		Subject: text,
		FromName: text,
		FromEmail: email,
		ReplyTo: email,
		HtmlUrl: url,
		TextUrl: url.optional(),
		ListIDs: z.array(id).optional(),
		SegmentIDs: z.array(id).optional(),
		InlineCss: z.boolean().optional(),
	})
	.refine((v) => Boolean(v.ListIDs?.length) !== Boolean(v.SegmentIDs?.length));
const rCount = z.union([z.number(), z.string().regex(/^\d+$/)]);

function operation<I extends z.ZodType, O extends z.ZodType>(
	input: I,
	output: O,
	description: string,
	// A transport can return arbitrary JSON. The output schema for this operation checks it before returning.
	run: (key: string, args: z.output<I>) => Promise<unknown>,
	riskLevel: 'read' | 'write' | 'destructive',
) {
	const endpoint: CorsairEndpoint<
		CampaignMonitorContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success)
			throw inputError('Campaign Monitor', input, parsed.error);
		const result = output.safeParse(await run(ctx.key, parsed.data));
		if (!result.success)
			throw new Error(
				'Invalid Campaign Monitor response. Check the account before resubmitting a change.',
			);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel };
}

const operations = {
	'clients.list': operation(
		z.strictObject({}),
		z.array(r.client),
		'Discover clients visible to this account.',
		(key) => call(key, 'clients.json'),
		'read',
	),
	'account.billing': operation(
		z.strictObject({}),
		z.object({ Credits: rCount }),
		'Check the remaining account credits.',
		(key) => call(key, 'billingdetails.json'),
		'read',
	),
	'account.countries': operation(
		z.strictObject({}),
		z.array(z.string()),
		'List country names accepted by Campaign Monitor.',
		(key) => call(key, 'countries.json'),
		'read',
	),
	'account.timezones': operation(
		z.strictObject({}),
		z.array(z.string()),
		'List the available client time zones.',
		(key) => call(key, 'timezones.json'),
		'read',
	),
	'account.date': operation(
		z.strictObject({}),
		z.object({ SystemDate: text }),
		'Read the current account date and time.',
		(key) => call(key, 'systemdate.json'),
		'read',
	),
	'clients.lists': operation(
		z.strictObject({ clientId: id }),
		z.array(r.list),
		'List subscriber lists owned by a client.',
		(key, args) => call(key, 'clients/' + args.clientId + '/lists.json'),
		'read',
	),
	'clients.listsForEmail': operation(
		z.strictObject({ clientId: id, email }),
		z.array(r.list),
		'Find lists containing a specific email address and inspect subscription status.',
		(key, args) => {
			const { clientId: _clientId, ...query } = args;
			return call(key, 'clients/' + args.clientId + '/listsforemail.json', {
				query: query,
			});
		},
		'read',
	),
	'clients.segments': operation(
		z.strictObject({ clientId: id }),
		z.array(r.segment),
		'List all segments belonging to a client.',
		(key, args) => call(key, 'clients/' + args.clientId + '/segments.json'),
		'read',
	),
	'suppressions.list': operation(
		z.strictObject({
			clientId: id,
			...paging,
			orderfield: z.enum(['email', 'date']).optional(),
		}),
		r.page(r.suppression),
		'Review suppressed addresses and reasons.',
		(key, args) => {
			const { clientId: _clientId, ...query } = args;
			return call(key, 'clients/' + args.clientId + '/suppressionlist.json', {
				query: query,
			});
		},
		'read',
	),
	'suppressions.add': operation(
		z.strictObject({
			clientId: id,
			body: z.strictObject({ EmailAddresses: z.array(email).min(1) }),
		}),
		r.empty,
		'Suppress future mail to these addresses across the client.',
		(key, args) =>
			call(key, 'clients/' + args.clientId + '/suppress.json', {
				method: 'POST',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'templates.list': operation(
		z.strictObject({ clientId: id }),
		z.array(r.template),
		'List client templates without preview URLs.',
		(key, args) => call(key, 'clients/' + args.clientId + '/templates.json'),
		'read',
	),
	'templates.get': operation(
		z.strictObject({ templateId: id }),
		r.template,
		'Look up template metadata by ID.',
		(key, args) => call(key, 'templates/' + args.templateId + '.json'),
		'read',
	),
	'clients.tags': operation(
		z.strictObject({ clientId: id }),
		z.array(r.tag),
		'List campaign tags with their usage counts.',
		(key, args) => call(key, 'clients/' + args.clientId + '/tags.json'),
		'read',
	),
	'campaigns.sent': operation(
		z.strictObject({ clientId: id, ...sent }),
		r.page(r.campaign),
		'Page through sent campaigns matching a date window and all supplied tags.',
		(key, args) => {
			const { clientId: _clientId, ...query } = args;
			return call(key, 'clients/' + args.clientId + '/campaigns.json', {
				query: { ...query, tags: args.tags?.join(',') },
			});
		},
		'read',
	),
	'campaigns.scheduled': operation(
		z.strictObject({ clientId: id }),
		z.array(r.campaign),
		'List scheduled campaigns and their sending time zones.',
		(key, args) => call(key, 'clients/' + args.clientId + '/scheduled.json'),
		'read',
	),
	'campaigns.drafts': operation(
		z.strictObject({ clientId: id }),
		z.array(r.campaign),
		'List drafts available for preview or sending.',
		(key, args) => call(key, 'clients/' + args.clientId + '/drafts.json'),
		'read',
	),
	'lists.create': operation(
		z.strictObject({ clientId: id, body: listSettings }),
		id,
		'Create a subscriber list with explicit confirmation and unsubscribe settings.',
		(key, args) =>
			call(key, 'lists/' + args.clientId + '.json', {
				method: 'POST',
				body: args.body,
			}),
		'write',
	),
	'lists.get': operation(
		z.strictObject({ listId: id }),
		r.list,
		'Read list confirmation and unsubscribe settings.',
		(key, args) => call(key, 'lists/' + args.listId + '.json'),
		'read',
	),
	'lists.stats': operation(
		z.strictObject({ listId: id }),
		r.stats,
		'Read active, unsubscribed, deleted and bounced subscriber totals.',
		(key, args) => call(key, 'lists/' + args.listId + '/stats.json'),
		'read',
	),
	'fields.list': operation(
		z.strictObject({ listId: id }),
		z.array(r.field),
		'List available custom field keys and their allowed options.',
		(key, args) => call(key, 'lists/' + args.listId + '/customfields.json'),
		'read',
	),
	'lists.segments': operation(
		z.strictObject({ listId: id }),
		z.array(r.segment),
		'List segments defined on this list.',
		(key, args) => call(key, 'lists/' + args.listId + '/segments.json'),
		'read',
	),
	'lists.update': operation(
		z.strictObject({ listId: id, body: listSettings }),
		r.empty,
		'Change list settings including confirmation and unsubscribe behavior.',
		(key, args) =>
			call(key, 'lists/' + args.listId + '.json', {
				method: 'PUT',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'fields.create': operation(
		z.strictObject({ listId: id, body: field }),
		text,
		'Create a list field and return its generated key.',
		(key, args) =>
			call(key, 'lists/' + args.listId + '/customfields.json', {
				method: 'POST',
				body: args.body,
			}),
		'write',
	),
	'fields.update': operation(
		z.strictObject({
			listId: id,
			key: fieldKey,
			body: z.strictObject(fieldName),
		}),
		text,
		'Rename a custom field and return its replacement key.',
		(key, args) =>
			call(
				key,
				'lists/' +
					args.listId +
					'/customfields/' +
					encodeURIComponent(args.key) +
					'.json',
				{ method: 'PUT', body: args.body },
			),
		'write',
	),
	'fields.updateOptions': operation(
		z.strictObject({
			listId: id,
			key: fieldKey,
			body: z.strictObject({
				KeepExistingOptions: z.boolean(),
				Options: choices,
			}),
		}),
		r.empty,
		'Add or replace options on a multi-value field.',
		(key, args) =>
			call(
				key,
				'lists/' +
					args.listId +
					'/customfields/' +
					encodeURIComponent(args.key) +
					'/options.json',
				{ method: 'PUT', empty: true, body: args.body },
			),
		'destructive',
	),
	'fields.delete': operation(
		z.strictObject({ listId: id, key: fieldKey }),
		r.empty,
		'Delete a custom field and its saved subscriber values.',
		(key, args) =>
			call(
				key,
				'lists/' +
					args.listId +
					'/customfields/' +
					encodeURIComponent(args.key) +
					'.json',
				{ method: 'DELETE', empty: true },
			),
		'destructive',
	),
	'lists.delete': operation(
		z.strictObject({ listId: id }),
		r.empty,
		'Delete an entire list and its subscribers.',
		(key, args) =>
			call(key, 'lists/' + args.listId + '.json', {
				method: 'DELETE',
				empty: true,
			}),
		'destructive',
	),
	'subscribers.active': operation(
		z.strictObject({
			listId: id,
			...listMembers,
			includesmspreference: z.boolean().optional(),
		}),
		r.page(r.subscriber),
		'Page through active list members and optionally include tracking and SMS preferences.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'lists/' + args.listId + '/active.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.unconfirmed': operation(
		z.strictObject({
			listId: id,
			...listMembers,
			includesmspreference: z.boolean().optional(),
		}),
		r.page(r.subscriber),
		'Page through unconfirmed list members and optionally include tracking and SMS preferences.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'lists/' + args.listId + '/unconfirmed.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.unsubscribed': operation(
		z.strictObject({
			listId: id,
			...listMembers,
			includesmspreference: z.boolean().optional(),
		}),
		r.page(r.subscriber),
		'Page through unsubscribed list members and optionally include tracking and SMS preferences.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'lists/' + args.listId + '/unsubscribed.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.bounced': operation(
		z.strictObject({
			listId: id,
			...listMembers,
			includesmspreference: z.boolean().optional(),
		}),
		r.page(r.subscriber),
		'Page through bounced list members and optionally include tracking and SMS preferences.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'lists/' + args.listId + '/bounced.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.deleted': operation(
		z.strictObject({
			listId: id,
			...listMembers,
			includesmspreference: z.boolean().optional(),
		}),
		r.page(r.subscriber),
		'Page through deleted list members and optionally include tracking and SMS preferences.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'lists/' + args.listId + '/deleted.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.add': operation(
		z.strictObject({ listId: id, body: single }),
		z.email(),
		'Add or update a subscriber. Requires permission to email and an explicit tracking choice. Can trigger automation.',
		(key, args) =>
			call(key, 'subscribers/' + args.listId + '.json', {
				method: 'POST',
				body: args.body,
			}),
		'destructive',
	),
	'subscribers.update': operation(
		z.strictObject({ listId: id, email, body: single }),
		r.empty,
		'Update an existing subscriber by current email address. Only resubscribe with renewed permission.',
		(key, args) => {
			const { listId: _listId, body: _body, ...query } = args;
			return call(key, 'subscribers/' + args.listId + '.json', {
				method: 'PUT',
				empty: true,
				query: query,
				body: args.body,
			});
		},
		'destructive',
	),
	'subscribers.importMany': operation(
		z.strictObject({ listId: id, body: batch }),
		r.imported,
		'Import up to 1,000 subscribers. A 400 can mean partial success. Check memberships before retrying.',
		(key, args) =>
			call(key, 'subscribers/' + args.listId + '/import.json', {
				method: 'POST',
				body: args.body,
			}),
		'destructive',
	),
	'subscribers.history': operation(
		z.strictObject({ listId: id, email }),
		z.array(r.history),
		'Read campaign engagement history for a subscriber.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'subscribers/' + args.listId + '/history.json', {
				query: query,
			});
		},
		'read',
	),
	'subscribers.unsubscribe': operation(
		z.strictObject({
			listId: id,
			body: z.strictObject({ EmailAddress: email }),
		}),
		r.empty,
		'Unsubscribe an address in accordance with the list’s suppression settings.',
		(key, args) =>
			call(key, 'subscribers/' + args.listId + '/unsubscribe.json', {
				method: 'POST',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'subscribers.delete': operation(
		z.strictObject({ listId: id, email }),
		r.empty,
		'Delete a subscriber without suppressing the address. Use unsubscribe for opt-outs.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'subscribers/' + args.listId + '.json', {
				method: 'DELETE',
				empty: true,
				query: query,
			});
		},
		'destructive',
	),
	'subscribers.get': operation(
		z.strictObject({
			listId: id,
			email,
			includetrackingpreference: z.boolean().optional(),
		}),
		r.subscriber,
		'Read subscriber state and optional tracking permission.',
		(key, args) => {
			const { listId: _listId, ...query } = args;
			return call(key, 'subscribers/' + args.listId + '.json', {
				query: query,
			});
		},
		'read',
	),
	'segments.create': operation(
		z.strictObject({ listId: id, body: segment }),
		id,
		'Create a segment from rule groups.',
		(key, args) =>
			call(key, 'segments/' + args.listId + '.json', {
				method: 'POST',
				body: args.body,
			}),
		'write',
	),
	'segments.update': operation(
		z.strictObject({ segmentId: id, body: segment }),
		r.empty,
		'Replace a segment’s name and rules.',
		(key, args) =>
			call(key, 'segments/' + args.segmentId + '.json', {
				method: 'PUT',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'segments.addRules': operation(
		z.strictObject({ segmentId: id, body: group }),
		r.empty,
		'Append a rule group to an existing segment.',
		(key, args) =>
			call(key, 'segments/' + args.segmentId + '/rules.json', {
				method: 'POST',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'segments.get': operation(
		z.strictObject({ segmentId: id }),
		r.segment,
		'Read a segment and its current rules.',
		(key, args) => call(key, 'segments/' + args.segmentId + '.json'),
		'read',
	),
	'segments.delete': operation(
		z.strictObject({ segmentId: id }),
		r.empty,
		'Delete the selected segment.',
		(key, args) =>
			call(key, 'segments/' + args.segmentId + '.json', {
				method: 'DELETE',
				empty: true,
			}),
		'destructive',
	),
	'segments.clearRules': operation(
		z.strictObject({ segmentId: id }),
		r.empty,
		'Remove every rule from the segment.',
		(key, args) =>
			call(key, 'segments/' + args.segmentId + '/rules.json', {
				method: 'DELETE',
				empty: true,
			}),
		'destructive',
	),
	'segments.active': operation(
		z.strictObject({ segmentId: id, ...listMembers }),
		r.page(r.subscriber),
		'Page through active subscribers belonging to this segment.',
		(key, args) => {
			const { segmentId: _segmentId, ...query } = args;
			return call(key, 'segments/' + args.segmentId + '/active.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.create': operation(
		z.strictObject({ clientId: id, body: draft }),
		id,
		'Prepare a draft using hosted HTML and selected lists or segments.',
		(key, args) =>
			call(key, 'campaigns/' + args.clientId + '.json', {
				method: 'POST',
				body: args.body,
			}),
		'write',
	),
	'campaigns.send': operation(
		z.strictObject({
			campaignId: id,
			body: z.strictObject({
				ConfirmationEmail: email,
				SendDate: z.union([z.literal('Immediately'), localTime]),
			}),
		}),
		r.empty,
		'Send now or schedule a draft in the client time zone. This can incur charges.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/send.json', {
				method: 'POST',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'campaigns.preview': operation(
		z.strictObject({
			campaignId: id,
			body: z.strictObject({ PreviewRecipients: z.array(email).min(1) }),
		}),
		r.empty,
		'Send a draft preview to the specified recipients.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/sendpreview.json', {
				method: 'POST',
				empty: true,
				body: args.body,
			}),
		'destructive',
	),
	'campaigns.emailClientUsage': operation(
		z.strictObject({ campaignId: id }),
		z.array(r.usage),
		'Review the email clients used to read a sent campaign.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/emailclientusage.json'),
		'read',
	),
	'campaigns.audience': operation(
		z.strictObject({ campaignId: id }),
		z.object({ Lists: z.array(r.list), Segments: z.array(r.segment) }),
		'Identify lists and segments targeted by a campaign.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/listsandsegments.json'),
		'read',
	),
	'campaigns.recipients': operation(
		z.strictObject({
			campaignId: id,
			...paging,
			orderfield: z.enum(['email', 'list']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign recipients.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/recipients.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.bounces': operation(
		z.strictObject({
			campaignId: id,
			...reports,
			orderfield: z.enum(['email', 'list', 'date']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign bounces.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/bounces.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.opens': operation(
		z.strictObject({
			campaignId: id,
			...reports,
			orderfield: z.enum(['email', 'list', 'date']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign opens.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/opens.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.clicks': operation(
		z.strictObject({
			campaignId: id,
			...reports,
			orderfield: z.enum(['email', 'list', 'date']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign clicks.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/clicks.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.unsubscribes': operation(
		z.strictObject({
			campaignId: id,
			...reports,
			orderfield: z.enum(['email', 'list', 'date']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign unsubscribes.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/unsubscribes.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.spam': operation(
		z.strictObject({
			campaignId: id,
			...reports,
			orderfield: z.enum(['email', 'list', 'date']).optional(),
		}),
		r.page(r.report),
		'Read a page of campaign spam complaints.',
		(key, args) => {
			const { campaignId: _campaignId, ...query } = args;
			return call(key, 'campaigns/' + args.campaignId + '/spam.json', {
				query: query,
			});
		},
		'read',
	),
	'campaigns.delete': operation(
		z.strictObject({ campaignId: id }),
		r.empty,
		'Delete a campaign and its associated reporting history.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '.json', {
				method: 'DELETE',
				empty: true,
			}),
		'destructive',
	),
	'campaigns.unschedule': operation(
		z.strictObject({ campaignId: id }),
		r.empty,
		'Stop a scheduled campaign before sending begins.',
		(key, args) =>
			call(key, 'campaigns/' + args.campaignId + '/unschedule.json', {
				method: 'POST',
				empty: true,
			}),
		'destructive',
	),
	'campaigns.summary': operation(
		z.strictObject({ campaignId: id }),
		r.summary,
		'Read aggregate performance for a sent campaign.',
		(key, args) => call(key, 'campaigns/' + args.campaignId + '/summary.json'),
		'read',
	),
	'journeys.list': operation(
		z.strictObject({ clientId: id }),
		z.array(r.journey),
		'List journeys belonging to a client.',
		(key, args) => call(key, 'clients/' + args.clientId + '/journeys.json'),
		'read',
	),
	'journeys.get': operation(
		z.strictObject({ journeyId: id }),
		r.journey,
		'Get journey status, trigger type and per-email performance.',
		(key, args) => call(key, 'journeys/' + args.journeyId + '.json'),
		'read',
	),
	'journeys.recipients': operation(
		z.strictObject({ emailId: id, ...reports }),
		r.page(r.report),
		'Page through recipients for an individual journey email.',
		(key, args) => {
			const { emailId: _emailId, ...query } = args;
			return call(key, 'journeys/email/' + args.emailId + '/recipients.json', {
				query: query,
			});
		},
		'read',
	),
	'journeys.opens': operation(
		z.strictObject({ emailId: id, ...reports }),
		r.page(r.report),
		'Page through opens for an individual journey email.',
		(key, args) => {
			const { emailId: _emailId, ...query } = args;
			return call(key, 'journeys/email/' + args.emailId + '/opens.json', {
				query: query,
			});
		},
		'read',
	),
	'journeys.clicks': operation(
		z.strictObject({ emailId: id, ...reports }),
		r.page(r.report),
		'Page through clicks for an individual journey email.',
		(key, args) => {
			const { emailId: _emailId, ...query } = args;
			return call(key, 'journeys/email/' + args.emailId + '/clicks.json', {
				query: query,
			});
		},
		'read',
	),
	'journeys.bounces': operation(
		z.strictObject({ emailId: id, ...reports }),
		r.page(r.report),
		'Page through bounces for an individual journey email.',
		(key, args) => {
			const { emailId: _emailId, ...query } = args;
			return call(key, 'journeys/email/' + args.emailId + '/bounces.json', {
				query: query,
			});
		},
		'read',
	),
	'journeys.unsubscribes': operation(
		z.strictObject({ emailId: id, ...reports }),
		r.page(r.report),
		'Page through unsubscribes for an individual journey email.',
		(key, args) => {
			const { emailId: _emailId, ...query } = args;
			return call(
				key,
				'journeys/email/' + args.emailId + '/unsubscribes.json',
				{ query: query },
			);
		},
		'read',
	),
};
export const campaignmonitorEndpoints = {
	clients: {
		list: operations['clients.list'].endpoint,
		lists: operations['clients.lists'].endpoint,
		listsForEmail: operations['clients.listsForEmail'].endpoint,
		segments: operations['clients.segments'].endpoint,
		tags: operations['clients.tags'].endpoint,
	},
	account: {
		billing: operations['account.billing'].endpoint,
		countries: operations['account.countries'].endpoint,
		timezones: operations['account.timezones'].endpoint,
		date: operations['account.date'].endpoint,
	},
	suppressions: {
		list: operations['suppressions.list'].endpoint,
		add: operations['suppressions.add'].endpoint,
	},
	templates: {
		list: operations['templates.list'].endpoint,
		get: operations['templates.get'].endpoint,
	},
	campaigns: {
		sent: operations['campaigns.sent'].endpoint,
		scheduled: operations['campaigns.scheduled'].endpoint,
		drafts: operations['campaigns.drafts'].endpoint,
		create: operations['campaigns.create'].endpoint,
		send: operations['campaigns.send'].endpoint,
		preview: operations['campaigns.preview'].endpoint,
		emailClientUsage: operations['campaigns.emailClientUsage'].endpoint,
		audience: operations['campaigns.audience'].endpoint,
		recipients: operations['campaigns.recipients'].endpoint,
		bounces: operations['campaigns.bounces'].endpoint,
		opens: operations['campaigns.opens'].endpoint,
		clicks: operations['campaigns.clicks'].endpoint,
		unsubscribes: operations['campaigns.unsubscribes'].endpoint,
		spam: operations['campaigns.spam'].endpoint,
		delete: operations['campaigns.delete'].endpoint,
		unschedule: operations['campaigns.unschedule'].endpoint,
		summary: operations['campaigns.summary'].endpoint,
	},
	lists: {
		create: operations['lists.create'].endpoint,
		get: operations['lists.get'].endpoint,
		stats: operations['lists.stats'].endpoint,
		segments: operations['lists.segments'].endpoint,
		update: operations['lists.update'].endpoint,
		delete: operations['lists.delete'].endpoint,
	},
	fields: {
		list: operations['fields.list'].endpoint,
		create: operations['fields.create'].endpoint,
		update: operations['fields.update'].endpoint,
		updateOptions: operations['fields.updateOptions'].endpoint,
		delete: operations['fields.delete'].endpoint,
	},
	subscribers: {
		active: operations['subscribers.active'].endpoint,
		unconfirmed: operations['subscribers.unconfirmed'].endpoint,
		unsubscribed: operations['subscribers.unsubscribed'].endpoint,
		bounced: operations['subscribers.bounced'].endpoint,
		deleted: operations['subscribers.deleted'].endpoint,
		add: operations['subscribers.add'].endpoint,
		update: operations['subscribers.update'].endpoint,
		importMany: operations['subscribers.importMany'].endpoint,
		history: operations['subscribers.history'].endpoint,
		unsubscribe: operations['subscribers.unsubscribe'].endpoint,
		delete: operations['subscribers.delete'].endpoint,
		get: operations['subscribers.get'].endpoint,
	},
	segments: {
		create: operations['segments.create'].endpoint,
		update: operations['segments.update'].endpoint,
		addRules: operations['segments.addRules'].endpoint,
		get: operations['segments.get'].endpoint,
		delete: operations['segments.delete'].endpoint,
		clearRules: operations['segments.clearRules'].endpoint,
		active: operations['segments.active'].endpoint,
	},
	journeys: {
		list: operations['journeys.list'].endpoint,
		get: operations['journeys.get'].endpoint,
		recipients: operations['journeys.recipients'].endpoint,
		opens: operations['journeys.opens'].endpoint,
		clicks: operations['journeys.clicks'].endpoint,
		bounces: operations['journeys.bounces'].endpoint,
		unsubscribes: operations['journeys.unsubscribes'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
// The input map defines the complete operation set. Each entry joins the
// input and output at the same key, a relationship fromEntries cannot infer.
export const campaignmonitorEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const campaignmonitorEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const campaignmonitorEndpointInputSchemas = project('input');
export const campaignmonitorEndpointOutputSchemas = project('output');
