import type { Route } from '../transport';

// https://arize.com/docs/phoenix/sdk-api-reference/rest-api/overview
export const routes = {
	'annotationConfigs.list': {
		method: 'GET',
		path: '/v1/annotation_configs',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the kinds of verdict people can give, with their labels or scores.',
	},
	'annotationConfigs.create': {
		method: 'POST',
		path: '/v1/annotation_configs',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a kind of verdict that people can give in Phoenix. A name that is taken is refused.',
	},
	'annotationConfigs.get': {
		method: 'GET',
		path: '/v1/annotation_configs/{config}',
		riskLevel: 'read',
		description: 'Gives one kind of verdict.',
	},
	'annotationConfigs.update': {
		method: 'PUT',
		path: '/v1/annotation_configs/{config}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a kind of verdict in every project that uses it. Fields left out stay, and so do verdicts given already.',
	},
	'annotationConfigs.delete': {
		method: 'DELETE',
		path: '/v1/annotation_configs/{config}',
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a kind of verdict from all projects. Verdicts given already stay.',
	},
	'annotationConfigs.listOfProject': {
		method: 'GET',
		path: '/v1/projects/{project}/annotation_configs',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the kinds of verdict a project uses.',
	},
	'annotationConfigs.addToProject': {
		method: 'PUT',
		path: '/v1/projects/{project}/annotation_configs/{config}',
		riskLevel: 'write',
		description: 'Lets a project use a kind of verdict.',
	},
	'annotationConfigs.removeFromProject': {
		method: 'DELETE',
		path: '/v1/projects/{project}/annotation_configs/{config}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a kind of verdict out of a project. It stays for the others.',
	},
	'annotations.listOfSpans': {
		method: 'GET',
		path: '/v1/projects/{project}/span_annotations',
		query: [
			'span_ids',
			'identifier',
			'include_annotation_names',
			'exclude_annotation_names',
			'cursor',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Lists verdicts and notes on spans. Give span_ids or identifier.',
	},
	'annotations.deleteOfSpans': {
		method: 'DELETE',
		path: '/v1/projects/{project}/span_annotations',
		query: ['name', 'identifier', 'annotator_kind', 'start_time', 'end_time'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all verdicts with one name on spans of a project that were saved in a time range. Without the key of an administrator only your own go, and the answer is the same.',
	},
	'annotations.listOfTraces': {
		method: 'GET',
		path: '/v1/projects/{project}/trace_annotations',
		query: [
			'trace_ids',
			'identifier',
			'include_annotation_names',
			'exclude_annotation_names',
			'cursor',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Lists verdicts and notes on traces. Give trace_ids or identifier.',
	},
	'annotations.deleteOfTraces': {
		method: 'DELETE',
		path: '/v1/projects/{project}/trace_annotations',
		query: ['name', 'identifier', 'annotator_kind', 'start_time', 'end_time'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all verdicts with one name on traces of a project that were saved in a time range. Without the key of an administrator only your own go, and the answer is the same.',
	},
	'annotations.listOfSessions': {
		method: 'GET',
		path: '/v1/projects/{project}/session_annotations',
		query: [
			'session_ids',
			'identifier',
			'include_annotation_names',
			'exclude_annotation_names',
			'cursor',
			'limit',
		],
		riskLevel: 'read',
		description:
			'Lists verdicts and notes on chats. Give session_ids or identifier.',
	},
	'annotations.deleteOfSessions': {
		method: 'DELETE',
		path: '/v1/projects/{project}/session_annotations',
		query: ['name', 'identifier', 'annotator_kind', 'start_time', 'end_time'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all verdicts with one name on chats of a project that were saved in a time range. Without the key of an administrator only your own go, and the answer is the same.',
	},
	'datasetLabels.list': {
		method: 'GET',
		path: '/v1/dataset_labels',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the labels for datasets.',
	},
	'datasetLabels.create': {
		method: 'POST',
		path: '/v1/dataset_labels',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes a label for datasets. A name that is taken is refused.',
	},
	'datasetLabels.update': {
		method: 'PATCH',
		path: '/v1/dataset_labels/{label_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes a label on every dataset that has it. Fields left out stay.',
	},
	'datasetLabels.delete': {
		method: 'DELETE',
		path: '/v1/dataset_labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a label and takes it off every dataset.',
	},
	'datasetLabels.listOfDataset': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/labels',
		riskLevel: 'read',
		description: 'Lists the labels of one dataset.',
	},
	'datasetLabels.addToDataset': {
		method: 'PUT',
		path: '/v1/datasets/{dataset_id}/labels/{label_id}',
		riskLevel: 'write',
		description: 'Puts a label on a dataset.',
	},
	'datasetLabels.removeFromDataset': {
		method: 'DELETE',
		path: '/v1/datasets/{dataset_id}/labels/{label_id}',
		empty: true,
		riskLevel: 'destructive',
		description: 'Takes a label off a dataset. The label stays.',
	},
	'datasets.list': {
		method: 'GET',
		path: '/v1/datasets',
		query: ['cursor', 'name', 'limit'],
		riskLevel: 'read',
		description:
			'Lists datasets: examples with good answers to test an AI app with.',
	},
	'datasets.get': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}',
		riskLevel: 'read',
		description: 'Gives one dataset with the number of its examples.',
	},
	'datasets.delete': {
		method: 'DELETE',
		path: '/v1/datasets/{dataset_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a dataset for good, with its versions and experiments, the projects of these experiments with every trace in them, and the evaluators of the dataset with their traces. Only a project that an experiment of another dataset uses stays.',
	},
	'datasets.listVersions': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/versions',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the versions of a dataset, newest first. Every change makes one.',
	},
	'datasets.create': {
		method: 'POST',
		path: '/v1/datasets/upload',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a dataset with its first examples. A name that is taken is refused.',
	},
	'datasets.addExamples': {
		method: 'POST',
		path: '/v1/datasets/upload',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds examples to a dataset, as a new version. Those that are in it already stay as they are.',
	},
	'datasets.listExamples': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/examples',
		query: ['version_id', 'split'],
		riskLevel: 'read',
		description: 'Gives all examples of a dataset at once.',
	},
	'datasets.deleteExamples': {
		method: 'DELETE',
		path: '/v1/datasets/{dataset_id}/examples',
		query: ['example_ids'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes examples for good from every version of a dataset, with all experiment runs on them and the traces of these runs. Unknown ones are skipped without a word.',
	},
	'datasetSplits.list': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/splits',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the splits, such as train and test, that have examples of a dataset. All datasets share the same splits.',
	},
	'datasetSplits.create': {
		method: 'POST',
		path: '/v1/datasets/{dataset_id}/splits',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a split. All datasets share the splits, so a name that another dataset uses is refused: find that split with datasetSplits.list.',
	},
	'datasetSplits.update': {
		method: 'PATCH',
		path: '/v1/datasets/{dataset_id}/splits/{split_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes which examples of this dataset are in a split, or its name, color and facts, which all datasets share. Fields left out stay.',
	},
	'datasetSplits.delete': {
		method: 'DELETE',
		path: '/v1/datasets/{dataset_id}/splits/{split_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a split for every dataset that uses it. The examples stay.',
	},
	'datasets.exportCsv': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/csv',
		query: ['version_id'],
		reply: 'file',
		accept: 'text/csv',
		riskLevel: 'read',
		description: 'Gives the examples of a dataset as a CSV file.',
	},
	'datasets.exportJsonl': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/jsonl',
		query: ['version_id'],
		reply: 'file',
		accept: 'text/plain',
		blank: true,
		riskLevel: 'read',
		description: 'Gives the examples of a dataset as a JSONL file.',
	},
	'datasets.exportFineTuning': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/jsonl/openai_ft',
		query: ['version_id'],
		reply: 'file',
		accept: 'text/plain',
		blank: true,
		riskLevel: 'read',
		description:
			'Gives the examples of a dataset as a JSONL file for fine-tuning at OpenAI.',
	},
	'evaluators.list': {
		method: 'GET',
		path: '/v1/evaluators',
		query: ['type', 'name', 'cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists evaluators: what judges answers, by a model, by code or built in.',
	},
	'evaluators.createLlm': {
		method: 'POST',
		path: '/v1/evaluators',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes an evaluator that lets a model judge with one of your prompts. It judges nothing until it is added to a project or dataset.',
	},
	'evaluators.get': {
		method: 'GET',
		path: '/v1/evaluators/{evaluator_id}',
		riskLevel: 'read',
		description:
			'Gives one evaluator with what it takes and which verdicts it gives.',
	},
	'evaluators.updateLlm': {
		method: 'PATCH',
		path: '/v1/evaluators/{evaluator_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an evaluator that uses a model, in every project and dataset that has it. Fields left out stay.',
	},
	'evaluators.delete': {
		method: 'DELETE',
		path: '/v1/evaluators/{evaluator_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes an evaluator. One that a project or dataset still has is refused, an unknown one is skipped without a word.',
	},
	'evaluators.listVersions': {
		method: 'GET',
		path: '/v1/evaluators/{evaluator_id}/versions',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the versions of an evaluator that is code.',
	},
	'projectEvaluators.list': {
		method: 'GET',
		path: '/v1/projects/{project}/evaluators',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the evaluators of a project.',
	},
	'projectEvaluators.create': {
		method: 'POST',
		path: '/v1/projects/{project}/evaluators',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Lets an evaluator judge new traces of a project from now on. Every verdict of a model costs money at your provider. Phoenix saves the judgements, with the texts it judged, as traces in a project of their own.',
	},
	'projectEvaluators.get': {
		method: 'GET',
		path: '/v1/project_evaluators/{project_evaluator_id}',
		riskLevel: 'read',
		description: 'Gives one evaluator of a project.',
	},
	'projectEvaluators.update': {
		method: 'PATCH',
		path: '/v1/project_evaluators/{project_evaluator_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes an evaluator of a project or turns it on or off. Judging more costs more money at your provider. Fields left out stay.',
	},
	'projectEvaluators.delete': {
		method: 'DELETE',
		path: '/v1/project_evaluators/{project_evaluator_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes an evaluator out of a project and deletes the traces of its own work. An unknown one is skipped without a word.',
	},
	'datasetEvaluators.list': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/evaluators',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the evaluators of a dataset.',
	},
	'datasetEvaluators.create': {
		method: 'POST',
		path: '/v1/datasets/{dataset_id}/evaluators',
		body: 'json',
		riskLevel: 'write',
		description:
			'Lets an evaluator judge experiments that people start on this dataset in Phoenix. Nothing runs now.',
	},
	'datasetEvaluators.get': {
		method: 'GET',
		path: '/v1/dataset_evaluators/{dataset_evaluator_id}',
		riskLevel: 'read',
		description: 'Gives one evaluator of a dataset.',
	},
	'datasetEvaluators.update': {
		method: 'PATCH',
		path: '/v1/dataset_evaluators/{dataset_evaluator_id}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Changes an evaluator of a dataset. Fields left out stay.',
	},
	'datasetEvaluators.delete': {
		method: 'DELETE',
		path: '/v1/dataset_evaluators/{dataset_evaluator_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Takes an evaluator off a dataset and deletes the traces of its own work. An unknown one is skipped without a word.',
	},
	'experiments.list': {
		method: 'GET',
		path: '/v1/datasets/{dataset_id}/experiments',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the experiments of a dataset with how many runs worked and failed.',
	},
	'experiments.create': {
		method: 'POST',
		path: '/v1/datasets/{dataset_id}/experiments',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes an experiment to record runs in. Phoenix does not run anything itself: save each result with experimentRuns.create.',
	},
	'experiments.get': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}',
		riskLevel: 'read',
		description:
			'Gives one experiment with how many runs worked, failed and are missing.',
	},
	'experiments.update': {
		method: 'PATCH',
		path: '/v1/experiments/{experiment_id}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the name, description or facts of an experiment. Fields left out stay.',
	},
	'experiments.delete': {
		method: 'DELETE',
		path: '/v1/experiments/{experiment_id}',
		query: ['delete_project'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes an experiment for good, with its runs and verdicts.',
	},
	'experimentRuns.listMissing': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/incomplete-runs',
		query: ['cursor', 'limit'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the examples of an experiment that have no run yet or whose run failed.',
	},
	'experiments.getResults': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/json',
		riskLevel: 'read',
		description:
			'Gives all runs of an experiment at once, with input, good answer, output, time, tokens and verdicts.',
	},
	'experiments.exportCsv': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/csv',
		reply: 'file',
		accept: 'text/csv',
		riskLevel: 'read',
		description: 'Gives the results of an experiment as a CSV file.',
	},
	'experiments.listTags': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/tags',
		riskLevel: 'read',
		description: 'Lists the tags of an experiment.',
	},
	'experiments.setTag': {
		method: 'POST',
		path: '/v1/experiments/{experiment_id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a tag on an experiment, and takes it off the one of the same dataset that had it.',
	},
	'experiments.removeTag': {
		method: 'DELETE',
		path: '/v1/experiments/{experiment_id}/tags/{tag}',
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a tag off an experiment. A tag it does not have is skipped without a word.',
	},
	'experimentRuns.list': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/runs',
		query: ['cursor', 'limit'],
		mixed: true,
		riskLevel: 'read',
		description: 'Lists the runs of an experiment with their output.',
	},
	'experimentRuns.create': {
		method: 'POST',
		path: '/v1/experiments/{experiment_id}/runs',
		body: 'json',
		riskLevel: 'write',
		description:
			'Records what came out for one example. A run that worked cannot be replaced. One that failed can, and then the verdicts on it that people did not give are deleted.',
	},
	'experimentRuns.listUnjudged': {
		method: 'GET',
		path: '/v1/experiments/{experiment_id}/incomplete-evaluations',
		query: ['evaluation_name', 'cursor', 'limit'],
		mixed: true,
		riskLevel: 'read',
		description:
			'Lists the runs of an experiment that lack one of the verdicts you name.',
	},
	'experimentRuns.evaluate': {
		method: 'POST',
		path: '/v1/experiment_evaluations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves a verdict on a run. One with the same name on the same run is replaced.',
	},
	'traces.list': {
		method: 'GET',
		path: '/v1/projects/{project}/traces',
		query: [
			'start_time',
			'end_time',
			'sort',
			'order',
			'limit',
			'cursor',
			'include_spans',
			'session_identifier',
			'filter',
		],
		riskLevel: 'read',
		description: 'Lists traces of a project, newest first.',
	},
	'traces.deleteRange': {
		method: 'DELETE',
		path: '/v1/projects/{project}/traces',
		query: ['start_time', 'end_time'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes all traces of a project that began in a time range, with their spans, annotations and chats that are empty then. It works in steps: after an error a part can be gone, and the same call deletes the rest.',
	},
	'annotations.addToTraces': {
		method: 'POST',
		path: '/v1/trace_annotations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves verdicts on traces. A verdict on the same trace with the same name and identifier is replaced.',
	},
	'notes.addToTrace': {
		method: 'POST',
		path: '/v1/trace_notes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes a note on a trace. A note with the same identifier is replaced.',
	},
	'traces.transfer': {
		method: 'POST',
		path: '/v1/traces/transfer',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Moves traces into another project. They are no longer in the old one. Traces that belong to a chat are refused. The retention of the new project counts from the time a trace began, so old ones can be deleted soon after. No operation shows it: look at Settings, Data Retention in Phoenix first.',
	},
	'traces.delete': {
		method: 'DELETE',
		path: '/v1/traces/{trace_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a trace for good, with its spans and annotations.',
	},
	'spans.list': {
		method: 'GET',
		path: '/v1/projects/{project}/spans',
		query: [
			'cursor',
			'limit',
			'sort',
			'order',
			'start_time',
			'end_time',
			'trace_id',
			'span_id',
			'name',
			'span_kind',
			'status_code',
			'attribute',
		],
		riskLevel: 'read',
		description:
			'Lists spans of a project with everything they recorded: model, texts, tokens and errors.',
	},
	'annotations.addToSpans': {
		method: 'POST',
		path: '/v1/span_annotations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves verdicts on spans. A verdict on the same span with the same name and identifier is replaced.',
	},
	'notes.addToSpan': {
		method: 'POST',
		path: '/v1/span_notes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes a note on a span. A note with the same identifier is replaced.',
	},
	'spans.get': {
		method: 'GET',
		path: '/v1/spans/{span_id}',
		riskLevel: 'read',
		description: 'Gives one span with everything it recorded.',
	},
	'spans.delete': {
		method: 'DELETE',
		path: '/v1/spans/{span_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes one span for good. The spans under it stay in the trace without a parent. The last span takes the trace with it.',
	},
	'prompts.list': {
		method: 'GET',
		path: '/v1/prompts',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists prompts.',
	},
	'prompts.create': {
		method: 'POST',
		path: '/v1/prompts',
		body: 'json',
		riskLevel: 'write',
		description:
			'Makes a prompt with its first version. A name that is taken is refused.',
	},
	'prompts.listVersions': {
		method: 'GET',
		path: '/v1/prompts/{prompt}/versions',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the versions of a prompt with their text, newest first. An unknown prompt gives an empty list.',
	},
	'prompts.createVersion': {
		method: 'POST',
		path: '/v1/prompts/{prompt}/versions',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a version to a prompt. Apps that read the newest version use it at once, and so do evaluators whose selector in evaluators.get is latest. Those that read a tag do not.',
	},
	'prompts.getVersion': {
		method: 'GET',
		path: '/v1/prompt_versions/{version_id}',
		riskLevel: 'read',
		description: 'Gives one version of a prompt.',
	},
	'prompts.getByTag': {
		method: 'GET',
		path: '/v1/prompts/{prompt}/tags/{tag}',
		riskLevel: 'read',
		description:
			'Gives the version of a prompt that has a tag, such as production.',
	},
	'prompts.getLatest': {
		method: 'GET',
		path: '/v1/prompts/{prompt}/latest',
		riskLevel: 'read',
		description: 'Gives the newest version of a prompt.',
	},
	'prompts.listTags': {
		method: 'GET',
		path: '/v1/prompt_versions/{version_id}/tags',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description: 'Lists the tags of one version.',
	},
	'prompts.setTag': {
		method: 'POST',
		path: '/v1/prompt_versions/{version_id}/tags',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Puts a tag on a version, and takes it off the version that had it. Apps that read this tag use the new version at once. A tag that Phoenix made for an evaluator is refused: evaluators.updateLlm changes what an evaluator asks and checks the prompt first.',
	},
	'prompts.removeTag': {
		method: 'DELETE',
		path: '/v1/prompt_versions/{version_id}/tags/{tag}',
		query: ['change_evaluator'],
		empty: true,
		riskLevel: 'destructive',
		description:
			'Takes a tag off a prompt. Apps that read this tag find nothing then. A tag that Phoenix made for an evaluator is refused, because without it the evaluator follows the newest version of the prompt.',
	},
	'prompts.clone': {
		method: 'POST',
		path: '/v1/prompts/{prompt}/clone',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copies a prompt with all versions, without tags. A name that is taken is refused.',
	},
	'prompts.update': {
		method: 'PATCH',
		path: '/v1/prompts/{prompt}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the description or facts of a prompt. Fields left out stay.',
	},
	'prompts.delete': {
		method: 'DELETE',
		path: '/v1/prompts/{prompt}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a prompt for good, with all versions and tags. Apps that read it fail. One that an evaluator uses is refused.',
	},
	'projects.list': {
		method: 'GET',
		path: '/v1/projects',
		query: ['cursor', 'limit', 'include_experiment_projects', 'name_contains'],
		riskLevel: 'read',
		description: 'Lists projects.',
	},
	'projects.create': {
		method: 'POST',
		path: '/v1/projects',
		body: 'json',
		riskLevel: 'write',
		description: 'Makes an empty project. A name that is taken is refused.',
	},
	'projects.get': {
		method: 'GET',
		path: '/v1/projects/{project}',
		riskLevel: 'read',
		description: 'Gives one project.',
	},
	'projects.update': {
		method: 'PUT',
		path: '/v1/projects/{project}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the description of a project. Its name cannot be changed. Needs the key of an administrator.',
	},
	'projects.delete': {
		method: 'DELETE',
		path: '/v1/projects/{project}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a project for good, with all its traces, chats, annotations and evaluators. Needs the key of an administrator. One that holds the traces of an evaluator is refused: projectEvaluators.delete takes that away.',
	},
	'modelProviders.list': {
		method: 'GET',
		path: '/v1/model_providers',
		query: ['model_type'],
		riskLevel: 'read',
		description: 'Lists the providers of models this server knows.',
	},
	'modelProviders.listCustom': {
		method: 'GET',
		path: '/v1/custom_model_providers',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the providers of models your team added, without their keys.',
	},
	'sessions.get': {
		method: 'GET',
		path: '/v1/sessions/{session_id}',
		riskLevel: 'read',
		description: 'Gives one chat with its traces and tokens.',
	},
	'sessions.delete': {
		method: 'DELETE',
		path: '/v1/sessions/{session_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a chat for good, with its traces, spans and annotations.',
	},
	'sessions.deleteMany': {
		method: 'POST',
		path: '/v1/sessions/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes chats for good, with their traces, spans and annotations. Unknown ones are skipped without a word.',
	},
	'sessions.list': {
		method: 'GET',
		path: '/v1/projects/{project}/sessions',
		query: ['cursor', 'limit', 'order', 'filter'],
		riskLevel: 'read',
		description: 'Lists chats of a project with their traces and tokens.',
	},
	'annotations.addToSessions': {
		method: 'POST',
		path: '/v1/session_annotations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves verdicts on chats. A verdict on the same chat with the same name and identifier is replaced.',
	},
	'notes.addToSession': {
		method: 'POST',
		path: '/v1/session_notes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Writes a note on a chat. A note with the same identifier is replaced.',
	},
	'annotations.addToDocuments': {
		method: 'POST',
		path: '/v1/document_annotations',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Saves verdicts on documents a span found. One on the same document with the same name is replaced.',
	},
	'account.get': {
		method: 'GET',
		path: '/v1/user',
		riskLevel: 'read',
		description: 'Shows whose key this is and which role they have.',
	},
	'users.list': {
		method: 'GET',
		path: '/v1/users',
		query: ['cursor', 'limit'],
		riskLevel: 'read',
		description:
			'Lists the people on the server. Needs the key of an administrator.',
	},
	'users.create': {
		method: 'POST',
		path: '/v1/users',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Adds a person who can sign in with a password you choose. Needs the key of an administrator.',
	},
	'users.delete': {
		method: 'DELETE',
		path: '/v1/users/{user_id}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a person for good. Their keys stop working. Needs the key of an administrator.',
	},
} as const satisfies Record<string, Route>;
