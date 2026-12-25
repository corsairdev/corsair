import type { Route } from '../transport';

// https://runware.ai/docs
export const routes = {
	'images.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make or edit pictures from words and other pictures. Paid for each picture, most models by the picture, from $0.001 to $0.86. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'videos.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make or edit videos from words, pictures, sound and other videos. Paid, on most models by the second, from $0.0005 to $1.60. Without duration the model picks, often 5 seconds. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'audio.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make music, sounds or speech. Paid by the second, by the character or for each result, such as $0.15 for a song. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'text.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Get an answer from a language model. Paid by the token, up to $180 for a million tokens of the answer. A search by the model costs $0.014 each. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'worlds.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Record a walk through a generated world. Paid by the second, $0.0308 at 480p and $0.0462 at 720p, for at least 60 seconds: about $1.85 when nothing is set, and about $27.70 for 600 seconds at 720p. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'models3d.generate': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a 3D model from words or pictures. Paid for each model, from $0.05 to $2.18. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'media.upscale': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make a picture or video larger and sharper. Paid for each picture, up to $1.37, or for each second of video, up to $0.40. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'media.removeBackground': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Cut out the subject of a picture or video. Paid, up to $0.02 for a picture and $0.05 for each second of video. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'media.caption': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Describe a picture or video, or write down what is said in a recording. Paid, usually less than $0.01. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'media.process': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Cut, join or convert videos, sound and pictures with FFmpeg. Paid by memory and time, usually less than $0.01. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'images.mask': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Find faces, hands, people or things in a picture and make a mask of them. Paid for each picture. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'images.preprocess': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn a picture into a guide for controlNet, such as its edges or depth. Paid for each picture. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'images.vectorize': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Make an SVG from a picture or from words. Paid for each result, from $0.01 to $0.32. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'prompts.enhance': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Turn a short prompt into a fuller one. Paid for each version. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'models.train': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Train a LoRA on your own pictures. The new model is private. Paid by the step, $0.00105 to $0.0035, so up to $14 for 4,000 steps. exactly:illustrative@training costs $13 a run. The price is in models.getSchema. It grows with size, length and numberResults. The reply has the taskUUID to ask tasks.getResult for.',
	},
	'tasks.getResult': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		mixed: true,
		riskLevel: 'read',
		description:
			'Get the result of a task, or how far it is. In its first seconds a task may not be found yet, so ask again before you send it again. data holds results and errors holds what failed. Save the files soon: the addresses work as long as the ttl of the task says.',
	},
	'tasks.getDetails': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'read',
		description:
			'Look up what was sent for a task and what came back. In its first seconds a task may not be found yet. Keys, webhook addresses and the signed part of addresses in what was sent are hidden.',
	},
	'models.search': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'read',
		description:
			'Find models of Runware, its partners and the community, and your own.',
	},
	'models.getSchema': {
		method: 'GET',
		path: '/docs/models/{model}/schema.json',
		riskLevel: 'read',
		description:
			'Get what a model takes: its parameters as a JSON schema, its operation and its price.',
	},
	'models.upload': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Add your own model from an address. It is always private. It is ready when models.search finds it with visibility owned. Storage can cost $0.05 a month for each GB, and no operation deletes a model.',
	},
	'media.upload': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Store a picture, video or sound at Runware, to use it in tasks by its mediaUUID. Anyone with the mediaURL can open it. Runware names no end for it, so it stays until media.delete.',
	},
	'media.delete': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a stored file for good.',
	},
	'account.getDetails': {
		method: 'POST',
		path: '/v1',
		riskLevel: 'read',
		description:
			'Get the balance, the team, the API keys without their secret part, and how much was used. The credit of the GPU apps is a separate one, see usage.getCreditPool.',
	},
	'account.getUsage': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'read',
		description: 'Get requests and spending by day, model or key.',
	},
	'account.getPerformance': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'read',
		description: 'Get how long tasks took, by day, model or key.',
	},
	'account.getErrors': {
		method: 'POST',
		path: '/v1',
		body: 'json',
		riskLevel: 'read',
		description: 'Get how many requests failed, by day, model or key.',
	},
	'apps.list': {
		method: 'GET',
		path: '/v1/apps',
		query: [
			'q',
			'status',
			'gpuType',
			'favorite',
			'sort',
			'limit',
			'cursor',
			'environment',
		],
		riskLevel: 'read',
		description:
			'List the apps in an environment. Environment variables are listed without their values.',
	},
	'apps.create': {
		method: 'POST',
		path: '/v1/apps',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Build an app from an uploaded source and start it. Its workers cost while they run. Loading time is paid too, and a container that crashes again and again keeps costing, so look at the health of the app in apps.get after a start.',
	},
	'apps.get': {
		method: 'GET',
		path: '/v1/apps/{appId}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get an app with its status, health, workers and settings.',
	},
	'apps.update': {
		method: 'PATCH',
		path: '/v1/apps/{appId}',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the name, workers, source or mounts of an app. The running workers are replaced. Secrets and environment variables have operations of their own.',
	},
	'apps.delete': {
		method: 'DELETE',
		path: '/v1/apps/{appId}',
		query: ['environment'],
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete an app and stop its workers.',
	},
	'apps.getSummary': {
		method: 'GET',
		path: '/v1/app-summary',
		query: ['environment'],
		riskLevel: 'read',
		description:
			'Get totals of all apps in an environment: workers, GPUs, requests, errors and the spending of today.',
	},
	'apps.deploy': {
		method: 'POST',
		path: '/v1/apps/{appId}/deploy',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Switch an app to one of its versions, or back to an older one. Its configuration and environment variables stay as they were last set, and are not taken back. Loading time is paid too, and a container that crashes again and again keeps costing, so look at the health of the app in apps.get after a start.',
	},
	'apps.stop': {
		method: 'POST',
		path: '/v1/apps/{appId}/stop',
		query: ['environment'],
		riskLevel: 'destructive',
		description:
			'Stop an app and its workers. Once it is stopped, new tasks are refused. Only tasks sent before that wait in the queue until it is resumed.',
	},
	'apps.resume': {
		method: 'POST',
		path: '/v1/apps/{appId}/resume',
		query: ['environment'],
		riskLevel: 'destructive',
		description:
			'Start a stopped app. Its workers cost while they run, and tasks that wait in the queue run too. Loading time is paid too, and a container that crashes again and again keeps costing, so look at the health of the app in apps.get after a start.',
	},
	'apps.favorite': {
		method: 'PUT',
		path: '/v1/apps/{appId}/favorite',
		query: ['environment'],
		riskLevel: 'write',
		description: 'Mark an app as a favorite of the organization.',
	},
	'apps.unfavorite': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/favorite',
		query: ['environment'],
		riskLevel: 'write',
		description: 'Take an app out of the favorites.',
	},
	'apps.listEvents': {
		method: 'GET',
		path: '/v1/apps/{appId}/events',
		query: ['type', 'limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description:
			'List what happened to an app: deploys, scaling, changes and errors.',
	},
	'apps.listErrors': {
		method: 'GET',
		path: '/v1/apps/{appId}/errors',
		query: ['window', 'statusClass', 'limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the failed requests of an app.',
	},
	'endpoints.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/endpoints',
		query: ['path', 'limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the endpoints of an app, with how fast they answer.',
	},
	'endpoints.get': {
		method: 'GET',
		path: '/v1/apps/{appId}/endpoints/{endpointId}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get an endpoint of an app.',
	},
	'versions.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/versions',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the versions of an app and what changed in each.',
	},
	'versions.get': {
		method: 'GET',
		path: '/v1/apps/{appId}/versions/{versionNumber}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get a version of an app.',
	},
	'versions.delete': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/versions/{versionNumber}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete a version that is not in use. It cannot be deployed again.',
	},
	'builds.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/builds',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the builds of an app, with the end of the log of each.',
	},
	'builds.get': {
		method: 'GET',
		path: '/v1/apps/{appId}/builds/{buildId}',
		query: ['environment'],
		own: true,
		riskLevel: 'read',
		description: 'Get a build of an app.',
	},
	'builds.delete': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/builds/{buildId}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Cancel a build that waits or runs, or delete a finished one.',
	},
	'workers.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/workers',
		query: [
			'versionId',
			'state',
			'status',
			'q',
			'limit',
			'cursor',
			'environment',
		],
		riskLevel: 'read',
		description:
			'List the workers of an app. Only those of the active version without versionId.',
	},
	'workers.get': {
		method: 'GET',
		path: '/v1/apps/{appId}/workers/{workerId}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get a worker of an app.',
	},
	'appTasks.start': {
		method: 'POST',
		path: '/v1/apps/{appId}/invoke-async',
		query: ['environment'],
		body: 'json',
		own: true,
		riskLevel: 'destructive',
		description:
			'Send work to an app. Paid. The reply has the id to ask appTasks.get for.',
	},
	'appTasks.get': {
		method: 'GET',
		path: '/v1/apps/{appId}/tasks/{taskId}',
		query: ['environment'],
		own: true,
		riskLevel: 'read',
		description:
			'Get a task of an app, with its output or error once it has ended.',
	},
	'appTasks.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/tasks',
		query: ['status', 'limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the tasks of an app.',
	},
	'appTasks.cancel': {
		method: 'POST',
		path: '/v1/apps/{appId}/tasks/{taskId}/cancel',
		query: ['environment'],
		own: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel a task that no worker has started. Its message stays in the queue and can still start a worker, which costs. appTasks.cancelAll avoids that.',
	},
	'appTasks.cancelAll': {
		method: 'POST',
		path: '/v1/apps/{appId}/tasks/cancel',
		query: ['environment'],
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Cancel all tasks of an app that wait in the queue. A count of 0 can come back although it just emptied the queue.',
	},
	'environmentVariables.list': {
		method: 'GET',
		path: '/v1/apps/{appId}/environment-variables',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description:
			'List the environment variables of an app by name. environmentVariables.getValue shows the value of one. Secrets are kept apart, see secrets.listByApp.',
	},
	'environmentVariables.getValue': {
		method: 'GET',
		path: '/v1/apps/{appId}/environment-variables',
		query: ['variableName', 'environment'],
		riskLevel: 'destructive',
		description:
			'Show the value of one environment variable of an app. People put keys in these, so ask for it only when it is needed.',
	},
	'environmentVariables.set': {
		method: 'PUT',
		path: '/v1/apps/{appId}/environment-variables/{variableName}',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Set an environment variable of an app, or replace its value. This makes a new version. The running workers are replaced.',
	},
	'environmentVariables.delete': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/environment-variables/{variableName}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an environment variable of an app. This makes a new version. The running workers are replaced.',
	},
	'environments.list': {
		method: 'GET',
		path: '/v1/environments',
		query: ['q'],
		riskLevel: 'read',
		description: 'List the environments with their limits and budgets.',
	},
	'environments.create': {
		method: 'POST',
		path: '/v1/environments',
		body: 'json',
		riskLevel: 'write',
		description: 'Add an environment.',
	},
	'environments.get': {
		method: 'GET',
		path: '/v1/environments/{environmentName}',
		riskLevel: 'read',
		description: 'Get an environment.',
	},
	'environments.update': {
		method: 'PATCH',
		path: '/v1/environments/{environmentName}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the limits and budget of an environment. A lower budget can stop its apps. A higher one, none at all, or pauseAtBudget false lets them spend on.',
	},
	'environments.delete': {
		method: 'DELETE',
		path: '/v1/environments/{environmentName}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Delete an environment that has no apps, secrets or volumes left.',
	},
	'environments.setUnauthenticatedAccess': {
		method: 'PATCH',
		path: '/v1/environments/{environmentName}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let new versions in an environment open endpoints to anyone without a key, at your cost, or go back to the default. null closes nothing when the default is allow, which it is for an organization that never set it, see environmentDefaults.get. Runware says that this setting is stored but not enforced yet.',
	},
	'environmentDefaults.get': {
		method: 'GET',
		path: '/v1/environment-defaults',
		riskLevel: 'read',
		description:
			'Get the limits of environments that set none of their own. An organization that never set them has no limits and allows endpoints without a key.',
	},
	'environmentDefaults.update': {
		method: 'PUT',
		path: '/v1/environment-defaults',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the limits of all environments that set none of their own. Runware replaces all defaults at once, so do not change them from two places at the same time.',
	},
	'environmentDefaults.setUnauthenticatedAccess': {
		method: 'PUT',
		path: '/v1/environment-defaults',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Choose for all environments that set nothing of their own whether new versions may open endpoints to anyone without a key, at your cost. Runware replaces all defaults at once, so do not change them from two places at the same time.',
	},
	'gpuTypes.list': {
		method: 'GET',
		path: '/v1/gpu-types',
		riskLevel: 'read',
		description:
			'List the GPU types with their memory, price per second and availability.',
	},
	'gpuTypes.get': {
		method: 'GET',
		path: '/v1/gpu-types/{gpuTypeId}',
		riskLevel: 'read',
		description: 'Get a GPU type.',
	},
	'regions.list': {
		method: 'GET',
		path: '/v1/regions',
		riskLevel: 'read',
		description: 'List the regions apps can run in.',
	},
	'metrics.listQueries': {
		method: 'GET',
		path: '/v1/metrics/queries',
		riskLevel: 'read',
		description:
			'List the metrics and logs that can be read, and what each can be narrowed by.',
	},
	'metrics.getSeries': {
		method: 'GET',
		path: '/v1/metrics/queries/{queryId}/series',
		query: [
			'window',
			'deployment',
			'endpoint',
			'statusClass',
			'worker',
			'appId',
			'endpointId',
			'pinnedTo',
			'environment',
		],
		riskLevel: 'read',
		description: 'Read a metric over time.',
	},
	'logs.listEntries': {
		method: 'GET',
		path: '/v1/logs/queries/{queryId}/entries',
		query: [
			'window',
			'deployment',
			'endpoint',
			'sort',
			'limit',
			'cursor',
			'environment',
		],
		riskLevel: 'read',
		description: 'Read the logs of apps.',
	},
	'secrets.list': {
		method: 'GET',
		path: '/v1/secrets',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description:
			'List the secrets of an environment by name. Their values cannot be read.',
	},
	'secrets.listApps': {
		method: 'GET',
		path: '/v1/secrets/{secretName}/apps',
		query: ['environment'],
		riskLevel: 'read',
		description: 'List the apps that use a secret.',
	},
	'secrets.listByApp': {
		method: 'GET',
		path: '/v1/apps/{appId}/secrets',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the secrets an app gets.',
	},
	'secrets.attach': {
		method: 'POST',
		path: '/v1/apps/{appId}/secrets',
		query: ['environment'],
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		description: 'Give an app a secret. The running workers are replaced.',
	},
	'secrets.detach': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/secrets/{secretName}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take a secret away from an app. The running workers are replaced.',
	},
	'secrets.copy': {
		method: 'POST',
		path: '/v1/secrets/{secretName}/copy',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Copy a secret to other environments, where their apps can use it. environment is the one it is copied from, and cannot be a target.',
	},
	'secrets.delete': {
		method: 'DELETE',
		path: '/v1/secrets/{secretName}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a secret that no app uses.',
	},
	'connectors.list': {
		method: 'GET',
		path: '/v1/oidc-connectors',
		query: ['limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List the connectors that let apps sign in to AWS or Google Cloud without a key.',
	},
	'connectors.create': {
		method: 'POST',
		path: '/v1/oidc-connectors',
		body: 'json',
		riskLevel: 'write',
		description: 'Add a connector. No app uses it before connectors.attach.',
	},
	'connectors.get': {
		method: 'GET',
		path: '/v1/oidc-connectors/{connectorName}',
		riskLevel: 'read',
		description: 'Get a connector.',
	},
	'connectors.update': {
		method: 'PUT',
		path: '/v1/oidc-connectors/{connectorName}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Change the role, the provider or the audience of a connector. What is not given stays, also a service account: make a new connector to drop it. The workers of all apps that use it are replaced.',
	},
	'connectors.delete': {
		method: 'DELETE',
		path: '/v1/oidc-connectors/{connectorName}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a connector that no app uses.',
	},
	'connectors.listByApp': {
		method: 'GET',
		path: '/v1/apps/{appId}/oidc-connectors',
		query: ['environment'],
		riskLevel: 'read',
		description: 'List the connectors of an app.',
	},
	'connectors.attach': {
		method: 'POST',
		path: '/v1/apps/{appId}/oidc-connectors',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Let an app sign in with a connector. The running workers are replaced.',
	},
	'connectors.detach': {
		method: 'DELETE',
		path: '/v1/apps/{appId}/oidc-connectors/{connectorName}',
		query: ['environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Take a connector away from an app. The running workers are replaced.',
	},
	'connectors.test': {
		method: 'POST',
		path: '/v1/apps/{appId}/oidc-connectors/{connectorName}/test',
		query: ['environment'],
		riskLevel: 'write',
		description:
			'Test whether an app can sign in with a connector. connectors.getTest has the result within two minutes.',
	},
	'connectors.getTest': {
		method: 'GET',
		path: '/v1/apps/{appId}/oidc-connectors/{connectorName}/tests/{testId}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get the result of a test of a connector.',
	},
	'sources.list': {
		method: 'GET',
		path: '/v1/sources',
		query: ['limit', 'cursor'],
		riskLevel: 'read',
		description: 'List the uploaded sources apps are built from.',
	},
	'sources.get': {
		method: 'GET',
		path: '/v1/sources/{sourceId}',
		riskLevel: 'read',
		description: 'Get an uploaded source.',
	},
	'usage.list': {
		method: 'GET',
		path: '/v1/usage',
		query: ['appId', 'environment', 'from', 'to', 'limit', 'cursor'],
		riskLevel: 'read',
		description:
			'List when workers started, ran and stopped, with the price per second.',
	},
	'usage.getSummary': {
		method: 'GET',
		path: '/v1/usage/summary',
		query: [
			'from',
			'to',
			'appId',
			'environment',
			'gpuType',
			'groupBy',
			'timezone',
		],
		riskLevel: 'read',
		description:
			'Get GPU time and spending of the serverless apps. The last 24 hours without from and to.',
	},
	'usage.getCreditPool': {
		method: 'GET',
		path: '/v1/credit-pool',
		riskLevel: 'read',
		description:
			'Get the credit left for serverless apps, and how much of it is held. The balance for models is a separate one, see account.getDetails.',
	},
	'usage.listReservedCapacity': {
		method: 'GET',
		path: '/v1/reserved-capacity',
		query: ['from', 'to'],
		riskLevel: 'read',
		description: 'List the reserved GPUs and how much of them was used.',
	},
	'auditLogs.list': {
		method: 'GET',
		path: '/v1/audit-logs',
		query: ['q', 'source', 'status', 'limit', 'cursor'],
		riskLevel: 'read',
		description: 'List who changed what in the serverless part of the account.',
	},
	'volumes.getSettings': {
		method: 'GET',
		path: '/v1/volumes-settings',
		riskLevel: 'read',
		description: 'Get the limits for shared volumes and how much is stored.',
	},
	'volumes.list': {
		method: 'GET',
		path: '/v1/volumes',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the shared volumes of an environment.',
	},
	'volumes.create': {
		method: 'POST',
		path: '/v1/volumes',
		query: ['environment'],
		body: 'json',
		riskLevel: 'write',
		description:
			'Add an empty shared volume. Files are added with the command line of Runware.',
	},
	'volumes.get': {
		method: 'GET',
		path: '/v1/volumes/{volumeName}',
		query: ['environment'],
		riskLevel: 'read',
		description: 'Get a shared volume.',
	},
	'volumes.update': {
		method: 'PATCH',
		path: '/v1/volumes/{volumeName}',
		query: ['volumeId', 'environment'],
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Rename a shared volume or change its description. Apps that name it have to use the new name in their next change.',
	},
	'volumes.delete': {
		method: 'DELETE',
		path: '/v1/volumes/{volumeName}',
		query: ['volumeId', 'confirmRollbackLoss', 'environment'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Delete a shared volume with all its files.',
	},
	'volumes.listReferences': {
		method: 'GET',
		path: '/v1/volumes/{volumeName}/references',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the apps that use a shared volume.',
	},
	'volumes.listFiles': {
		method: 'GET',
		path: '/v1/volumes/{volumeName}/files',
		query: ['limit', 'cursor', 'environment'],
		riskLevel: 'read',
		description: 'List the files of a shared volume.',
	},
	'volumes.removeFiles': {
		method: 'POST',
		path: '/v1/volumes/{volumeName}/files/remove',
		query: ['environment'],
		body: 'json',
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Remove files from a shared volume.',
	},
} as const satisfies Record<string, Route>;
