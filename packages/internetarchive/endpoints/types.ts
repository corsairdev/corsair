import { z } from 'zod';

// z.json() stands where the reference gives no shape, or where people choose the
// names of the fields themselves.

// IDs appear as numbers in some replies and as text in others.
const reference = z.union([z.number(), z.string()]);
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
// Letters, digits, dots, dashes and underscores. Personal items start with @.
export const identifier = z
	.string()
	.regex(/^@?[A-Za-z0-9_-][A-Za-z0-9._-]{0,254}$/)
	.describe(
		'Identifier of the item: the last part of its archive.org/details address.',
	);
// A name may hold folders and any character. Each part is encoded once.
export const fileName = z
	.string()
	.min(1)
	.refine(
		(v) =>
			!/[\\\x00-\x1f\x7f]|%[0-9a-f]{2}/i.test(v) &&
			v === v.trim() &&
			v.split('/').every((part) => part && !/^\.{1,2}$/.test(part)),
	);
export const metadataName = z
	.string()
	.regex(/^[a-z][a-z0-9_-]{0,63}$/)
	.refine((v) => v !== 'identifier', 'Use items.rename');
export const fieldValue = z.union([
	z.string().min(1),
	z.array(z.string().min(1)).min(1).max(99),
]);
const changes = {
	set: z
		.record(metadataName, fieldValue)
		.refine((v) => Object.keys(v).length > 0)
		.optional()
		.describe(
			'Fields to write, each with a text or a list. The whole old value of a field is replaced, so give a list in full.',
		),
	remove: z
		.array(metadataName)
		.min(1)
		.optional()
		.describe('Names of fields to delete.'),
	if_current: z
		.record(metadataName, fieldValue)
		.optional()
		.describe(
			'Values these fields must have now. When one differs, nothing changes. Guards against someone else editing at the same time.',
		),
};
type Change = { set?: object; remove?: string[] };
const hasChange = (v: Change) => Boolean(v.set ?? v.remove);
const once = (v: Change) =>
	!v.remove?.some((name) => Object.hasOwn(v.set ?? {}, name));
const twice = { path: ['remove'], message: 'Names a field that set writes' };
const captureUrl = z
	.string()
	.min(1)
	.refine((v) => !/\s/.test(v))
	.describe('Address of a page or a site, such as example.com/about.');
const publicUrl = z
	.string()
	.refine((v) => {
		if (/\s/.test(v)) return false;
		try {
			const { protocol, username, password } = new URL(v);
			return /^https?:$/.test(protocol) && !username && !password;
		} catch {
			return false;
		}
	})
	.describe('Full public address, without a user name.');
const stamp = z
	.string()
	.regex(/^\d{4}(\d\d){0,5}$/)
	.optional();
const job = z.string().regex(/^[A-Za-z0-9-]{8,80}$/);
const names = z
	.array(z.string().regex(/^[\w.-]+$/))
	.min(1)
	.max(40);
const sorts = z
	.array(z.string().regex(/^[\w.-]+ (asc|desc)$/))
	.min(1)
	.max(3)
	.optional()
	.describe('Such as "downloads desc" or "date asc".');
const paged = {
	rows: z
		.number()
		.int()
		.min(1)
		.max(1000)
		.optional()
		.describe('Results per page, 50 when left out.'),
	page: z
		.number()
		.int()
		.min(1)
		.optional()
		.describe('From 1. Pages end at result 10,000.'),
};
const reachable = (v: { rows?: number; page?: number }) =>
	(v.rows ?? 50) * (v.page ?? 1) <= 10_000;
const tooDeep = { path: ['page'], message: 'Search ends at result 10,000' };
// Uploaders choose the fields of an item and give one text or a list.
const record = z.looseObject({ identifier: z.string().nullish() });
const found = z.looseObject({
	total: z.number(),
	start: z.number().nullish(),
	items: z.array(record),
	note: z.string().optional(),
});
const file = z.looseObject({
	name: z.string(),
	source: z.string().nullish(),
	format: z.string().nullish(),
	size: numeric.nullish().describe('In bytes.'),
	length: numeric
		.nullish()
		.describe('Of audio and video: seconds, or minutes and seconds as 3:25.'),
	mtime: numeric.nullish().describe('Last change, in seconds since 1970.'),
	md5: z.string().nullish(),
	original: z.json().nullish(),
});
const review = z.looseObject({
	reviewtitle: z.string().nullish(),
	reviewbody: z.string().nullish(),
	reviewer: z.string().nullish(),
	reviewdate: z.string().nullish(),
	createdate: z.string().nullish(),
	stars: numeric.nullish(),
});
const views = z.looseObject({
	all_time: z.number().nullish(),
	last_30day: z.number().nullish(),
	last_7day: z.number().nullish(),
	have_data: z
		.boolean()
		.nullish()
		.describe('false: nothing was counted, or there is no such item.'),
});
const perDay = z.looseObject({
	per_day: z
		.array(z.number())
		.nullish()
		.describe('Each number belongs to the day at the same place in days.'),
	sum_per_day_data: z.number().nullish(),
	previous_days_total: z.number().nullish(),
});
const daily = views.extend({
	detail: z
		.looseObject({
			non_robot: perDay
				.nullish()
				.describe('People, as far as the browser tells.'),
			robot: perDay.nullish(),
			unrecognized: perDay.nullish(),
			pre2017: perDay.nullish(),
			pre_20170101_total: z.number().nullish(),
		})
		.nullish(),
});
const region = z.looseObject({
	country: z.string().nullish(),
	state: z.string().nullish(),
	geo_country: z.string().nullish(),
	sum_count_value: z.number().nullish().describe('Views from this region.'),
	ua_kind: z.string().nullish().describe('non_robot, robot or unrecognized.'),
});
const regions = z.looseObject({
	days: z.array(z.string()),
	counts_geo: z.array(region),
	referers: z.array(z.json()).nullish(),
});
const range = {
	start: day.describe('First day, as YYYY-MM-DD.'),
	end: day.describe('The day after the last one, as YYYY-MM-DD.'),
};
const forward = (v: { start: string; end: string }) => v.start < v.end;
const backwards = { path: ['end'], message: 'end is after start' };
const accepted = z.looseObject({
	success: z.literal(true),
	task_id: reference
		.nullish()
		.describe('tasks.list with this ID shows when it is done.'),
	log: z.string().nullish(),
});
const queued = z.looseObject({
	success: z.literal(true),
	value: z.looseObject({ task_id: reference, log: z.string().nullish() }),
});
const task = z.looseObject({
	task_id: reference.nullish(),
	identifier: z.string().nullish(),
	cmd: z.string().nullish(),
	submittime: z.string().nullish(),
	status: z.string().nullish(),
});
const save = z.looseObject({
	status: z.string().describe('pending, success or error.'),
	job_id: z.string().nullish(),
	original_url: z.string().nullish(),
	timestamp: z.string().nullish(),
	status_ext: z
		.string()
		.nullish()
		.describe('Why it failed, such as error:blocked-url.'),
	message: z.string().nullish(),
	duration_sec: z.number().nullish(),
});

export const internetarchiveEndpointInputSchemas = {
	'items.search': z
		.strictObject({
			q: z
				.string()
				.min(1)
				.describe(
					'Words, or fields as title:(moon landing) AND mediatype:movies AND year:[1960 TO 1970]. AND, OR and NOT are in capitals. Useful fields: title, creator, subject, collection, mediatype, year, language, uploader.',
				),
			fl: names
				.optional()
				.describe(
					'Fields to return. identifier, title, creator, date, mediatype and downloads when left out.',
				),
			sort: sorts,
			rows: paged.rows,
			page: paged.page,
		})
		.refine(reachable, tooDeep),
	'items.count': z.strictObject({
		q: z
			.string()
			.min(1)
			.describe(
				'Words, or fields as title:(moon landing) AND mediatype:movies AND year:[1960 TO 1970]. AND, OR and NOT are in capitals. Useful fields: title, creator, subject, collection, mediatype, year, language, uploader.',
			),
	}),
	'items.scan': z.strictObject({
		q: z
			.string()
			.min(1)
			.describe(
				'Words, or fields as title:(moon landing) AND mediatype:movies AND year:[1960 TO 1970]. AND, OR and NOT are in capitals. Useful fields: title, creator, subject, collection, mediatype, year, language, uploader.',
			),
		fields: names.optional(),
		sorts: sorts.describe(
			'Such as "date asc". When identifier is one of them, it comes last.',
		),
		count: z
			.number()
			.int()
			.min(1000)
			.max(10_000)
			.optional()
			.describe(
				'1,000 when left out. The Archive answers smaller counts with wrong results.',
			),
		cursor: z.string().min(1).optional(),
	}),
	'items.get': z.strictObject({ identifier: identifier }),
	'items.getMetadata': z.strictObject({ identifier: identifier }),
	'items.checkIdentifier': z.strictObject({ identifier: z.string().min(1) }),
	'items.updateMetadata': z
		.strictObject({
			identifier: identifier,
			set: changes.set,
			remove: changes.remove,
			if_current: changes.if_current,
		})
		.refine(hasChange, { path: ['set'], message: 'Give set or remove' })
		.refine(once, twice),
	'files.list': z.strictObject({
		identifier: identifier,
		start: z.number().int().min(0).optional(),
		count: z.number().int().min(1).max(10_000).optional(),
	}),
	'files.updateMetadata': z
		.strictObject({
			identifier: identifier,
			name: fileName.describe('Name of the file inside the item.'),
			set: changes.set,
			remove: changes.remove,
			if_current: changes.if_current,
		})
		.refine(hasChange, { path: ['set'], message: 'Give set or remove' })
		.refine(once, twice),
	'items.derive': z.strictObject({
		identifier: identifier,
		remove_derived: z
			.string()
			.min(1)
			.optional()
			.describe(
				'First delete made files with this name or pattern, such as *.jpg. * deletes every made file at once. Uploaded originals stay.',
			),
	}),
	'items.hide': z.strictObject({
		identifier: identifier,
		comment: z
			.string()
			.min(1)
			.describe('The reason. It is stored with the task.'),
	}),
	'items.unhide': z.strictObject({
		identifier: identifier,
		comment: z
			.string()
			.min(1)
			.describe('The reason. It is stored with the task.'),
	}),
	'items.rename': z.strictObject({
		identifier: identifier,
		new_identifier: z
			.string()
			.regex(/^[A-Za-z0-9][A-Za-z0-9._-]{4,99}$/)
			.describe('Must be free: see items.checkIdentifier.'),
	}),
	'items.delete': z.strictObject({ identifier: identifier }),
	'reviews.list': z.strictObject({ identifier: identifier }),
	'reviews.getMine': z.strictObject({ identifier: identifier }),
	'reviews.save': z.strictObject({
		identifier: identifier,
		title: z.string().min(1),
		body: z.string().min(1),
		stars: z
			.number()
			.int()
			.min(0)
			.max(5)
			.describe('1 to 5, or 0 for no rating.'),
	}),
	'reviews.delete': z.strictObject({ identifier: identifier }),
	'lists.listForItem': z.strictObject({ identifier: identifier }),
	'lists.listItems': z
		.strictObject({
			parent: identifier.describe(
				'The item that keeps the list, such as fav-username.',
			),
			list: z
				.string()
				.regex(/^[A-Za-z0-9_-]+$/)
				.optional()
				.describe(
					'Name of the list, such as holdings. Every list of the parent when left out.',
				),
			rows: paged.rows,
			page: paged.page,
		})
		.refine(reachable, tooDeep),
	'lists.addItem': z.strictObject({
		identifier: identifier,
		parent: identifier.describe('The collection that keeps the list.'),
		list: z.string().regex(/^[A-Za-z0-9_-]+$/),
		notes: z.json().optional(),
	}),
	'lists.removeItem': z.strictObject({
		identifier: identifier,
		parent: identifier.describe('The collection that keeps the list.'),
		list: z.string().regex(/^[A-Za-z0-9_-]+$/),
	}),
	'views.getTotals': z.strictObject({
		identifiers: z.array(identifier).min(1).max(50),
	}),
	'views.getDaily': z.strictObject({
		identifiers: z.array(identifier).min(1).max(5),
	}),
	'views.getItemRegions': z
		.strictObject({
			identifier: identifier,
			start: range.start,
			end: range.end,
		})
		.refine(forward, backwards),
	'views.getCollectionRegions': z
		.strictObject({
			identifier: identifier,
			start: range.start,
			end: range.end,
		})
		.refine(forward, backwards),
	'views.getContributorRegions': z
		.strictObject({
			contributor: z
				.string()
				.min(1)
				.refine(
					(v) =>
						!/[\\/%?#\x00-\x1f\x7f]/.test(v) &&
						v === v.trim() &&
						!/^\.{1,2}$/.test(v),
				)
				.describe('Name as in the contributor field of the items.'),
			start: range.start,
			end: range.end,
		})
		.refine(forward, backwards),
	'wayback.findClosest': z.strictObject({
		url: captureUrl,
		timestamp: stamp.describe(
			'YYYYMMDDhhmmss in UTC, or its first part. 20150701000000 is the middle of 2015. The newest capture when left out.',
		),
	}),
	'wayback.listCaptures': z
		.strictObject({
			url: captureUrl,
			matchType: z
				.enum(['exact', 'prefix', 'host', 'domain'])
				.optional()
				.describe(
					'exact when left out. prefix: every page below the address. host: the whole host. domain: its subdomains too.',
				),
			from: stamp.describe(
				'First time, YYYYMMDDhhmmss in UTC or its first part, such as 2010.',
			),
			to: stamp.describe('Last time, included.'),
			filter: z
				.array(
					z
						.string()
						.regex(
							/^!?(urlkey|timestamp|original|mimetype|statuscode|digest|length):.+$/,
						),
				)
				.min(1)
				.max(10)
				.optional()
				.describe(
					'field:pattern, such as statuscode:200, or !statuscode:200 for the rest.',
				),
			collapse: z
				.array(
					z
						.string()
						.regex(
							/^(urlkey|timestamp|original|mimetype|statuscode|digest|length)(:\d{1,3})?$/,
						),
				)
				.min(1)
				.max(3)
				.optional()
				.describe(
					'Skips neighbours that are alike: timestamp:8 keeps one a day, digest one for each change, urlkey one for each page.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10_000)
				.optional()
				.describe(
					'100 when left out. When there is more, the reply has a resumeKey.',
				),
			latest: z
				.boolean()
				.optional()
				.describe(
					'true returns the newest captures, not the oldest. There is no next part then.',
				),
			resumeKey: z
				.string()
				.min(1)
				.optional()
				.describe('From the reply before, with the same other fields.'),
		})
		.refine((v) => !(v.latest && v.resumeKey), {
			path: ['resumeKey'],
			message: 'Not with latest',
		}),
	'pages.save': z.strictObject({
		url: publicUrl,
		capture_all: z
			.boolean()
			.optional()
			.describe('true also saves a page that answers with an error.'),
		capture_outlinks: z
			.boolean()
			.optional()
			.describe('true also saves up to 100 pages that this one links to.'),
		capture_screenshot: z
			.boolean()
			.optional()
			.describe('true also saves a picture of the whole page.'),
		skip_first_archive: z
			.boolean()
			.optional()
			.describe(
				'true skips checking whether this is the first capture, which is faster.',
			),
		force_get: z
			.boolean()
			.optional()
			.describe(
				'true fetches without a browser. For files that are not web pages.',
			),
		delay_wb_availability: z
			.boolean()
			.optional()
			.describe('true shows the capture after about 12 hours.'),
		outlinks_availability: z
			.boolean()
			.optional()
			.describe('true returns when each linked page was last saved.'),
		if_not_archived_within: z
			.string()
			.regex(/^\d+( ?[dhms]( \d+ ?[dhms])*)?$/)
			.optional()
			.describe(
				'Only save when the last capture is older, such as 3d 5h or 120 for seconds. 1 hour when left out.',
			),
		js_behavior_timeout: z
			.number()
			.int()
			.min(0)
			.max(30)
			.optional()
			.describe('Seconds to scroll and wait. 5 when left out, 0 for none.'),
	}),
	'pages.getSave': z.strictObject({ job_id: job }),
	'pages.listSaves': z.strictObject({ job_ids: z.array(job).min(1).max(50) }),
	'pages.listOutlinkSaves': z.strictObject({ job_id: job }),
	'pages.getLimits': z.strictObject({}),
	'pages.getServiceStatus': z.strictObject({}),
	'account.get': z.strictObject({}),
	'account.checkUploads': z.strictObject({
		bucket: identifier.describe('Identifier of the item to upload to.'),
	}),
	'tasks.list': z
		.strictObject({
			include: z
				.array(z.enum(['summary', 'catalog', 'history']))
				.min(1)
				.optional()
				.describe(
					'summary when left out. history needs identifier or task_id.',
				),
			identifier: z
				.string()
				.regex(/^@?[A-Za-z0-9._*-]+$/)
				.optional()
				.describe('* stands for any text, but not with history.'),
			task_id: z
				.union([z.number().int(), z.string().regex(/^\d+$/)])
				.optional(),
			submitter: z
				.string()
				.min(1)
				.optional()
				.describe('Email address of the account.'),
			cmd: z
				.string()
				.regex(/^[\w.*]+$/)
				.optional()
				.describe('Such as derive.php or modify_xml.php.'),
			status: z.enum(['queued', 'running', 'error', 'paused']).optional(),
			submitted_after: day
				.optional()
				.describe('This UTC day or later, as YYYY-MM-DD.'),
			submitted_before: day
				.optional()
				.describe('Before the start of this UTC day, as YYYY-MM-DD.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(500)
				.optional()
				.describe('50 when left out.'),
			cursor: z.string().min(1).optional(),
		})
		.refine(
			(v) =>
				!v.include?.includes('history') ||
				v.task_id !== undefined ||
				(v.identifier !== undefined && !v.identifier.includes('*')),
			{ path: ['include'], message: 'history needs one item or task' },
		),
	'tasks.getLog': z.strictObject({
		task_log: z
			.union([z.number().int(), z.string().regex(/^\d+$/)])
			.describe('ID of the task.'),
	}),
	'tasks.rerun': z.strictObject({ task_id: z.number().int() }),
	'tasks.getLimits': z.strictObject({
		cmd: z
			.enum([
				'modify_xml.php',
				'derive.php',
				'archive.php',
				'delete.php',
				'make_dark.php',
				'make_undark.php',
				'rename.php',
				'bup.php',
				'fixer.php',
			])
			.describe('modify_xml.php is a metadata change, archive.php an upload.'),
	}),
};
export const internetarchiveEndpointOutputSchemas = {
	'items.search': found,
	'items.count': found,
	'items.scan': z.looseObject({
		items: z.array(record),
		count: z.number(),
		total: z.number(),
		cursor: z.string().nullish(),
		note: z.string().optional(),
	}),
	'items.get': z.looseObject({
		metadata: z.looseObject({}).nullish(),
		files: z.array(file).nullish(),
		files_count: z.number().nullish(),
		item_size: z.number().nullish().describe('In bytes.'),
		item_last_updated: z.number().nullish().describe('In seconds since 1970.'),
		is_dark: z.boolean().nullish().describe('The item is hidden.'),
		reviews: z.array(review).nullish(),
	}),
	'items.getMetadata': z.looseObject({ result: z.looseObject({}) }),
	'items.checkIdentifier': z.looseObject({
		code: z.string(),
		identifier: z.string().nullish(),
		message: z.string().nullish(),
	}),
	'items.updateMetadata': accepted,
	'files.list': z.looseObject({ result: z.array(file) }),
	'files.updateMetadata': accepted,
	'items.derive': queued,
	'items.hide': queued,
	'items.unhide': queued,
	'items.rename': queued,
	'items.delete': queued,
	'reviews.list': z.looseObject({ result: z.array(review) }),
	'reviews.getMine': z.looseObject({ success: z.literal(true), value: review }),
	'reviews.save': z.looseObject({
		success: z.literal(true),
		value: z.looseObject({
			task_id: reference,
			review_updated: z.boolean().nullish(),
		}),
	}),
	'reviews.delete': queued,
	'lists.listForItem': z.looseObject({
		result: z.record(
			z.string(),
			z.record(
				z.string(),
				z.looseObject({
					sys_last_changed: z.string().nullish(),
					notes: z.json().optional(),
				}),
			),
		),
	}),
	'lists.listItems': found,
	'lists.addItem': accepted,
	'lists.removeItem': accepted,
	'views.getTotals': z.record(z.string(), views),
	'views.getDaily': z.looseObject({
		days: z.array(z.string()),
		ids: z.record(z.string(), daily),
	}),
	'views.getItemRegions': regions,
	'views.getCollectionRegions': regions,
	'views.getContributorRegions': regions,
	'wayback.findClosest': z.looseObject({
		url: z.string().nullish(),
		archived_snapshots: z.looseObject({
			closest: z
				.looseObject({
					available: z.boolean().nullish(),
					url: z.string().nullish(),
					timestamp: z.string().nullish(),
					status: z.string().nullish(),
				})
				.nullish(),
		}),
	}),
	'wayback.listCaptures': z.looseObject({
		captures: z.array(
			z.looseObject({
				timestamp: z.string(),
				original: z.string(),
				mimetype: z.string().nullish(),
				statuscode: z.string().nullish(),
				digest: z.string().nullish(),
				length: z
					.string()
					.nullish()
					.describe('Size of the stored record in bytes, compressed.'),
			}),
		),
		resumeKey: z.string().optional(),
		note: z.string().optional(),
	}),
	'pages.save': z.looseObject({
		url: z.string().nullish(),
		job_id: z.string().nullish(),
		message: z.string().nullish(),
		note: z.string().optional(),
	}),
	'pages.getSave': save,
	'pages.listSaves': z.array(save),
	'pages.listOutlinkSaves': z.array(save),
	'pages.getLimits': z.looseObject({
		available: z.number(),
		processing: z.number(),
	}),
	'pages.getServiceStatus': z.looseObject({ status: z.string() }),
	'account.get': z.looseObject({
		authorized: z.literal(true),
		username: z.string().nullish(),
		screenname: z.string().nullish(),
		itemname: z.string().nullish(),
	}),
	'account.checkUploads': z.looseObject({
		over_limit: numeric,
		bucket: z.string().nullish(),
		detail: z.json().optional(),
	}),
	'tasks.list': z.looseObject({
		success: z.literal(true),
		value: z.looseObject({
			summary: z.record(z.string(), z.number()).nullish(),
			catalog: z.array(task).nullish(),
			history: z.array(task).nullish(),
			cursor: z.string().nullish(),
		}),
	}),
	'tasks.getLog': z.string().min(1),
	'tasks.rerun': z.looseObject({
		success: z.literal(true),
		value: z.record(z.string(), z.string()),
	}),
	'tasks.getLimits': z.looseObject({
		success: z.literal(true),
		value: z.looseObject({
			cmd: z.string().nullish(),
			tasks_limit: z.number().nullish(),
			tasks_inflight: z.number().nullish(),
			tasks_blocked_by_offline: z.number().nullish(),
		}),
	}),
};
