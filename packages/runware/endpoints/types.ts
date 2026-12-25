import { FileInputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) =>
			!/^\.{1,2}$|[\\/%?#;\s\u0000-\u001f\u007f]|\[set\]/i.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values that depend on the model or the app.
const open = z.json();
// Named values that depend on the model or the app.
const map = z.record(z.string(), z.json());
const uuid = z.uuid();
/** Every other training model is paid by the step. */
const PAID_PER_RUN = ['exactly:illustrative@training'];
/** The root, a dot or a star would empty the volume. */
const filePath = z
	.string()
	.refine(
		(path) => /[^\s./*\\]/.test(path) && !path.split('/').includes('..'),
		'Name a file or a folder in the volume',
	);
/** Slashes stay in the path of the request, so each part is checked. */
const endpointPath = z
	.string()
	.max(255)
	.regex(/^(?!\.{1,2}(?:\/|$))[\w.~-]+(?:\/(?!\.{1,2}(?:\/|$))[\w.~-]+)*$/);
/** Set by the plugin: a webhook or an upload address would send results elsewhere. */
const OURS =
	'taskType taskUUID model inputs apiKey webhookURL uploadEndpoint deliveryMethod outputType includeCost numberResults'.split(
		' ',
	);
const more = (...typed: string[]) =>
	z
		.record(z.string(), z.json())
		.refine(
			(value) =>
				!Object.keys(value).some((name) => [...OURS, ...typed].includes(name)),
			'This has an argument of its own, or the plugin sets it',
		);

const taskResultReply = z.looseObject({
	taskType: text.nullish(),
	taskUUID: text.nullish(),
	status: text.nullish(),
	progress: open.nullish(),
	text: text.nullish(),
	cost: count.nullish(),
	listCost: open.nullish(),
	seed: open.nullish(),
	imageUUID: id.nullish(),
	imageURL: text.nullish(),
	videoUUID: id.nullish(),
	videoURL: text.nullish(),
	audioUUID: id.nullish(),
	audioURL: text.nullish(),
	maskImageUUID: id.nullish(),
	maskImageURL: text.nullish(),
	guideImageUUID: id.nullish(),
	guideImageURL: text.nullish(),
	inputImageUUID: id.nullish(),
	NSFWContent: open.nullish(),
	outputs: open.nullish(),
	usage: open.nullish(),
	structuredData: open.nullish(),
	structuredPrompt: open.nullish(),
	detections: open.nullish(),
	air: open.nullish(),
	finishReason: open.nullish(),
	reasoningContent: open.nullish(),
});
const taskErrorReply = z.looseObject({
	code: text.nullish(),
	message: text.nullish(),
	parameter: text.nullish(),
	status: text.nullish(),
	taskType: text.nullish(),
	taskUUID: text.nullish(),
	documentation: text.nullish(),
	retryable: flag.nullish(),
	retryAfter: count.nullish(),
});
const foundModelReply = z.looseObject({
	air: text.nullish(),
	name: text.nullish(),
	category: text.nullish(),
	architecture: text.nullish(),
	capabilities: z.array(open).nullish(),
	source: text.nullish(),
	private: flag.nullish(),
	isFavorite: flag.nullish(),
	provider: text.nullish(),
	version: text.nullish(),
	type: text.nullish(),
	shortDescription: text.nullish(),
	comment: text.nullish(),
	tags: z.array(open).nullish(),
	positiveTriggerWords: text.nullish(),
	defaultWidth: count.nullish(),
	defaultHeight: count.nullish(),
	defaultSteps: count.nullish(),
	defaultCFG: count.nullish(),
	defaultScheduler: text.nullish(),
	defaultStrength: count.nullish(),
	defaultWeight: count.nullish(),
});
const appReply = z.looseObject({
	appId: id.nullish(),
	regions: z.array(text).nullish(),
	environment: text.nullish(),
	appName: text.nullish(),
	configuration: z
		.looseObject({
			id: id.nullish(),
			appId: id.nullish(),
			computeType: text.nullish(),
			gpuType: text.nullish(),
			fallbackGpuType: text.nullish(),
			gpusPerWorker: count.nullish(),
			minWorkers: count.nullish(),
			maxWorkers: count.nullish(),
			minAvailableWorkers: count.nullish(),
			availableWorkersPct: count.nullish(),
			idleTtlSecs: count.nullish(),
			scalingDelaySecs: count.nullish(),
			concurrency: count.nullish(),
			requestTimeoutSecs: count.nullish(),
			startupTimeoutSecs: count.nullish(),
			shmSizeMib: count.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
		})
		.nullish(),
	health: z
		.looseObject({
			state: text.nullish(),
			reason: text.nullish(),
			since: text.nullish(),
			observedAt: text.nullish(),
			applicationLine: text.nullish(),
			explanations: z
				.array(
					z.looseObject({
						type: text.nullish(),
						message: text.nullish(),
						nextStep: text.nullish(),
						workers: count.nullish(),
						since: text.nullish(),
					}),
				)
				.nullish(),
			directModelDownload: z
				.looseObject({ message: text.nullish(), nextStep: text.nullish() })
				.nullish(),
		})
		.nullish(),
	effectiveMaxWorkers: count.nullish(),
	runtime: z
		.looseObject({
			activeWorkers: count.nullish(),
			servingWorkers: count.nullish(),
			answeringVersionId: id.nullish(),
			provisionedGpuCount: count.nullish(),
			calculatedAt: text.nullish(),
			requests24h: count.nullish(),
			errorRate24h: count.nullish(),
			averageRequestDuration24h: count.nullish(),
			queueDepth: count.nullish(),
		})
		.nullish(),
	secrets: z
		.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		)
		.nullish(),
	environmentVariables: z
		.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		)
		.nullish(),
	status: text.nullish(),
	isFavorite: flag.nullish(),
	activeVersionId: id.nullish(),
	mounts: z
		.array(
			z.looseObject({
				kind: text.nullish(),
				name: text.nullish(),
				mountPath: text.nullish(),
				readOnly: flag.nullish(),
				deleted: flag.nullish(),
			}),
		)
		.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const appEventReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	workerId: id.nullish(),
	endpointId: id.nullish(),
	type: text.nullish(),
	message: text.nullish(),
	createdAt: text.nullish(),
});
const logEntryReply = z.looseObject({
	time: count.nullish(),
	level: text.nullish(),
	body: text.nullish(),
	fields: map.nullish(),
});
const endpointReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	path: text.nullish(),
	default: flag.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	runtime: z
		.looseObject({
			status: text.nullish(),
			requestsPerMinute: count.nullish(),
			p95RequestDuration: count.nullish(),
			p99RequestDuration: count.nullish(),
		})
		.nullish(),
});
const versionReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	versionNumber: count.nullish(),
	buildId: id.nullish(),
	gpuType: text.nullish(),
	author: z
		.looseObject({
			kind: text.nullish(),
			id: id.nullish(),
			displayName: text.nullish(),
		})
		.nullish(),
	buildDurationMs: count.nullish(),
	changes: z
		.looseObject({
			imageChanged: flag.nullish(),
			workerConfig: z
				.array(
					z.looseObject({
						field: text.nullish(),
						from: text.nullish(),
						to: text.nullish(),
					}),
				)
				.nullish(),
			environmentVariables: z
				.looseObject({
					added: z.array(text).nullish(),
					removed: z.array(text).nullish(),
					changed: z.array(text).nullish(),
				})
				.nullish(),
			endpoints: z
				.looseObject({
					added: z.array(text).nullish(),
					removed: z.array(text).nullish(),
					changed: z.array(text).nullish(),
				})
				.nullish(),
			caches: z
				.looseObject({
					added: z.array(text).nullish(),
					removed: z.array(text).nullish(),
					changed: z.array(text).nullish(),
				})
				.nullish(),
		})
		.nullish(),
	createdAt: text.nullish(),
	mounts: z
		.array(
			z.looseObject({
				kind: text.nullish(),
				name: text.nullish(),
				mountPath: text.nullish(),
				readOnly: flag.nullish(),
				deleted: flag.nullish(),
			}),
		)
		.nullish(),
});
const buildReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	source: z.looseObject({ type: text.nullish() }).nullish(),
	triggeredBy: z
		.looseObject({
			kind: text.nullish(),
			id: id.nullish(),
			displayName: text.nullish(),
		})
		.nullish(),
	status: text.nullish(),
	versionId: id.nullish(),
	versionNumber: count.nullish(),
	error: text.nullish(),
	failureSlug: text.nullish(),
	exitCode: count.nullish(),
	logTail: text.nullish(),
	sourceImages: z
		.array(z.looseObject({ reference: text.nullish(), digest: text.nullish() }))
		.nullish(),
	durationMs: count.nullish(),
	phases: z
		.array(
			z.looseObject({
				name: text.nullish(),
				startedAt: text.nullish(),
				completedAt: text.nullish(),
				outcome: text.nullish(),
			}),
		)
		.nullish(),
	createdAt: text.nullish(),
	completedAt: text.nullish(),
});
const workerReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	versionId: id.nullish(),
	podName: text.nullish(),
	nodeName: text.nullish(),
	status: text.nullish(),
	statusReason: text.nullish(),
	statusOccurredAt: text.nullish(),
	gpuCount: count.nullish(),
	gpuType: text.nullish(),
	gpuAvailability: text.nullish(),
	lastSeenAt: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	mounts: z
		.array(
			z.looseObject({
				name: text.nullish(),
				mountPath: text.nullish(),
				manifestSha256: text.nullish(),
			}),
		)
		.nullish(),
});
const appTaskReply = z.looseObject({
	id: id.nullish(),
	status: text.nullish(),
	queueDepth: count.nullish(),
	appId: id.nullish(),
	endpointPath: text.nullish(),
	endpointId: id.nullish(),
	output: open.nullish(),
	outputOmitted: flag.nullish(),
	error: text.nullish(),
	createdAt: text.nullish(),
	completedAt: text.nullish(),
});
const variableReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	key: text.nullish(),
	value: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const environmentReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	oidcSubjectPrefix: text.nullish(),
	isDefault: flag.nullish(),
	maxConcurrentWorkers: count.nullish(),
	maxConcurrentGpus: count.nullish(),
	monthlyBudget: z
		.looseObject({ amount: text.nullish(), currency: text.nullish() })
		.nullish(),
	budgetAlertPercents: z.array(count).nullish(),
	pauseAtBudget: flag.nullish(),
	unauthenticatedAccess: text.nullish(),
	resolved: z
		.looseObject({
			maxConcurrentWorkers: count.nullish(),
			maxConcurrentGpus: count.nullish(),
			unauthenticatedAccess: text.nullish(),
		})
		.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const gpuTypeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	memory: text.nullish(),
	availability: text.nullish(),
	multiGpuSupport: flag.nullish(),
	gpusPerWorker: z.array(count).nullish(),
	deletedAt: text.nullish(),
	regions: z.array(text).nullish(),
	pricing: z
		.looseObject({
			id: id.nullish(),
			perSecond: text.nullish(),
			effectiveFrom: text.nullish(),
		})
		.nullish(),
});
const regionReply = z.looseObject({
	code: text.nullish(),
	name: text.nullish(),
});
const secretReply = z.looseObject({
	id: id.nullish(),
	environment: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	metadata: map.nullish(),
	headerNames: z.array(text).nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	appCount: count.nullish(),
});
const secretUseReply = z.looseObject({
	appId: id.nullish(),
	appName: text.nullish(),
	environment: text.nullish(),
	envVarName: text.nullish(),
});
const secret2Reply = z.looseObject({
	id: id.nullish(),
	environment: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	metadata: map.nullish(),
	headerNames: z.array(text).nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	envVarName: text.nullish(),
});
const secret3Reply = z.looseObject({
	id: id.nullish(),
	environment: text.nullish(),
	name: text.nullish(),
	type: text.nullish(),
	metadata: map.nullish(),
	headerNames: z.array(text).nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const connectorReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	kind: text.nullish(),
	audience: text.nullish(),
	aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
	gcp: z
		.looseObject({
			workloadIdentityProvider: text.nullish(),
			serviceAccountEmail: text.nullish(),
		})
		.nullish(),
	issuer: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const appConnectorReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	kind: text.nullish(),
	audience: text.nullish(),
	aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
	gcp: z
		.looseObject({
			workloadIdentityProvider: text.nullish(),
			serviceAccountEmail: text.nullish(),
		})
		.nullish(),
	issuer: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
	subject: text.nullish(),
	subjectPattern: text.nullish(),
});
const sourceReply = z.looseObject({
	id: id.nullish(),
	sourceType: text.nullish(),
	byteLength: count.nullish(),
	sha256: text.nullish(),
	createdAt: text.nullish(),
});
const usageEventReply = z.looseObject({
	id: id.nullish(),
	appId: id.nullish(),
	environment: text.nullish(),
	workerId: id.nullish(),
	eventType: text.nullish(),
	gpuCount: count.nullish(),
	gpuType: text.nullish(),
	pricePerSecond: z
		.looseObject({ amount: text.nullish(), currency: text.nullish() })
		.nullish(),
	occurredAt: text.nullish(),
	createdAt: text.nullish(),
});
const reservedReply = z.looseObject({
	gpuType: text.nullish(),
	region: text.nullish(),
	terms: z
		.array(
			z.looseObject({
				id: id.nullish(),
				gpuCount: count.nullish(),
				startsAt: text.nullish(),
				endsAt: text.nullish(),
			}),
		)
		.nullish(),
	committedGpuCount: count.nullish(),
	coveredGpuCount: count.nullish(),
	unusedGpuCount: count.nullish(),
	paygOverflowGpuCount: count.nullish(),
	from: text.nullish(),
	to: text.nullish(),
	coveredGpuMilliseconds: count.nullish(),
	paygGpuMilliseconds: count.nullish(),
	paygSpend: z
		.looseObject({ amount: text.nullish(), currency: text.nullish() })
		.nullish(),
	coveredValue: z
		.looseObject({ amount: text.nullish(), currency: text.nullish() })
		.nullish(),
	calculatedAt: text.nullish(),
});
const auditLogReply = z.looseObject({
	id: id.nullish(),
	occurredAt: text.nullish(),
	action: text.nullish(),
	status: text.nullish(),
	actor: z
		.looseObject({
			kind: text.nullish(),
			id: id.nullish(),
			name: text.nullish(),
		})
		.nullish(),
	source: text.nullish(),
	clientAddress: text.nullish(),
	environment: z
		.looseObject({ id: id.nullish(), name: text.nullish() })
		.nullish(),
	targets: z
		.array(z.looseObject({ type: text.nullish(), id: id.nullish() }))
		.nullish(),
	detail: map.nullish(),
	requestId: id.nullish(),
});
const volumeReply = z.looseObject({
	id: id.nullish(),
	name: text.nullish(),
	environment: text.nullish(),
	description: text.nullish(),
	status: text.nullish(),
	logicalBytes: count.nullish(),
	fileCount: count.nullish(),
	manifestSha256: text.nullish(),
	createdAt: text.nullish(),
	updatedAt: text.nullish(),
});
const volumeFileReply = z.looseObject({
	path: text.nullish(),
	mode: count.nullish(),
	size: count.nullish(),
	sha256: text.nullish(),
});

export const runwareEndpointInputSchemas = {
	'images.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as bytedance:seedream@5.0-flash.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What the picture shows.'),
		negativePrompt: z.string().min(1).optional().describe('What to keep out.'),
		width: z.number().int().min(1).max(32000).optional().describe('In pixels.'),
		height: z
			.number()
			.int()
			.min(1)
			.max(32000)
			.optional()
			.describe('In pixels.'),
		resolution: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Such as 1080p for a video or 2K for a picture, in place of width and height.',
			),
		steps: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('More steps take longer.'),
		CFGScale: z
			.number()
			.min(0)
			.max(100)
			.optional()
			.describe('How closely to follow the prompt.'),
		seed: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The same seed gives a similar result.'),
		strength: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('How far to move away from seedImage, from 0 to 1.'),
		numberResults: z
			.number()
			.int()
			.min(1)
			.max(20)
			.optional()
			.describe('How many to make, 1 without it. Each one is paid.'),
		outputFormat: z
			.enum(['JPG', 'PNG', 'WEBP', 'SVG', 'GIF', 'TIFF'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map
			.optional()
			.describe(
				'Pictures to work from, such as {"referenceImages": ["https://example.org/a.jpg"]}, or seedImage and maskImage. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more(
			'positivePrompt',
			'negativePrompt',
			'width',
			'height',
			'resolution',
			'steps',
			'CFGScale',
			'seed',
			'strength',
			'numberResults',
			'outputFormat',
			'settings',
			'ttl',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'videos.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as klingai:kling-video@2.6-standard.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What happens in the video.'),
		negativePrompt: z.string().min(1).optional().describe('What to keep out.'),
		width: z.number().int().min(1).max(32000).optional().describe('In pixels.'),
		height: z
			.number()
			.int()
			.min(1)
			.max(32000)
			.optional()
			.describe('In pixels.'),
		resolution: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Such as 1080p for a video or 2K for a picture, in place of width and height.',
			),
		duration: z
			.union([z.number().min(1).max(300), z.enum(['auto'])])
			.optional()
			.describe(
				'In seconds. Paid by the second on most models. Without it the model picks, often 5 seconds. Some models take auto.',
			),
		fps: z.number().min(1).max(240).optional().describe('Frames each second.'),
		seed: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The same seed gives a similar result.'),
		numberResults: z
			.number()
			.int()
			.min(1)
			.max(4)
			.optional()
			.describe('How many to make, 1 without it. Each one is paid.'),
		outputFormat: z
			.enum(['MP4', 'WEBM', 'MOV'])
			.optional()
			.describe('File type of the result.'),
		speech: map
			.optional()
			.describe('What is said and by which voice, for models that speak.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map
			.optional()
			.describe(
				'Such as {"frameImages": [{"image": "https://example.org/a.jpg", "frame": "first"}]}, referenceImages, video or audio. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more(
			'positivePrompt',
			'negativePrompt',
			'width',
			'height',
			'resolution',
			'duration',
			'fps',
			'seed',
			'numberResults',
			'outputFormat',
			'speech',
			'settings',
			'ttl',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'audio.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as minimax:music@2.6.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What it sounds like.'),
		negativePrompt: z.string().min(1).optional().describe('What to keep out.'),
		duration: z.number().min(1).max(300).optional().describe('In seconds.'),
		seed: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The same seed gives a similar result.'),
		numberResults: z
			.number()
			.int()
			.min(1)
			.max(4)
			.optional()
			.describe('How many to make, 1 without it. Each one is paid.'),
		outputFormat: z
			.enum(['MP3', 'WAV', 'FLAC', 'OGG', 'MP4', 'MOV', 'WEBM'])
			.optional()
			.describe('File type of the result.'),
		speech: map
			.optional()
			.describe(
				'For speech: the text and the voice, such as {"text": "Hello", "voice": "…"}.',
			),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map
			.optional()
			.describe(
				'Such as {"audio": "https://example.org/song.mp3"}, referenceAudios or video. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more(
			'positivePrompt',
			'negativePrompt',
			'duration',
			'seed',
			'numberResults',
			'outputFormat',
			'speech',
			'settings',
			'ttl',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'text.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as anthropic:claude@haiku-4.5.',
			),
		messages: z
			.array(
				z.strictObject({
					role: z.enum(['user', 'assistant']),
					content: z.string().min(1),
				}),
			)
			.min(1)
			.describe('The conversation. The last message is from user.'),
		jsonSchema: map
			.optional()
			.describe('JSON schema the answer has to follow, for outputFormat JSON.'),
		outputFormat: z
			.enum(['TEXT', 'JSON'])
			.optional()
			.describe('TEXT without it.'),
		numberResults: z
			.number()
			.int()
			.min(1)
			.max(4)
			.optional()
			.describe('How many to make, 1 without it. Each one is paid.'),
		seed: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The same seed gives a similar result.'),
		tools: z
			.array(map)
			.optional()
			.describe('Tools the model may ask for, by its schema.'),
		toolChoice: map
			.optional()
			.describe('Which tool to use, such as {"type": "auto"}.'),
		settings: map
			.optional()
			.describe(
				'Settings of the model, such as systemPrompt and maxTokens. models.getSchema lists them.',
			),
		inputs: map
			.optional()
			.describe(
				'Such as {"images": ["https://example.org/a.jpg"]}, documents, videos or audios. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		options: more(
			'messages',
			'jsonSchema',
			'outputFormat',
			'numberResults',
			'seed',
			'tools',
			'toolChoice',
			'settings',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'worlds.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as alibaba:happyoyster@1.5-adventure.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What the world looks like.'),
		resolution: z.enum(['480p', '720p']).optional(),
		duration: z
			.number()
			.int()
			.min(60)
			.max(600)
			.optional()
			.describe('In seconds. Paid by the second, 60 without it.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'Such as {"frameImages": ["https://example.org/a.jpg"]} or a worldId. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('positivePrompt', 'resolution', 'duration', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'models3d.generate': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as tencent:hunyuan-3d@3.1-rapid.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What the object is.'),
		negativePrompt: z.string().min(1).optional().describe('What to keep out.'),
		seed: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('The same seed gives a similar result.'),
		numberResults: z
			.number()
			.int()
			.min(1)
			.max(4)
			.optional()
			.describe('How many to make, 1 without it. Each one is paid.'),
		outputFormat: z
			.enum(['GLB', 'FBX', 'OBJ', 'USDZ', 'USD', '3MF', 'STL'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map
			.optional()
			.describe(
				'Such as {"images": ["https://example.org/a.jpg"]} or meshFile. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more(
			'positivePrompt',
			'negativePrompt',
			'seed',
			'numberResults',
			'outputFormat',
			'settings',
			'ttl',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'media.upscale': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:504@1.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What to bring out, for models that take it.'),
		upscaleFactor: z
			.number()
			.min(1)
			.max(16)
			.optional()
			.describe('How many times larger.'),
		targetMegapixels: z
			.number()
			.int()
			.min(1)
			.max(128)
			.optional()
			.describe('Size of the result.'),
		width: z.number().int().min(1).max(32000).optional().describe('In pixels.'),
		height: z
			.number()
			.int()
			.min(1)
			.max(32000)
			.optional()
			.describe('In pixels.'),
		resolution: z
			.string()
			.min(1)
			.optional()
			.describe('For a video, such as 1080p.'),
		fps: z
			.number()
			.min(1)
			.max(240)
			.optional()
			.describe('For a video, frames each second.'),
		outputFormat: z
			.enum(['JPG', 'PNG', 'WEBP', 'MP4', 'WEBM', 'MOV'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'{"image": "https://example.org/a.jpg"} or video. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more(
			'positivePrompt',
			'upscaleFactor',
			'targetMegapixels',
			'width',
			'height',
			'resolution',
			'fps',
			'outputFormat',
			'settings',
			'ttl',
		)
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'media.removeBackground': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:112@5.',
			),
		outputFormat: z
			.enum(['PNG', 'WEBP', 'JPG', 'WEBM', 'MOV'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'{"image": "https://example.org/a.jpg"} or video. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('outputFormat', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'media.caption': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:152@2.',
			),
		prompt: z
			.string()
			.min(1)
			.optional()
			.describe('What to say about it, for models that take a question.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'{"image": "https://example.org/a.jpg"} or audio. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		options: more('prompt', 'settings')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'media.process': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:ffmpeg@0.',
			),
		outputFormat: z
			.enum([
				'MP4',
				'WEBM',
				'MOV',
				'MKV',
				'MP3',
				'WAV',
				'AAC',
				'FLAC',
				'OGG',
				'PNG',
				'JPG',
				'WEBP',
			])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('filterComplex, maps and outputOptions of FFmpeg.'),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('outputFormat', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
		inputs: z
			.strictObject({
				media: z
					.array(
						z.strictObject({
							url: z.string().min(1),
							options: z.array(z.string()).optional(),
						}),
					)
					.min(1)
					.max(10),
			})
			.describe(
				'The files, in the order FFmpeg numbers them. options go before the file, one word each.',
			),
	}),
	'images.mask': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:35@6.',
			),
		outputFormat: z
			.enum(['JPG', 'PNG', 'WEBP'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'{"image": "https://example.org/a.jpg"}. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('outputFormat', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'images.preprocess': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:controlnet-preprocess@depth.',
			),
		outputFormat: z
			.enum(['JPG', 'PNG', 'WEBP'])
			.optional()
			.describe('File type of the result.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map.describe(
			'{"image": "https://example.org/a.jpg"}. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
		),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('outputFormat', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'images.vectorize': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as recraft:1@1.',
			),
		positivePrompt: z
			.string()
			.min(1)
			.optional()
			.describe('What it shows, for models that take words.'),
		width: z.number().int().min(1).max(32000).optional().describe('In pixels.'),
		height: z
			.number()
			.int()
			.min(1)
			.max(32000)
			.optional()
			.describe('In pixels.'),
		settings: map
			.optional()
			.describe('Settings of the model. models.getSchema lists them.'),
		inputs: map
			.optional()
			.describe(
				'Such as {"image": "https://example.org/a.jpg"}. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
		ttl: z
			.number()
			.int()
			.min(60)
			.optional()
			.describe(
				'Seconds the result stays online. Without it 7 days, or 60 seconds on an account with Zero Data Retention.',
			),
		options: more('positivePrompt', 'width', 'height', 'settings', 'ttl')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'prompts.enhance': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The model as models.search gives it in air, such as runware:llama-3.1-8b@prompt-enhancer.',
			),
		prompt: z.string().min(1).max(300),
		promptMaxLength: z
			.number()
			.int()
			.min(12)
			.max(400)
			.optional()
			.describe('Most tokens in the result.'),
		promptVersions: z
			.number()
			.int()
			.min(1)
			.max(5)
			.optional()
			.describe('How many versions to write.'),
		options: more('prompt', 'promptMaxLength', 'promptVersions')
			.optional()
			.describe(
				'Other parameters of the model, under the names models.getSchema lists.',
			),
		taskUUID: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
			),
	}),
	'models.train': z
		.strictObject({
			model: z
				.string()
				.min(1)
				.describe(
					'The model as models.search gives it in air, such as runware:flux-1-dev@style-lora-training.',
				),
			importModel: z
				.strictObject({
					air: z
						.string()
						.min(1)
						.describe(
							'Id of the new model. It starts with the AIRSource of account.getDetails, such as acme:42@1.',
						),
					name: z.string().min(2).max(255),
					version: z.string().min(1).optional(),
					shortDescription: z.string().optional(),
				})
				.describe('The model that comes out.'),
			triggerWord: z
				.string()
				.min(3)
				.max(100)
				.optional()
				.describe('Word that calls up what was learned.'),
			trainingSteps: z
				.number()
				.int()
				.min(10)
				.max(4000)
				.optional()
				.describe(
					'Each step is paid. Needed for every model that is paid by the step.',
				),
			learningRate: z.number().min(1e-5).max(0.01).optional(),
			inputs: map.describe(
				'{"dataset": "https://example.org/set.zip"}, with checkpoint to go on from a LoRA trained before. A picture or file is given by its address, by the mediaUUID from media.upload or as a data URI.',
			),
			options: more(
				'importModel',
				'triggerWord',
				'trainingSteps',
				'learningRate',
			)
				.optional()
				.describe(
					'Other parameters of the model, under the names models.getSchema lists.',
				),
			taskUUID: uuid
				.optional()
				.describe(
					'Your own UUID for the task. Sending an image or video task twice with one UUID runs it once. Runware does not say so for other work, so look it up first, as a repeat can be paid twice. A new one is made without it.',
				),
		})
		.refine(
			(v) => v.trainingSteps !== undefined || PAID_PER_RUN.includes(v.model),
			'Give trainingSteps: each step is paid, and the model would take 100 to 1,000',
		),
	'tasks.getResult': z.strictObject({
		taskUUID: uuid.describe('The taskUUID of the task.'),
	}),
	'tasks.getDetails': z.strictObject({
		taskUUID: uuid.describe('The taskUUID of the task.'),
	}),
	'models.search': z.strictObject({
		search: z
			.string()
			.min(2)
			.max(48)
			.optional()
			.describe('Part of the name, description or air.'),
		source: z.enum(['official', 'community']).optional(),
		category: z
			.enum(['checkpoint', 'lora', 'lycoris', 'vae', 'embeddings'])
			.optional(),
		architecture: z.string().min(1).optional().describe('Such as flux-1-dev.'),
		capabilities: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Such as ["text-to-video"].'),
		visibility: z
			.enum(['public', 'private', 'favorite', 'owned'])
			.optional()
			.describe('owned finds your own.'),
		sort: z
			.enum([
				'_score',
				'popularity',
				'-popularity',
				'name',
				'-name',
				'addedUnixTimestamp',
				'-addedUnixTimestamp',
				'updatedDateUnixTimestamp',
				'-updatedDateUnixTimestamp',
			])
			.optional()
			.describe(
				'A minus turns the order around. popularity already starts with the most popular.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		offset: z
			.number()
			.int()
			.min(0)
			.max(10000)
			.optional()
			.describe('How many to skip.'),
	}),
	'models.getSchema': z.strictObject({
		model: z
			.string()
			.min(1)
			.describe(
				'The air of an official model, or the architecture of a community model.',
			),
	}),
	'models.upload': z.strictObject({
		name: z.string().min(2),
		version: z.string().min(1).describe('Such as v1.'),
		category: z.enum(['checkpoint', 'lora', 'lycoris', 'vae', 'embeddings']),
		architecture: z
			.string()
			.min(1)
			.describe('What it was made for, such as sdxl or flux-1-dev.'),
		downloadURL: z.string().min(1).describe('Address of the safetensors file.'),
		air: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Id for the model. It starts with the AIRSource of account.getDetails, such as acme:42@1.',
			),
		uniqueIdentifier: z
			.string()
			.optional()
			.describe('Your own id of the file, such as its hash.'),
		type: z
			.enum(['positive', 'negative'])
			.optional()
			.describe('For embeddings.'),
		shortDescription: z.string().optional(),
		comment: z.string().optional(),
		tags: z.array(z.string()).optional(),
		positiveTriggerWords: z.string().optional(),
		heroImageURL: z
			.string()
			.min(1)
			.optional()
			.describe('Address of a picture for it.'),
		defaultScheduler: z.string().optional(),
		defaultSteps: z.number().int().min(1).optional(),
		defaultCFG: z.number().min(0).optional(),
		defaultStrength: z.number().min(0).max(1).optional(),
		defaultWeight: z.number().optional(),
	}),
	'media.upload': z.strictObject({
		file: FileInputSchema.describe('The file, up to 50 MB.'),
	}),
	'media.delete': z.strictObject({
		mediaUUID: id.describe('From media.upload.'),
	}),
	'account.getDetails': z.strictObject({}),
	'account.getUsage': z.strictObject({
		startDate: z.iso
			.date()
			.optional()
			.describe('First day, such as 2026-12-01.'),
		endDate: z.iso
			.date()
			.optional()
			.describe('Last day, at most 30 days after the first.'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these models, by air.'),
		apiKeys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these keys, by UUID.'),
		groupBy: z
			.array(z.enum(['date', 'model', 'apiKey']))
			.min(1)
			.optional()
			.describe('date and model without it.'),
		timezone: z
			.string()
			.min(1)
			.optional()
			.describe('Such as Europe/Paris. UTC without it.'),
	}),
	'account.getPerformance': z.strictObject({
		startDate: z.iso
			.date()
			.optional()
			.describe('First day, such as 2026-12-01.'),
		endDate: z.iso
			.date()
			.optional()
			.describe('Last day, at most 30 days after the first.'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these models, by air.'),
		apiKeys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these keys, by UUID.'),
		groupBy: z
			.array(z.enum(['date', 'model', 'apiKey']))
			.min(1)
			.optional()
			.describe('date and model without it.'),
		timezone: z
			.string()
			.min(1)
			.optional()
			.describe('Such as Europe/Paris. UTC without it.'),
	}),
	'account.getErrors': z.strictObject({
		startDate: z.iso
			.date()
			.optional()
			.describe('First day, such as 2026-12-01.'),
		endDate: z.iso
			.date()
			.optional()
			.describe('Last day, at most 30 days after the first.'),
		models: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these models, by air.'),
		apiKeys: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these keys, by UUID.'),
		groupBy: z
			.array(z.enum(['date', 'model', 'apiKey']))
			.min(1)
			.optional()
			.describe('date and model without it.'),
		timezone: z
			.string()
			.min(1)
			.optional()
			.describe('Such as Europe/Paris. UTC without it.'),
	}),
	'apps.list': z.strictObject({
		q: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Part of the name or appId.'),
		status: z
			.enum([
				'initializing',
				'active',
				'stopping',
				'stopped',
				'deleting',
				'deleted',
				'failed',
			])
			.optional(),
		gpuType: z
			.string()
			.min(1)
			.max(64)
			.optional()
			.describe('Id from gpuTypes.list.'),
		favorite: z.boolean().optional(),
		sort: z
			.enum(['createdAt', 'name'])
			.optional()
			.describe(
				'createdAt starts with the newest. Favorites come first in both.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.create': z.strictObject({
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		appId: id.describe('Id of the app. It cannot change.'),
		appName: z.string().min(1),
		configuration: z
			.strictObject({
				gpuType: z.string().min(1).max(64).describe('Id from gpuTypes.list.'),
				fallbackGpuType: z
					.string()
					.min(1)
					.max(64)
					.optional()
					.describe(
						'Used when the first type is not free. It is charged at its own rate, also when that is higher.',
					),
				gpusPerWorker: z
					.union([z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
					.optional()
					.describe('1, 2, 4 or 8.'),
				minWorkers: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Workers that always run and always cost. 0 without it.'),
				maxWorkers: z.number().int().min(1),
				minAvailableWorkers: z
					.number()
					.int()
					.min(0)
					.optional()
					.describe('Idle workers to keep ready while there is work.'),
				availableWorkersPct: z
					.number()
					.int()
					.min(0)
					.max(100)
					.optional()
					.describe('The same as a percentage of the demand.'),
				idleTtlSecs: z
					.number()
					.int()
					.min(1)
					.describe(
						'Seconds without work before the last worker stops, with minWorkers 0. At least 15 count.',
					),
				scalingDelaySecs: z
					.number()
					.int()
					.min(1)
					.describe(
						'Seconds of lower demand before workers stop. At least 90 count.',
					),
				concurrency: z
					.number()
					.int()
					.min(1)
					.max(1024)
					.optional()
					.describe('Requests one worker takes at a time.'),
				requestTimeoutSecs: z
					.number()
					.int()
					.min(1)
					.max(900)
					.optional()
					.describe('Longest a request may run.'),
				startupTimeoutSecs: z
					.number()
					.int()
					.min(1)
					.max(2400)
					.optional()
					.describe('Longest a worker may take to load.'),
				shmSizeMib: z
					.number()
					.int()
					.min(64)
					.optional()
					.describe('Shared memory of a worker.'),
			})
			.describe('Workers and limits.'),
		appSource: z
			.union([
				z.strictObject({
					type: z.enum(['code']),
					source: z.strictObject({
						baseImage: z.string().min(1).max(512),
						requirements: z.array(z.string()).optional(),
						codebase: z.strictObject({
							sourceId: id,
							modelFile: z.string().min(1).max(512),
						}),
						sourceImageCredential: z
							.strictObject({ secretName: z.string().min(1) })
							.optional(),
					}),
				}),
				z.strictObject({
					type: z.enum(['container']),
					source: z.strictObject({
						sourceId: id,
						sourceImageCredential: z
							.strictObject({ secretName: z.string().min(1) })
							.optional(),
					}),
				}),
			])
			.describe(
				'What to build, from sources.list. For type code: baseImage, requirements and codebase with sourceId and modelFile. For type container: sourceId.',
			),
		regions: z
			.array(z.string().min(1))
			.min(1)
			.max(8)
			.optional()
			.describe('Codes from regions.list, ["global"] without it.'),
		secrets: z
			.array(
				z.strictObject({
					secretName: z.string().min(1).max(128),
					envVarName: z.string().min(1).max(128).optional(),
				}),
			)
			.optional()
			.describe(
				'Secrets to give the app, by name. envVarName gives one another name in the app.',
			),
		environmentVariables: z
			.record(z.string(), z.string())
			.optional()
			.describe('Plain values by name. Keys belong in secrets.'),
		mounts: z
			.array(
				z.strictObject({
					kind: z.enum(['volume', 'cache']),
					name: z.string().min(1).max(63).optional(),
					mountPath: z.string().min(2).max(2048),
				}),
			)
			.max(30)
			.optional()
			.describe('Volumes by name, and caches.'),
	}),
	'apps.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.update': z
		.strictObject({
			appId: segment.describe('The appId from apps.list.'),
			environment: z
				.string()
				.min(1)
				.max(63)
				.optional()
				.describe('The environment, production without it.'),
			appName: z.string().min(1).optional(),
			configuration: z
				.strictObject({
					gpuType: z
						.string()
						.min(1)
						.max(64)
						.optional()
						.describe('Id from gpuTypes.list.'),
					fallbackGpuType: z
						.string()
						.max(64)
						.optional()
						.describe(
							'Used when the first type is not free. It is charged at its own rate, also when that is higher. An empty text removes it.',
						),
					gpusPerWorker: z
						.union([z.literal(1), z.literal(2), z.literal(4), z.literal(8)])
						.optional()
						.describe('1, 2, 4 or 8.'),
					minWorkers: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Workers that always run and always cost.'),
					maxWorkers: z.number().int().min(1).optional(),
					minAvailableWorkers: z
						.number()
						.int()
						.min(0)
						.optional()
						.describe('Idle workers to keep ready while there is work.'),
					availableWorkersPct: z
						.number()
						.int()
						.min(0)
						.max(100)
						.optional()
						.describe('The same as a percentage of the demand.'),
					idleTtlSecs: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Seconds without work before the last worker stops, with minWorkers 0. At least 15 count.',
						),
					scalingDelaySecs: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Seconds of lower demand before workers stop. At least 90 count.',
						),
					concurrency: z
						.number()
						.int()
						.min(1)
						.max(1024)
						.optional()
						.describe('Requests one worker takes at a time.'),
					requestTimeoutSecs: z
						.number()
						.int()
						.min(1)
						.max(900)
						.optional()
						.describe('Longest a request may run.'),
					startupTimeoutSecs: z
						.number()
						.int()
						.min(1)
						.max(2400)
						.optional()
						.describe('Longest a worker may take to load.'),
					shmSizeMib: z
						.number()
						.int()
						.min(64)
						.optional()
						.describe('Shared memory of a worker.'),
				})
				.optional()
				.describe('Only what is given changes.'),
			appSource: z
				.union([
					z.strictObject({
						type: z.enum(['code']),
						source: z.strictObject({
							baseImage: z.string().min(1).max(512),
							requirements: z.array(z.string()).optional(),
							codebase: z.strictObject({
								sourceId: id,
								modelFile: z.string().min(1).max(512),
							}),
							sourceImageCredential: z
								.strictObject({ secretName: z.string().min(1) })
								.optional(),
						}),
					}),
					z.strictObject({
						type: z.enum(['container']),
						source: z.strictObject({
							sourceId: id,
							sourceImageCredential: z
								.strictObject({ secretName: z.string().min(1) })
								.optional(),
						}),
					}),
				])
				.optional()
				.describe(
					'What to build, from sources.list. For type code: baseImage, requirements and codebase with sourceId and modelFile. For type container: sourceId.',
				),
			mounts: z
				.array(
					z.strictObject({
						kind: z.enum(['volume', 'cache']),
						name: z.string().min(1).max(63).optional(),
						mountPath: z.string().min(2).max(2048),
					}),
				)
				.max(30)
				.optional()
				.describe(
					'All volumes of the app. Volumes that are not in the list are taken away.',
				),
		})
		.refine(
			({ appId: _0, environment: _1, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'apps.delete': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'apps.getSummary': z.strictObject({
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.deploy': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		versionNumber: z
			.number()
			.int()
			.min(1)
			.describe('A ready version from versions.list.'),
	}),
	'apps.stop': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.resume': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.favorite': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.unfavorite': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.listEvents': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		type: z.enum(['deploy', 'scaling', 'audit', 'error']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'apps.listErrors': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		window: z
			.enum(['1h', '6h', '24h', '7d', '30d'])
			.optional()
			.describe('24h without it.'),
		statusClass: z.enum(['4xx', '5xx']).optional().describe('Both without it.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'endpoints.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		path: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Only the endpoint with this path.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'endpoints.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		endpointId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'versions.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'versions.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		versionNumber: segment.describe('Number from versions.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'versions.delete': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		versionNumber: segment.describe('Number from versions.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'builds.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'builds.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		buildId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'builds.delete': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		buildId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'workers.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		versionId: id.optional().describe('Id from versions.list, or all.'),
		state: z
			.enum(['live', 'all'])
			.optional()
			.describe('all without it, with the stopped ones.'),
		status: z
			.enum([
				'pending',
				'pulling',
				'loading',
				'ready',
				'busy',
				'unhealthy',
				'draining',
				'stopping',
				'stopped',
			])
			.optional(),
		q: z.string().min(1).max(100).optional().describe('Part of an id or name.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'workers.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		workerId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'appTasks.start': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		payload: map.describe('What the endpoint takes.'),
		endpointPath: endpointPath
			.optional()
			.describe('Path from endpoints.list. The default endpoint without it.'),
		taskId: uuid
			.optional()
			.describe(
				'Your own UUID for the task. Sending it twice runs it once. A new one is made without it.',
			),
	}),
	'appTasks.get': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		taskId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'appTasks.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		status: z.enum(['pending', 'completed', 'failed', 'canceled']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'appTasks.cancel': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		taskId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'appTasks.cancelAll': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'environmentVariables.list': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'environmentVariables.getValue': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		variableName: z
			.string()
			.min(1)
			.max(255)
			.describe('Name from environmentVariables.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'environmentVariables.set': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		variableName: segment.describe('Name of the variable.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		value: z
			.string()
			.max(4096)
			.describe('Taken as it is. Keys belong in secrets.'),
	}),
	'environmentVariables.delete': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		variableName: segment.describe('Name of the variable.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'environments.list': z.strictObject({
		q: z.string().min(1).max(63).optional().describe('Part of the name.'),
	}),
	'environments.create': z
		.strictObject({
			name: z
				.string()
				.min(1)
				.max(63)
				.describe('Lowercase letters, digits, dots, hyphens and underscores.'),
			maxConcurrentWorkers: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Most workers at a time. The default of the organization without it.',
				),
			maxConcurrentGpus: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe(
					'Most GPUs at a time. The default of the organization without it.',
				),
			monthlyBudget: z
				.strictObject({
					amount: z.string().regex(/^\d+\.\d{1,6}$/),
					currency: z.enum(['USD']),
				})
				.nullable()
				.optional()
				.describe(
					'Budget for a month, such as {"amount": "500.00", "currency": "USD"}. It needs pauseAtBudget: without that Runware only emails and the apps run on. No limit without it.',
				),
			budgetAlertPercents: z
				.array(z.number().int().min(1).max(100))
				.max(10)
				.optional()
				.describe(
					'Percentages of the budget at which Runware emails the people of the organization. 50, 80 and 100 without it.',
				),
			pauseAtBudget: z
				.boolean()
				.optional()
				.describe(
					'true stops all apps of the environment when the budget is reached, false only sends emails. The count trails the use by a few minutes, so it can end a little higher.',
				),
		})
		.refine(
			(v) => !v.monthlyBudget || v.pauseAtBudget !== undefined,
			'Say with pauseAtBudget whether the apps stop when the budget is reached',
		),
	'environments.get': z.strictObject({
		environmentName: segment.describe('Name from environments.list.'),
	}),
	'environments.update': z
		.strictObject({
			environmentName: segment.describe('Name from environments.list.'),
			maxConcurrentWorkers: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Most workers at a time. null goes back to the default.'),
			maxConcurrentGpus: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Most GPUs at a time. null goes back to the default.'),
			monthlyBudget: z
				.strictObject({
					amount: z.string().regex(/^\d+\.\d{1,6}$/),
					currency: z.enum(['USD']),
				})
				.nullable()
				.optional()
				.describe(
					'Budget for a month, such as {"amount": "500.00", "currency": "USD"}. It needs pauseAtBudget: without that Runware only emails and the apps run on. null takes the limit away.',
				),
			budgetAlertPercents: z
				.array(z.number().int().min(1).max(100))
				.max(10)
				.optional()
				.describe(
					'Percentages of the budget at which Runware emails the people of the organization. An empty list sends none.',
				),
			pauseAtBudget: z
				.boolean()
				.optional()
				.describe(
					'true stops all apps of the environment when the budget is reached, false only sends emails. The count trails the use by a few minutes, so it can end a little higher.',
				),
		})
		.refine(
			({ environmentName: _0, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		)
		.refine(
			(v) => !v.monthlyBudget || v.pauseAtBudget !== undefined,
			'Say with pauseAtBudget whether the apps stop when the budget is reached',
		),
	'environments.delete': z.strictObject({
		environmentName: segment.describe('Name from environments.list.'),
	}),
	'environments.setUnauthenticatedAccess': z.strictObject({
		environmentName: segment.describe('Name from environments.list.'),
		unauthenticatedAccess: z
			.enum(['allow'])
			.nullable()
			.describe('null goes back to the default of the organization.'),
	}),
	'environmentDefaults.get': z.strictObject({}),
	'environmentDefaults.update': z
		.strictObject({
			maxConcurrentWorkers: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Most workers at a time. null means no limit.'),
			maxConcurrentGpus: z
				.number()
				.int()
				.min(0)
				.nullable()
				.optional()
				.describe('Most GPUs at a time. null means no limit.'),
		})
		.refine(
			(rest) => Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'environmentDefaults.setUnauthenticatedAccess': z.strictObject({
		unauthenticatedAccess: z.enum(['deny', 'allow']),
	}),
	'gpuTypes.list': z.strictObject({}),
	'gpuTypes.get': z.strictObject({ gpuTypeId: segment }),
	'regions.list': z.strictObject({}),
	'metrics.listQueries': z.strictObject({}),
	'metrics.getSeries': z.strictObject({
		queryId: segment.describe('Id from metrics.listQueries.'),
		window: z.enum(['1h', '6h', '24h', '7d', '30d']).describe('How far back.'),
		deployment: z
			.string()
			.min(6)
			.max(30)
			.optional()
			.describe('Only this app, by appId.'),
		endpoint: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this endpoint, by its id from endpoints.list. Needs deployment.',
			),
		statusClass: z.enum(['2xx', '4xx', '5xx']).optional(),
		worker: z
			.string()
			.min(1)
			.optional()
			.describe('Only this worker, by id. Needs deployment.'),
		appId: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'One line for each of these apps, for the metrics that start with apps_, with window 24h.',
			),
		endpointId: z
			.array(id)
			.min(1)
			.optional()
			.describe(
				'One line for each of these endpoints, for the metrics that start with endpoints_, with deployment.',
			),
		pinnedTo: z
			.number()
			.int()
			.min(0)
			.optional()
			.describe('Last time to read, to give several metrics the same end.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe(
				'Where the app of deployment runs, production without it. Without deployment most metrics count all environments.',
			),
	}),
	'logs.listEntries': z.strictObject({
		queryId: segment.describe('Id from metrics.listQueries.'),
		window: z.enum(['1h', '6h', '24h', '7d', '30d']).describe('How far back.'),
		deployment: z
			.string()
			.min(6)
			.max(30)
			.optional()
			.describe('Only this app, by appId.'),
		endpoint: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Only this endpoint, by its id from endpoints.list. Needs deployment.',
			),
		sort: z.enum(['newest', 'oldest']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'secrets.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'secrets.listApps': z.strictObject({
		secretName: segment.describe('Name from secrets.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'secrets.listByApp': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'secrets.attach': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		secretName: z.string().min(1).max(128).describe('Name from secrets.list.'),
		envVarName: z
			.string()
			.min(1)
			.max(128)
			.optional()
			.describe(
				'Name of the variable in the app. The name of the secret without it.',
			),
	}),
	'secrets.detach': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		secretName: segment.describe('Name from secrets.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'secrets.copy': z.strictObject({
		secretName: segment.describe('Name from secrets.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		targetEnvironments: z
			.array(z.string().min(1))
			.min(1)
			.max(100)
			.describe('Names from environments.list.'),
	}),
	'secrets.delete': z.strictObject({
		secretName: segment.describe('Name from secrets.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe('The environment, such as production.'),
	}),
	'connectors.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
	}),
	'connectors.create': z
		.strictObject({
			name: z.string().min(2).max(63),
			kind: z.enum(['aws', 'gcp', 'generic']),
			audience: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe(
					'Who the token is for. generic needs it. Leave it out for gcp, where it is always the provider.',
				),
			aws: z
				.strictObject({ roleArn: z.string().min(1).max(2048) })
				.optional()
				.describe(
					'For AWS: the role to take, as {"roleArn": "arn:aws:iam::…"}.',
				),
			gcp: z
				.strictObject({
					workloadIdentityProvider: z.string().min(1).max(512),
					serviceAccountEmail: z.string().min(1).max(256).optional(),
				})
				.optional()
				.describe(
					'For Google Cloud: workloadIdentityProvider, and serviceAccountEmail to act as that account.',
				),
		})
		.refine((v) => v.kind !== 'aws' || v.aws, 'aws needs its role')
		.refine((v) => v.kind !== 'gcp' || v.gcp, 'gcp needs its provider')
		.refine(
			(v) => v.kind !== 'generic' || v.audience,
			'generic needs an audience',
		),
	'connectors.get': z.strictObject({
		connectorName: segment.describe('Name from connectors.list.'),
	}),
	'connectors.update': z
		.strictObject({
			connectorName: segment.describe('Name from connectors.list.'),
			audience: z
				.string()
				.min(1)
				.max(256)
				.optional()
				.describe(
					'Who the token is for. generic needs it. Leave it out for gcp, where it is always the provider.',
				),
			aws: z
				.strictObject({ roleArn: z.string().min(1).max(2048) })
				.optional()
				.describe(
					'For AWS: the role to take, as {"roleArn": "arn:aws:iam::…"}.',
				),
			gcp: z
				.strictObject({
					workloadIdentityProvider: z.string().min(1).max(512).optional(),
					serviceAccountEmail: z.string().min(1).max(256).optional(),
				})
				.optional()
				.describe(
					'For Google Cloud: workloadIdentityProvider, and serviceAccountEmail to act as that account.',
				),
		})
		.refine(
			({ connectorName: _0, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		),
	'connectors.delete': z.strictObject({
		connectorName: segment.describe('Name from connectors.list.'),
	}),
	'connectors.listByApp': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'connectors.attach': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		connectorName: z
			.string()
			.min(2)
			.max(63)
			.describe('Name from connectors.list.'),
	}),
	'connectors.detach': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		connectorName: segment.describe('Name from connectors.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe(
				'The environment, such as production. It has to be named, as an app can run in several.',
			),
	}),
	'connectors.test': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		connectorName: segment.describe('Name from connectors.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'connectors.getTest': z.strictObject({
		appId: segment.describe('The appId from apps.list.'),
		connectorName: segment.describe('Name from connectors.list.'),
		testId: segment,
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'sources.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
	}),
	'sources.get': z.strictObject({ sourceId: segment }),
	'usage.list': z.strictObject({
		appId: id.optional().describe('Only this app.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe(
				'Where the app of appId runs, production without it. It narrows nothing without appId.',
			),
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time, such as 2026-12-01T00:00:00Z.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Before this time.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
	}),
	'usage.getSummary': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time, such as 2026-12-01T00:00:00Z.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Before this time.'),
		appId: id.optional().describe('Only this app.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe(
				'Only this environment. All without it, but production when appId is given.',
			),
		gpuType: z
			.string()
			.min(1)
			.max(64)
			.optional()
			.describe('Only this GPU type.'),
		groupBy: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe(
				'Such as app, environment, gpuType, day or hour. hour works for up to 48 hours.',
			),
		timezone: z
			.string()
			.min(1)
			.max(255)
			.optional()
			.describe('Such as Europe/Paris. UTC without it.'),
	}),
	'usage.getCreditPool': z.strictObject({}),
	'usage.listReservedCapacity': z.strictObject({
		from: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('From this time, such as 2026-12-01T00:00:00Z.'),
		to: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('Before this time.'),
	}),
	'auditLogs.list': z.strictObject({
		q: z
			.string()
			.min(1)
			.max(100)
			.optional()
			.describe('Part of an action, a name or an id.'),
		source: z.enum(['console', 'api']).optional(),
		status: z.enum(['success', 'denied']).optional(),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
	}),
	'volumes.getSettings': z.strictObject({}),
	'volumes.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'volumes.create': z.strictObject({
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
		name: z
			.string()
			.min(1)
			.max(63)
			.describe('Lowercase letters, digits, dots, hyphens and underscores.'),
		description: z.string().max(1024).optional(),
	}),
	'volumes.get': z.strictObject({
		volumeName: segment.describe('Name from volumes.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'volumes.update': z
		.strictObject({
			volumeName: segment.describe('Name from volumes.list.'),
			volumeId: id
				.optional()
				.describe(
					'The id of the volume from volumes.get, needed for a new name.',
				),
			environment: z
				.string()
				.min(1)
				.max(63)
				.optional()
				.describe('The environment, production without it.'),
			name: z.string().min(1).max(63).optional(),
			description: z
				.string()
				.max(1024)
				.nullable()
				.optional()
				.describe('null removes it.'),
		})
		.refine(
			({ volumeName: _0, environment: _1, volumeId: _2, ...rest }) =>
				Object.values(rest).some((v) => v !== undefined),
			'Give at least one value to change',
		)
		.refine(
			({ name, volumeId }) => name === undefined || volumeId !== undefined,
			'A new name needs volumeId',
		),
	'volumes.delete': z.strictObject({
		volumeName: segment.describe('Name from volumes.list.'),
		volumeId: id.describe(
			'The id of the volume from volumes.get, so that no other volume with this name is hit.',
		),
		confirmRollbackLoss: z
			.boolean()
			.optional()
			.describe(
				'Delete it although older versions of apps need it to be deployed again.',
			),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe('The environment, such as production.'),
	}),
	'volumes.listReferences': z.strictObject({
		volumeName: segment.describe('Name from volumes.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'volumes.listFiles': z.strictObject({
		volumeName: segment.describe('Name from volumes.list.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(100)
			.optional()
			.describe('20 without it.'),
		cursor: z
			.string()
			.min(1)
			.optional()
			.describe('nextCursor of the last reply.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.optional()
			.describe('The environment, production without it.'),
	}),
	'volumes.removeFiles': z.strictObject({
		volumeName: segment.describe('Name from volumes.list.'),
		environment: z
			.string()
			.min(1)
			.max(63)
			.describe('The environment, such as production.'),
		paths: z
			.array(filePath)
			.min(1)
			.max(1000)
			.describe(
				'Paths from volumes.listFiles. The root, a path of only dots, slashes or asterisks, and a path with a part between slashes that is only .. are refused.',
			),
		recursive: z
			.boolean()
			.optional()
			.describe('Let a path be a folder and remove everything in it.'),
		removalId: uuid
			.optional()
			.describe(
				'Your own UUID for this removal, to repeat it safely. A new one is made without it.',
			),
	}),
};

export const runwareEndpointOutputSchemas = {
	'images.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'videos.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'audio.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'text.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'worlds.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'models3d.generate': z.looseObject({ data: z.array(taskResultReply) }),
	'media.upscale': z.looseObject({ data: z.array(taskResultReply) }),
	'media.removeBackground': z.looseObject({ data: z.array(taskResultReply) }),
	'media.caption': z.looseObject({ data: z.array(taskResultReply) }),
	'media.process': z.looseObject({ data: z.array(taskResultReply) }),
	'images.mask': z.looseObject({ data: z.array(taskResultReply) }),
	'images.preprocess': z.looseObject({ data: z.array(taskResultReply) }),
	'images.vectorize': z.looseObject({ data: z.array(taskResultReply) }),
	'prompts.enhance': z.looseObject({ data: z.array(taskResultReply) }),
	'models.train': z.looseObject({ data: z.array(taskResultReply) }),
	'tasks.getResult': z.looseObject({
		data: z.array(taskResultReply).nullish(),
		errors: z.array(taskErrorReply).nullish(),
	}),
	'tasks.getDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				taskType: text.nullish(),
				taskUUID: id.nullish(),
				request: z.array(open).nullish(),
				response: open.nullish(),
			}),
		),
	}),
	'models.search': z.looseObject({
		data: z.array(
			z.looseObject({
				taskType: text.nullish(),
				totalResults: count.nullish(),
				results: z.array(foundModelReply).nullish(),
			}),
		),
	}),
	'models.getSchema': z.looseObject({
		model: text,
		name: text.nullish(),
		summary: text.nullish(),
		status: text.nullish(),
		operation: text.nullish(),
		pricing: open.nullish(),
		modes: open.nullish(),
		parameters: open,
	}),
	'models.upload': z.looseObject({
		data: z.array(
			z.looseObject({
				taskType: text.nullish(),
				taskUUID: id.nullish(),
				status: text.nullish(),
				message: text.nullish(),
				air: text.nullish(),
			}),
		),
	}),
	'media.upload': z.looseObject({
		data: z.array(
			z.looseObject({
				taskType: text.nullish(),
				operation: text.nullish(),
				mediaUUID: id.nullish(),
				mediaURL: text.nullish(),
			}),
		),
	}),
	'media.delete': z.looseObject({
		data: z.array(
			z.looseObject({
				taskType: text.nullish(),
				operation: text.nullish(),
				mediaUUID: id.nullish(),
				mediaURL: text.nullish(),
			}),
		),
	}),
	'account.getDetails': z.looseObject({
		data: z.array(
			z.looseObject({
				organizationName: text.nullish(),
				organizationUUID: id.nullish(),
				AIRSource: text.nullish(),
				balance: count.nullish(),
				team: z
					.array(
						z.looseObject({
							name: text.nullish(),
							email: text.nullish(),
							roles: z.array(text).nullish(),
							joinedAt: text.nullish(),
						}),
					)
					.nullish(),
				apiKeys: z
					.array(
						z.looseObject({
							apiKey: text.nullish(),
							name: text.nullish(),
							description: text.nullish(),
							enabled: flag.nullish(),
							createdAt: text.nullish(),
							lastUsedAt: text.nullish(),
							requests: count.nullish(),
						}),
					)
					.nullish(),
				usage: z
					.looseObject({
						today: z
							.looseObject({
								credits: count.nullish(),
								requests: count.nullish(),
							})
							.nullish(),
						last7Days: z
							.looseObject({
								credits: count.nullish(),
								requests: count.nullish(),
							})
							.nullish(),
						last30Days: z
							.looseObject({
								credits: count.nullish(),
								requests: count.nullish(),
							})
							.nullish(),
						total: z
							.looseObject({
								credits: count.nullish(),
								requests: count.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'account.getUsage': z.looseObject({
		data: z.array(
			z.looseObject({
				operation: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
				usage: z
					.looseObject({
						timeseries: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						model: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						apiKey: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'account.getPerformance': z.looseObject({
		data: z.array(
			z.looseObject({
				operation: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
				usage: z
					.looseObject({
						timeseries: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						model: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						apiKey: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'account.getErrors': z.looseObject({
		data: z.array(
			z.looseObject({
				operation: text.nullish(),
				startDate: text.nullish(),
				endDate: text.nullish(),
				usage: z
					.looseObject({
						timeseries: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						model: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
						apiKey: z
							.looseObject({
								data: z.array(open).nullish(),
								meta: open.nullish(),
							})
							.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'apps.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(appReply).nullish(),
		summary: z.looseObject({ total: count.nullish() }).nullish(),
	}),
	'apps.create': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.get': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.update': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.delete': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.getSummary': z.looseObject({
		activeApps: count,
		totalApps: count.nullish(),
		activeWorkers: count.nullish(),
		provisionedGpuCount: count.nullish(),
		requests24h: count.nullish(),
		errorRate24h: count.nullish(),
		spendToday: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		calculatedAt: text.nullish(),
	}),
	'apps.deploy': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.stop': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.resume': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.favorite': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.unfavorite': z.looseObject({
		appId: id.nullish(),
		regions: z.array(text),
		environment: text.nullish(),
		appName: text.nullish(),
		configuration: z
			.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				computeType: text.nullish(),
				gpuType: text.nullish(),
				fallbackGpuType: text.nullish(),
				gpusPerWorker: count.nullish(),
				minWorkers: count.nullish(),
				maxWorkers: count.nullish(),
				minAvailableWorkers: count.nullish(),
				availableWorkersPct: count.nullish(),
				idleTtlSecs: count.nullish(),
				scalingDelaySecs: count.nullish(),
				concurrency: count.nullish(),
				requestTimeoutSecs: count.nullish(),
				startupTimeoutSecs: count.nullish(),
				shmSizeMib: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		health: z
			.looseObject({
				state: text.nullish(),
				reason: text.nullish(),
				since: text.nullish(),
				observedAt: text.nullish(),
				applicationLine: text.nullish(),
				explanations: z
					.array(
						z.looseObject({
							type: text.nullish(),
							message: text.nullish(),
							nextStep: text.nullish(),
							workers: count.nullish(),
							since: text.nullish(),
						}),
					)
					.nullish(),
				directModelDownload: z
					.looseObject({ message: text.nullish(), nextStep: text.nullish() })
					.nullish(),
			})
			.nullish(),
		effectiveMaxWorkers: count.nullish(),
		runtime: z
			.looseObject({
				activeWorkers: count.nullish(),
				servingWorkers: count.nullish(),
				answeringVersionId: id.nullish(),
				provisionedGpuCount: count.nullish(),
				calculatedAt: text.nullish(),
				requests24h: count.nullish(),
				errorRate24h: count.nullish(),
				averageRequestDuration24h: count.nullish(),
				queueDepth: count.nullish(),
			})
			.nullish(),
		secrets: z.array(
			z.looseObject({
				id: id.nullish(),
				environment: text.nullish(),
				name: text.nullish(),
				type: text.nullish(),
				metadata: map.nullish(),
				headerNames: z.array(text).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				envVarName: text.nullish(),
			}),
		),
		environmentVariables: z.array(
			z.looseObject({
				id: id.nullish(),
				appId: id.nullish(),
				key: text.nullish(),
				value: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		status: text.nullish(),
		isFavorite: flag.nullish(),
		activeVersionId: id.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'apps.listEvents': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(appEventReply).nullish(),
	}),
	'apps.listErrors': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(logEntryReply),
	}),
	'endpoints.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(endpointReply).nullish(),
	}),
	'endpoints.get': z.looseObject({
		id: id,
		appId: id.nullish(),
		path: text.nullish(),
		default: flag.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		runtime: z
			.looseObject({
				status: text.nullish(),
				requestsPerMinute: count.nullish(),
				p95RequestDuration: count.nullish(),
				p99RequestDuration: count.nullish(),
			})
			.nullish(),
	}),
	'versions.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(versionReply),
		summary: z.looseObject({ total: count.nullish() }).nullish(),
	}),
	'versions.get': z.looseObject({
		id: id,
		appId: id.nullish(),
		versionNumber: count.nullish(),
		buildId: id.nullish(),
		gpuType: text.nullish(),
		author: z
			.looseObject({
				kind: text.nullish(),
				id: id.nullish(),
				displayName: text.nullish(),
			})
			.nullish(),
		buildDurationMs: count.nullish(),
		changes: z
			.looseObject({
				imageChanged: flag.nullish(),
				workerConfig: z
					.array(
						z.looseObject({
							field: text.nullish(),
							from: text.nullish(),
							to: text.nullish(),
						}),
					)
					.nullish(),
				environmentVariables: z
					.looseObject({
						added: z.array(text).nullish(),
						removed: z.array(text).nullish(),
						changed: z.array(text).nullish(),
					})
					.nullish(),
				endpoints: z
					.looseObject({
						added: z.array(text).nullish(),
						removed: z.array(text).nullish(),
						changed: z.array(text).nullish(),
					})
					.nullish(),
				caches: z
					.looseObject({
						added: z.array(text).nullish(),
						removed: z.array(text).nullish(),
						changed: z.array(text).nullish(),
					})
					.nullish(),
			})
			.nullish(),
		createdAt: text.nullish(),
		mounts: z
			.array(
				z.looseObject({
					kind: text.nullish(),
					name: text.nullish(),
					mountPath: text.nullish(),
					readOnly: flag.nullish(),
					deleted: flag.nullish(),
				}),
			)
			.nullish(),
	}),
	'versions.delete': z.null(),
	'builds.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(buildReply),
		summary: z
			.looseObject({ total: count.nullish(), versions: count.nullish() })
			.nullish(),
	}),
	'builds.get': z.looseObject({
		id: id.nullish(),
		appId: id.nullish(),
		source: z.looseObject({ type: text.nullish() }).nullish(),
		triggeredBy: z
			.looseObject({
				kind: text.nullish(),
				id: id.nullish(),
				displayName: text.nullish(),
			})
			.nullish(),
		status: text.nullish(),
		versionId: id.nullish(),
		versionNumber: count.nullish(),
		error: text.nullish(),
		failureSlug: text.nullish(),
		exitCode: count.nullish(),
		logTail: text.nullish(),
		sourceImages: z
			.array(
				z.looseObject({ reference: text.nullish(), digest: text.nullish() }),
			)
			.nullish(),
		durationMs: count.nullish(),
		phases: z.array(
			z.looseObject({
				name: text.nullish(),
				startedAt: text.nullish(),
				completedAt: text.nullish(),
				outcome: text.nullish(),
			}),
		),
		createdAt: text.nullish(),
		completedAt: text.nullish(),
	}),
	'builds.delete': z.null(),
	'workers.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(workerReply).nullish(),
	}),
	'workers.get': z.looseObject({
		id: id,
		appId: id.nullish(),
		versionId: id.nullish(),
		podName: text.nullish(),
		nodeName: text.nullish(),
		status: text.nullish(),
		statusReason: text.nullish(),
		statusOccurredAt: text.nullish(),
		gpuCount: count.nullish(),
		gpuType: text.nullish(),
		gpuAvailability: text.nullish(),
		lastSeenAt: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		mounts: z
			.array(
				z.looseObject({
					name: text.nullish(),
					mountPath: text.nullish(),
					manifestSha256: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'appTasks.start': z.looseObject({
		id: id,
		status: text.nullish(),
		queueDepth: count.nullish(),
		appId: id.nullish(),
		endpointPath: text.nullish(),
		endpointId: id.nullish(),
		output: open.nullish(),
		outputOmitted: flag.nullish(),
		error: text.nullish(),
		createdAt: text.nullish(),
		completedAt: text.nullish(),
	}),
	'appTasks.get': z.looseObject({
		id: id,
		status: text.nullish(),
		queueDepth: count.nullish(),
		appId: id.nullish(),
		endpointPath: text.nullish(),
		endpointId: id.nullish(),
		output: open.nullish(),
		outputOmitted: flag.nullish(),
		error: text.nullish(),
		createdAt: text.nullish(),
		completedAt: text.nullish(),
	}),
	'appTasks.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(appTaskReply).nullish(),
	}),
	'appTasks.cancel': z.looseObject({
		id: id,
		status: text.nullish(),
		queueDepth: count.nullish(),
		appId: id.nullish(),
		endpointPath: text.nullish(),
		endpointId: id.nullish(),
		output: open.nullish(),
		outputOmitted: flag.nullish(),
		error: text.nullish(),
		createdAt: text.nullish(),
		completedAt: text.nullish(),
	}),
	'appTasks.cancelAll': z.looseObject({ canceled: count }),
	'environmentVariables.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(variableReply).nullish(),
	}),
	'environmentVariables.getValue': z.looseObject({
		appId: id.nullish(),
		key: text,
		value: text,
		updatedAt: text.nullish(),
	}),
	'environmentVariables.set': z.looseObject({
		id: id.nullish(),
		appId: id.nullish(),
		key: text,
		value: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'environmentVariables.delete': z.null(),
	'environments.list': z.looseObject({ data: z.array(environmentReply) }),
	'environments.create': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		oidcSubjectPrefix: text.nullish(),
		isDefault: flag.nullish(),
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		monthlyBudget: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		budgetAlertPercents: z.array(count),
		pauseAtBudget: flag.nullish(),
		unauthenticatedAccess: text.nullish(),
		resolved: z
			.looseObject({
				maxConcurrentWorkers: count.nullish(),
				maxConcurrentGpus: count.nullish(),
				unauthenticatedAccess: text.nullish(),
			})
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'environments.get': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		oidcSubjectPrefix: text.nullish(),
		isDefault: flag.nullish(),
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		monthlyBudget: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		budgetAlertPercents: z.array(count),
		pauseAtBudget: flag.nullish(),
		unauthenticatedAccess: text.nullish(),
		resolved: z
			.looseObject({
				maxConcurrentWorkers: count.nullish(),
				maxConcurrentGpus: count.nullish(),
				unauthenticatedAccess: text.nullish(),
			})
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'environments.update': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		oidcSubjectPrefix: text.nullish(),
		isDefault: flag.nullish(),
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		monthlyBudget: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		budgetAlertPercents: z.array(count),
		pauseAtBudget: flag.nullish(),
		unauthenticatedAccess: text.nullish(),
		resolved: z
			.looseObject({
				maxConcurrentWorkers: count.nullish(),
				maxConcurrentGpus: count.nullish(),
				unauthenticatedAccess: text.nullish(),
			})
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'environments.delete': z.null(),
	'environments.setUnauthenticatedAccess': z.looseObject({
		id: id,
		name: text.nullish(),
		oidcSubjectPrefix: text.nullish(),
		isDefault: flag.nullish(),
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		monthlyBudget: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		budgetAlertPercents: z.array(count).nullish(),
		pauseAtBudget: flag.nullish(),
		unauthenticatedAccess: text.nullish(),
		resolved: z
			.looseObject({
				maxConcurrentWorkers: count.nullish(),
				maxConcurrentGpus: count.nullish(),
				unauthenticatedAccess: text.nullish(),
			})
			.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'environmentDefaults.get': z.looseObject({
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		unauthenticatedAccess: text,
	}),
	'environmentDefaults.update': z.looseObject({
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		unauthenticatedAccess: text,
	}),
	'environmentDefaults.setUnauthenticatedAccess': z.looseObject({
		maxConcurrentWorkers: count.nullish(),
		maxConcurrentGpus: count.nullish(),
		unauthenticatedAccess: text,
	}),
	'gpuTypes.list': z.looseObject({ data: z.array(gpuTypeReply) }),
	'gpuTypes.get': z.looseObject({
		id: id.nullish(),
		name: text.nullish(),
		memory: text.nullish(),
		availability: text.nullish(),
		multiGpuSupport: flag.nullish(),
		gpusPerWorker: z.array(count),
		deletedAt: text.nullish(),
		regions: z.array(text),
		pricing: z
			.looseObject({
				id: id.nullish(),
				perSecond: text.nullish(),
				effectiveFrom: text.nullish(),
			})
			.nullish(),
	}),
	'regions.list': z.looseObject({ data: z.array(regionReply) }),
	'metrics.listQueries': z.looseObject({
		metrics: z.array(
			z.looseObject({
				id: id.nullish(),
				unit: text.nullish(),
				aggregation: text.nullish(),
				windows: z.array(text).nullish(),
				selectors: z.array(text).nullish(),
				series: z.array(text).nullish(),
			}),
		),
		logs: z.array(
			z.looseObject({
				id: id.nullish(),
				unit: text.nullish(),
				aggregation: text.nullish(),
				windows: z.array(text).nullish(),
				selectors: z.array(text).nullish(),
				series: z.array(text).nullish(),
			}),
		),
	}),
	'metrics.getSeries': z.looseObject({
		query: text.nullish(),
		unit: text.nullish(),
		step_s: count.nullish(),
		aggregation: text.nullish(),
		window: z
			.looseObject({ from: count.nullish(), to: count.nullish() })
			.nullish(),
		t: z.array(count).nullish(),
		series: z.array(
			z.looseObject({
				id: id.nullish(),
				label: text.nullish(),
				v: z.array(count.nullable()).nullish(),
			}),
		),
	}),
	'logs.listEntries': z.looseObject({
		entries: z.array(
			z.looseObject({
				time: count.nullish(),
				level: text.nullish(),
				body: text.nullish(),
				fields: map.nullish(),
			}),
		),
		nextCursor: text.nullish(),
		prevCursor: text.nullish(),
	}),
	'secrets.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(secretReply).nullish(),
	}),
	'secrets.listApps': z.looseObject({
		inUse: flag.nullish(),
		lastUsedAt: text.nullish(),
		data: z.array(secretUseReply),
	}),
	'secrets.listByApp': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(secret2Reply).nullish(),
	}),
	'secrets.attach': z.null(),
	'secrets.detach': z.null(),
	'secrets.copy': z.looseObject({ data: z.array(secret3Reply) }),
	'secrets.delete': z.null(),
	'connectors.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(connectorReply).nullish(),
	}),
	'connectors.create': z.looseObject({
		id: id,
		name: text.nullish(),
		kind: text.nullish(),
		audience: text.nullish(),
		aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
		gcp: z
			.looseObject({
				workloadIdentityProvider: text.nullish(),
				serviceAccountEmail: text.nullish(),
			})
			.nullish(),
		issuer: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'connectors.get': z.looseObject({
		id: id,
		name: text.nullish(),
		kind: text.nullish(),
		audience: text.nullish(),
		aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
		gcp: z
			.looseObject({
				workloadIdentityProvider: text.nullish(),
				serviceAccountEmail: text.nullish(),
			})
			.nullish(),
		issuer: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'connectors.update': z.looseObject({
		id: id,
		name: text.nullish(),
		kind: text.nullish(),
		audience: text.nullish(),
		aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
		gcp: z
			.looseObject({
				workloadIdentityProvider: text.nullish(),
				serviceAccountEmail: text.nullish(),
			})
			.nullish(),
		issuer: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'connectors.delete': z.null(),
	'connectors.listByApp': z.looseObject({ data: z.array(appConnectorReply) }),
	'connectors.attach': z.looseObject({
		id: id,
		name: text.nullish(),
		kind: text.nullish(),
		audience: text.nullish(),
		aws: z.looseObject({ roleArn: text.nullish() }).nullish(),
		gcp: z
			.looseObject({
				workloadIdentityProvider: text.nullish(),
				serviceAccountEmail: text.nullish(),
			})
			.nullish(),
		issuer: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		subject: text.nullish(),
		subjectPattern: text.nullish(),
	}),
	'connectors.detach': z.null(),
	'connectors.test': z.looseObject({
		id: id,
		status: text.nullish(),
		reason: text.nullish(),
		stage: text.nullish(),
		code: text.nullish(),
		message: text.nullish(),
		troubleshooting: text.nullish(),
		identity: text.nullish(),
		createdAt: text.nullish(),
		deadlineAt: text.nullish(),
		finishedAt: text.nullish(),
	}),
	'connectors.getTest': z.looseObject({
		id: id,
		status: text.nullish(),
		reason: text.nullish(),
		stage: text.nullish(),
		code: text.nullish(),
		message: text.nullish(),
		troubleshooting: text.nullish(),
		identity: text.nullish(),
		createdAt: text.nullish(),
		deadlineAt: text.nullish(),
		finishedAt: text.nullish(),
	}),
	'sources.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(sourceReply).nullish(),
	}),
	'sources.get': z.looseObject({
		id: id,
		sourceType: text.nullish(),
		byteLength: count.nullish(),
		sha256: text.nullish(),
		createdAt: text.nullish(),
	}),
	'usage.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(usageEventReply).nullish(),
	}),
	'usage.getSummary': z.looseObject({
		from: text.nullish(),
		to: text.nullish(),
		buckets: z.array(
			z.looseObject({
				appId: id.nullish(),
				environment: text.nullish(),
				gpuType: text.nullish(),
				day: text.nullish(),
				hour: text.nullish(),
				coverage: text.nullish(),
				gpuMilliseconds: count.nullish(),
				paygSpend: z
					.looseObject({ amount: text.nullish(), currency: text.nullish() })
					.nullish(),
				paygEquivalentValue: z
					.looseObject({ amount: text.nullish(), currency: text.nullish() })
					.nullish(),
			}),
		),
		total: z
			.looseObject({
				appId: id.nullish(),
				environment: text.nullish(),
				gpuType: text.nullish(),
				day: text.nullish(),
				hour: text.nullish(),
				coverage: text.nullish(),
				gpuMilliseconds: count.nullish(),
				paygSpend: z
					.looseObject({ amount: text.nullish(), currency: text.nullish() })
					.nullish(),
				paygEquivalentValue: z
					.looseObject({ amount: text.nullish(), currency: text.nullish() })
					.nullish(),
			})
			.nullish(),
		calculatedAt: text.nullish(),
	}),
	'usage.getCreditPool': z.looseObject({
		collectionMode: text,
		status: text.nullish(),
		totalBalance: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		heldCredit: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		availableBalance: z
			.looseObject({ amount: text.nullish(), currency: text.nullish() })
			.nullish(),
		observedAt: text.nullish(),
	}),
	'usage.listReservedCapacity': z.looseObject({ data: z.array(reservedReply) }),
	'auditLogs.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(auditLogReply),
	}),
	'volumes.getSettings': z.looseObject({
		available: flag,
		limits: z
			.looseObject({
				maxStoredBytes: count.nullish(),
				maxFileBytes: count.nullish(),
				maxFilesPerVolume: count.nullish(),
				maxMountedBytesPerAppVersion: count.nullish(),
				uploadSessionTtlSeconds: count.nullish(),
			})
			.nullish(),
		usage: z.looseObject({ storedBytes: count.nullish() }).nullish(),
	}),
	'volumes.list': z.looseObject({
		nextCursor: text.nullish(),
		data: z.array(volumeReply),
	}),
	'volumes.create': z.looseObject({
		id: id,
		name: text.nullish(),
		environment: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		logicalBytes: count.nullish(),
		fileCount: count.nullish(),
		manifestSha256: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'volumes.get': z.looseObject({
		id: id,
		name: text.nullish(),
		environment: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		logicalBytes: count.nullish(),
		fileCount: count.nullish(),
		manifestSha256: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'volumes.update': z.looseObject({
		id: id,
		name: text.nullish(),
		environment: text.nullish(),
		description: text.nullish(),
		status: text.nullish(),
		logicalBytes: count.nullish(),
		fileCount: count.nullish(),
		manifestSha256: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'volumes.delete': z.null(),
	'volumes.listReferences': z.looseObject({
		nextCursor: text.nullish(),
		blocking: z.array(
			z.looseObject({
				appId: id.nullish(),
				appVersionNumber: count.nullish(),
				appDeleted: flag.nullish(),
				kind: text.nullish(),
			}),
		),
		rollbackTargets: z.array(
			z.looseObject({
				appId: id.nullish(),
				appVersionNumber: count.nullish(),
				appDeleted: flag.nullish(),
				kind: text.nullish(),
			}),
		),
	}),
	'volumes.listFiles': z.looseObject({
		nextCursor: text.nullish(),
		manifestSha256: text.nullish(),
		data: z.array(volumeFileReply),
	}),
	'volumes.removeFiles': z.looseObject({
		removalId: id.nullish(),
		volumeId: id.nullish(),
		changed: flag.nullish(),
		manifestSha256: text.nullish(),
		missingPaths: z.array(text),
	}),
};
