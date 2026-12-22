export const routes = {
	'user.getBalance': {
		method: 'GET',
		path: '/v1/user/balance',
		description:
			'Get the credit balance of the account/organization associated with the API key.',
		riskLevel: 'read',
		empty: false,
	},
	'user.getAccount': {
		method: 'GET',
		path: '/v1/user/account',
		description:
			'Get information about the account associated with the provided API key.',
		riskLevel: 'read',
		empty: false,
	},
	'audio.getResult': {
		method: 'GET',
		path: '/v2beta/audio/results/{id}',
		description: 'Fetch the result of an audio generation by ID.',
		riskLevel: 'read',
		empty: false,
	},
	'models.cancel': {
		method: 'POST',
		path: '/v2/fine-tuning/{id}/cancel',
		description:
			"Stops the Signature Model's training run and moves it to cancelled.",
		riskLevel: 'destructive',
		empty: false,
	},
	'models.remove': {
		method: 'DELETE',
		path: '/v2/fine-tuning/{id}',
		description:
			'Permanently deletes the Signature Model, with its training runs and checkpoints.',
		riskLevel: 'destructive',
		empty: true,
	},
	'models.finalize': {
		method: 'POST',
		path: '/v2/fine-tuning/{id}/finalize',
		description:
			"Keeps one checkpoint as the Signature Model's result and makes it finalized, ready to generate with.",
		riskLevel: 'destructive',
		empty: false,
	},
	'models.get': {
		method: 'GET',
		path: '/v2/fine-tuning/{id}',
		description:
			'Returns the Signature Model, with its latest profile and the checkpoints of its latest training run.',
		riskLevel: 'read',
		empty: false,
	},
	'models.list': {
		method: 'GET',
		path: '/v2/fine-tuning',
		description:
			'Lists your Signature Models, newest first, one page at a time.',
		riskLevel: 'read',
		empty: false,
	},
	'models.train': {
		method: 'POST',
		path: '/v2/fine-tuning/{id}/train',
		description:
			"Starts training on the dataset from the Signature Model's latest profile.",
		riskLevel: 'destructive',
		empty: false,
	},
	'models.update': {
		method: 'PATCH',
		path: '/v2/fine-tuning/{id}',
		description:
			"Changes a Signature Model's name, description, metadata or sample_prompts.",
		riskLevel: 'write',
		empty: false,
	},
	'audio2.transform': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio-2/audio-to-audio',
		description:
			'Generate audio-to-audio audio. The default model costs 20 credits. Stable Audio 2.5 costs 8.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio2.inpaint': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio-2/inpaint',
		description:
			'Generate inpaint audio. The default model costs 20 credits. Stable Audio 2.5 costs 8.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio2.generate': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio-2/text-to-audio',
		description:
			'Generate text-to-audio audio. The default model costs 20 credits. Stable Audio 2.5 costs 8.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.transform': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio/audio-to-audio',
		description:
			'Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.inpaint': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio/inpaint',
		description:
			'Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions.',
		riskLevel: 'destructive',
		empty: false,
	},
	'audio.generate': {
		method: 'POST',
		path: '/v2beta/audio/stable-audio/text-to-audio',
		description:
			'Stable Audio transforms existing audio samples into new high-quality compositions up to six minutes long at 44.1kHz stereo using text instructions.',
		riskLevel: 'destructive',
		empty: false,
	},
	'models.create': {
		method: 'POST',
		path: '/v2/fine-tuning',
		description:
			'Create a free draft Signature Model after accepting Stability’s training terms.',
		riskLevel: 'write',
		empty: false,
	},
	'models.requestUploadUrls': {
		method: 'POST',
		path: '/v2/fine-tuning/{id}/uploads',
		description: 'Returns an upload URL for each file.',
		riskLevel: 'destructive',
		empty: false,
	},
	'models.profile': {
		method: 'POST',
		path: '/v2/fine-tuning/{id}/profile',
		description:
			'Sets the dataset to exactly the files listed, then checks it.',
		riskLevel: 'destructive',
		empty: false,
	},
} as const;
