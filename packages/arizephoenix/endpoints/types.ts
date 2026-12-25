import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|^\s|\s$|[\\/%?#\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

/** Ids look like UHJvamVjdDoy. */
const gid = z
	.string()
	.regex(/^[A-Za-z0-9+]+={0,2}$/, 'Give the id as the list operations show it');
/** Phoenix saves a verdict without any of these too, and it can replace a real one. */
const verdict = z
	.strictObject({
		label: z.string().min(1).optional().describe('The verdict in a word'),
		score: z.number().optional().describe('The verdict as a number'),
		explanation: z.string().min(1).optional().describe('Why'),
	})
	.refine(
		(value) => Object.values(value).some((part) => part !== undefined),
		'Give at least one of label, score and explanation',
	);
/** Names of prompts, tags and evaluators. */
const slug = z
	.string()
	.regex(
		/^[a-z0-9]([_a-z0-9-]*[a-z0-9])?$/,
		'Use lowercase letters, digits, - and _, with a letter or digit at both ends',
	);

export const arizephoenixEndpointInputSchemas = {
	'annotationConfigs.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'annotationConfigs.create': z
		.strictObject({
			name: z.string().min(1).describe('Name that verdicts use'),
			type: z
				.enum(['CATEGORICAL', 'CONTINUOUS', 'FREEFORM'])
				.describe(
					'CATEGORICAL: one of your labels, CONTINUOUS: a score, FREEFORM: free text',
				),
			description: z.string().optional().describe('What it is for'),
			optimization_direction: z
				.enum(['MAXIMIZE', 'MINIMIZE', 'NONE'])
				.describe(
					'MAXIMIZE: higher is better, MINIMIZE: lower is better, NONE: neither',
				),
			values: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('Label'),
						score: z.number().optional().describe('Its score'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Only for CATEGORICAL: labels to choose from, each with a score if you like',
				),
			lower_bound: z.number().optional().describe('Lowest score'),
			upper_bound: z.number().optional().describe('Highest score'),
		})
		.refine(
			(value) =>
				(value.type === 'CATEGORICAL') === (value.values !== undefined),
			'Give values for CATEGORICAL, and only there',
		)
		.refine(
			(value) =>
				value.type !== 'CATEGORICAL' ||
				(value.lower_bound === undefined && value.upper_bound === undefined),
			'CATEGORICAL takes no lower_bound and upper_bound',
		),
	'annotationConfigs.get': z.strictObject({
		config: segment.describe(
			'Kind of verdict, by id or name. Use the id when there is a / in the name',
		),
	}),
	'annotationConfigs.update': z
		.strictObject({
			config: segment.describe(
				'Kind of verdict, by id or name. Use the id when there is a / in the name',
			),
			name: z.string().min(1).optional().describe('New name'),
			description: z.string().optional().describe('What it is for'),
			optimization_direction: z
				.enum(['MAXIMIZE', 'MINIMIZE', 'NONE'])
				.optional()
				.describe(
					'MAXIMIZE: higher is better, MINIMIZE: lower is better, NONE: neither',
				),
			values: z
				.array(
					z.strictObject({
						label: z.string().min(1).describe('Label'),
						score: z.number().optional().describe('Its score'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Only for CATEGORICAL: the new list of labels, in place of the old one',
				),
			lower_bound: z.number().optional().describe('Lowest score'),
			upper_bound: z.number().optional().describe('Highest score'),
		})
		.refine(
			({ config: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'annotationConfigs.delete': z.strictObject({
		config: segment.describe(
			'Kind of verdict, by id from annotationConfigs.list',
		),
	}),
	'annotationConfigs.listOfProject': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'annotationConfigs.addToProject': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		config: segment.describe(
			'Kind of verdict, by id or name. Use the id when there is a / in the name',
		),
	}),
	'annotationConfigs.removeFromProject': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		config: segment.describe(
			'Kind of verdict, by id or name. Use the id when there is a / in the name',
		),
	}),
	'annotations.listOfSpans': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			span_ids: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Spans, by span_id'),
			identifier: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			include_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only verdicts with these names'),
			exclude_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Leaves out verdicts with these names. note leaves out the notes',
				),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('next_cursor of the page before'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe(
					'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
				),
		})
		.refine(
			(value) => value.span_ids || value.identifier,
			'Give span_ids or identifier',
		),
	'annotations.deleteOfSpans': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			name: z.string().min(1).describe('Name of the verdicts'),
			identifier: z
				.string()
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			annotator_kind: z
				.enum(['HUMAN', 'LLM', 'CODE', 'AGENT', 'DECISION'])
				.optional()
				.describe(
					'Only verdicts by people, models, programs, agents or saved decisions',
				),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved at this time or later'),
			end_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved before this time'),
		})
		.refine(
			(value) => value.start_time >= '2000',
			'Give the real start of the range',
		)
		.refine(
			(value) => Date.parse(value.start_time) < Date.parse(value.end_time),
			'start_time has to be before end_time',
		),
	'annotations.listOfTraces': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			trace_ids: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Traces, by trace_id'),
			identifier: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			include_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only verdicts with these names'),
			exclude_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Leaves out verdicts with these names. note leaves out the notes',
				),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('next_cursor of the page before'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe(
					'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
				),
		})
		.refine(
			(value) => value.trace_ids || value.identifier,
			'Give trace_ids or identifier',
		),
	'annotations.deleteOfTraces': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			name: z.string().min(1).describe('Name of the verdicts'),
			identifier: z
				.string()
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			annotator_kind: z
				.enum(['HUMAN', 'LLM', 'CODE', 'AGENT', 'DECISION'])
				.optional()
				.describe(
					'Only verdicts by people, models, programs, agents or saved decisions',
				),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved at this time or later'),
			end_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved before this time'),
		})
		.refine(
			(value) => value.start_time >= '2000',
			'Give the real start of the range',
		)
		.refine(
			(value) => Date.parse(value.start_time) < Date.parse(value.end_time),
			'start_time has to be before end_time',
		),
	'annotations.listOfSessions': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			session_ids: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Chats, by session_id'),
			identifier: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			include_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe('Only verdicts with these names'),
			exclude_annotation_names: z
				.array(z.string().min(1))
				.min(1)
				.optional()
				.describe(
					'Leaves out verdicts with these names. note leaves out the notes',
				),
			cursor: z
				.string()
				.min(1)
				.optional()
				.describe('next_cursor of the page before'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(10000)
				.optional()
				.describe(
					'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
				),
		})
		.refine(
			(value) => value.session_ids || value.identifier,
			'Give session_ids or identifier',
		),
	'annotations.deleteOfSessions': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			name: z.string().min(1).describe('Name of the verdicts'),
			identifier: z
				.string()
				.min(1)
				.optional()
				.describe('Only those with your own mark'),
			annotator_kind: z
				.enum(['HUMAN', 'LLM', 'CODE', 'AGENT', 'DECISION'])
				.optional()
				.describe(
					'Only verdicts by people, models, programs, agents or saved decisions',
				),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved at this time or later'),
			end_time: z.iso
				.datetime({ offset: true })
				.describe('Only those saved before this time'),
		})
		.refine(
			(value) => value.start_time >= '2000',
			'Give the real start of the range',
		)
		.refine(
			(value) => Date.parse(value.start_time) < Date.parse(value.end_time),
			'start_time has to be before end_time',
		),
	'datasetLabels.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'datasetLabels.create': z.strictObject({
		name: z.string().min(1).describe('Name that no label has yet'),
		color: z
			.string()
			.regex(/^#[0-9a-f]{6}$/, 'Write the color like #ff0000')
			.describe('Color, such as #ff0000'),
		description: z.string().min(1).optional().describe('What it means'),
	}),
	'datasetLabels.update': z
		.strictObject({
			label_id: segment.describe('Label, from datasetLabels.list'),
			name: z.string().min(1).optional().describe('New name'),
			color: z
				.string()
				.regex(/^#[0-9a-f]{6}$/, 'Write the color like #ff0000')
				.optional()
				.describe('New color, such as #ff0000'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
		})
		.refine(
			({ label_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'datasetLabels.delete': z.strictObject({
		label_id: segment.describe('Label, from datasetLabels.list'),
	}),
	'datasetLabels.listOfDataset': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasetLabels.addToDataset': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		label_id: segment.describe('Label, from datasetLabels.list'),
	}),
	'datasetLabels.removeFromDataset': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		label_id: segment.describe('Label, from datasetLabels.list'),
	}),
	'datasets.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only the dataset with this name'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'datasets.get': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasets.delete': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
	}),
	'datasets.listVersions': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'datasets.create': z.strictObject({
		name: z.string().min(1).describe('Name that no dataset has yet'),
		description: z.string().min(1).optional().describe('What it is for'),
		examples: z
			.array(
				z.strictObject({
					input: z
						.record(z.string(), open)
						.describe('What goes in, by your own names'),
					output: z
						.record(z.string(), open)
						.optional()
						.describe('The good answer, by your own names'),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it'),
					splits: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Splits it belongs to, by name. New ones are made'),
					span_id: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Span it comes from, by span_id. An unknown one is left out without a word',
						),
				}),
			)
			.min(1)
			.max(1000)
			.describe('Its examples, up to 1000. datasets.addExamples adds more'),
	}),
	'datasets.addExamples': z.strictObject({
		dataset_id: gid.describe('Dataset, from datasets.list'),
		examples: z
			.array(
				z.strictObject({
					input: z
						.record(z.string(), open)
						.describe('What goes in, by your own names'),
					output: z
						.record(z.string(), open)
						.optional()
						.describe('The good answer, by your own names'),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it'),
					span_id: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Span it comes from, by span_id. An unknown one is left out without a word',
						),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'Examples to add, up to 1000. One that is in the dataset already is skipped and stays in its splits. Put new ones in a split with datasetSplits.update',
			),
	}),
	'datasets.listExamples': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		version_id: gid
			.optional()
			.describe(
				'Version of the dataset, from datasets.listVersions. Left out, the newest',
			),
		split: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only examples of these splits, by name'),
	}),
	'datasets.deleteExamples': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		example_ids: z
			.array(z.string().min(1))
			.min(1)
			.max(100)
			.describe(
				'Up to 100 examples, by id or node_id from datasets.listExamples',
			),
	}),
	'datasetSplits.list': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'datasetSplits.create': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		name: z
			.string()
			.min(1)
			.describe('Name that no split of any dataset has yet'),
		description: z.string().min(1).optional().describe('What it is for'),
		color: z
			.string()
			.regex(/^#[0-9a-f]{6}$/, 'Write the color like #ff0000')
			.optional()
			.describe('Color, such as #ff0000'),
		metadata: z
			.record(z.string(), open)
			.optional()
			.describe('More facts about it, by your own names'),
		example_ids: z
			.array(z.string().min(1))
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Examples to put in, by id or node_id from datasets.listExamples',
			),
	}),
	'datasetSplits.update': z
		.strictObject({
			dataset_id: segment.describe('Dataset, from datasets.list'),
			split_id: segment.describe('Split, from datasetSplits.list'),
			name: z.string().min(1).optional().describe('New name'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
			color: z
				.string()
				.regex(/^#[0-9a-f]{6}$/, 'Write the color like #ff0000')
				.optional()
				.describe('New color, such as #ff0000'),
			metadata: z
				.record(z.string(), open)
				.optional()
				.describe('New facts, in place of all old ones'),
			add_example_ids: z
				.array(z.string().min(1))
				.min(1)
				.max(1000)
				.optional()
				.describe(
					'Examples to put in, by id or node_id from datasets.listExamples',
				),
			remove_example_ids: z
				.array(z.string().min(1))
				.min(1)
				.max(1000)
				.optional()
				.describe('Examples to take out. They stay in the dataset'),
		})
		.refine(
			({ dataset_id: _d, split_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'datasetSplits.delete': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		split_id: segment.describe('Split, from datasetSplits.list'),
	}),
	'datasets.exportCsv': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		version_id: gid
			.optional()
			.describe(
				'Version of the dataset, from datasets.listVersions. Left out, the newest',
			),
	}),
	'datasets.exportJsonl': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		version_id: gid
			.optional()
			.describe(
				'Version of the dataset, from datasets.listVersions. Left out, the newest',
			),
	}),
	'datasets.exportFineTuning': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		version_id: gid
			.optional()
			.describe(
				'Version of the dataset, from datasets.listVersions. Left out, the newest',
			),
	}),
	'evaluators.list': z.strictObject({
		type: z
			.enum(['llm', 'code', 'builtin', 'decision'])
			.optional()
			.describe('Only evaluators of this kind'),
		name: z
			.string()
			.min(1)
			.optional()
			.describe('Only evaluators with this name'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'evaluators.createLlm': z.strictObject({
		name: slug.describe('Name that no evaluator has yet'),
		description: z.string().min(1).optional().describe('What it judges'),
		prompt_version_id: gid.describe(
			'Version of the prompt that judges, from prompts.listVersions. It needs a tool for each verdict, see tools in prompts.create',
		),
		outputs: z
			.array(
				z.strictObject({
					name: z.string().min(1).describe('Name of the verdict'),
					optimization_direction: z
						.enum(['MAXIMIZE', 'MINIMIZE', 'NONE'])
						.describe(
							'MAXIMIZE: higher is better, MINIMIZE: lower is better, NONE: neither',
						),
					values: z
						.array(
							z.strictObject({
								label: z.string().min(1),
								score: z.number().optional(),
							}),
						)
						.min(1)
						.describe('Labels the model chooses from'),
				}),
			)
			.min(1)
			.describe('The verdicts it gives'),
	}),
	'evaluators.get': z.strictObject({
		evaluator_id: segment.describe('Evaluator, from evaluators.list'),
	}),
	'evaluators.updateLlm': z
		.strictObject({
			evaluator_id: segment.describe('Evaluator, from evaluators.list'),
			name: slug.optional().describe('New name'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
			prompt_version_id: gid
				.optional()
				.describe('Other version of the prompt, from prompts.listVersions'),
			outputs: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('Name of the verdict'),
						optimization_direction: z
							.enum(['MAXIMIZE', 'MINIMIZE', 'NONE'])
							.describe(
								'MAXIMIZE: higher is better, MINIMIZE: lower is better, NONE: neither',
							),
						values: z
							.array(
								z.strictObject({
									label: z.string().min(1),
									score: z.number().optional(),
								}),
							)
							.min(1)
							.describe('Labels the model chooses from'),
					}),
				)
				.min(1)
				.optional()
				.describe('New verdicts, in place of all old ones'),
		})
		.refine(
			({ evaluator_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'evaluators.delete': z.strictObject({
		evaluator_id: segment.describe('Evaluator, from evaluators.list'),
	}),
	'evaluators.listVersions': z.strictObject({
		evaluator_id: segment.describe(
			'Evaluator of type code, from evaluators.list',
		),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'projectEvaluators.list': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'projectEvaluators.create': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			name: slug.describe('Name that no other evaluator of the project has'),
			evaluator_id: gid.describe(
				'Evaluator, from evaluators.list. Those of type builtin only work on datasets',
			),
			evaluation_target: z
				.enum(['SPAN', 'TRACE', 'SESSION'])
				.describe('What it judges: single spans, whole traces or whole chats'),
			sampling_rate: z
				.number()
				.min(0)
				.max(1)
				.describe(
					'Share of new traces, spans or chats to judge, from 0 to 1. Each one is a model call',
				),
			filter_condition: z
				.string()
				.optional()
				.describe(
					"Only those that fit, such as span_kind == 'LLM'. Empty means all",
				),
			enabled: z.boolean().describe('true starts judging right away'),
			input_mapping: z
				.strictObject({
					path_mapping: z
						.record(z.string(), id)
						.optional()
						.describe('Input of the evaluator, then where its value is'),
					literal_mapping: z
						.record(z.string(), open)
						.optional()
						.describe('Input of the evaluator, then a fixed value'),
				})
				.optional()
				.describe(
					'What the evaluator gets. input_schema in evaluators.get shows what it takes',
				),
			evaluation_delay_seconds: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.optional()
				.describe(
					'Only for TRACE and SESSION: quiet time to wait before it judges',
				),
			tracing_enabled: z
				.boolean()
				.optional()
				.describe(
					'Left out, Phoenix also saves each judgement, with the texts it judged, as a trace in a project of its own. false saves none',
				),
		})
		.refine(
			(value) =>
				value.evaluation_target !== 'SPAN' ||
				value.evaluation_delay_seconds === undefined,
			'evaluation_delay_seconds is only for TRACE and SESSION',
		),
	'projectEvaluators.get': z.strictObject({
		project_evaluator_id: segment.describe(
			'Evaluator of the project, from projectEvaluators.list',
		),
	}),
	'projectEvaluators.update': z
		.strictObject({
			project_evaluator_id: segment.describe(
				'Evaluator of the project, from projectEvaluators.list',
			),
			name: slug.optional().describe('New name'),
			sampling_rate: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe(
					'Share of new traces, spans or chats to judge, from 0 to 1. Each one is a model call',
				),
			filter_condition: z
				.string()
				.optional()
				.describe(
					"Only those that fit, such as span_kind == 'LLM'. Empty means all",
				),
			enabled: z.boolean().optional().describe('true turns it on, false off'),
			input_mapping: z
				.strictObject({
					path_mapping: z
						.record(z.string(), id)
						.optional()
						.describe('Input of the evaluator, then where its value is'),
					literal_mapping: z
						.record(z.string(), open)
						.optional()
						.describe('Input of the evaluator, then a fixed value'),
				})
				.optional()
				.describe('New mapping, in place of the old one'),
			evaluation_delay_seconds: z
				.number()
				.int()
				.min(0)
				.max(86400)
				.optional()
				.describe(
					'Only for TRACE and SESSION: quiet time to wait before it judges',
				),
			tracing_enabled: z
				.boolean()
				.optional()
				.describe(
					'true also saves each judgement, with the texts it judged, as a trace in a project of its own. false saves none. Left out, it stays as it is',
				),
		})
		.refine(
			({ project_evaluator_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'projectEvaluators.delete': z.strictObject({
		project_evaluator_id: segment.describe(
			'Evaluator of the project, from projectEvaluators.list',
		),
	}),
	'datasetEvaluators.list': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'datasetEvaluators.create': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		name: slug.describe('Name that no other evaluator of the dataset has'),
		evaluator_id: gid.describe('Evaluator, from evaluators.list'),
		input_mapping: z
			.strictObject({
				path_mapping: z
					.record(z.string(), id)
					.optional()
					.describe('Input of the evaluator, then where its value is'),
				literal_mapping: z
					.record(z.string(), open)
					.optional()
					.describe('Input of the evaluator, then a fixed value'),
			})
			.describe(
				'What the evaluator gets. input_schema in evaluators.get shows what it takes',
			),
		description: z.string().min(1).optional().describe('What it judges here'),
	}),
	'datasetEvaluators.get': z.strictObject({
		dataset_evaluator_id: segment.describe(
			'Evaluator of the dataset, from datasetEvaluators.list',
		),
	}),
	'datasetEvaluators.update': z
		.strictObject({
			dataset_evaluator_id: segment.describe(
				'Evaluator of the dataset, from datasetEvaluators.list',
			),
			name: slug.optional().describe('New name'),
			input_mapping: z
				.strictObject({
					path_mapping: z
						.record(z.string(), id)
						.optional()
						.describe('Input of the evaluator, then where its value is'),
					literal_mapping: z
						.record(z.string(), open)
						.optional()
						.describe('Input of the evaluator, then a fixed value'),
				})
				.optional()
				.describe('New mapping, in place of the old one'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
		})
		.refine(
			({ dataset_evaluator_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'datasetEvaluators.delete': z.strictObject({
		dataset_evaluator_id: segment.describe(
			'Evaluator of the dataset, from datasetEvaluators.list',
		),
	}),
	'experiments.list': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'experiments.create': z.strictObject({
		dataset_id: segment.describe('Dataset, from datasets.list'),
		name: z.string().min(1).optional().describe('Name'),
		description: z.string().min(1).optional().describe('What you try out'),
		metadata: z
			.record(z.string(), open)
			.optional()
			.describe('More facts about it, by your own names'),
		version_id: gid
			.optional()
			.describe(
				'Version of the dataset, from datasets.listVersions. Left out, the newest',
			),
		splits: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only the examples of these splits, by name'),
		repetitions: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe('How often each example runs. Left out, once'),
	}),
	'experiments.get': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
	}),
	'experiments.update': z
		.strictObject({
			experiment_id: segment.describe('Experiment, from experiments.list'),
			name: z.string().min(1).optional().describe('New name'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
			metadata: z
				.record(z.string(), open)
				.optional()
				.describe('New facts, in place of all old ones'),
		})
		.refine(
			({ experiment_id: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'experiments.delete': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		delete_project: z
			.boolean()
			.optional()
			.describe('true also deletes the project with the traces of its runs'),
	}),
	'experimentRuns.listMissing': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'experiments.getResults': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
	}),
	'experiments.exportCsv': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
	}),
	'experiments.listTags': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
	}),
	'experiments.setTag': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		name: slug.describe(
			'Tag. When another experiment of the dataset has it, it moves here. baseline is the one that Phoenix compares all others with',
		),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('What it means. Left out, a description it had is cleared'),
	}),
	'experiments.removeTag': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		tag: segment.describe('Tag, by name'),
	}),
	'experimentRuns.list': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'experimentRuns.create': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		example_id: gid.describe(
			'Example that was run, by node_id from datasets.listExamples',
		),
		repetition_number: z
			.number()
			.int()
			.min(1)
			.describe('Which repetition this was, from 1'),
		output: open.describe(
			'What came out: a text, a number, an object or a list. null when it failed',
		),
		start_time: z.iso.datetime({ offset: true }).describe('When it began'),
		end_time: z.iso.datetime({ offset: true }).describe('When it ended'),
		error: z
			.string()
			.min(1)
			.optional()
			.describe('Why it failed. Left out, it worked'),
		trace_id: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Its trace, by trace_id. It is deleted when the example is deleted',
			),
	}),
	'experimentRuns.listUnjudged': z.strictObject({
		experiment_id: segment.describe('Experiment, from experiments.list'),
		evaluation_name: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Names of the verdicts to look for'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'experimentRuns.evaluate': z
		.strictObject({
			run_id: gid.describe('Run, from experimentRuns.list'),
			name: z.string().min(1).describe('What is judged'),
			annotator_kind: z
				.enum(['AGENT', 'HUMAN', 'LLM', 'CODE'])
				.describe(
					'Who judged: AGENT an AI agent, such as you, HUMAN a person, LLM a model as a judge, CODE a program',
				),
			result: verdict
				.optional()
				.describe(
					'The verdict. Give at least one of label, score and explanation',
				),
			error: z
				.string()
				.min(1)
				.optional()
				.describe('Why it could not be judged. Give result or error'),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('When judging began'),
			end_time: z.iso.datetime({ offset: true }).describe('When it ended'),
			metadata: z
				.record(z.string(), open)
				.optional()
				.describe('More facts about it, by your own names'),
			trace_id: z
				.string()
				.min(1)
				.optional()
				.describe('Trace of the judging, by trace_id'),
		})
		.refine(
			(value) => (value.result === undefined) !== (value.error === undefined),
			'Give result or error, not both',
		),
	'traces.list': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		start_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began at this time or later'),
		end_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began before this time'),
		sort: z
			.enum(['start_time', 'latency_ms'])
			.optional()
			.describe('What to sort by. Left out, the time'),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		include_spans: z
			.boolean()
			.optional()
			.describe(
				'true adds the spans of each trace, without their texts. Much bigger',
			),
		session_identifier: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only traces of these chats, by session_id'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those that fit, as in the filter bar of Phoenix, such as latency_ms >= 2000 or error_count > 0',
			),
	}),
	'traces.deleteRange': z
		.strictObject({
			project: segment.describe(
				'Project, by id or name. Use the id when there is a / in the name',
			),
			start_time: z.iso
				.datetime({ offset: true })
				.describe('Only those that began at this time or later'),
			end_time: z.iso
				.datetime({ offset: true })
				.describe('Only those that began before this time'),
		})
		.refine(
			(value) => value.start_time >= '2000',
			'Give the real start of the range',
		)
		.refine(
			(value) => Date.parse(value.start_time) < Date.parse(value.end_time),
			'start_time has to be before end_time',
		),
	'annotations.addToTraces': z.strictObject({
		annotations: z
			.array(
				z.strictObject({
					trace_id: z
						.string()
						.min(1)
						.describe('Trace, by trace_id from traces.list'),
					name: z
						.string()
						.min(1)
						.describe('What is judged. note is taken by the notes'),
					annotator_kind: z
						.enum(['AGENT', 'HUMAN', 'LLM', 'CODE'])
						.describe(
							'Who judged: AGENT an AI agent, such as you, HUMAN a person, LLM a model as a judge, CODE a program',
						),
					result: verdict.describe(
						'The verdict. Give at least one of label, score and explanation',
					),
					identifier: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Your own mark, to keep several verdicts with the same name apart',
						),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it, by your own names'),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'Verdicts to save, up to 1000. When one id is unknown, nothing is saved',
			),
	}),
	'notes.addToTrace': z.strictObject({
		trace_id: z.string().min(1).describe('Trace, by trace_id from traces.list'),
		note: z.string().min(1).describe('What to write'),
		identifier: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own mark. A note with the same mark is replaced. Left out, a new note is added',
			),
	}),
	'traces.transfer': z.strictObject({
		trace_ids: z
			.array(z.string().min(1))
			.min(1)
			.max(1000)
			.describe('Traces, all from the same project'),
		to_project: z
			.string()
			.min(1)
			.describe('Project to move them to, by id or name'),
	}),
	'traces.delete': z.strictObject({
		trace_id: segment.describe('Trace, by trace_id or id from traces.list'),
	}),
	'spans.list': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
		sort: z
			.enum([
				'id',
				'start_time',
				'end_time',
				'latency_ms',
				'name',
				'cumulative_llm_token_count_total',
				'status_code',
			])
			.optional()
			.describe('What to sort by. Left out, the order they came in'),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, desc'),
		start_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began at this time or later'),
		end_time: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Only those that began before this time'),
		trace_id: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only spans of these traces, by trace_id'),
		span_id: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these spans, by span_id'),
		name: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only spans with these names'),
		span_kind: z
			.array(
				z.enum([
					'LLM',
					'CHAIN',
					'TOOL',
					'RETRIEVER',
					'EMBEDDING',
					'AGENT',
					'RERANKER',
					'GUARDRAIL',
					'EVALUATOR',
					'DECISION',
					'UNKNOWN',
				]),
			)
			.min(1)
			.optional()
			.describe('Only spans of these kinds'),
		status_code: z
			.array(z.enum(['OK', 'ERROR', 'UNSET']))
			.min(1)
			.optional()
			.describe('Only spans that ended this way'),
		attribute: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Only spans with these recorded values, each as key:value, such as user.id:sam',
			),
	}),
	'annotations.addToSpans': z.strictObject({
		annotations: z
			.array(
				z.strictObject({
					span_id: z
						.string()
						.min(1)
						.describe('Span, from spans.list: span_id in its context'),
					name: z
						.string()
						.min(1)
						.describe('What is judged. note is taken by the notes'),
					annotator_kind: z
						.enum(['AGENT', 'HUMAN', 'LLM', 'CODE'])
						.describe(
							'Who judged: AGENT an AI agent, such as you, HUMAN a person, LLM a model as a judge, CODE a program',
						),
					result: verdict.describe(
						'The verdict. Give at least one of label, score and explanation',
					),
					identifier: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Your own mark, to keep several verdicts with the same name apart',
						),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it, by your own names'),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'Verdicts to save, up to 1000. When one id is unknown, nothing is saved',
			),
	}),
	'notes.addToSpan': z.strictObject({
		span_id: z
			.string()
			.min(1)
			.describe('Span, from spans.list: span_id in its context'),
		note: z.string().min(1).describe('What to write'),
		identifier: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own mark. A note with the same mark is replaced. Left out, a new note is added',
			),
	}),
	'spans.get': z.strictObject({
		span_id: segment.describe('Span, by span_id or id from spans.list'),
	}),
	'spans.delete': z.strictObject({
		span_id: segment.describe('Span, by span_id or id from spans.list'),
	}),
	'prompts.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'prompts.create': z
		.strictObject({
			name: slug.describe('Name that no prompt has yet'),
			description: z.string().min(1).optional().describe('What it is for'),
			metadata: z
				.record(z.string(), open)
				.optional()
				.describe('More facts about it, by your own names'),
			model_provider: z
				.enum([
					'OPENAI',
					'AZURE_OPENAI',
					'ANTHROPIC',
					'GOOGLE',
					'DEEPSEEK',
					'XAI',
					'OLLAMA',
					'AWS',
					'CEREBRAS',
					'FIREWORKS',
					'GROQ',
					'MOONSHOT',
					'MINIMAX',
					'PERPLEXITY',
					'TOGETHER',
					'ZAI',
					'META',
				])
				.describe('Who runs the model'),
			model_name: z.string().min(1).describe('Model, as the provider names it'),
			messages: z
				.array(
					z.strictObject({
						role: z
							.enum(['system', 'user', 'assistant'])
							.describe('Who speaks'),
						content: z.string().min(1).describe('What is said, with variables'),
					}),
				)
				.min(1)
				.describe('What the model gets. One message of the user is enough'),
			template_format: z
				.enum(['MUSTACHE', 'F_STRING', 'NONE'])
				.describe(
					'How variables are written. MUSTACHE: {{question}}, F_STRING: {question}, NONE: there are none',
				),
			settings: z
				.strictObject({
					temperature: z
						.number()
						.min(0)
						.max(2)
						.optional()
						.describe('0 for steady answers, higher for varied ones'),
					top_p: z
						.number()
						.min(0)
						.max(1)
						.optional()
						.describe('Share of likely words to choose from'),
					top_k: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Only GOOGLE models'),
					max_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer in tokens. ANTHROPIC needs it'),
					max_completion_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer with the thinking, for OPENAI'),
					max_output_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer, for GOOGLE'),
					seed: z
						.number()
						.int()
						.optional()
						.describe('Same number, similar answer'),
					frequency_penalty: z
						.number()
						.min(-2)
						.max(2)
						.optional()
						.describe('Against repeated words'),
					presence_penalty: z
						.number()
						.min(-2)
						.max(2)
						.optional()
						.describe('For new subjects'),
					stop: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Texts to stop at'),
					stop_sequences: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Texts to stop at, for ANTHROPIC, GOOGLE and AWS'),
					reasoning_effort: z
						.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'])
						.optional()
						.describe('How long the model thinks'),
				})
				.optional()
				.describe(
					'Settings of the model. Which ones it takes depends on the provider, and Phoenix refuses the others',
				),
			tools: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('Name of the tool'),
						description: z.string().min(1).optional().describe('What it does'),
						parameters: z
							.record(z.string(), open)
							.optional()
							.describe('What it takes, as JSON Schema'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Tools the model may call. A prompt for an evaluator needs one for each verdict: it has the name of the verdict and a label parameter that lists the labels',
				),
			tool_choice: z
				.enum(['one_or_more', 'zero_or_more', 'none'])
				.optional()
				.describe(
					'one_or_more: the model has to call a tool, zero_or_more: it may, none: it may not. Left out, the provider decides',
				),
			response_schema: z
				.strictObject({
					name: z.string().min(1).describe('Name of the form'),
					schema: z
						.record(z.string(), open)
						.describe('The form, as JSON Schema'),
				})
				.optional()
				.describe('Form that the answer has to have'),
			version_description: z
				.string()
				.min(1)
				.optional()
				.describe('What is different in this version'),
			custom_provider_id: gid
				.optional()
				.describe('Own provider, from modelProviders.listCustom'),
		})
		.refine(
			(value) => value.tool_choice === undefined || value.tools,
			'Give tool_choice only with tools',
		),
	'prompts.listVersions': z.strictObject({
		prompt: segment.describe('Prompt, by name or id'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'prompts.createVersion': z
		.strictObject({
			prompt: segment.describe('Prompt, by name or id'),
			model_provider: z
				.enum([
					'OPENAI',
					'AZURE_OPENAI',
					'ANTHROPIC',
					'GOOGLE',
					'DEEPSEEK',
					'XAI',
					'OLLAMA',
					'AWS',
					'CEREBRAS',
					'FIREWORKS',
					'GROQ',
					'MOONSHOT',
					'MINIMAX',
					'PERPLEXITY',
					'TOGETHER',
					'ZAI',
					'META',
				])
				.describe('Who runs the model'),
			model_name: z.string().min(1).describe('Model, as the provider names it'),
			messages: z
				.array(
					z.strictObject({
						role: z
							.enum(['system', 'user', 'assistant'])
							.describe('Who speaks'),
						content: z.string().min(1).describe('What is said, with variables'),
					}),
				)
				.min(1)
				.describe('What the model gets. One message of the user is enough'),
			template_format: z
				.enum(['MUSTACHE', 'F_STRING', 'NONE'])
				.describe(
					'How variables are written. MUSTACHE: {{question}}, F_STRING: {question}, NONE: there are none',
				),
			settings: z
				.strictObject({
					temperature: z
						.number()
						.min(0)
						.max(2)
						.optional()
						.describe('0 for steady answers, higher for varied ones'),
					top_p: z
						.number()
						.min(0)
						.max(1)
						.optional()
						.describe('Share of likely words to choose from'),
					top_k: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Only GOOGLE models'),
					max_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer in tokens. ANTHROPIC needs it'),
					max_completion_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer with the thinking, for OPENAI'),
					max_output_tokens: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe('Longest answer, for GOOGLE'),
					seed: z
						.number()
						.int()
						.optional()
						.describe('Same number, similar answer'),
					frequency_penalty: z
						.number()
						.min(-2)
						.max(2)
						.optional()
						.describe('Against repeated words'),
					presence_penalty: z
						.number()
						.min(-2)
						.max(2)
						.optional()
						.describe('For new subjects'),
					stop: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Texts to stop at'),
					stop_sequences: z
						.array(z.string().min(1))
						.min(1)
						.optional()
						.describe('Texts to stop at, for ANTHROPIC, GOOGLE and AWS'),
					reasoning_effort: z
						.enum(['none', 'minimal', 'low', 'medium', 'high', 'xhigh'])
						.optional()
						.describe('How long the model thinks'),
				})
				.optional()
				.describe(
					'Settings of the model. Which ones it takes depends on the provider, and Phoenix refuses the others',
				),
			tools: z
				.array(
					z.strictObject({
						name: z.string().min(1).describe('Name of the tool'),
						description: z.string().min(1).optional().describe('What it does'),
						parameters: z
							.record(z.string(), open)
							.optional()
							.describe('What it takes, as JSON Schema'),
					}),
				)
				.min(1)
				.optional()
				.describe(
					'Tools the model may call. A prompt for an evaluator needs one for each verdict: it has the name of the verdict and a label parameter that lists the labels',
				),
			tool_choice: z
				.enum(['one_or_more', 'zero_or_more', 'none'])
				.optional()
				.describe(
					'one_or_more: the model has to call a tool, zero_or_more: it may, none: it may not. Left out, the provider decides',
				),
			response_schema: z
				.strictObject({
					name: z.string().min(1).describe('Name of the form'),
					schema: z
						.record(z.string(), open)
						.describe('The form, as JSON Schema'),
				})
				.optional()
				.describe('Form that the answer has to have'),
			version_description: z
				.string()
				.min(1)
				.optional()
				.describe('What is different in this version'),
			custom_provider_id: gid
				.optional()
				.describe('Own provider, from modelProviders.listCustom'),
		})
		.refine(
			(value) => value.tool_choice === undefined || value.tools,
			'Give tool_choice only with tools',
		),
	'prompts.getVersion': z.strictObject({
		version_id: segment.describe('Version, from prompts.listVersions'),
	}),
	'prompts.getByTag': z.strictObject({
		prompt: segment.describe('Prompt, by name or id'),
		tag: segment.describe('Tag, by name'),
	}),
	'prompts.getLatest': z.strictObject({
		prompt: segment.describe('Prompt, by name or id'),
	}),
	'prompts.listTags': z.strictObject({
		version_id: segment.describe('Version, from prompts.listVersions'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'prompts.setTag': z.strictObject({
		version_id: segment.describe('Version, from prompts.listVersions'),
		name: slug.describe(
			'Tag, such as production. When another version of the prompt has it, it moves here',
		),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('What it means. Left out, a description it had is cleared'),
		change_evaluator: z
			.boolean()
			.optional()
			.describe(
				'true also takes a tag that Phoenix made for an evaluator, with a name that ends in -evaluator- and 8 letters or digits. What this evaluator asks changes at once',
			),
	}),
	'prompts.removeTag': z.strictObject({
		version_id: segment.describe('Version, from prompts.listVersions'),
		tag: segment.describe('Tag, by name'),
		change_evaluator: z
			.boolean()
			.optional()
			.describe(
				'true also takes off a tag that Phoenix made for an evaluator, with a name that ends in -evaluator- and 8 letters or digits. The evaluator then follows the newest version of the prompt',
			),
	}),
	'prompts.clone': z.strictObject({
		prompt: segment.describe('Prompt, by name or id'),
		name: slug.describe('Name of the copy, which no prompt has yet'),
		description: z
			.string()
			.min(1)
			.optional()
			.describe('Description of the copy. Left out, the one of the original'),
		metadata: z
			.record(z.string(), open)
			.optional()
			.describe('Facts of the copy. Left out, those of the original'),
	}),
	'prompts.update': z
		.strictObject({
			prompt: segment.describe('Prompt, by name or id'),
			description: z
				.string()
				.optional()
				.describe('New description. An empty text clears it'),
			metadata: z
				.record(z.string(), open)
				.optional()
				.describe('New facts, in place of all old ones'),
		})
		.refine(
			({ prompt: _, ...rest }) =>
				Object.values(rest).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'prompts.delete': z.strictObject({
		prompt: segment.describe('Prompt, by name or id'),
	}),
	'projects.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
		include_experiment_projects: z
			.boolean()
			.optional()
			.describe(
				'true also shows the projects that Phoenix made for experiments',
			),
		name_contains: z
			.string()
			.min(1)
			.optional()
			.describe('Only projects with this text in the name'),
	}),
	'projects.create': z.strictObject({
		name: z
			.string()
			.regex(/^[^\/?#]+$/, 'Leave out / ? and #')
			.describe('Name, without / ? and #'),
		description: z.string().min(1).optional().describe('What is in it'),
	}),
	'projects.get': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
	}),
	'projects.update': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		description: z
			.string()
			.describe('New description. An empty text clears it'),
	}),
	'projects.delete': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
	}),
	'modelProviders.list': z.strictObject({
		model_type: z
			.enum(['CHAT', 'DECISION'])
			.optional()
			.describe(
				'CHAT gives those with models that chat, DECISION those for saved decisions. Left out, CHAT',
			),
	}),
	'modelProviders.listCustom': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(1000)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'sessions.get': z.strictObject({
		session_id: segment.describe(
			'Chat, by session_id or id from sessions.list',
		),
	}),
	'sessions.delete': z.strictObject({
		session_id: segment.describe(
			'Chat, by session_id or id from sessions.list',
		),
	}),
	'sessions.deleteMany': z.strictObject({
		session_ids: z
			.array(z.string().min(1))
			.min(1)
			.max(1000)
			.describe('Chats, either all by session_id or all by id'),
	}),
	'sessions.list': z.strictObject({
		project: segment.describe(
			'Project, by id or name. Use the id when there is a / in the name',
		),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
		order: z.enum(['asc', 'desc']).optional().describe('Left out, asc'),
		filter: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only those that fit, as in the filter bar of Phoenix, such as num_traces > 3',
			),
	}),
	'annotations.addToSessions': z.strictObject({
		annotations: z
			.array(
				z.strictObject({
					session_id: z
						.string()
						.min(1)
						.describe('Chat, by session_id from sessions.list'),
					name: z
						.string()
						.min(1)
						.describe('What is judged. note is taken by the notes'),
					annotator_kind: z
						.enum(['AGENT', 'HUMAN', 'LLM', 'CODE'])
						.describe(
							'Who judged: AGENT an AI agent, such as you, HUMAN a person, LLM a model as a judge, CODE a program',
						),
					result: verdict.describe(
						'The verdict. Give at least one of label, score and explanation',
					),
					identifier: z
						.string()
						.min(1)
						.optional()
						.describe(
							'Your own mark, to keep several verdicts with the same name apart',
						),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it, by your own names'),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'Verdicts to save, up to 1000. When one id is unknown, nothing is saved',
			),
	}),
	'notes.addToSession': z.strictObject({
		session_id: z
			.string()
			.min(1)
			.describe('Chat, by session_id from sessions.list'),
		note: z.string().min(1).describe('What to write'),
		identifier: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Your own mark. A note with the same mark is replaced. Left out, a new note is added',
			),
	}),
	'annotations.addToDocuments': z.strictObject({
		annotations: z
			.array(
				z.strictObject({
					span_id: z
						.string()
						.min(1)
						.describe('Span, from spans.list: span_id in its context'),
					document_position: z
						.number()
						.int()
						.min(0)
						.describe('Which document of the span, from 0'),
					name: z
						.string()
						.min(1)
						.describe('What is judged. note is taken by the notes'),
					annotator_kind: z
						.enum(['AGENT', 'HUMAN', 'LLM', 'CODE'])
						.describe(
							'Who judged: AGENT an AI agent, such as you, HUMAN a person, LLM a model as a judge, CODE a program',
						),
					result: verdict.describe(
						'The verdict. Give at least one of label, score and explanation',
					),
					metadata: z
						.record(z.string(), open)
						.optional()
						.describe('More facts about it, by your own names'),
				}),
			)
			.min(1)
			.max(1000)
			.describe(
				'Verdicts to save, up to 1000. When one id is unknown, nothing is saved',
			),
	}),
	'account.get': z.strictObject({}),
	'users.list': z.strictObject({
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('next_cursor of the page before'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe(
				'Records to give. Left out, up to 100. next_cursor in the answer leads to the next ones',
			),
	}),
	'users.create': z.strictObject({
		email: z.email().describe('Address to sign in with'),
		username: z.string().min(1).describe('Name that nobody else has'),
		role: z
			.enum(['MEMBER', 'VIEWER', 'ADMIN'])
			.describe(
				'ADMIN may do everything. MEMBER works with all projects but manages no people. VIEWER only reads',
			),
		password: z
			.string()
			.min(12, 'Use 12 characters or more')
			.describe(
				'First password, 12 characters or more. Phoenix asks for a new one at the first sign-in',
			),
		send_welcome_email: z
			.boolean()
			.describe(
				'true sends the person an email, where the server can send any',
			),
	}),
	'users.delete': z.strictObject({
		user_id: segment.describe('Person, from users.list'),
	}),
};

export const arizephoenixEndpointOutputSchemas = {
	'annotationConfigs.list': z.looseObject({
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				optimization_direction: text.nullish(),
				id: text.nullish(),
				lower_bound: count.nullish(),
				upper_bound: count.nullish(),
				description: text.nullish(),
				values: z
					.array(
						z.looseObject({ label: text.nullish(), score: count.nullish() }),
					)
					.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotationConfigs.create': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			optimization_direction: text.nullish(),
			values: z
				.array(z.looseObject({ label: text.nullish(), score: count.nullish() }))
				.nullish(),
			id: text.nullish(),
		}),
	}),
	'annotationConfigs.get': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			optimization_direction: text.nullish(),
			values: z
				.array(z.looseObject({ label: text.nullish(), score: count.nullish() }))
				.nullish(),
			id: text.nullish(),
		}),
	}),
	'annotationConfigs.update': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			optimization_direction: text.nullish(),
			values: z
				.array(z.looseObject({ label: text.nullish(), score: count.nullish() }))
				.nullish(),
			id: text.nullish(),
		}),
	}),
	'annotationConfigs.delete': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			optimization_direction: text.nullish(),
			values: z
				.array(z.looseObject({ label: text.nullish(), score: count.nullish() }))
				.nullish(),
			id: text.nullish(),
		}),
	}),
	'annotationConfigs.listOfProject': z.looseObject({
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				type: text.nullish(),
				description: text.nullish(),
				optimization_direction: text.nullish(),
				values: z
					.array(
						z.looseObject({ label: text.nullish(), score: count.nullish() }),
					)
					.nullish(),
				id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotationConfigs.addToProject': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			type: text.nullish(),
			description: text.nullish(),
			optimization_direction: text.nullish(),
			values: z
				.array(z.looseObject({ label: text.nullish(), score: count.nullish() }))
				.nullish(),
			id: text.nullish(),
		}),
	}),
	'annotationConfigs.removeFromProject': z.null(),
	'annotations.listOfSpans': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				source: text.nullish(),
				user_id: text.nullish(),
				name: text.nullish(),
				annotator_kind: text.nullish(),
				result: z
					.looseObject({
						score: count.nullish(),
						label: text.nullish(),
						explanation: text.nullish(),
					})
					.nullish(),
				metadata: map.nullish(),
				identifier: text.nullish(),
				span_id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotations.deleteOfSpans': z.null(),
	'annotations.listOfTraces': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				source: text.nullish(),
				user_id: text.nullish(),
				name: text.nullish(),
				annotator_kind: text.nullish(),
				result: z
					.looseObject({
						explanation: text.nullish(),
						label: text.nullish(),
						score: count.nullish(),
					})
					.nullish(),
				metadata: map.nullish(),
				identifier: text.nullish(),
				trace_id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotations.deleteOfTraces': z.null(),
	'annotations.listOfSessions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				source: text.nullish(),
				user_id: text.nullish(),
				name: text.nullish(),
				annotator_kind: text.nullish(),
				result: z
					.looseObject({
						explanation: text.nullish(),
						label: text.nullish(),
						score: count.nullish(),
					})
					.nullish(),
				metadata: map.nullish(),
				identifier: text.nullish(),
				session_id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotations.deleteOfSessions': z.null(),
	'datasetLabels.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				color: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'datasetLabels.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
		}),
	}),
	'datasetLabels.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
		}),
	}),
	'datasetLabels.delete': z.null(),
	'datasetLabels.listOfDataset': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				color: text.nullish(),
			}),
		),
	}),
	'datasetLabels.addToDataset': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
		}),
	}),
	'datasetLabels.removeFromDataset': z.null(),
	'datasets.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				metadata: map.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				example_count: count.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'datasets.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			metadata: map.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			example_count: count.nullish(),
		}),
	}),
	'datasets.delete': z.null(),
	'datasets.listVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				version_id: text.nullish(),
				metadata: map.nullish(),
				created_at: text.nullish(),
				description: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'datasets.create': z.looseObject({
		data: z.looseObject({
			dataset_id: text.nullish(),
			version_id: text.nullish(),
			num_created_examples: count.nullish(),
			num_updated_examples: count.nullish(),
			num_deleted_examples: count.nullish(),
		}),
	}),
	'datasets.addExamples': z.looseObject({
		data: z.looseObject({
			dataset_id: text.nullish(),
			version_id: text.nullish(),
			num_created_examples: count.nullish(),
			num_updated_examples: count.nullish(),
			num_deleted_examples: count.nullish(),
		}),
	}),
	'datasets.listExamples': z.looseObject({
		data: z.looseObject({
			dataset_id: text.nullish(),
			version_id: text.nullish(),
			filtered_splits: z.array(open).nullish(),
			examples: z
				.array(
					z.looseObject({
						id: text.nullish(),
						node_id: text.nullish(),
						input: map.nullish(),
						output: map.nullish(),
						metadata: map.nullish(),
						updated_at: text.nullish(),
						source: z
							.looseObject({
								span_id: text.nullish(),
								span_node_id: text.nullish(),
							})
							.nullish(),
					}),
				)
				.nullish(),
		}),
	}),
	'datasets.deleteExamples': z.null(),
	'datasetSplits.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				color: text.nullish(),
				metadata: map.nullish(),
				example_count: count.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'datasetSplits.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			color: text.nullish(),
			metadata: map.nullish(),
			example_count: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			description: text.nullish(),
		}),
	}),
	'datasetSplits.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			color: text.nullish(),
			metadata: map.nullish(),
			example_count: count.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
		}),
	}),
	'datasetSplits.delete': z.null(),
	'datasets.exportCsv': FileOutputSchema,
	'datasets.exportJsonl': FileOutputSchema,
	'datasets.exportFineTuning': FileOutputSchema,
	'evaluators.list': z.looseObject({
		data: z.array(
			z.looseObject({
				type: text.nullish(),
				id: text.nullish(),
				name: text.nullish(),
				output_configs: z
					.array(
						z.looseObject({
							name: text.nullish(),
							type: text.nullish(),
							optimization_direction: text.nullish(),
							values: z.array(open).nullish(),
							lower_bound: count.nullish(),
						}),
					)
					.nullish(),
				input_schema: map.nullish(),
				language: text.nullish(),
				sandbox_config_id: text.nullish(),
				input_mapping: z
					.looseObject({
						literal_mapping: map.nullish(),
						path_mapping: map.nullish(),
					})
					.nullish(),
				current_version_id: text.nullish(),
				source_code: text.nullish(),
				description: text.nullish(),
				prompt: z
					.looseObject({
						prompt_id: text.nullish(),
						selector: z
							.looseObject({
								type: text.nullish(),
								prompt_version_id: text.nullish(),
							})
							.nullish(),
						resolved_prompt_version_id: text.nullish(),
					})
					.nullish(),
				key: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'evaluators.createLlm': z.looseObject({
		data: z.looseObject({
			type: text.nullish(),
			id: text.nullish(),
			name: text.nullish(),
			output_configs: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						optimization_direction: text.nullish(),
						values: z
							.array(
								z.looseObject({ label: open.nullish(), score: open.nullish() }),
							)
							.nullish(),
					}),
				)
				.nullish(),
			input_schema: map.nullish(),
			prompt: z
				.looseObject({
					prompt_id: text.nullish(),
					selector: z
						.looseObject({
							type: text.nullish(),
							prompt_version_id: text.nullish(),
						})
						.nullish(),
					resolved_prompt_version_id: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'evaluators.get': z.looseObject({
		data: z.looseObject({
			type: text.nullish(),
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			output_configs: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						optimization_direction: text.nullish(),
						values: z
							.array(
								z.looseObject({ label: open.nullish(), score: open.nullish() }),
							)
							.nullish(),
					}),
				)
				.nullish(),
			input_schema: map.nullish(),
			prompt: z
				.looseObject({
					prompt_id: text.nullish(),
					selector: z
						.looseObject({
							type: text.nullish(),
							prompt_version_id: text.nullish(),
						})
						.nullish(),
					resolved_prompt_version_id: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'evaluators.updateLlm': z.looseObject({
		data: z.looseObject({
			type: text.nullish(),
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			output_configs: z
				.array(
					z.looseObject({
						name: text.nullish(),
						type: text.nullish(),
						optimization_direction: text.nullish(),
						values: z
							.array(
								z.looseObject({ label: open.nullish(), score: open.nullish() }),
							)
							.nullish(),
					}),
				)
				.nullish(),
			input_schema: map.nullish(),
			prompt: z
				.looseObject({
					prompt_id: text.nullish(),
					selector: z
						.looseObject({
							type: text.nullish(),
							prompt_version_id: text.nullish(),
						})
						.nullish(),
					resolved_prompt_version_id: text.nullish(),
				})
				.nullish(),
		}),
	}),
	'evaluators.delete': z.null(),
	'evaluators.listVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				evaluator_id: text.nullish(),
				source_code: text.nullish(),
				created_at: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'projectEvaluators.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				project_id: text.nullish(),
				evaluator_id: text.nullish(),
				evaluator_type: text.nullish(),
				trace_project_id: text.nullish(),
				name: text.nullish(),
				evaluation_target: text.nullish(),
				sampling_rate: count.nullish(),
				filter_condition: text.nullish(),
				enabled: flag.nullish(),
				tracing_enabled: flag.nullish(),
				input_mapping: z
					.looseObject({
						literal_mapping: map.nullish(),
						path_mapping: map.nullish(),
					})
					.nullish(),
				evaluation_delay_seconds: count.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'projectEvaluators.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			project_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			evaluation_target: text.nullish(),
			sampling_rate: count.nullish(),
			filter_condition: text.nullish(),
			enabled: flag.nullish(),
			tracing_enabled: flag.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			evaluation_delay_seconds: count.nullish(),
		}),
	}),
	'projectEvaluators.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			project_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			evaluation_target: text.nullish(),
			sampling_rate: count.nullish(),
			filter_condition: text.nullish(),
			enabled: flag.nullish(),
			tracing_enabled: flag.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			evaluation_delay_seconds: count.nullish(),
		}),
	}),
	'projectEvaluators.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			project_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			evaluation_target: text.nullish(),
			sampling_rate: count.nullish(),
			filter_condition: text.nullish(),
			enabled: flag.nullish(),
			tracing_enabled: flag.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			evaluation_delay_seconds: count.nullish(),
		}),
	}),
	'projectEvaluators.delete': z.null(),
	'datasetEvaluators.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				dataset_id: text.nullish(),
				evaluator_id: text.nullish(),
				evaluator_type: text.nullish(),
				trace_project_id: text.nullish(),
				name: text.nullish(),
				input_mapping: z
					.looseObject({
						literal_mapping: map.nullish(),
						path_mapping: map.nullish(),
					})
					.nullish(),
				description: text.nullish(),
				output_configs: z.array(open).nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'datasetEvaluators.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			description: text.nullish(),
			output_configs: z.array(open).nullish(),
		}),
	}),
	'datasetEvaluators.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			description: text.nullish(),
			output_configs: z.array(open).nullish(),
		}),
	}),
	'datasetEvaluators.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			evaluator_id: text.nullish(),
			evaluator_type: text.nullish(),
			trace_project_id: text.nullish(),
			name: text.nullish(),
			input_mapping: z
				.looseObject({
					literal_mapping: map.nullish(),
					path_mapping: map.nullish(),
				})
				.nullish(),
			description: text.nullish(),
			output_configs: z.array(open).nullish(),
		}),
	}),
	'datasetEvaluators.delete': z.null(),
	'experiments.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				dataset_id: text.nullish(),
				dataset_version_id: text.nullish(),
				name: text.nullish(),
				repetitions: count.nullish(),
				metadata: map.nullish(),
				project_name: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				example_count: count.nullish(),
				successful_run_count: count.nullish(),
				failed_run_count: count.nullish(),
				missing_run_count: count.nullish(),
				description: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'experiments.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			dataset_version_id: text.nullish(),
			name: text.nullish(),
			repetitions: count.nullish(),
			metadata: map.nullish(),
			project_name: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			example_count: count.nullish(),
			successful_run_count: count.nullish(),
			failed_run_count: count.nullish(),
			missing_run_count: count.nullish(),
			description: text.nullish(),
		}),
	}),
	'experiments.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			dataset_version_id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			repetitions: count.nullish(),
			metadata: map.nullish(),
			project_name: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			example_count: count.nullish(),
			successful_run_count: count.nullish(),
			failed_run_count: count.nullish(),
			missing_run_count: count.nullish(),
		}),
	}),
	'experiments.update': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			dataset_id: text.nullish(),
			dataset_version_id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			repetitions: count.nullish(),
			metadata: map.nullish(),
			project_name: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			example_count: count.nullish(),
			successful_run_count: count.nullish(),
			failed_run_count: count.nullish(),
			missing_run_count: count.nullish(),
		}),
	}),
	'experiments.delete': z.null(),
	'experimentRuns.listMissing': z.looseObject({
		data: z.array(
			z.looseObject({
				dataset_example: z
					.looseObject({
						id: text.nullish(),
						node_id: text.nullish(),
						input: map.nullish(),
						output: map.nullish(),
						metadata: map.nullish(),
						updated_at: text.nullish(),
						source: open.nullish(),
					})
					.nullish(),
				repetition_numbers: z.array(count).nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'experiments.getResults': z.array(
		z.looseObject({
			example_id: text.nullish(),
			repetition_number: count.nullish(),
			input: map.nullish(),
			reference_output: map.nullish(),
			output: open.nullish(),
			latency_ms: count.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			trace_id: text.nullish(),
			annotations: z
				.array(
					z.looseObject({
						name: text.nullish(),
						annotator_kind: text.nullish(),
						label: text.nullish(),
						metadata: map.nullish(),
						start_time: text.nullish(),
						end_time: text.nullish(),
						error: open.nullish(),
					}),
				)
				.nullish(),
			error: open.nullish(),
		}),
	),
	'experiments.exportCsv': FileOutputSchema,
	'experiments.listTags': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
			}),
		),
	}),
	'experiments.setTag': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
		}),
	}),
	'experiments.removeTag': z.null(),
	'experimentRuns.list': z.looseObject({
		data: z.array(
			z.looseObject({
				dataset_example_id: text.nullish(),
				repetition_number: count.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				error: text.nullish(),
				id: text.nullish(),
				experiment_id: text.nullish(),
				output: open.nullish(),
				trace_id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'experimentRuns.create': z.looseObject({
		data: z.looseObject({ id: text.nullish() }),
	}),
	'experimentRuns.listUnjudged': z.looseObject({
		data: z.array(
			z.looseObject({
				experiment_run: z
					.looseObject({
						dataset_example_id: text.nullish(),
						output: open.nullish(),
						repetition_number: count.nullish(),
						start_time: text.nullish(),
						end_time: text.nullish(),
						id: text.nullish(),
						experiment_id: text.nullish(),
						trace_id: text.nullish(),
						error: open.nullish(),
					})
					.nullish(),
				dataset_example: z
					.looseObject({
						id: text.nullish(),
						node_id: text.nullish(),
						input: map.nullish(),
						output: map.nullish(),
						metadata: map.nullish(),
						updated_at: text.nullish(),
						source: open.nullish(),
					})
					.nullish(),
				evaluation_names: z.array(text).nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'experimentRuns.evaluate': z.looseObject({
		data: z.looseObject({ id: text.nullish() }),
	}),
	'traces.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				trace_id: text.nullish(),
				project_id: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				token_count_prompt: count.nullish(),
				token_count_completion: count.nullish(),
				token_count_total: count.nullish(),
				spans: z
					.array(
						z.looseObject({
							id: text.nullish(),
							span_id: text.nullish(),
							name: text.nullish(),
							span_kind: text.nullish(),
							status_code: text.nullish(),
							start_time: text.nullish(),
							end_time: text.nullish(),
							parent_id: text.nullish(),
						}),
					)
					.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'traces.deleteRange': z.null(),
	'annotations.addToTraces': z.looseObject({
		data: z.array(z.looseObject({ id: text.nullish() })),
	}),
	'notes.addToTrace': z.looseObject({
		data: z.looseObject({ id: text.nullish() }),
	}),
	'traces.transfer': z.looseObject({
		data: z.looseObject({
			transferred_trace_count: count.nullish(),
			destination_project_id: text.nullish(),
		}),
	}),
	'traces.delete': z.null(),
	'spans.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				context: z
					.looseObject({ trace_id: text.nullish(), span_id: text.nullish() })
					.nullish(),
				span_kind: text.nullish(),
				parent_id: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				status_code: text.nullish(),
				status_message: text.nullish(),
				attributes: map.nullish(),
				events: z.array(open).nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotations.addToSpans': z.looseObject({
		data: z.array(z.looseObject({ id: text.nullish() })),
	}),
	'notes.addToSpan': z.looseObject({
		data: z.looseObject({ id: text.nullish() }),
	}),
	'spans.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			context: z
				.looseObject({ trace_id: text.nullish(), span_id: text.nullish() })
				.nullish(),
			span_kind: text.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			status_code: text.nullish(),
			status_message: text.nullish(),
			attributes: map.nullish(),
			events: z.array(open).nullish(),
			parent_id: text.nullish(),
		}),
	}),
	'spans.delete': z.null(),
	'prompts.list': z.looseObject({
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				description: text.nullish(),
				source_prompt_id: text.nullish(),
				metadata: map.nullish(),
				id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'prompts.create': z.looseObject({
		data: z.looseObject({
			description: text.nullish(),
			model_provider: text.nullish(),
			model_name: text.nullish(),
			template: open.nullish(),
			template_type: text.nullish(),
			template_format: text.nullish(),
			invocation_parameters: open.nullish(),
			id: text.nullish(),
			prompt_id: text.nullish(),
			prompt_name: text.nullish(),
			version_number: count.nullish(),
			tag_names: z.array(open).nullish(),
			created_at: text.nullish(),
			metadata: map.nullish(),
			tools: open.nullish(),
			response_format: open.nullish(),
			custom_provider_id: text.nullish(),
		}),
	}),
	'prompts.listVersions': z.looseObject({
		data: z.array(
			z.looseObject({
				description: text.nullish(),
				model_provider: text.nullish(),
				model_name: text.nullish(),
				template: open.nullish(),
				template_type: text.nullish(),
				template_format: text.nullish(),
				invocation_parameters: open.nullish(),
				id: text.nullish(),
				prompt_id: text.nullish(),
				prompt_name: text.nullish(),
				version_number: count.nullish(),
				tag_names: z.array(open).nullish(),
				created_at: text.nullish(),
				tools: z
					.looseObject({
						type: text.nullish(),
						tools: open.nullish(),
						tool_choice: open.nullish(),
						disable_parallel_tool_calls: flag.nullish(),
					})
					.nullish(),
				response_format: z
					.looseObject({
						type: text.nullish(),
						json_schema: z
							.looseObject({
								name: text.nullish(),
								description: text.nullish(),
								schema: map.nullish(),
								strict: flag.nullish(),
							})
							.nullish(),
					})
					.nullish(),
				metadata: map.nullish(),
				custom_provider_id: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'prompts.createVersion': z.looseObject({
		data: z.looseObject({
			description: text.nullish(),
			model_provider: text.nullish(),
			model_name: text.nullish(),
			template: open.nullish(),
			template_type: text.nullish(),
			template_format: text.nullish(),
			invocation_parameters: open.nullish(),
			tools: z
				.looseObject({
					type: text.nullish(),
					tools: open.nullish(),
					tool_choice: open.nullish(),
					disable_parallel_tool_calls: flag.nullish(),
				})
				.nullish(),
			response_format: z
				.looseObject({
					type: text.nullish(),
					json_schema: z
						.looseObject({
							name: text.nullish(),
							description: text.nullish(),
							schema: map.nullish(),
							strict: flag.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			id: text.nullish(),
			prompt_id: text.nullish(),
			prompt_name: text.nullish(),
			version_number: count.nullish(),
			tag_names: z.array(open).nullish(),
			created_at: text.nullish(),
			metadata: map.nullish(),
			custom_provider_id: text.nullish(),
		}),
	}),
	'prompts.getVersion': z.looseObject({
		data: z.looseObject({
			description: text.nullish(),
			model_provider: text.nullish(),
			model_name: text.nullish(),
			template: open.nullish(),
			template_type: text.nullish(),
			template_format: text.nullish(),
			invocation_parameters: open.nullish(),
			id: text.nullish(),
			prompt_id: text.nullish(),
			prompt_name: text.nullish(),
			version_number: count.nullish(),
			tag_names: z.array(open).nullish(),
			created_at: text.nullish(),
			metadata: map.nullish(),
			tools: open.nullish(),
			response_format: open.nullish(),
			custom_provider_id: text.nullish(),
		}),
	}),
	'prompts.getByTag': z.looseObject({
		data: z.looseObject({
			description: text.nullish(),
			model_provider: text.nullish(),
			model_name: text.nullish(),
			template: open.nullish(),
			template_type: text.nullish(),
			template_format: text.nullish(),
			invocation_parameters: open.nullish(),
			tools: z
				.looseObject({
					type: text.nullish(),
					tools: open.nullish(),
					tool_choice: open.nullish(),
					disable_parallel_tool_calls: flag.nullish(),
				})
				.nullish(),
			response_format: z
				.looseObject({
					type: text.nullish(),
					json_schema: z
						.looseObject({
							name: text.nullish(),
							description: text.nullish(),
							schema: map.nullish(),
							strict: flag.nullish(),
						})
						.nullish(),
				})
				.nullish(),
			id: text.nullish(),
			prompt_id: text.nullish(),
			prompt_name: text.nullish(),
			version_number: count.nullish(),
			tag_names: z.array(text).nullish(),
			created_at: text.nullish(),
			metadata: map.nullish(),
			custom_provider_id: text.nullish(),
		}),
	}),
	'prompts.getLatest': z.looseObject({
		data: z.looseObject({
			description: text.nullish(),
			model_provider: text.nullish(),
			model_name: text.nullish(),
			template: open.nullish(),
			template_type: text.nullish(),
			template_format: text.nullish(),
			invocation_parameters: open.nullish(),
			id: text.nullish(),
			prompt_id: text.nullish(),
			prompt_name: text.nullish(),
			version_number: count.nullish(),
			tag_names: z.array(open).nullish(),
			created_at: text.nullish(),
			metadata: map.nullish(),
			tools: open.nullish(),
			response_format: open.nullish(),
			custom_provider_id: text.nullish(),
		}),
	}),
	'prompts.listTags': z.looseObject({
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				id: text.nullish(),
				prompt_version_id: text.nullish(),
				description: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'prompts.setTag': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			prompt_version_id: text.nullish(),
			description: text.nullish(),
		}),
	}),
	'prompts.removeTag': z.null(),
	'prompts.clone': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			source_prompt_id: text.nullish(),
			metadata: map.nullish(),
			id: text.nullish(),
		}),
	}),
	'prompts.update': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			metadata: map.nullish(),
			id: text.nullish(),
			source_prompt_id: text.nullish(),
		}),
	}),
	'prompts.delete': z.null(),
	'projects.list': z.looseObject({
		data: z.array(
			z.looseObject({
				name: text.nullish(),
				id: text.nullish(),
				description: text.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'projects.create': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			id: text.nullish(),
			description: text.nullish(),
		}),
	}),
	'projects.get': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			id: text.nullish(),
		}),
	}),
	'projects.update': z.looseObject({
		data: z.looseObject({
			name: text.nullish(),
			description: text.nullish(),
			id: text.nullish(),
		}),
	}),
	'projects.delete': z.null(),
	'modelProviders.list': z.looseObject({
		data: z.array(
			z.looseObject({ provider: text.nullish(), name: text.nullish() }),
		),
	}),
	'modelProviders.listCustom': z.looseObject({
		data: z.array(open),
		next_cursor: text.nullish(),
	}),
	'sessions.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			session_id: text.nullish(),
			project_id: text.nullish(),
			start_time: text.nullish(),
			end_time: text.nullish(),
			traces: z
				.array(
					z.looseObject({
						id: text.nullish(),
						trace_id: text.nullish(),
						start_time: text.nullish(),
						end_time: text.nullish(),
					}),
				)
				.nullish(),
			token_count_prompt: count.nullish(),
			token_count_completion: count.nullish(),
			token_count_total: count.nullish(),
		}),
	}),
	'sessions.delete': z.null(),
	'sessions.deleteMany': z.null(),
	'sessions.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				session_id: text.nullish(),
				project_id: text.nullish(),
				start_time: text.nullish(),
				end_time: text.nullish(),
				traces: z
					.array(
						z.looseObject({
							id: text.nullish(),
							trace_id: text.nullish(),
							start_time: text.nullish(),
							end_time: text.nullish(),
						}),
					)
					.nullish(),
				token_count_prompt: count.nullish(),
				token_count_completion: count.nullish(),
				token_count_total: count.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'annotations.addToSessions': z.looseObject({
		data: z.array(z.looseObject({ id: text.nullish() })),
	}),
	'notes.addToSession': z.looseObject({
		data: z.looseObject({ id: text.nullish() }),
	}),
	'annotations.addToDocuments': z.looseObject({
		data: z.array(z.looseObject({ id: text.nullish() })),
	}),
	'account.get': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			email: text.nullish(),
			username: text.nullish(),
			role: text.nullish(),
			auth_method: text.nullish(),
			password_needs_reset: flag.nullish(),
		}),
	}),
	'users.list': z.looseObject({
		data: z.array(
			z.looseObject({
				id: text.nullish(),
				created_at: text.nullish(),
				updated_at: text.nullish(),
				email: text.nullish(),
				username: text.nullish(),
				role: text.nullish(),
				auth_method: text.nullish(),
				password_needs_reset: flag.nullish(),
			}),
		),
		next_cursor: text.nullish(),
	}),
	'users.create': z.looseObject({
		data: z.looseObject({
			id: text.nullish(),
			created_at: text.nullish(),
			updated_at: text.nullish(),
			email: text.nullish(),
			username: text.nullish(),
			role: text.nullish(),
			auth_method: text.nullish(),
			password_needs_reset: flag.nullish(),
		}),
	}),
	'users.delete': z.null(),
};
