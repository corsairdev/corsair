import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// The structure of a page and the answers in a form differ per page.
const open = z.json();
// The structure of a page and the answers in a form differ per page.
const map = z.record(z.string(), z.json());

/** Instapage counts its records with whole numbers. */
const whole = z.union([
	z.number().int().min(1),
	z.string().regex(/^[1-9]\d*$/, 'Give a whole number'),
]);

/** A moment. Milliseconds would be a date thousands of years from now. */
const seconds = z
	.number()
	.int()
	.min(0)
	.max(99_999_999_999, 'Give seconds since 1970, not milliseconds');
const span = z
	.strictObject({ start: seconds.optional(), end: seconds.optional() })
	.refine(
		({ start, end }) =>
			start === undefined || end === undefined || start <= end,
		'end is before start',
	);

const role = z.enum(['viewer', 'editor', 'manager']);
/** Instapage refuses a list that names one person twice. */
const once = (list: { email: string }[]) =>
	new Set(list.map(({ email }) => email.toLowerCase())).size === list.length;
const ONCE = 'Name each person once';

/** The variations of a page. The other fields are kept as they came. */
const content = z
	.array(
		z.looseObject({
			id: z.number().int(),
			type: z.number().int(),
			variation_name: z.string().min(1),
			// Blocks and elements differ with what is on the page.
			page_blocks: z.array(z.json()),
			// Blocks and elements differ with what is on the page.
			elements: z.array(z.json()),
			is_amp: z.literal(false, 'AMP pages cannot be saved here').nullish(),
		}),
	)
	.min(1);

/** An address as Instapage writes it. Any other form would hide a page that has it already. */
const site = z
	.string()
	.regex(
		/^[^\s/:?#@]+\.[^\s/:?#@]+(?:\/[^\s/?#]+)*$/,
		'Give the address without https://, without a slash at the end and without anything after a question mark',
	);

const name = z.string().min(1).max(255);
const placeholders = z.array(
	z.discriminatedUnion('type', [
		z.strictObject({
			name,
			type: z.literal('text'),
			valueObject: z.strictObject({ textValue: z.string().max(65_000) }),
		}),
		z.strictObject({
			name,
			type: z.literal('image'),
			valueObject: z.strictObject({
				mediaIndexId: z.number().int().positive(),
			}),
		}),
	]),
);

/** The API reference shows no answer for these changes, so only the usual envelope passes. */
const accepted = z
	.strictObject({ data: z.json().optional(), meta: z.json().optional() })
	.refine((answer) => Object.keys(answer).length > 0)
	.refine(({ data }) => {
		// A refusal can sit inside data.
		const { success, error, errors } = Object(data);
		return (
			typeof data !== 'string' &&
			data !== false &&
			success !== false &&
			!error &&
			!Object.keys(Object(errors)).length
		);
	});

type Mail = {
	isBranded?: boolean;
	fromName?: string;
	replyTo?: string;
	subject?: string;
	customHtml?: string | null;
	logo?: string | null;
};
const looks = ({ fromName, replyTo, subject, customHtml, logo }: Mail) =>
	[fromName, replyTo, subject, customHtml, logo].some(
		(one) => one !== undefined,
	);
/** Instapage ignores these values without an error. */
const used = (mail: Mail) => mail.isBranded !== false || !looks(mail);
const UNUSED = 'These values count only with isBranded true';

export const instapageEndpointInputSchemas = {
	'workspaces.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only workspaces with this name. Capitals do not matter'),
	}),
	'workspaces.create': z.strictObject({
		name: z.string().min(1).describe('Name of the workspace'),
	}),
	'workspaces.get': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
	}),
	'workspaces.rename': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		name: z
			.string()
			.min(1)
			.describe('The new name. No other workspace of the owner may have it'),
	}),
	'teamMembers.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
	}),
	'teamMembers.invite': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		members: z
			.array(
				z.strictObject({
					email: z.email(),
					accessLevel: role,
					inheritOwnerContextInPublicApi: z.boolean().optional(),
				}),
			)
			.min(1)
			.refine(once, ONCE)
			.describe(
				'The people to invite, each with email and accessLevel: viewer, editor or manager. With inheritOwnerContextInPublicApi true their API calls count for the plan of the owner',
			),
	}),
	'teamMembers.update': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		members: z
			.array(
				z.strictObject({
					email: z.email(),
					targetAccessLevel: role,
					inheritOwnerContextInPublicApi: z.boolean(),
				}),
			)
			.min(1)
			.refine(once, ONCE)
			.describe(
				'The people to change, each with email, targetAccessLevel (viewer, editor or manager) and inheritOwnerContextInPublicApi. Take the last one from teamMembers.list to keep it, since Instapage sets it to false when it is missing',
			),
	}),
	'teamMembers.remove': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		emails: z
			.array(z.email())
			.min(1)
			.describe(
				'Email addresses, from teamMembers.list. If one is not a member, Instapage refuses the call',
			),
	}),
	'pages.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
		isDeleted: z
			.boolean()
			.optional()
			.describe('true gives only the deleted pages'),
		publishStatus: z
			.enum(['published', 'unpublished', 'publishedHasChanges'])
			.optional()
			.describe(
				'Only pages in this state. publishedHasChanges is a live page with newer changes that are not live',
			),
		publishMethod: z
			.enum(['cmsPlugin', 'customDomain', 'pageDemo'])
			.optional()
			.describe(
				'Only pages published this way: on WordPress or Drupal, on an own domain, or as a demo page',
			),
		publishedAfter: seconds
			.optional()
			.describe(
				'Only pages published after this moment, in seconds since 1970',
			),
		publishedBefore: seconds
			.optional()
			.describe(
				'Only pages published before this moment, in seconds since 1970',
			),
		createdAfter: seconds
			.optional()
			.describe('Only pages created after this moment, in seconds since 1970'),
		createdBefore: seconds
			.optional()
			.describe('Only pages created before this moment, in seconds since 1970'),
		updatedAfter: seconds
			.optional()
			.describe('Only pages updated after this moment, in seconds since 1970'),
		updatedBefore: seconds
			.optional()
			.describe('Only pages updated before this moment, in seconds since 1970'),
		withGroupId: z
			.union([whole, z.literal('null')])
			.optional()
			.describe(
				'Only pages of this group, or the text null for pages in no group',
			),
	}),
	'pages.get': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'pages.setGroup': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		groupId: z
			.number()
			.int()
			.positive()
			.nullable()
			.describe(
				'Group ID, from groups.list. null takes the page out of its group',
			),
	}),
	'pages.delete': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'pages.search': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
		id: whole.optional().describe('Only the page with this ID'),
		title: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Title of the page. Capitals do not matter. Give all of it, a part may find nothing',
			),
		url: z
			.string()
			.min(1)
			.optional()
			.describe('The whole published address without https://'),
	}),
	'pages.publish': z
		.strictObject({
			workspaceId: whole.describe('Workspace ID, from workspaces.list'),
			pageId: whole.describe('Page ID, from pages.list or pages.search'),
			targetUrl: site
				.optional()
				.describe(
					'Address without https://, such as offer.example.com or name.pagedemo.co. Leave it out for wordpress and drupal',
				),
			publicationMethod: z
				.enum(['customDomain', 'freeDomain', 'wordpress', 'drupal'])
				.describe(
					'customDomain for an own domain from domains.list, freeDomain for name.pagedemo.co, or wordpress or drupal for a site with the Instapage plugin.',
				),
		})
		.refine(
			(value) =>
				['customDomain', 'freeDomain'].includes(value.publicationMethod) ===
				Boolean(value.targetUrl),
			'customDomain and freeDomain need targetUrl, wordpress and drupal take none',
		),
	'pages.changeUrl': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		targetUrl: site.describe(
			'Address without https://. Take url from pages.get to stay at the present one',
		),
		publicationMethod: z
			.enum(['customDomain', 'freeDomain', 'wordpress', 'drupal'])
			.describe(
				'customDomain for an own domain from domains.list, freeDomain for name.pagedemo.co, or wordpress or drupal for a site with the Instapage plugin. To keep the present way, look at pages.get: customDomain is the same here, pageDemo is freeDomain, and cmsPlugin is wordpress or drupal, whichever pageType says',
			),
	}),
	'pages.unpublish': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'pages.create': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		title: z.string().min(1).max(255).describe('Title of the page'),
		content: content.describe(
			'The variations of the page. Start from the content of pages.getContent, since Instapage refuses any other structure',
		),
	}),
	'pages.getContent': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'pages.updateContent': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		content: content.describe(
			'Whole variations, taken from pages.getContent and changed. Each id has to be on the page already',
		),
	}),
	'pages.listVersions': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How many on one page'),
	}),
	'pages.listVariations': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		version: whole
			.optional()
			.describe(
				'Version ID, from pages.listVersions. The newest one if left out',
			),
	}),
	'pages.preview': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		version: whole
			.optional()
			.describe(
				'Version ID, from pages.listVersions. The newest one if left out',
			),
		variation: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Name of the variation, such as A, from pages.listVariations. The first one if left out',
			),
	}),
	'pages.previewContent': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		content: content.describe(
			'Whole variations, as for pages.updateContent. Each id has to be on the page already',
		),
		variation: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Which variation of the content to show, such as A. The first one if left out',
			),
	}),
	'pages.getSeo': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'pages.updateSeo': z
		.strictObject({
			workspaceId: whole.describe('Workspace ID, from workspaces.list'),
			pageId: whole.describe('Page ID, from pages.list or pages.search'),
			title: z
				.string()
				.min(1)
				.nullable()
				.optional()
				.describe(
					'Title in search results and in the browser tab. null clears it',
				),
			description: z
				.string()
				.max(320)
				.nullable()
				.optional()
				.describe(
					'Text under the title in search results. Search engines show about 160 characters. null clears it',
				),
			keywords: z
				.string()
				.nullable()
				.optional()
				.describe('Short phrases, separated by commas. null clears it'),
			canonicalUrl: z
				.url({ protocol: /^https?$/ })
				.max(2083)
				.nullable()
				.optional()
				.describe(
					'The main address of this content, when it is on more than one. null clears it',
				),
			favicon: z
				.url({ protocol: /^https$/ })
				.max(255)
				.nullable()
				.optional()
				.describe(
					'https address of a square JPG or PNG up to 1 MB, with sides that are a multiple of 48 and at most 1024 pixels. null clears it',
				),
			hideSearchEngines: z
				.boolean()
				.optional()
				.describe(
					'true asks search engines to leave the page out of their results',
				),
			schemaContent: z
				.string()
				.nullable()
				.optional()
				.describe(
					'Schema.org markup: one JSON-LD object as text. null clears it',
				),
		})
		.refine(
			({ workspaceId: _, pageId: _p, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'groups.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'groups.create': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		name: z.string().min(1).describe('Name of the group'),
	}),
	'groups.rename': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		groupId: whole.describe('Group ID, from groups.list'),
		name: z
			.string()
			.min(1)
			.describe('The new name. No other group of the workspace may have it'),
	}),
	'groups.delete': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		groupId: whole.describe('Group ID, from groups.list'),
	}),
	'personalizations.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'collections.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'collections.get': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
	}),
	'collections.listPages': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'collections.createPage': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
		name: z.string().min(1).describe('Name of the page, for the dashboard'),
		urlSuffix: z
			.string()
			.min(1)
			.optional()
			.describe('Last part of its address. Instapage makes one if left out'),
		placeholders: placeholders.describe(
			'The values, by the names in collections.get. A text takes valueObject.textValue, an image takes valueObject.mediaIndexId, which is an ID from images.list',
		),
	}),
	'collections.publishPage': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
		collectionPageId: whole.describe(
			'ID of the page in the collection, from collections.listPages',
		),
	}),
	'collections.unpublishPage': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
		collectionPageId: whole.describe(
			'ID of the page in the collection, from collections.listPages',
		),
	}),
	'collections.deletePage': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		collectionId: whole.describe('Collection ID, from collections.list'),
		collectionPageId: whole.describe(
			'ID of the page in the collection, from collections.listPages',
		),
	}),
	'experiments.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		status: z
			.array(z.enum(['DRAFT', 'RUNNING', 'ENDED', 'ARCHIVED']))
			.min(1)
			.optional()
			.describe('Only experiments in these states'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'analytics.get': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pages: z
			.array(z.number().int().positive())
			.min(1)
			.max(100)
			.optional()
			.describe('Up to 100 page IDs, from pages.list'),
		timeframe: span
			.optional()
			.describe('From start to end, in seconds since 1970, not milliseconds'),
		interval: z
			.enum(['daily', 'hourly', 'monthly', 'yearly'])
			.optional()
			.describe('How long each count runs. monthly if left out'),
		grouping: z
			.array(z.enum(['pageId', 'variationId']))
			.min(1)
			.optional()
			.describe('Give a count for each page or each variation'),
		device: z
			.enum(['any', 'desktop', 'mobile'])
			.optional()
			.describe('Only visits from this kind of device'),
		traffic: z
			.enum(['blended', 'organic', 'paid'])
			.optional()
			.describe('Only visits from free or from paid sources. blended is both'),
		visited: z
			.union([z.literal(0), z.literal(1)])
			.optional()
			.describe('1 counts only returning visitors, 0 only unique actions'),
	}),
	'submissions.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pages: z
			.array(z.number().int().positive())
			.min(1)
			.max(100)
			.optional()
			.describe('Only from these pages, up to 100 IDs from pages.list'),
		timeframe: span
			.optional()
			.describe(
				'Only what came in from start to end, in seconds since 1970, not milliseconds',
			),
		nextPageToken: z
			.string()
			.min(1)
			.optional()
			.describe('From meta.nextPageToken of the page before'),
	}),
	'leadNotifications.get': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'leadNotifications.replace': z
		.strictObject({
			workspaceId: whole.describe('Workspace ID, from workspaces.list'),
			pageId: whole.describe('Page ID, from pages.list or pages.search'),
			recipients: z
				.array(z.email())
				.max(15)
				.describe(
					'Everyone who gets the emails, up to 15. Others drop out, and an empty list stops the emails. Leave out people who are unsubscribed, or they may be asked again',
				),
			isBranded: z
				.boolean()
				.describe(
					'true uses the values below, which then need fromName, replyTo and subject. false uses the email of Instapage',
				),
			fromName: z
				.string()
				.min(1)
				.max(128)
				.optional()
				.describe('Sender name of the email'),
			replyTo: z.email().optional().describe('Address that replies go to'),
			subject: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe('Subject of the email'),
			customHtml: z
				.string()
				.min(1)
				.max(16_550)
				.nullable()
				.optional()
				.describe('The email as HTML. Instapage uses its own if left out'),
			logo: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional()
				.describe('Address of the logo in the email'),
		})
		.refine(used, UNUSED)
		.refine(
			(mail) =>
				!mail.isBranded ||
				Boolean(mail.fromName && mail.replyTo && mail.subject),
			'isBranded true needs fromName, replyTo and subject',
		),
	'leadNotifications.update': z
		.strictObject({
			workspaceId: whole.describe('Workspace ID, from workspaces.list'),
			pageId: whole.describe('Page ID, from pages.list or pages.search'),
			recipients: z
				.array(z.email())
				.max(15)
				.optional()
				.describe(
					'Everyone who gets the emails, up to 15. Others drop out, and an empty list stops the emails. Leave out people who are unsubscribed, or they may be asked again',
				),
			isBranded: z
				.boolean()
				.optional()
				.describe(
					'true uses fromName, replyTo, subject, customHtml and logo. The first three are then needed. false uses the email of Instapage',
				),
			fromName: z
				.string()
				.min(1)
				.max(128)
				.optional()
				.describe('Sender name of the email'),
			replyTo: z.email().optional().describe('Address that replies go to'),
			subject: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe('Subject of the email'),
			customHtml: z
				.string()
				.min(1)
				.max(16_550)
				.nullable()
				.optional()
				.describe('The email as HTML. Instapage uses its own if left out'),
			logo: z
				.url({ protocol: /^https?$/ })
				.nullable()
				.optional()
				.describe('Address of the logo in the email'),
		})
		.refine(
			({ workspaceId: _, pageId: _p, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		)
		.refine(used, UNUSED)
		.refine(
			(mail) =>
				!mail.isBranded ||
				Boolean(mail.fromName && mail.replyTo && mail.subject),
			'isBranded true needs fromName, replyTo and subject',
		),
	'leadNotifications.addRecipients': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		recipients: z
			.array(z.email())
			.min(1)
			.max(15)
			.describe('Email addresses. A page can have 15 recipients'),
	}),
	'leadNotifications.removeRecipients': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
		recipients: z
			.array(z.email())
			.min(1)
			.max(15)
			.describe('Email addresses, from leadNotifications.get'),
	}),
	'leadNotifications.sendTest': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		pageId: whole.describe('Page ID, from pages.list or pages.search'),
	}),
	'domains.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'images.listFolders': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'images.list': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		folderId: segment.describe(
			'Folder ID, from images.listFolders: a number, or upload, free or purchased',
		),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Which page of the results. A page holds 100'),
	}),
	'images.upload': z.strictObject({
		workspaceId: whole.describe('Workspace ID, from workspaces.list'),
		folderId: segment.describe(
			'Folder ID, from images.listFolders: a number, or upload, free or purchased',
		),
		image: FileInputSchema.describe(
			'The image file. Instapage advises at most 4000 by 4000 pixels',
		),
	}),
};

export const instapageEndpointOutputSchemas = {
	'workspaces.list': z.looseObject({
		data: z.array(
			z.looseObject({
				workspaceId: id.nullish(),
				ownerId: id.nullish(),
				workspaceName: text.nullish(),
				accessLevel: text.nullish(),
				createdAt: count.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'workspaces.create': z.looseObject({
		data: z.looseObject({
			workspaceId: id,
			workspaceName: text,
			ownerId: id.nullish(),
			accessLevel: text.nullish(),
			createdAt: count.nullish(),
		}),
	}),
	'workspaces.get': z.looseObject({
		data: z.union([
			z.looseObject({
				workspaceId: id.nullish(),
				ownerId: id.nullish(),
				workspaceName: text.nullish(),
				accessLevel: text.nullish(),
				createdAt: count.nullish(),
			}),
			z.array(open),
		]),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'workspaces.rename': z.looseObject({
		data: z.looseObject({
			workspaceId: id,
			workspaceName: text,
			ownerId: id.nullish(),
			accessLevel: text.nullish(),
			createdAt: count.nullish(),
		}),
	}),
	'teamMembers.list': z.looseObject({
		data: z.array(
			z.looseObject({
				userId: id.nullish(),
				email: text.nullish(),
				invitedAt: count.nullish(),
				fullName: text.nullish(),
				accessLevel: text.nullish(),
				inheritOwnerContextInPublicApi: flag.nullish(),
				invitationStatus: text.nullish(),
				lastLoginAt: count.nullish(),
				lastActivityInWorkspaceAt: count.nullish(),
			}),
		),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'teamMembers.invite': accepted.nullable(),
	'teamMembers.update': accepted.nullable(),
	'teamMembers.remove': accepted.nullable(),
	'pages.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				publishStatus: text.nullish(),
				publishMethod: text.nullish(),
				createdAt: count.nullish(),
				updatedAt: count.nullish(),
				publishedAt: count.nullish(),
				isDeleted: flag.nullish(),
				pageType: text.nullish(),
				totalPersonalizedExperienceCount: count.nullish(),
				isScheduled: flag.nullish(),
				groupId: id.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'pages.get': z.looseObject({
		data: z.union([
			z.looseObject({
				id: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
				publishStatus: text.nullish(),
				publishMethod: text.nullish(),
				createdAt: count.nullish(),
				updatedAt: count.nullish(),
				publishedAt: count.nullish(),
				isDeleted: flag.nullish(),
				pageType: text.nullish(),
				totalPersonalizedExperienceCount: count.nullish(),
				isScheduled: flag.nullish(),
				groupId: id.nullish(),
			}),
			z.array(open),
		]),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'pages.setGroup': accepted.nullable(),
	'pages.delete': accepted.nullable(),
	'pages.search': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				workspaceId: id.nullish(),
				title: text.nullish(),
				url: text.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					requestedPageId: id.nullish(),
					requestedPageTitle: text.nullish(),
					requestedPageUrl: text.nullish(),
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'pages.publish': accepted.nullable(),
	'pages.changeUrl': accepted.nullable(),
	'pages.unpublish': accepted.nullable(),
	'pages.create': z.looseObject({
		data: z.looseObject({
			pageId: id,
			workspaceId: id.nullish(),
			title: text.nullish(),
		}),
	}),
	'pages.getContent': z.looseObject({
		data: z.looseObject({ content: z.array(map) }),
		meta: open.nullish(),
	}),
	'pages.updateContent': z.looseObject({
		data: z.looseObject({
			pageId: id,
			versionId: id,
			publishedVersionId: id.nullish(),
		}),
	}),
	'pages.listVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				createdAt: count.nullish(),
				updatedAt: count.nullish(),
				isArchived: flag.nullish(),
				isCurrent: flag.nullish(),
				isPublished: flag.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					currentVersion: count.nullish(),
					publishedVersion: count.nullish(),
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'pages.listVariations': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				customName: text.nullish(),
				paused: flag.nullish(),
				isControl: flag.nullish(),
				hasMobile: flag.nullish(),
				mobileId: id.nullish(),
			}),
		),
		meta: z
			.union([z.looseObject({ version: count.nullish() }), z.array(open)])
			.nullish(),
	}),
	'pages.preview': z.string(),
	'pages.previewContent': z.string(),
	'pages.getSeo': z.looseObject({
		data: z.union([
			z.looseObject({
				title: text.nullish(),
				description: text.nullish(),
				keywords: text.nullish(),
				canonicalUrl: text.nullish(),
				favicon: text.nullish(),
				hideSearchEngines: flag.nullish(),
				schemaContent: text.nullish(),
			}),
			z.array(open),
		]),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'pages.updateSeo': accepted.nullable(),
	'groups.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				pages: z.array(count).nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'groups.create': z.looseObject({
		data: z.looseObject({
			id,
			name: text.nullish(),
			pages: z.array(id).nullish(),
		}),
	}),
	'groups.rename': accepted.nullable(),
	'groups.delete': accepted.nullable(),
	'personalizations.list': z.looseObject({
		data: z.array(
			z.looseObject({
				pageId: id.nullish(),
				personalizationId: id.nullish(),
				title: text.nullish(),
				publishStatus: text.nullish(),
				createdAt: count.nullish(),
				url: text.nullish(),
				publishMethod: text.nullish(),
				isDefaultPersonalization: flag.nullish(),
				isScheduled: flag.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'collections.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				pagesCount: z
					.union([
						z.looseObject({ all: count.nullish(), published: count.nullish() }),
						z.array(open),
					])
					.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'collections.get': z.looseObject({
		data: z.union([
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				placeholders: z
					.array(
						z.looseObject({
							name: text.nullish(),
							type: text.nullish(),
							defaultValueObject: z.union([map, z.array(open)]).nullish(),
						}),
					)
					.nullish(),
				pagesCount: z
					.union([
						z.looseObject({ all: count.nullish(), published: count.nullish() }),
						z.array(open),
					])
					.nullish(),
			}),
			z.array(open),
		]),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'collections.listPages': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				name: text.nullish(),
				status: text.nullish(),
				url: text.nullish(),
				draftUrlSuffix: text.nullish(),
				publicUrlSuffix: text.nullish(),
				draftBaseUrl: text.nullish(),
				publicBaseUrl: text.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'collections.createPage': z.looseObject({
		data: z.looseObject({
			id,
			status: text.nullish(),
			draftBaseUrl: text.nullish(),
			draftUrlSuffix: text.nullish(),
			publicBaseUrl: text.nullish(),
			publicUrlSuffix: text.nullish(),
		}),
	}),
	'collections.publishPage': accepted.nullable(),
	'collections.unpublishPage': accepted.nullable(),
	'collections.deletePage': accepted.nullable(),
	'experiments.list': z.looseObject({
		data: z.array(
			z.looseObject({
				experimentId: id.nullish(),
				experimentName: text.nullish(),
				pageId: id.nullish(),
				publishedPageUrl: text.nullish(),
				experimentType: text.nullish(),
				experimentStatus: text.nullish(),
				createdAt: count.nullish(),
				createdBy: count.nullish(),
				startedAt: count.nullish(),
				endedAt: count.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'analytics.get': z.looseObject({
		data: z.array(
			z.looseObject({
				key: z
					.union([
						z.looseObject({
							pageId: id.nullish(),
							date: count.nullish(),
							variationId: id.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
				visit: count.nullish(),
				conversion: count.nullish(),
				leads: count.nullish(),
			}),
		),
	}),
	'submissions.list': z.looseObject({
		data: z.union([
			z.looseObject({
				submissions: z.array(
					z.looseObject({
						id,
						pageId: id.nullish(),
						variationName: text.nullish(),
						variationCustomName: text.nullish(),
						createdAt: count.nullish(),
						fields: z.union([map, z.array(open)]).nullish(),
					}),
				),
			}),
			z.tuple([]),
		]),
		meta: z
			.union([
				z.looseObject({
					limit: count.nullish(),
					nextPageToken: text.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'leadNotifications.get': z.looseObject({
		data: z.union([
			z.looseObject({
				recipients: z
					.array(
						z.looseObject({ email: text.nullish(), status: text.nullish() }),
					)
					.nullish(),
				setup: z
					.union([
						z.looseObject({
							isBranded: flag.nullish(),
							fromName: text.nullish(),
							replyTo: text.nullish(),
							subject: text.nullish(),
							customHtml: text.nullish(),
							logo: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
			z.array(open),
		]),
		meta: z.union([map, z.array(open)]).nullish(),
	}),
	'leadNotifications.replace': accepted.nullable(),
	'leadNotifications.update': accepted.nullable(),
	'leadNotifications.addRecipients': accepted.nullable(),
	'leadNotifications.removeRecipients': accepted.nullable(),
	'leadNotifications.sendTest': accepted.nullable(),
	'domains.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				subdomain: text.nullish(),
				domain: text.nullish(),
				connection: text.nullish(),
				ssl: text.nullish(),
				custom404: z
					.union([
						z.looseObject({
							type: text.nullish(),
							id: id.nullish(),
							url: text.nullish(),
						}),
						z.array(open),
					])
					.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'images.listFolders': z.looseObject({
		data: z.array(
			z.looseObject({
				folderId: id.nullish(),
				folderName: text.nullish(),
				systemFolder: flag.nullish(),
				readOnly: flag.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'images.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: id.nullish(),
				folderId: id.nullish(),
				uri: text.nullish(),
				thumbnail: text.nullish(),
				fileName: text.nullish(),
				altText: text.nullish(),
			}),
		),
		meta: z
			.union([
				z.looseObject({
					pagination: z
						.union([
							z.looseObject({
								currentPage: count.nullish(),
								perPage: count.nullish(),
								totalItemsCount: count.nullish(),
								totalPagesCount: count.nullish(),
								nextPage: count.nullish(),
								previousPage: count.nullish(),
							}),
							z.array(open),
						])
						.nullish(),
				}),
				z.array(open),
			])
			.nullish(),
	}),
	'images.upload': z.looseObject({
		data: z.looseObject({
			imageId: id,
			folderId: id.nullish(),
			title: text.nullish(),
		}),
	}),
};
