// Generated with endpoints/operation-types.ts from VlmRun's OpenAPI spec:
// one entry per operation in vlmrun-manifest.json. Risk levels follow
// .github/PLUGIN_PR_RULES.md (R8).
import type {
	RequiredPluginEndpointMeta,
	RequiredPluginEndpointSchemas,
} from 'corsair/core';
import { vlmrunSchemaEntry } from './openapi-schema';
import { createVlmRunOperation as op } from './operations';

export const vlmrunEndpointsNested = {
	agentChat: {
		create: op('agentChat.create'),
	},
	agentExecutions: {
		create: op('agentExecutions.create'),
		get: op('agentExecutions.get'),
		list: op('agentExecutions.list'),
	},
	agents: {
		create: op('agents.create'),
		getModel: op('agents.getModel'),
		list: op('agents.list'),
		listModels: op('agents.listModels'),
		lookup: op('agents.lookup'),
	},
	artifacts: {
		download: op('artifacts.download'),
	},
	audio: {
		generate: op('audio.generate'),
	},
	chats: {
		list: op('chats.list'),
		listMessages: op('chats.listMessages'),
	},
	decisions: {
		create: op('decisions.create'),
		listModels: op('decisions.listModels'),
	},
	documents: {
		generate: op('documents.generate'),
	},
	domains: {
		getSchema: op('domains.getSchema'),
		list: op('domains.list'),
	},
	embeddings: {
		create: op('embeddings.create'),
	},
	evaluations: {
		optimize: op('evaluations.optimize'),
		rerun: op('evaluations.rerun'),
		run: op('evaluations.run'),
	},
	feedback: {
		list: op('feedback.list'),
		submit: op('feedback.submit'),
	},
	files: {
		createUploadUrl: op('files.createUploadUrl'),
		delete: op('files.delete'),
		findByHash: op('files.findByHash'),
		get: op('files.get'),
		list: op('files.list'),
		upload: op('files.upload'),
		verifyUpload: op('files.verifyUpload'),
	},
	gatewayChat: {
		create: op('gatewayChat.create'),
	},
	gatewayCompletions: {
		get: op('gatewayCompletions.get'),
	},
	gatewayFiles: {
		get: op('gatewayFiles.get'),
		upload: op('gatewayFiles.upload'),
	},
	gatewayModels: {
		get: op('gatewayModels.get'),
		list: op('gatewayModels.list'),
	},
	health: {
		get: op('health.get'),
	},
	hub: {
		getVersion: op('hub.getVersion'),
	},
	images: {
		generate: op('images.generate'),
	},
	models: {
		list: op('models.list'),
	},
	predictions: {
		get: op('predictions.get'),
		getDomain: op('predictions.getDomain'),
		list: op('predictions.list'),
	},
	skills: {
		create: op('skills.create'),
		get: op('skills.get'),
		getDownloadUrl: op('skills.getDownloadUrl'),
		list: op('skills.list'),
		lookup: op('skills.lookup'),
		update: op('skills.update'),
	},
	transcriptions: {
		create: op('transcriptions.create'),
	},
	videos: {
		generate: op('videos.generate'),
	},
} as const;

export const vlmrunEndpointSchemas = {
	'agentChat.create': vlmrunSchemaEntry('agentChat.create'),
	'agentExecutions.create': vlmrunSchemaEntry('agentExecutions.create'),
	'agentExecutions.get': vlmrunSchemaEntry('agentExecutions.get'),
	'agentExecutions.list': vlmrunSchemaEntry('agentExecutions.list'),
	'agents.create': vlmrunSchemaEntry('agents.create'),
	'agents.getModel': vlmrunSchemaEntry('agents.getModel'),
	'agents.list': vlmrunSchemaEntry('agents.list'),
	'agents.listModels': vlmrunSchemaEntry('agents.listModels'),
	'agents.lookup': vlmrunSchemaEntry('agents.lookup'),
	'artifacts.download': vlmrunSchemaEntry('artifacts.download'),
	'audio.generate': vlmrunSchemaEntry('audio.generate'),
	'chats.list': vlmrunSchemaEntry('chats.list'),
	'chats.listMessages': vlmrunSchemaEntry('chats.listMessages'),
	'decisions.create': vlmrunSchemaEntry('decisions.create'),
	'decisions.listModels': vlmrunSchemaEntry('decisions.listModels'),
	'documents.generate': vlmrunSchemaEntry('documents.generate'),
	'domains.getSchema': vlmrunSchemaEntry('domains.getSchema'),
	'domains.list': vlmrunSchemaEntry('domains.list'),
	'embeddings.create': vlmrunSchemaEntry('embeddings.create'),
	'evaluations.optimize': vlmrunSchemaEntry('evaluations.optimize'),
	'evaluations.rerun': vlmrunSchemaEntry('evaluations.rerun'),
	'evaluations.run': vlmrunSchemaEntry('evaluations.run'),
	'feedback.list': vlmrunSchemaEntry('feedback.list'),
	'feedback.submit': vlmrunSchemaEntry('feedback.submit'),
	'files.createUploadUrl': vlmrunSchemaEntry('files.createUploadUrl'),
	'files.delete': vlmrunSchemaEntry('files.delete'),
	'files.findByHash': vlmrunSchemaEntry('files.findByHash'),
	'files.get': vlmrunSchemaEntry('files.get'),
	'files.list': vlmrunSchemaEntry('files.list'),
	'files.upload': vlmrunSchemaEntry('files.upload'),
	'files.verifyUpload': vlmrunSchemaEntry('files.verifyUpload'),
	'gatewayChat.create': vlmrunSchemaEntry('gatewayChat.create'),
	'gatewayCompletions.get': vlmrunSchemaEntry('gatewayCompletions.get'),
	'gatewayFiles.get': vlmrunSchemaEntry('gatewayFiles.get'),
	'gatewayFiles.upload': vlmrunSchemaEntry('gatewayFiles.upload'),
	'gatewayModels.get': vlmrunSchemaEntry('gatewayModels.get'),
	'gatewayModels.list': vlmrunSchemaEntry('gatewayModels.list'),
	'health.get': vlmrunSchemaEntry('health.get'),
	'hub.getVersion': vlmrunSchemaEntry('hub.getVersion'),
	'images.generate': vlmrunSchemaEntry('images.generate'),
	'models.list': vlmrunSchemaEntry('models.list'),
	'predictions.get': vlmrunSchemaEntry('predictions.get'),
	'predictions.getDomain': vlmrunSchemaEntry('predictions.getDomain'),
	'predictions.list': vlmrunSchemaEntry('predictions.list'),
	'skills.create': vlmrunSchemaEntry('skills.create'),
	'skills.get': vlmrunSchemaEntry('skills.get'),
	'skills.getDownloadUrl': vlmrunSchemaEntry('skills.getDownloadUrl'),
	'skills.list': vlmrunSchemaEntry('skills.list'),
	'skills.lookup': vlmrunSchemaEntry('skills.lookup'),
	'skills.update': vlmrunSchemaEntry('skills.update'),
	'transcriptions.create': vlmrunSchemaEntry('transcriptions.create'),
	'videos.generate': vlmrunSchemaEntry('videos.generate'),
} satisfies RequiredPluginEndpointSchemas<typeof vlmrunEndpointsNested>;

export const vlmrunEndpointMeta = {
	'agentChat.create': {
		riskLevel: 'destructive',
		description:
			'Handle chat completion requests. Supports both authenticated and public (unauthenticated) requests. Guest users are limited to the playground UI path at $0.50/day per IP and browser fingerprint. Authenticated free users are not subject to a daily chat cap after they sign in.',
	},
	'agentExecutions.create': {
		riskLevel: 'destructive',
		description:
			'Start a paid execution of a selected agent with a prompt and any referenced files.',
	},
	'agentExecutions.get': {
		riskLevel: 'read',
		description: 'Get agent execution by ID.',
	},
	'agentExecutions.list': {
		riskLevel: 'read',
		description:
			'Get all agent executions for the user organization with pagination.',
	},
	'agents.create': {
		riskLevel: 'destructive',
		description:
			'Save an agent definition in the organization for use in later executions.',
	},
	'agents.getModel': {
		riskLevel: 'read',
		description:
			'Get model information. The request uses your VLM Run organization key.',
	},
	'agents.list': {
		riskLevel: 'read',
		description: 'List the configured agents accessible to your organization.',
	},
	'agents.listModels': {
		riskLevel: 'read',
		description: 'List all available models.',
	},
	'agents.lookup': {
		riskLevel: 'read',
		description:
			'Find an existing agent using the lookup fields in the request.',
	},
	'artifacts.download': {
		riskLevel: 'destructive',
		description:
			'Download a generated file using its object ID and either its chat session ID or agent execution ID.',
	},
	'audio.generate': {
		riskLevel: 'destructive',
		description: 'Generate structured prediction for the given audio file.',
	},
	'chats.list': {
		riskLevel: 'read',
		description: 'List all chat threads for a user.',
	},
	'chats.listMessages': {
		riskLevel: 'read',
		description:
			'Get the chat messages or history for a session. Supports both authenticated and public (unauthenticated) requests. - Authenticated users can access their own chats or public chats - Guest users can only access public chats - Superusers can access any chat - Token-bearing sessions require a matching session_token for non-owner access.',
	},
	'decisions.create': {
		riskLevel: 'destructive',
		description:
			'Send state and typed questions to a Decision model and receive typed answers with probabilities.',
	},
	'decisions.listModels': {
		riskLevel: 'read',
		description:
			'List models that can answer structured Gateway Decisions requests.',
	},
	'documents.generate': {
		riskLevel: 'destructive',
		description: 'Generate structured prediction for the given document.',
	},
	'domains.getSchema': {
		riskLevel: 'read',
		description:
			'Get the JSON schema for a given domain (document.invoice, document.receipt, etc).',
	},
	'domains.list': {
		riskLevel: 'read',
		description: 'Get the list of supported domains.',
	},
	'embeddings.create': {
		riskLevel: 'destructive',
		description:
			'Generate and return embeddings for text or media using a Gateway model.',
	},
	'evaluations.optimize': {
		riskLevel: 'destructive',
		description:
			'Optimize a skill using evaluation data. Fetches model responses and human corrections for the given skill, runs LLM-based optimization to improve the prompt and JSON schema, and saves a new skill version with the same name.',
	},
	'evaluations.rerun': {
		riskLevel: 'destructive',
		description:
			'Re-run an evaluation with a different skill. If skill_id is omitted the source skill is optimized first. Returns the skill_id immediately while processing continues in the background. Poll the evaluation run by ID to check completion status.',
	},
	'evaluations.run': {
		riskLevel: 'destructive',
		description:
			'Run evaluation with pluggable evaluators (field_accuracy, fuzzy_field_match, llm_judge, equals_expected). Set infer_corrections=true for notes-only feedback. Returns immediately with status=running. Poll by ID for completion.',
	},
	'feedback.list': {
		riskLevel: 'read',
		description: 'Get all feedbacks for a specific entity by its ID.',
	},
	'feedback.submit': {
		riskLevel: 'write',
		description: 'Submit feedback for a request, execution, or chat by its ID.',
	},
	'files.createUploadUrl': {
		riskLevel: 'destructive',
		description: 'Generate a presigned URL for file upload.',
	},
	'files.delete': {
		riskLevel: 'destructive',
		description:
			'Delete a file by ID. Only available for Pro and Enterprise users.',
	},
	'files.findByHash': {
		riskLevel: 'destructive',
		description: 'Check if a file exists by its md5 hash.',
	},
	'files.get': {
		riskLevel: 'destructive',
		description:
			'Get a file by ID. The request uses your VLM Run organization key.',
	},
	'files.list': {
		riskLevel: 'destructive',
		description: 'Get all files uploaded by the user with pagination.',
	},
	'files.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file. The request uses your VLM Run organization key.',
	},
	'files.verifyUpload': {
		riskLevel: 'destructive',
		description: 'Verify file upload after presigned URL upload.',
	},
	'gatewayChat.create': {
		riskLevel: 'destructive',
		description:
			'Generate a non-streamed chat completion with a Gateway vision or language model.',
	},
	'gatewayCompletions.get': {
		riskLevel: 'read',
		description:
			'Read usage and cost details for a completion served by the Gateway.',
	},
	'gatewayFiles.get': {
		riskLevel: 'destructive',
		description:
			'Get information about a file previously uploaded to the Gateway.',
	},
	'gatewayFiles.upload': {
		riskLevel: 'destructive',
		description:
			'Upload a file to use as a model input in a new Gateway request.',
	},
	'gatewayModels.get': {
		riskLevel: 'read',
		description:
			'Retrieve capabilities and configuration for a Gateway model ID.',
	},
	'gatewayModels.list': {
		riskLevel: 'read',
		description:
			'List the model IDs and capabilities available on the VLM Run Gateway.',
	},
	'health.get': {
		riskLevel: 'read',
		description: 'Check the VLM Run Agents service health.',
	},
	'hub.getVersion': {
		riskLevel: 'read',
		description:
			'Read the version and basic metadata of the hosted schema hub.',
	},
	'images.generate': {
		riskLevel: 'destructive',
		description: 'Generate structured prediction for the given image.',
	},
	'models.list': {
		riskLevel: 'read',
		description: 'Get the list of supported models.',
	},
	'predictions.get': {
		riskLevel: 'read',
		description: 'Get prediction JSON by request ID.',
	},
	'predictions.getDomain': {
		riskLevel: 'read',
		description:
			'Get the domain name and additional info for a prediction by its ID.',
	},
	'predictions.list': {
		riskLevel: 'read',
		description: 'Get all predictions uploaded by the user with pagination.',
	},
	'skills.create': {
		riskLevel: 'destructive',
		description:
			'Create a skill from a file, prompt, or chat session. Three creation modes (provide exactly one source): A. file_id: Use an already-uploaded skill zip (must contain SKILL.md). B. prompt (+ optional json_schema): Auto-generate SKILL.md and schema.json, package and upload. C. session_id: Retrieve chat history as the prompt, auto-generate SKILL.md. All modes produce a skill zip stored in GCS and deduplicate by content hash.',
	},
	'skills.get': {
		riskLevel: 'read',
		description:
			"Get a skill by ID. - Authenticated user: can access their org's skills and public skills. - Guest / unauthenticated user: can only access public skills.",
	},
	'skills.getDownloadUrl': {
		riskLevel: 'destructive',
		description: 'Get a presigned download URL for a skill zip file.',
	},
	'skills.list': {
		riskLevel: 'read',
		description:
			"List all skills from the database. - Authenticated user: returns their org's skills + public skills. - Guest user: returns public skills only (guest org has no skills). Query parameters: - limit/offset: Pagination controls. - order_by: Sort field (created_at, updated_at, name). Default: created_at. - descending: Sort direction. Default: true. - grouped: When true, returns only the latest version of each skill name.",
	},
	'skills.lookup': {
		riskLevel: 'read',
		description: 'Lookup a skill by ID, name, or name+version.',
	},
	'skills.update': {
		riskLevel: 'destructive',
		description:
			'Create a new version of an existing skill. This creates a NEW database record with: - A new unique ID - The same name as the original skill - A new auto-generated version (format: YYYYMMDD-<8-char-sha256>) Workflow: 1. Upload new skill zip via POST /v1/files -> get file_id 2. Call this endpoint with the original skill_id and new file_id to create a new version.',
	},
	'transcriptions.create': {
		riskLevel: 'destructive',
		description:
			'Upload a supported audio file and transcribe spoken audio with a Gateway model.',
	},
	'videos.generate': {
		riskLevel: 'destructive',
		description: 'Generate structured prediction for the given video file.',
	},
} as const satisfies RequiredPluginEndpointMeta<typeof vlmrunEndpointsNested>;
