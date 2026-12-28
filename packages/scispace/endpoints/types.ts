import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/* What goes in. The names are the ones SciSpace uses, so its documentation applies as it is. */

const taskId = z
	.string()
	.regex(/^task_[A-Za-z0-9_-]{1,100}$/, 'a task ID starts with task_')
	.describe('The ID of the task, task_…, from tasks.create.');
const fileId = z
	.string()
	.regex(/^file_[A-Za-z0-9_-]{1,100}$/, 'a file ID starts with file_');
const ownFileId = fileId.describe(
	'The ID of one of your own files, file_…, from files.list. Files the agent made are read-only.',
);
const page = z
	.int()
	.min(1)
	.max(10_000)
	.optional()
	.describe('The page, counting from 1.');
const pageSize = z.int().min(1).max(100).optional();

const bytes = (text: string) => Buffer.byteLength(text.normalize('NFC'));
/** SciSpace's own rules for a path, checked here so that a wrong one never leaves. */
const isPath = (path: string) =>
	path.startsWith('/') &&
	bytes(path) <= 900 &&
	path
		.slice(1)
		.split('/')
		.every((name) => !/^\.{0,2}$|\p{Cc}/u.test(name) && bytes(name) <= 255);
const filePath = z
	.string()
	.refine(
		isPath,
		'a path starts with / and names each folder and the file, such as /Trials/report.pdf',
	);
const folderPath = z
	.string()
	.refine(
		(path) => path === '/' || isPath(path.replace(/\/$/, '')),
		'a path starts with /, such as /Trials, and / alone is the top',
	);

const yearNumber = z.int().min(1800).max(2200);
const year = z
	.strictObject({
		eq: yearNumber.optional().describe('This year only.'),
		gte: yearNumber.optional().describe('This year or later.'),
		lte: yearNumber.optional().describe('This year or earlier.'),
	})
	.refine(
		({ eq, gte, lte }) =>
			eq === undefined
				? gte !== undefined || lte !== undefined
				: gte === undefined && lte === undefined,
		'give eq alone, or gte, lte or both',
	)
	.refine(
		({ gte, lte }) => gte === undefined || lte === undefined || gte <= lte,
		'gte cannot be later than lte',
	)
	.describe('One year with eq, or a range with gte and lte, both included.');
const publicationType = z.enum([
	'journal_article',
	'book_chapter',
	'book',
	'patent',
	'proceedings_article',
]);
const openAccess = z
	.literal(true)
	.describe('true keeps open-access papers only. Leave it out for all papers.');

const searchFilters = z.strictObject({
	year: year.optional(),
	publication_type: publicationType.optional(),
	is_open_access: openAccess.optional(),
	journal: z
		.string()
		.regex(/^jrn_\S{1,60}$/, 'a journal ID starts with jrn_')
		.optional()
		.describe('A journal by its ID, jrn_…, from the journal of a paper.'),
	conference: z
		.string()
		.regex(/^cnf_\S{1,60}$/, 'a conference ID starts with cnf_')
		.optional()
		.describe('A conference by its ID, cnf_…, from the conference of a paper.'),
});

/** Text that says something: SciSpace refuses a blank one. */
const words = (max: number) =>
	z
		.string()
		.max(max)
		.refine((text) => text.trim() !== '', 'this cannot be blank');

const criteria = z
	.array(
		z.strictObject({
			name: words(200).describe('A short name.'),
			description: words(2000).describe(
				'What it means, so that a paper can be judged by reading it.',
			),
		}),
	)
	.max(20)
	.optional();

const parameters = z
	.strictObject({
		research_questions: z
			.array(words(2000))
			.max(20)
			.optional()
			.describe('What the work has to answer, beyond the query.'),
		criteria: z
			.strictObject({
				include: criteria.describe('A paper has to meet every one.'),
				exclude: criteria.describe('A paper that meets any of these is out.'),
				prefer: criteria.describe(
					'Papers that meet these rank higher, the first one most. None is dropped.',
				),
			})
			.optional()
			.describe(
				'Which papers count, judged by reading them. Year and open access go in the filters of a papers source.',
			),
		extraction_fields: z
			.array(
				z.strictObject({
					name: words(200).describe('The heading of the column.'),
					description: words(2000).describe(
						'What to take from each paper, with units or format.',
					),
				}),
			)
			.max(6)
			.optional()
			.describe(
				'Columns to fill for each paper. The table comes back among the files of the task.',
			),
		report_format: z
			.enum(['markdown', 'latex'])
			.optional()
			.describe(
				'For written reports. markdown is the default. latex also gives references.bib and a PDF.',
			),
		citation_style: z
			.enum(['ieee', 'apa'])
			.optional()
			.describe(
				'ieee cites as [1] and is the default, apa as (Vaswani et al., 2017).',
			),
		audience: words(500).optional().describe('Who the work is for.'),
	})
	.describe(
		'Guidance for the agent, all of it optional. It wins where the query says something else.',
	);

const filesSource = z
	.strictObject({
		type: z.literal('files'),
		paths: z
			.array(folderPath)
			.optional()
			.describe(
				'Your files or folders by path. A folder brings everything below it.',
			),
		ids: z.array(ownFileId).optional().describe('Your files by ID.'),
	})
	.refine(
		({ paths = [], ids = [] }) =>
			paths.length + ids.length >= 1 && paths.length + ids.length <= 10,
		'give 1 to 10 paths and ids in all',
	)
	.describe('Your own documents, for the agent to read.');
const papersSource = z
	.strictObject({
		type: z.literal('papers'),
		databases: z
			.array(z.enum(['scispace', 'google_scholar', 'pubmed', 'arxiv']))
			.refine(
				(names) => new Set(names).size === names.length,
				'name each database once',
			)
			.optional()
			.describe('Where to search. Left out, the agent picks.'),
		filters: z
			.strictObject({
				year: year.optional(),
				publication_type: publicationType
					.optional()
					.describe('Only the scispace database applies it.'),
				is_open_access: openAccess
					.optional()
					.describe('true only. Only the scispace database applies it.'),
			})
			.optional(),
		queries: z
			.array(words(512))
			.min(1)
			.max(20)
			.optional()
			.describe(
				'Searches to run as written, in every database. The agent then adds none of its own.',
			),
		paper_count: z
			.int()
			.min(1)
			.max(3000)
			.optional()
			.describe('About how many papers to collect. More papers cost more.'),
	})
	.describe('Paper databases, and how to search them.');

const run = {
	sources: z
		.array(z.discriminatedUnion('type', [filesSource, papersSource]))
		.min(1)
		.max(2)
		.refine(
			(list) => new Set(list.map(({ type }) => type)).size === list.length,
			'give one files source and one papers source at most',
		)
		.optional()
		.describe(
			'Where the agent looks. With a files source alone it searches no paper databases, so add a papers source for both. The web stays open. Left out, the agent decides and reads none of your files.',
		),
	metadata: z
		.record(z.string().min(1).max(64), z.string().max(512))
		.refine((pairs) => Object.keys(pairs).length <= 16, 'at most 16 pairs')
		.optional()
		.describe('Your own labels, given back by tasks.get.'),
};
const query = words(25_000).describe(
	'The question or the work, in plain words. The answer comes in the same language.',
);

export const scispaceEndpointInputSchemas = {
	'papers.search': z.strictObject({
		query: words(2000).describe(
			'What to look for, in plain words and in any language.',
		),
		entity_type: z
			.literal('paper')
			.optional()
			.describe('SciSpace only searches papers, so this can be left out.'),
		filters: searchFilters.optional(),
		page,
		page_size: pageSize.describe(
			'How many papers, 1 to 100. 20 is the default. Every search costs the same, so one large page is cheaper than several small ones.',
		),
	}),
	'tasks.create': z.strictObject({
		input: z.strictObject({ query, parameters: parameters.optional() }),
		...run,
	}),
	'tasks.followUp': z.strictObject({
		task_id: taskId,
		input: z.strictObject({
			query,
			parameters: parameters
				.optional()
				.describe(
					'Left out, the task keeps its parameters. Given, these replace all of them.',
				),
		}),
		sources: run.sources.describe(
			'More of your files, or paper databases, for this run. What was copied before is still there.',
		),
		metadata: run.metadata.describe(
			'Left out, the task keeps its labels. Given, these replace all of them.',
		),
	}),
	'tasks.get': z.strictObject({ task_id: taskId }),
	'tasks.listEvents': z.strictObject({
		task_id: taskId,
		last_event_id: z
			.int()
			.min(1)
			.optional()
			.describe(
				'The last_event_id of the call before, to go on from there. Leave it out for the start of the latest run, also after a follow-up: the numbers start again with each run.',
			),
		wait_seconds: z
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe(
				'How long to listen while the task is running, 1 to 20 seconds. 10 is the default.',
			),
	}),
	'tasks.stop': z.strictObject({ task_id: taskId }),
	'files.list': z.strictObject({
		scope_id: taskId
			.optional()
			.describe(
				'A task ID, for the files the agent made in that task. Left out, your own files.',
			),
		path: folderPath
			.optional()
			.describe('The folder. / is the top and the default.'),
		recursive: z
			.boolean()
			.optional()
			.describe(
				'true is the default and lists everything below the folder. false lists only what is directly in it.',
			),
		sort_by: z.enum(['name', 'updated_at', 'size_bytes']).optional(),
		sort_order: z.enum(['asc', 'desc']).optional(),
		page,
		page_size: pageSize.describe(
			'How many files, 1 to 100. 20 is the default.',
		),
	}),
	'files.get': z.strictObject({
		file_id: fileId.describe(
			'A file ID, file_…: one of yours, or one the agent made.',
		),
	}),
	'files.download': z.strictObject({
		file_id: fileId.describe(
			'A file ID, file_…: one of yours, or one from the artifacts of a task.',
		),
	}),
	'files.upload': z.strictObject({
		path: filePath.describe(
			'Where it goes, with the name of the file, such as /Trials/report.pdf. Folders are made as needed. SciSpace reads the type from the ending.',
		),
		file: FileInputSchema,
	}),
	'files.replace': z.strictObject({
		path: filePath.describe(
			'The path of the file to replace, as files.list shows it.',
		),
		file: FileInputSchema,
	}),
	'files.move': z.strictObject({
		file_id: ownFileId,
		new_path: filePath.describe(
			'The whole new path with the name, such as /Archive/report.pdf. It has to be free.',
		),
	}),
	'files.delete': z.strictObject({
		file_id: ownFileId,
		path: filePath.describe(
			'The path of that file now, as files.list shows it. It has to match, so that the right file goes.',
		),
	}),
} as const;

/*
 * What comes back. IDs, lists and the state of a task are required, because nothing works without them. SciSpace
 * always sends the other fields too, and may add new ones and new values: neither should cost anybody an answer.
 */

const text = z.string().nullish();
const count = z.number().nullish();

const file = z.looseObject({
	id: z.string(),
	scope_id: text.describe(
		'null for your own file, the ID of the task for one the agent made.',
	),
	path: z.string(),
	name: text,
	mime_type: text,
	size_bytes: count,
	updated_at: text,
	version: text.describe('Changes with the content.'),
});

const counted = z.looseObject({
	name: text,
	paper_count: count,
	citation_count: count,
});
const firstTen = z
	.looseObject({
		data: z.array(counted).nullish(),
		total: count.describe('How many there are in all.'),
	})
	.nullish();
const venue = z.looseObject({
	id: text,
	name: text,
	paper_count: count,
	citation_count: count,
});
const paper = z.looseObject({
	id: z.string(),
	title: text,
	abstract: text,
	tldr: text.describe('A summary in one sentence, written by SciSpace.'),
	doi: text,
	publication_type: text.describe(
		'A type from the filter of the search, or other.',
	),
	year: count,
	published_at: text,
	citation_count: count,
	is_open_access: z.boolean().nullish(),
	open_access_url: text.describe('A free copy, when one is known.'),
	fulltext_url: text.describe(
		'The PDF at its source. It can need a subscription.',
	),
	journal: venue
		.extend({
			issn: z.array(z.string()).nullish(),
			publisher: text,
			is_open_access: z.boolean().nullish(),
		})
		.nullish(),
	conference: venue.nullish(),
	authors: firstTen.describe('The first 10 authors.'),
	affiliations: firstTen.describe('The first 10 affiliations.'),
});

const usage = z
	.looseObject({
		input_tokens: count,
		output_tokens: count,
		total_tokens: count,
		cost: count.describe('In US dollars. It grows until the run has ended.'),
		unit: text,
	})
	.nullish();
const status = z
	.string()
	.min(1)
	.describe(
		'queued or running, then completed, incomplete, failed or cancelled. Only completed means the answer is whole.',
	);
const citation = z.looseObject({
	index: count,
	label: text.describe('How the text cites it, such as [1].'),
	type: text.describe('paper, web or file.'),
	paper_id: text,
	title: text,
	doi: text,
	url: text,
	file_id: text,
	path: text,
	page: count,
	text: text.describe('The words that are quoted from a file.'),
});
const taskRun = z.looseObject({
	id: z.string(),
	task_id: text,
	index: count,
	status,
	stop_reason: text.describe(
		'end_turn when it finished. time_limit, context_limit, output_limit or content_blocked when it ended early, cancelled or error otherwise. After output_limit, tasks.followUp with "continue" goes on.',
	),
	error: z.looseObject({ code: text, message: text }).nullish(),
	warnings: z
		.array(
			z.looseObject({
				code: text,
				message: text,
				// The source as it was sent, which the input schema above describes.
				source: z.record(z.string(), z.json()).nullish(),
				path: text,
				file_id: text,
			}),
		)
		.nullish()
		.describe(
			'What the run went on without, such as a file it could not read.',
		),
	created_at: text,
	completed_at: text,
	output: z
		.looseObject({
			text: text.describe('The answer, with citations.'),
			artifacts: z
				.array(file)
				.nullish()
				.describe('The files it delivered. files.download reads them.'),
			citations: z.array(citation).nullish(),
		})
		.nullish(),
	usage,
});
const task = z.looseObject({
	id: z.string(),
	status,
	created_at: text,
	updated_at: text,
	usage,
	metadata: z.record(z.string(), z.string()).nullish(),
	runs: z
		.looseObject({ data: z.array(taskRun), total: count })
		.describe('The latest 10 runs, newest first. The first has the answer.'),
});
const queued = z.looseObject({
	id: z.string().describe('The task ID, for tasks.get.'),
	index: count.describe('1 for the first run, 2 for the first follow-up.'),
	status,
	created_at: text,
});
export const scispaceEndpointOutputSchemas = {
	'papers.search': z.looseObject({
		data: z.array(paper).describe('Best match first.'),
		total: z
			.number()
			.describe('How many papers this search can page through, 100 at most.'),
	}),
	'tasks.create': queued,
	'tasks.followUp': queued,
	'tasks.get': task,
	'tasks.listEvents': z.object({
		events: z.array(
			z.object({
				id: z.number(),
				at: z.string().optional(),
				type: z.enum([
					'text',
					'tool_started',
					'tool_finished',
					'tool_failed',
					'subagent_started',
					'subagent_finished',
					'subagent_failed',
				]),
				tool: z.string().optional(),
				text: z
					.string()
					.optional()
					.describe(
						'What the agent wrote, or what the tool was asked and answered, cut at 500 characters.',
					),
			}),
		),
		last_event_id: z
			.number()
			.optional()
			.describe('Give it back to go on from here.'),
		finished: z.boolean().describe('Whether the run has ended.'),
		run: taskRun
			.optional()
			.describe('The run with its answer, once it has ended.'),
	}),
	'tasks.stop': task,
	'files.list': z.looseObject({
		data: z.array(file),
		total: z.number().describe('How many files there are on all pages.'),
		run_in_progress: z
			.boolean()
			.nullish()
			.describe('For a task: true while the agent can still change its files.'),
	}),
	'files.get': file,
	'files.download': FileOutputSchema,
	'files.upload': file,
	'files.replace': file.extend({
		replaced: z
			.boolean()
			.describe(
				'false when the old file went away in the meantime, so that this is a new one.',
			),
	}),
	'files.move': file,
	'files.delete': z.looseObject({
		id: z.string(),
		path: text,
		deleted: z.literal(true),
	}),
} as const;
