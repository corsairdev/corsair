import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/\u0000-\u001f\u007f]/.test(String(value)),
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

const scalar = z.union([z.string(), z.number(), z.boolean()]);
const several = z.array(z.union([z.string(), z.number()])).min(1);
/** A condition as Vast.ai writes it: { gte: 4 }, or { in: ['US', 'CA'] }. */
const filter = () =>
	z
		.strictObject({
			eq: scalar.optional(),
			neq: scalar.optional(),
			gt: z.number().optional(),
			gte: z.number().optional(),
			lt: z.number().optional(),
			lte: z.number().optional(),
			in: several.optional(),
			notin: several.optional(),
		})
		.refine(
			(one) => Object.values(one).some((value) => value !== undefined),
			'Give a condition, such as { eq: 1 }',
		);
const filters = () => z.record(z.string().min(1), filter());
const order = () =>
	z.array(z.tuple([z.string().min(1), z.enum(['asc', 'desc'])])).min(1);
const sortBy = () =>
	z
		.array(
			z.strictObject({ col: z.string().min(1), dir: z.enum(['asc', 'desc']) }),
		)
		.min(1);
const seconds = z.number().int().min(0);
/** Unix seconds: a time in milliseconds is a thousand times too late. */
const moment = z.number().int().min(1_000_000_000).max(9_999_999_999);
const period = () =>
	z
		.strictObject({ gte: moment, lte: moment })
		.refine((one) => one.gte <= one.lte, 'gte is after lte');
/** What the plugin shows in place of a secret is not a value to save. */
const NOT_SHOWN = 'Give the real value, not [set]';
const shown = () =>
	z.string().refine((value) => !value.includes('[set]'), NOT_SHOWN);
const real = shown().min(1);
const publicKey = z
	.string()
	.regex(/^(ssh-|ecdsa-|sk-)\S+ \S+/, 'Give a public key, from a .pub file')
	.refine((value) => !/PRIVATE KEY/.test(value), 'This is a private key');
/** Parts of the API with their limits; the reference shows no full list. */
const permissions = () =>
	z.strictObject({ api: z.record(z.string(), z.json()) });
/** Events with their channels, which differ per account. */
const preferences = () =>
	z
		.partialRecord(z.enum(['client', 'host']), z.record(z.string(), z.json()))
		.refine((one) => Object.keys(one).length > 0, 'Give the whole settings');
/** A hint for the website, without a documented shape. */
const volumeHint = () => z.record(z.string(), z.json());
const money = z.number().positive();
const price = z.number().min(0);
/** True when at least one field beside the names in the path has a value. */
const changes = (value: object, path: readonly string[]) =>
	Object.entries(value).some(
		([name, one]) => !path.includes(name) && one !== undefined,
	);
const ANY = 'Give at least one value to change';

export const vastaiEndpointInputSchemas = {
	'instances.listSshKeys': z.strictObject({
		id: segment.describe('The ID of the instance to retrieve SSH keys for.'),
	}),
	'instances.addSshKey': z.strictObject({
		id: segment.describe('ID of the instance to attach the SSH key to'),
		ssh_key: publicKey.describe('The public key, from a .pub file'),
	}),
	'files.copy': z.strictObject({
		src_id: z.number().int().min(1).describe('Instance to copy from'),
		dst_id: z.number().int().min(1).describe('Instance to copy to'),
		src_path: z
			.string()
			.min(1)
			.describe('Folder to copy, such as /workspace/data'),
		dst_path: z
			.string()
			.min(1)
			.describe(
				'Folder to copy to. Vast.ai warns against / and /root: it can break SSH access',
			),
	}),
	'files.cancelCopy': z.strictObject({
		dst_id: z.number().int().min(1).describe('Instance that receives the copy'),
	}),
	'machines.cancelMaintenance': z.strictObject({
		machine_id: segment.describe(
			'ID of the machine to cancel maintenance for.',
		),
	}),
	'files.copyCloud': z.strictObject({
		instance_id: z.number().int().min(1).describe('Instance ID'),
		src: z.string().min(1).describe('Source path for the copy operation.'),
		dst: z.string().min(1).describe('Destination path for the copy operation.'),
		selected: z
			.number()
			.int()
			.min(1)
			.describe('Cloud connection ID, from cloudConnections.list'),
		transfer: z
			.enum(['Instance To Cloud', 'Cloud To Instance'])
			.describe('Direction of the copy'),
		flags: z
			.array(
				z.enum([
					'--dry-run',
					'--size-only',
					'--ignore-existing',
					'--update',
					'--delete-excluded',
				]),
			)
			.optional()
			.describe(
				'--dry-run copies nothing. --ignore-existing keeps files that are there. --update skips files that are newer at the target. --delete-excluded deletes files at the target',
			),
	}),
	'files.cancelCloudCopy': z.strictObject({
		dst_id: z
			.number()
			.int()
			.describe('The destination instance ID of the sync operation to cancel.'),
	}),
	'instances.changeBid': z.strictObject({
		id: segment.describe('Instance ID'),
		price: money.describe('New bid in dollars an hour'),
	}),
	'machines.cleanUp': z.strictObject({
		machine_id: segment.describe('The ID of the machine to clean up.'),
	}),
	'apiKeys.list': z.strictObject({}),
	'workergroups.list': z.strictObject({}),
	'workergroups.create': z
		.strictObject({
			endpoint_id: z
				.number()
				.int()
				.optional()
				.describe(
					'ID of the endpoint this workergroup belongs to. Either endpoint_id or endpoint_name is required.',
				),
			endpoint_name: z
				.string()
				.optional()
				.describe(
					'Name of the endpoint this workergroup belongs to. Either endpoint_id or endpoint_name is required. If you have no endpoint with this name, one is created with default parameters.',
				),
			template_hash: z
				.string()
				.optional()
				.describe('Hash ID of template to use for worker instances'),
			template_id: z
				.number()
				.int()
				.optional()
				.describe('ID of template (alternative to template_hash)'),
			search_params: z
				.string()
				.min(1)
				.describe(
					'Which machines the workers may use, such as gpu_name=RTX_3090 rentable=true',
				),
			launch_args: shown()
				.optional()
				.describe(
					'More options for the workers, such as --env "-e MODEL=small -p 8000:8000"',
				),
			gpu_ram: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Estimated GPU memory, in GB, that the model needs. Used to estimate worker load times; to filter offers by GPU memory, use search_params.',
				),
		})
		.refine(
			(value) =>
				(value.endpoint_id === undefined) !==
				(value.endpoint_name === undefined),
			'Give endpoint_id or endpoint_name, not both',
		)
		.refine(
			(value) =>
				value.template_id === undefined || value.template_hash === undefined,
			'Give template_id or template_hash, not both',
		),
	'endpoints.list': z.strictObject({}),
	'endpoints.create': z
		.strictObject({
			endpoint_name: z
				.string()
				.min(1)
				.max(512)
				.describe('Name of the endpoint, unique in the account'),
			min_load: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Minimum active capacity to maintain, in load per second. 0 allows the endpoint to scale to zero active workers.',
				),
			min_cold_load: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Floor on the load used to size the total pool of active and inactive workers, in load per second.',
				),
			target_util: z
				.number()
				.gt(0)
				.max(1)
				.optional()
				.describe(
					'Load per worker to aim for, up to 1. Lower keeps more spare workers',
				),
			cold_mult: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Total capacity (active and inactive) to maintain, as a multiple of the active capacity target.',
				),
			cold_workers: z
				.number()
				.int()
				.min(0)
				.describe(
					'Fewest workers to keep, active or not. They cost money without any load too. Vast.ai itself uses 5',
				),
			max_workers: z
				.number()
				.int()
				.min(0)
				.describe(
					'Most workers Vast.ai rents for this endpoint. It limits the cost. Vast.ai itself uses 20',
				),
			max_queue_time: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Maximum seconds of expected queue time allowed to build up on each worker before new requests wait in the endpoint queue.',
				),
			target_queue_time: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Endpoint-wide queue time, in seconds, above which the serverless engine scales up aggressively. Must not be greater than max_queue_time.',
				),
			inactivity_timeout: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Seconds without queued or in-progress requests after which active workers are stopped down to the min_load floor. Not set by default. Once set, it can be changed but not removed.',
				),
			endpoint_state: z
				.enum(['active', 'suspended', 'stopped'])
				.optional()
				.describe(
					'active answers requests. suspended and stopped pause the scaling',
				),
		})
		.refine(
			(value) => value.cold_workers <= value.max_workers,
			'cold_workers is more than max_workers',
		),
	'envVars.list': z.strictObject({}),
	'envVars.create': z.strictObject({
		key: z
			.string()
			.regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
			.describe('Name, such as HF_TOKEN'),
		value: real.describe('Value to save. It is not shown again'),
	}),
	'envVars.update': z.strictObject({
		key: z
			.string()
			.regex(/^[A-Za-z_][A-Za-z0-9_]*$/)
			.describe('Name, such as HF_TOKEN'),
		value: real.describe('Value to save. It is not shown again'),
	}),
	'envVars.delete': z.strictObject({
		key: z
			.string()
			.min(1)
			.describe('Name of the environment variable to delete'),
	}),
	'instances.create': z
		.strictObject({
			id: segment.describe('ID of the offer to accept (ask_id)'),
			image: z
				.string()
				.optional()
				.describe('Docker image to use for the instance.'),
			template_hash_id: z
				.string()
				.optional()
				.describe(
					'Content-based hash ID of a template to use as base configuration. Template values are merged with or overridden by request parameters (see precedence rules in endpoint description). When using a template, the image field is optional as the template provides it.',
				),
			label: z.string().optional().describe('Custom name for the instance'),
			disk: z
				.number()
				.min(1)
				.optional()
				.describe('Disk size in GB. It cannot be changed later'),
			runtype: z
				.enum([
					'ssh',
					'jupyter',
					'args',
					'ssh_proxy',
					'ssh_direct',
					'jupyter_proxy',
					'jupyter_direct',
				])
				.optional()
				.describe(
					"Launch mode for the instance. If omitted, defaults to 'ssh' unless args/args_str is provided.",
				),
			target_state: z
				.enum(['running', 'stopped'])
				.optional()
				.describe('Desired initial state of the instance'),
			price: money
				.optional()
				.describe(
					'Only for an interruptible instance: your bid for the machine in dollars an hour. Leave it out for a fixed price',
				),
			env: z
				.record(z.string().min(1), real)
				.optional()
				.describe(
					'Environment variables and ports: {"MODEL": "small", "-p 8000:8000": "1"}. With a template they are added to its own',
				),
			cancel_unavail: z
				.boolean()
				.optional()
				.describe(
					"Whether to cancel if instance cannot start immediately. Defaults to false for interruptibles. Defaults to true for on-demand with target_state='running'",
				),
			vm: z.boolean().optional().describe('Whether this is a VM instance'),
			onstart: z
				.string()
				.optional()
				.describe('Commands to run when instance starts'),
			args: z
				.array(z.string())
				.optional()
				.describe('Arguments array to passed to the image entrypoint'),
			args_str: z
				.string()
				.optional()
				.describe(
					'Arguments string to pass to the entrypoint (alternative to args)',
				),
			use_jupyter_lab: z
				.boolean()
				.optional()
				.describe('Launch instance with jupyter lab instead of notebook'),
			jupyter_dir: z
				.string()
				.optional()
				.describe('Directory to launch Jupyter from'),
			python_utf8: z
				.boolean()
				.optional()
				.describe("Set python's locale to C.UTF-8"),
			lang_utf8: z.boolean().optional().describe('Set locale to C.UTF-8'),
			force: z
				.boolean()
				.optional()
				.describe('Skip sanity checks when creating from an existing instance'),
			user: z
				.string()
				.optional()
				.describe(
					'User to use with docker create (breaks some images, use with caution)',
				),
			image_login: real
				.optional()
				.describe(
					'Sign-in for a private image, such as -u sam -p password docker.io',
				),
			volume_info: z
				.strictObject({
					create_new: z
						.boolean()
						.describe(
							'True rents a new volume, which costs money. False links one you have',
						),
					volume_id: z
						.number()
						.int()
						.describe(
							'A volume from volumes.list, or for a new one an offer from volumes.searchOffers',
						),
					size: z
						.number()
						.int()
						.min(1)
						.optional()
						.describe(
							'Size of the volume in GB. Only used when create_new is true',
						),
					mount_path: z
						.string()
						.describe(
							'Mount path for the volume inside the container (e.g., /workspace)',
						),
				})
				.optional()
				.describe('A volume to use in the instance'),
		})
		.refine(
			(value) => Boolean(value.image) || Boolean(value.template_hash_id),
			'Give image or template_hash_id',
		)
		.refine(
			(value) => value.args === undefined || value.args_str === undefined,
			'Give args or args_str, not both',
		)
		.refine(
			(value) =>
				!value.volume_info?.create_new || value.volume_info.size !== undefined,
			'A new volume needs a size',
		),
	'sshKeys.list': z.strictObject({}),
	'sshKeys.create': z.strictObject({
		ssh_key: publicKey.describe('The public key, from a .pub file'),
	}),
	'account.update': z
		.strictObject({
			username: z.string().min(1).optional().describe('Username of the user.'),
			fullname: z.string().min(1).optional().describe('Full name of the user.'),
		})
		.refine((value) => changes(value, []), ANY),
	'team.create': z.strictObject({
		team_name: z.string().min(1),
		transfer_credit: z
			.number()
			.min(0)
			.optional()
			.describe('Credit in dollars to move from your account to the team'),
	}),
	'team.delete': z.strictObject({}),
	'teamRoles.create': z.strictObject({
		name: z.string().min(1).describe('Name for the new role'),
		permissions: permissions().describe(
			'Parts of the API the role may use, such as {"api": {"misc": {}, "instance_read": {}}}',
		),
	}),
	'templates.search': z.strictObject({
		select_filters: filters().describe(
			'Such as {"recommended": {"eq": true}} or {"creator_id": {"eq": 123456}} for your own. The whole public list is long, so give a filter',
		),
		select_cols: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these fields, such as ["id", "name", "hash_id"]'),
		order_by: z
			.string()
			.min(1)
			.optional()
			.describe('Column to order the results by.'),
	}),
	'templates.create': z.strictObject({
		name: z.string().min(1).describe('Name of the template'),
		image: z
			.string()
			.min(1)
			.describe(
				'Docker image path. Used when launching instances from this template.',
			),
		tag: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Docker image tag specifying version of the image. Defaults to latest. Can also be included in the image field instead.',
			),
		env: real
			.optional()
			.describe(
				'Environment variables and ports as Docker options, such as -e MODEL=small -p 8000:8000. A public template shows them to everyone',
			),
		onstart: z
			.string()
			.min(1)
			.optional()
			.describe('Commands to run when instance starts'),
		runtype: z
			.enum(['ssh', 'jupyter', 'args'])
			.optional()
			.describe(
				'Launch mode for the instance. Defaults to args. Recommended - use ssh with ssh_direct: true for reliable SSH access.',
			),
		ssh_direct: z.boolean().optional().describe('Enable direct SSH connection'),
		jup_direct: z
			.boolean()
			.optional()
			.describe('Enable direct Jupyter connection'),
		jupyter_dir: z
			.string()
			.min(1)
			.optional()
			.describe('Directory to launch Jupyter from'),
		use_jupyter_lab: z
			.boolean()
			.optional()
			.describe('Use JupyterLab instead of Jupyter Notebook'),
		docker_login_repo: z
			.string()
			.min(1)
			.optional()
			.describe('Name of the private Docker repo (i.e docker.io)'),
		docker_login_user: z
			.string()
			.min(1)
			.optional()
			.describe('Username for private Docker repo'),
		docker_login_pass: real
			.optional()
			.describe('Access token or password for private Docker repo.'),
		extra_filters: filters()
			.optional()
			.describe(
				'Filters for machines, such as {"cuda_max_good": {"gte": 12.6}}',
			),
		recommended_disk_space: z
			.number()
			.min(1)
			.optional()
			.describe(
				'Recommended disk space in GB. Defaults to 8GB if not specified.',
			),
		desc: z
			.string()
			.min(1)
			.optional()
			.describe('Short description of the template'),
		readme: z
			.string()
			.min(1)
			.optional()
			.describe('Longer documentation/readme content for the template'),
		args_str: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Arguments string passed to the container entrypoint when runtype is args',
			),
		use_ssh: z
			.boolean()
			.optional()
			.describe('Enable SSH access to instances created from this template'),
		href: z
			.string()
			.min(1)
			.optional()
			.describe('Link to Docker Hub or image documentation'),
		repo: z
			.string()
			.min(1)
			.optional()
			.describe('Repository identifier (e.g., library/ubuntu)'),
		private: z
			.boolean()
			.describe(
				'True keeps the template to yourself. False lets everyone find it, with its env and start commands',
			),
		volume_info: volumeHint()
			.optional()
			.describe('A hint for the website. It does not attach a volume'),
	}),
	'templates.delete': z.strictObject({
		template_id: z
			.number()
			.int()
			.describe('Numeric ID of the template to delete (not hash_id)'),
	}),
	'apiKeys.delete': z.strictObject({
		id: segment.describe('ID of the API key to delete'),
	}),
	'workergroups.update': z
		.strictObject({
			id: segment.describe('The ID of the workergroup to update.'),
			endpoint_id: z
				.number()
				.int()
				.describe('ID of the endpoint the workergroup belongs to.'),
			template_hash: z
				.string()
				.optional()
				.describe('Template hash for the workergroup.'),
			template_id: z
				.number()
				.int()
				.optional()
				.describe('Template ID for the workergroup.'),
			search_params: z
				.string()
				.min(1)
				.optional()
				.describe(
					'Which machines the workers may use, such as gpu_name=RTX_3090 rentable=true. Added to the filters that are there',
				),
			launch_args: shown()
				.optional()
				.describe(
					'More options for the workers, such as --env "-e MODEL=small -p 8000:8000". A read shows only the names of variables, so give the values again',
				),
			gpu_ram: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Estimated GPU memory, in GB, that the model needs. Used to estimate worker load times.',
				),
		})
		.refine((value) => changes(value, ['id', 'endpoint_id']), ANY)
		.refine(
			(value) =>
				value.template_id === undefined || value.template_hash === undefined,
			'Give template_id or template_hash, not both',
		),
	'workergroups.delete': z.strictObject({
		id: segment.describe('ID of the workergroup to delete'),
	}),
	'endpoints.update': z
		.strictObject({
			id: segment.describe('ID of the endpoint group to update'),
			min_load: z
				.number()
				.min(0)
				.optional()
				.describe('Minimum floor load in perf units/s (token/s for LLMs)'),
			target_util: z
				.number()
				.gt(0)
				.max(1)
				.optional()
				.describe(
					'Load per worker to aim for, up to 1. Lower keeps more spare workers',
				),
			cold_mult: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Cold/stopped instance capacity target as multiple of hot capacity target',
				),
			cold_workers: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe(
					'Fewest workers to keep, active or not. They cost money without any load too.',
				),
			max_workers: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Most workers Vast.ai rents for this endpoint'),
			min_cold_load: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Floor on the load used to size the total pool of active and inactive workers, in load per second',
				),
			max_queue_time: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Maximum seconds of expected queue time allowed to build up on each worker',
				),
			target_queue_time: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Endpoint-wide queue time, in seconds, above which the serverless engine scales up aggressively',
				),
			inactivity_timeout: z
				.number()
				.min(0)
				.optional()
				.describe(
					'Seconds without queued or in-progress requests after which active workers are stopped down to the min_load floor. Can be changed but not removed once set.',
				),
			endpoint_state: z
				.enum(['active', 'suspended', 'stopped'])
				.optional()
				.describe(
					'active answers requests. suspended and stopped pause the scaling',
				),
			endpoint_name: z
				.string()
				.min(1)
				.optional()
				.describe('Name of the endpoint, unique in the account'),
		})
		.refine((value) => changes(value, ['id']), ANY)
		.refine(
			(value) =>
				value.cold_workers === undefined ||
				value.max_workers === undefined ||
				value.cold_workers <= value.max_workers,
			'cold_workers is more than max_workers',
		),
	'endpoints.delete': z.strictObject({
		id: segment.describe('ID of the endpoint group to delete'),
	}),
	'sshKeys.update': z.strictObject({
		id: segment.describe('ID of the SSH key to update'),
		ssh_key: publicKey.describe('The public key, from a .pub file'),
	}),
	'sshKeys.delete': z.strictObject({
		id: segment.describe('ID of the SSH key to delete'),
	}),
	'volumes.list': z.strictObject({}),
	'volumes.create': z.strictObject({
		id: z.number().int().describe('Offer ID, from volumes.searchOffers'),
		size: z.number().int().min(1).describe('Size in GB'),
	}),
	'volumes.delete': z.strictObject({
		id: z.number().int().describe('ID of the volume to delete'),
	}),
	'instances.get': z.strictObject({
		id: segment.describe('The instance (contract) ID to retrieve.'),
	}),
	'instances.setState': z.strictObject({
		id: segment.describe('ID of the instance to modify'),
		state: z
			.enum(['stopped', 'running'])
			.describe('running starts it, stopped stops it'),
	}),
	'instances.setLabel': z.strictObject({
		id: segment.describe('ID of the instance to modify'),
		label: z.string().min(1).max(1024).describe('The new name'),
	}),
	'instances.destroy': z.strictObject({
		id: segment.describe('ID of the instance to destroy'),
	}),
	'instances.removeSshKey': z.strictObject({
		id: segment.describe('ID of the instance to detach the SSH key from'),
		ssh_key_id: segment.describe(
			'Numeric ID of the SSH key to detach. Obtainable via show ssh-keys command',
		),
	}),
	'templates.update': z.strictObject({
		id: z
			.number()
			.int()
			.describe(
				'Numeric ID of the template version to edit. Must be the version identified by hash_id.',
			),
		hash_id: z
			.string()
			.describe('Current hash ID of the template version to edit.'),
		name: z.string().describe('Name of the template'),
		image: z.string().describe('Docker image path'),
		tag: z
			.string()
			.optional()
			.describe(
				'Docker image tag. Can also be included in the image field instead.',
			),
		env: shown()
			.optional()
			.describe(
				'Environment variables and ports as Docker options, such as -e MODEL=small -p 8000:8000. A public template shows them to everyone. A read here shows only the names, so give the values again',
			),
		onstart: z
			.string()
			.optional()
			.describe('Commands to run when the instance starts'),
		runtype: z
			.enum(['ssh', 'jupyter', 'args'])
			.optional()
			.describe('Launch mode for instances created from this template'),
		ssh_direct: z.boolean().optional().describe('Enable direct SSH connection'),
		use_ssh: z
			.boolean()
			.optional()
			.describe('Enable SSH access to instances created from this template'),
		jup_direct: z
			.boolean()
			.optional()
			.describe('Enable direct Jupyter connection'),
		jupyter_dir: z
			.string()
			.optional()
			.describe('Directory to launch Jupyter from'),
		use_jupyter_lab: z
			.boolean()
			.optional()
			.describe('Use JupyterLab instead of Jupyter Notebook'),
		docker_login_repo: z
			.string()
			.optional()
			.describe('Name of the private Docker repo (i.e docker.io)'),
		docker_login_user: z
			.string()
			.optional()
			.describe('User for a private image'),
		docker_login_pass: shown()
			.optional()
			.describe(
				'Password for a private image. The stars that a read shows keep the saved one, if the template is yours',
			),
		extra_filters: filters()
			.optional()
			.describe(
				'Filters for machines, such as {"cuda_max_good": {"gte": 12.6}}',
			),
		recommended_disk_space: z
			.number()
			.min(1)
			.optional()
			.describe('Recommended disk space in GB'),
		desc: z.string().optional().describe('Short description of the template'),
		readme: z
			.string()
			.optional()
			.describe('Longer documentation/readme content for the template'),
		args_str: z
			.string()
			.optional()
			.describe(
				'Arguments string passed to the container entrypoint when runtype is args',
			),
		href: z
			.string()
			.optional()
			.describe('Link to Docker Hub or image documentation'),
		repo: z
			.string()
			.optional()
			.describe('Repository identifier (e.g., library/ubuntu)'),
		private: z
			.boolean()
			.describe(
				'True keeps the template to yourself. False lets everyone find it, with its env and start commands',
			),
		volume_info: volumeHint()
			.optional()
			.describe('A hint for the website. It does not attach a volume'),
	}),
	'instances.runCommand': z.strictObject({
		id: segment.describe('ID of the instance to execute command on'),
		command: z
			.string()
			.regex(/^(ls|du|rm)(\s|$)/, 'Only ls, du and rm can run')
			.describe('ls, du or rm with its options, such as ls -l /workspace'),
	}),
	'workergroups.getLogs': z.strictObject({
		id: z.number().int().min(1).describe('ID of the workergroup'),
		tail: z
			.number()
			.int()
			.min(1)
			.max(16000000)
			.optional()
			.describe('How many bytes from the end of each log. 10000 if left out'),
	}),
	'workergroups.listWorkers': z.strictObject({
		id: z.number().int().min(1).describe('ID of the workergroup to monitor'),
	}),
	'endpoints.getLogs': z
		.strictObject({
			id: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('ID of the endpoint. Either id or endpoint is required.'),
			endpoint: z
				.string()
				.optional()
				.describe('Name of the endpoint. Either id or endpoint is required.'),
			tail: z
				.number()
				.int()
				.min(1)
				.max(16000000)
				.optional()
				.describe('How many bytes from the end of each log. 10000 if left out'),
		})
		.refine(
			(value) => (value.id === undefined) !== (value.endpoint === undefined),
			'Give id or endpoint, not both',
		),
	'endpoints.listWorkers': z.strictObject({
		id: z.number().int().min(1).describe('ID of the endpoint to monitor'),
	}),
	'team.inviteMember': z.strictObject({
		email: z.email().describe('Email address of the user to invite'),
		role: z.string().min(1).describe('Name of a role, from teamRoles.list'),
	}),
	'machines.offer': z.strictObject({
		machine: z.number().int().describe('Machine ID'),
		price_gpu: price.describe('Price for one GPU, in dollars an hour'),
		price_disk: price
			.optional()
			.describe('Price for a GB of disk, in dollars a month'),
		price_inetu: price
			.optional()
			.describe('Price for a GB of upload, in dollars'),
		price_inetd: price
			.optional()
			.describe('Price for a GB of download, in dollars'),
		price_min_bid: price
			.optional()
			.describe('Lowest bid for one GPU, in dollars an hour'),
		min_chunk: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Fewest GPUs someone must rent together'),
		end_date: moment
			.optional()
			.describe('When the offer ends, in Unix seconds'),
		credit_discount_max: z
			.number()
			.min(0)
			.max(1)
			.optional()
			.describe('Highest discount for payment in advance, such as 0.4'),
		vol_size: z
			.number()
			.int()
			.min(0)
			.describe(
				'GB of disk to offer as a volume too. 0 offers none. Vast.ai offers half of the free disk if you leave it out',
			),
		vol_price: price
			.optional()
			.describe(
				'Price for a GB of the volume. The same as price_disk if you leave it out',
			),
	}),
	'instances.getLogs': z.strictObject({
		id: segment.describe('ID of the instance to get logs from'),
		tail: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many lines from the end'),
		filter: z
			.string()
			.optional()
			.describe('Grep filter to apply to log entries'),
		daemon_logs: z
			.boolean()
			.optional()
			.describe('True for the log of the system instead of the container'),
	}),
	'gpuMetrics.getCurrent': z.strictObject({
		verified: z
			.enum(['yes', 'no', 'all'])
			.optional()
			.describe('Filter by verification status'),
		hosting_type: z
			.enum(['all', 'secure_cloud', 'community'])
			.optional()
			.describe('Filter by hosting type'),
		num_gpus: z
			.string()
			.optional()
			.describe('GPU count bucket or "all" for true population'),
	}),
	'gpuMetrics.listLocations': z.strictObject({}),
	'gpuMetrics.getHistory': z
		.strictObject({
			gpu_name: z
				.string()
				.optional()
				.describe(
					'Comma-separated GPU names (e.g. "RTX 4090, H100_SXM") or "all". Defaults to RTX 5090, 4090, and 3090.',
				),
			verified: z
				.enum(['yes', 'no', 'all'])
				.optional()
				.describe('Filter by verification status'),
			hosting_type: z
				.enum(['all', 'secure_cloud', 'community'])
				.optional()
				.describe('Filter by hosting type'),
			num_gpus: z.string().optional().describe('GPU count bucket or "all"'),
			start: moment.optional().describe('Unix timestamp for range start'),
			end: moment.optional().describe('Unix timestamp for range end'),
			step: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Seconds between data points (e.g. 3600 for hourly)'),
		})
		.refine(
			(value) =>
				value.start === undefined ||
				value.end === undefined ||
				value.start < value.end,
			'start is after end',
		),
	'notifications.listTypes': z.strictObject({}),
	'notifications.getPreferences': z.strictObject({
		user_id: segment.describe('ID of the authenticated user.'),
	}),
	'notifications.updatePreferences': z.strictObject({
		user_id: segment.describe('ID of the authenticated user.'),
		notification_preferences: preferences().describe(
			'The whole settings from notifications.getPreferences, with your change',
		),
	}),
	'webhooks.list': z.strictObject({}),
	'webhooks.update': z
		.strictObject({
			id: segment.describe('Webhook ID.'),
			name: z.string().min(1).max(120).optional().describe('New name'),
			webhook_url: z
				.url({ protocol: /^https$/ })
				.max(2048)
				.refine((value) => !value.includes('[set]'), NOT_SHOWN)
				.optional()
				.describe('New address, with https'),
			event_types: z
				.array(z.string().regex(/^(client|host):\w+$/))
				.min(1)
				.optional()
				.describe(
					'The full new list of keys from notifications.listTypes, such as client:low_credit',
				),
		})
		.refine((value) => changes(value, ['id']), ANY),
	'webhooks.delete': z.strictObject({ id: segment.describe('Webhook ID.') }),
	'webhooks.sendTest': z.strictObject({ id: segment.describe('Webhook ID.') }),
	'instances.prepay': z.strictObject({
		id: segment.describe('ID of the instance to prepay for'),
		amount: money.describe('Credit in dollars to pay in advance'),
	}),
	'instances.reboot': z.strictObject({
		id: segment.describe('ID of the instance to reboot'),
	}),
	'instances.recycle': z.strictObject({
		id: segment.describe('ID of the instance to recycle'),
	}),
	'machines.removeDefaultJob': z.strictObject({
		machine_id: segment.describe(
			'ID of the machine to remove the default job from.',
		),
	}),
	'teamMembers.remove': z.strictObject({
		id: segment.describe('User ID of the team member to remove'),
	}),
	'machines.listReports': z.strictObject({
		machine_id: segment.describe('The unique identifier of the machine.'),
	}),
	'machines.scheduleMaintenance': z.strictObject({
		machine_id: segment.describe(
			'ID of the machine to schedule maintenance for.',
		),
		sdate: z.iso
			.datetime({ offset: true })
			.describe('Start, such as 2027-01-15T14:00:00Z'),
		duration: z.number().min(0).describe('Length in hours'),
		maintenance_reason: z
			.string()
			.optional()
			.describe('Reason for the maintenance.'),
		maintenance_category: z
			.enum(['power', 'internet', 'disk', 'gpu', 'software', 'other'])
			.optional()
			.describe('Category of the maintenance.'),
	}),
	'benchmarks.search': z.strictObject({
		select_filters: filters().describe(
			'Such as {"machine_id": {"eq": 54321}} or {"num_gpus": {"eq": 1}}',
		),
		select_cols: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these fields'),
	}),
	'offers.search': z.strictObject({
		limit: z.number().int().min(1).optional().describe('Max offers to return'),
		type: z
			.enum(['ondemand', 'bid', 'reserved'])
			.optional()
			.describe(
				'ondemand has a fixed price. bid is cheaper, but the instance pauses when someone bids more. reserved is paid in advance',
			),
		verified: filter()
			.optional()
			.describe('{"eq": true} for machines that Vast.ai verified'),
		rentable: filter().optional().describe('Whether machine is rentable'),
		rented: filter()
			.optional()
			.describe('{"eq": true} also shows machines you rent already'),
		gpu_name: filter()
			.optional()
			.describe('GPU model, with a space: {"eq": "RTX 4090"}'),
		reliability: filter()
			.optional()
			.describe('Reliability of the machine, 0 to 1: {"gte": 0.99}'),
		num_gpus: filter().optional().describe('Number of GPUs.'),
		gpu_ram: filter().optional().describe('GPU RAM in MB.'),
		duration: filter()
			.optional()
			.describe(
				'How long the machine must stay available from now, in seconds: {"gte": 86400}',
			),
		machine_id: filter()
			.optional()
			.describe('Filter by specific host machine ID'),
		dlperf_per_dphtotal: filter()
			.optional()
			.describe('DLPerf per dollar per hour'),
		dph_total: filter().optional().describe('Total $/hour rental cost.'),
		flops_per_dphtotal: filter().optional().describe('TFLOPs per $/hour'),
		geolocation: filter()
			.optional()
			.describe('Two-letter country codes: {"in": ["US", "CA"]}'),
		gpu_arch: filter()
			.optional()
			.describe('Host machine GPU architecture (e.g. nvidia, amd).'),
		dlperf: filter().optional().describe('Deep Learning performance score'),
		cuda_max_good: filter()
			.optional()
			.describe('Maximum supported CUDA version'),
		inet_down: filter().optional().describe('Download bandwidth (MB/s)'),
		inet_up: filter().optional().describe('Upload bandwidth (MB/s)'),
		inet_down_cost: filter()
			.optional()
			.describe('Download bandwidth cost ($/GB)'),
		inet_up_cost: filter().optional().describe('Upload bandwidth cost ($/GB)'),
		driver_version: filter()
			.optional()
			.describe('NVIDIA driver version in the format "XXX.XX.XX"'),
		compute_cap: filter()
			.optional()
			.describe(
				'CUDA compute capability x 100. Use 650 for compute capability 6.5 or 700 for 7.0.',
			),
		cpu_arch: filter()
			.optional()
			.describe('Host machine CPU architecture (Default is amd64).'),
		has_avx: filter().optional().describe('CPU supports AVX instruction set'),
		cpu_cores: filter().optional().describe('Number of virtual CPUs'),
		cpu_cores_effective: filter()
			.optional()
			.describe('Effective vCPU count for the offer'),
		cpu_ghz: filter().optional().describe('CPU clock speed in GHz'),
		cpu_ram: filter().optional().describe('CPU RAM in MB'),
		datacenter: filter().optional().describe('Show only datacenter offers'),
		external: filter()
			.optional()
			.describe('Show external offers in addition to datacenter offers'),
		disk_bw: filter().optional().describe('Disk read bandwidth in MB/s'),
		disk_space: filter().optional().describe('Disk storage space in GB'),
		bw_nvlink: filter()
			.optional()
			.describe(
				'NVLink interconnect bandwidth in GB/s. Use when filtering for multi-GPU systems with high-speed NVLink.',
			),
		gpu_max_power: filter().optional().describe('GPU power limit in watts'),
		gpu_max_temp: filter()
			.optional()
			.describe('GPU temperature limit in Celsius'),
		gpu_mem_bw: filter().optional().describe('GPU memory bandwidth in GB/s'),
		gpu_total_ram: filter()
			.optional()
			.describe('Total GPU RAM across all GPUs in MB'),
		gpu_frac: filter()
			.optional()
			.describe('Fraction of the total GPU resources being offered'),
		gpu_display_active: filter()
			.optional()
			.describe('Whether the GPU has an attached display'),
		direct_port_count: filter().optional().describe('Number of direct ports'),
		host_id: filter().optional().describe('Host user ID'),
		id: filter().optional().describe('Offer ID'),
		min_bid: filter().optional().describe('Minimum bid price ($/hour)'),
		mobo_name: filter().optional().describe('Motherboard name'),
		pci_gen: filter().optional().describe('PCIe generation'),
		pcie_bw: filter().optional().describe('PCIe bandwidth (CPU to GPU)'),
		storage_cost: filter().optional().describe('Storage cost in $/GB/month'),
		static_ip: filter()
			.optional()
			.describe('Whether the IP address is static/stable'),
		total_flops: filter()
			.optional()
			.describe(
				'Total theoretical GPU compute performance (TFLOPs) across all GPUs.',
			),
		os_version: filter().optional().describe('Host machine Ubuntu OS version'),
		ubuntu_version: filter()
			.optional()
			.describe('Host machine Ubuntu OS version (alias for os_version)'),
		verification: filter()
			.optional()
			.describe(
				'Machine verification status string (verified, deverified, unverified).',
			),
		vms_enabled: filter()
			.optional()
			.describe('Whether the machine is a VM instance'),
		order: order()
			.optional()
			.describe(
				'Sort fields, such as [["dph_total", "asc"]] for the cheapest first',
			),
		allocated_storage: z
			.number()
			.min(1)
			.optional()
			.describe('Disk size in GB to count in the price. 8 if left out'),
	}),
	'volumes.searchOffers': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('How many offers to return at most'),
		disk_space: filter().optional().describe('Free space in GB: {"gte": 100}'),
		geolocation: filter()
			.optional()
			.describe('Two-letter country codes: {"in": ["US", "CA"]}'),
		verified: filter()
			.optional()
			.describe('{"eq": true} for machines that Vast.ai verified'),
		storage_cost: filter()
			.optional()
			.describe('Price in dollars for a GB a month'),
		reliability: filter()
			.optional()
			.describe('Reliability of the machine, 0 to 1'),
		machine_id: filter()
			.optional()
			.describe('Machine ID, to get a disk beside a GPU offer'),
		duration: filter()
			.optional()
			.describe('How long the offer lasts, in seconds'),
		disk_bw: filter().optional().describe('Read speed of the disk in MB/s'),
		inet_down: filter().optional().describe('Download speed'),
		inet_up: filter().optional().describe('Upload speed'),
		order: order()
			.optional()
			.describe('Sort fields, such as [["storage_cost", "asc"]]'),
		allocated_storage: z
			.number()
			.min(1)
			.optional()
			.describe('Size in GB to count in the price'),
	}),
	'machines.setDefaultJob': z.strictObject({
		machine: z.number().int().describe('Machine ID'),
		price_gpu: price.describe(
			'Price for one GPU. The reference says a day, the command line tool of Vast.ai says an hour',
		),
		price_inetu: price.describe('Price for upload'),
		price_inetd: price.describe('Price for download'),
		image: z.string().describe('Docker image to use for the job.'),
		args: z
			.array(z.string())
			.optional()
			.describe('Arguments for the Docker image.'),
	}),
	'machines.setMinimumBid': z.strictObject({
		machine_id: segment.describe('The ID of the machine.'),
		price: price.describe('Lowest bid for one GPU, in dollars an hour'),
	}),
	'billing.listCharges': z.strictObject({
		select_filters: z
			.strictObject({
				day: period(),
				type: z
					.strictObject({
						in: z.array(z.enum(['instance', 'volume', 'serverless'])).min(1),
					})
					.optional(),
			})
			.describe(
				'Period in Unix seconds, such as {"day": {"gte": 1767225600, "lte": 1769903999}}. type limits it to instance, volume or serverless',
			),
		format: z
			.enum(['table', 'tree'])
			.optional()
			.describe(
				'table lists each rental. tree groups serverless rentals under their endpoint',
			),
		latest_first: z
			.boolean()
			.optional()
			.describe('Sort by most recent charges first.'),
		limit: z
			.number()
			.int()
			.min(1)
			.max(500)
			.optional()
			.describe('Rows on a page, 500 at most. 100 if left out'),
		after_token: z
			.string()
			.optional()
			.describe('next_token of the page before'),
	}),
	'cloudConnections.list': z.strictObject({}),
	'deployments.get': z.strictObject({ id: segment.describe('Deployment ID') }),
	'deployments.list': z.strictObject({}),
	'instances.getDeposit': z.strictObject({
		id: segment.describe('The ID of the instance.'),
	}),
	'instances.list': z.strictObject({
		limit: z
			.number()
			.int()
			.min(1)
			.max(25)
			.optional()
			.describe('Instances on a page, 25 at most'),
		after_token: z
			.string()
			.optional()
			.describe('next_token of the page before'),
		order_by: sortBy()
			.optional()
			.describe('Such as [{"col": "id", "dir": "asc"}]'),
		select_cols: z
			.array(z.string().min(1))
			.min(1)
			.optional()
			.describe('Only these fields, such as ["id", "label", "actual_status"]'),
		select_filters: filters()
			.optional()
			.describe('Such as {"actual_status": {"eq": "running"}}'),
	}),
	'billing.listInvoices': z.strictObject({
		select_filters: z
			.strictObject({ when: period(), service: filter().optional() })
			.describe(
				'Period in Unix seconds, such as {"when": {"gte": 1767225600, "lte": 1769903999}}. service limits it, such as {"in": ["stripe_payments"]}',
			),
		order_by: z
			.array(
				z.strictObject({
					col: z.enum(['paid_on', 'amount_cents', 'when']),
					dir: z.enum(['asc', 'desc']),
				}),
			)
			.min(1)
			.optional()
			.describe('Such as [{"col": "paid_on", "dir": "desc"}]'),
		latest_first: z
			.boolean()
			.optional()
			.describe(
				'Sort newest invoices first. If order_by is also set, order_by takes precedence.',
			),
		limit: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Rows on a page. 60 if left out'),
		after_token: z
			.string()
			.optional()
			.describe('next_token of the page before'),
	}),
	'machines.list': z.strictObject({}),
	'subaccounts.list': z.strictObject({}),
	'teamMembers.list': z.strictObject({}),
	'teamRoles.update': z.strictObject({
		id: segment.describe('ID of the role to update.'),
		name: z.string().min(1).describe('New name for the role.'),
		permissions: permissions().describe(
			'Parts of the API the role may use, such as {"api": {"misc": {}, "instance_read": {}}}',
		),
	}),
	'teamRoles.list': z.strictObject({}),
	'account.get': z.strictObject({}),
	'deployments.start': z.strictObject({
		id: segment.describe('Deployment ID'),
	}),
	'deployments.stop': z.strictObject({ id: segment.describe('Deployment ID') }),
	'billing.transferCredit': z.strictObject({
		recipient: z
			.string()
			.min(1)
			.describe('Email address or user ID of who gets the credit'),
		amount: money.describe('Credit to move, in dollars'),
		sender: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Leave it out to send your own credit. The ID of your subaccount moves credit from it to you',
			),
		idempotency_key: z
			.string()
			.regex(/^[A-Za-z0-9._:-]{1,128}$/)
			.describe(
				'A key of your own for this transfer. The same key within 7 days does not move the credit again, so a retry is safe',
			),
	}),
	'machines.unlist': z.strictObject({
		machine_id: segment.describe('The ID of the machine to unlist.'),
	}),
	'volumes.unlist': z.strictObject({
		id: z.number().int().describe('ID of the volume listing to unlist'),
	}),
	'teamRoles.get': z.strictObject({
		name: segment.describe('Name of the team role'),
	}),
	'teamRoles.delete': z.strictObject({
		name: segment.describe('Name of the role to remove'),
	}),
	'account.listIpAddresses': z.strictObject({}),
	'billing.getEarnings': z
		.strictObject({
			sday: z
				.number()
				.int()
				.min(10000)
				.max(99999)
				.optional()
				.describe('First day, counted in days since 1970-01-01'),
			eday: z
				.number()
				.int()
				.min(10000)
				.max(99999)
				.optional()
				.describe('Last day, counted in days since 1970-01-01'),
			machid: z.number().int().min(1).optional().describe('Only this machine'),
			last_days: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('The last days up to today'),
		})
		.refine(
			(value) =>
				(value.last_days === undefined) !==
				(value.sday === undefined && value.eday === undefined),
			'Give last_days, or sday and eday',
		)
		.refine(
			(value) =>
				(value.sday === undefined) === (value.eday === undefined) &&
				(value.sday ?? 0) <= (value.eday ?? 0),
			'Give sday and eday, with sday first',
		),
};

export const vastaiEndpointOutputSchemas = {
	'instances.listSshKeys': z.looseObject({
		success: flag.nullish(),
		ssh_keys: text.nullish(),
	}),
	'instances.addSshKey': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'files.copy': z.looseObject({ success: flag.nullish(), msg: text.nullish() }),
	'files.cancelCopy': z.looseObject({ success: flag }),
	'machines.cancelMaintenance': z.looseObject({
		success: flag.nullish(),
		ctime: count.nullish(),
		machine_id: count.nullish(),
		msg: text.nullish(),
	}),
	'files.copyCloud': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
		result_url: text.nullish(),
	}),
	'files.cancelCloudCopy': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'instances.changeBid': z.looseObject({ success: flag }),
	'machines.cleanUp': z.looseObject({
		success: flag.nullish(),
		ctime: count.nullish(),
		machine_id: count.nullish(),
		user_id: count.nullish(),
		num_deleted: count.nullish(),
		msg: text.nullish(),
	}),
	'apiKeys.list': z.looseObject({
		apikeys: z.array(
			z.looseObject({
				id: count.nullish(),
				user_id: count.nullish(),
				rights: text.nullish(),
				team_id: count.nullish(),
				team_name: text.nullish(),
			}),
		),
	}),
	'workergroups.list': z.looseObject({
		success: flag.nullish(),
		results: z.array(
			z.looseObject({
				id: count.nullish(),
				min_load: count.nullish(),
				target_util: count.nullish(),
				cold_mult: count.nullish(),
				test_workers: count.nullish(),
				template_hash: text.nullish(),
				template_id: count.nullish(),
				search_query: map.nullish(),
				launch_args: text.nullish(),
				gpu_ram: count.nullish(),
				endpoint_name: text.nullish(),
				endpoint_id: count.nullish(),
				api_key: text.nullish(),
				created_at: text.nullish(),
				user_id: count.nullish(),
			}),
		),
	}),
	'workergroups.create': z.looseObject({ success: flag.nullish(), id: count }),
	'endpoints.list': z.looseObject({
		success: flag.nullish(),
		results: z.array(
			z.looseObject({
				id: count.nullish(),
				min_load: count.nullish(),
				target_util: count.nullish(),
				cold_mult: count.nullish(),
				cold_workers: count.nullish(),
				max_workers: count.nullish(),
				endpoint_name: text.nullish(),
				api_key: text.nullish(),
				user_id: count.nullish(),
				created_at: text.nullish(),
				endpoint_state: text.nullish(),
			}),
		),
	}),
	'endpoints.create': z.looseObject({
		success: flag.nullish(),
		result: count.nullish(),
	}),
	'envVars.list': z.looseObject({
		success: flag.nullish(),
		secrets: z.record(z.string(), text).nullish(),
	}),
	'envVars.create': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'envVars.update': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'envVars.delete': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'instances.create': z.looseObject({
		success: flag.nullish(),
		new_contract: count.nullish(),
	}),
	'sshKeys.list': z.array(
		z.looseObject({
			id: count.nullish(),
			user_id: count.nullish(),
			key: text.nullish(),
			created_at: text.nullish(),
			deleted_at: text.nullish(),
		}),
	),
	'sshKeys.create': z.looseObject({
		success: flag.nullish(),
		key: z
			.looseObject({
				id: count.nullish(),
				user_id: count.nullish(),
				public_key: text.nullish(),
				created_at: text.nullish(),
				deleted_at: text.nullish(),
			})
			.nullish(),
	}),
	'account.update': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'team.create': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'team.delete': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
		pkey_id: count.nullish(),
	}),
	'teamRoles.create': z.looseObject({ msg: text }),
	'templates.search': z.looseObject({
		success: flag.nullish(),
		templates_found: count.nullish(),
		templates: z.array(
			z.looseObject({
				id: count.nullish(),
				name: text.nullish(),
				image: text.nullish(),
			}),
		),
	}),
	'templates.create': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
		template: z
			.looseObject({
				name: text.nullish(),
				id: count.nullish(),
				hash_id: text.nullish(),
			})
			.nullish(),
	}),
	'templates.delete': z.looseObject({ success: flag }),
	'apiKeys.delete': z.string(),
	'workergroups.update': z.looseObject({ success: flag }),
	'workergroups.delete': z.looseObject({
		success: flag.nullish(),
		deleted_workers: z.array(count).nullish(),
		failed_workers: z.array(count).nullish(),
		msg: text.nullish(),
	}),
	'endpoints.update': z.looseObject({ success: flag }),
	'endpoints.delete': z.looseObject({
		success: flag.nullish(),
		deleted_workers: z.array(count).nullish(),
		failed_workers: z.array(count).nullish(),
		msg: text.nullish(),
	}),
	'sshKeys.update': z.looseObject({
		success: flag.nullish(),
		key: map.nullish(),
	}),
	'sshKeys.delete': z.looseObject({ success: flag }),
	'volumes.list': z.looseObject({
		volumes: z.array(
			z.looseObject({
				instances: z.array(map).nullish(),
				driver_version: text.nullish(),
				cuda_max_good: count.nullish(),
				machine_id: count.nullish(),
				public_ipaddr: text.nullish(),
				reliability2: count.nullish(),
				host_id: count.nullish(),
				cpu_name: text.nullish(),
				mobo_name: text.nullish(),
				disk_space: count.nullish(),
				disk_name: text.nullish(),
				inet_up: count.nullish(),
				inet_down: count.nullish(),
				storage_total_cost: count.nullish(),
				os_version: text.nullish(),
				verification: text.nullish(),
				static_ip: flag.nullish(),
				cpu_arch: text.nullish(),
				start_date: count.nullish(),
				id: count.nullish(),
				status: text.nullish(),
			}),
		),
	}),
	'volumes.create': z.looseObject({
		success: flag.nullish(),
		volume_name: text.nullish(),
	}),
	'volumes.delete': z.looseObject({ success: flag }),
	'instances.get': z.looseObject({
		instances: z.looseObject({
			id: count.nullish(),
			actual_status: text.nullish(),
			intended_status: text.nullish(),
			cur_state: text.nullish(),
			next_state: text.nullish(),
			label: text.nullish(),
			template_id: count.nullish(),
			template_hash_id: text.nullish(),
			template_name: text.nullish(),
			image_uuid: text.nullish(),
			image_args: z.array(text).nullish(),
			image_runtype: text.nullish(),
			extra_env: z.array(z.union([text, z.array(text)])).nullish(),
			onstart: text.nullish(),
			jupyter_token: text.nullish(),
			status_msg: text.nullish(),
			local_ipaddrs: text.nullish(),
			ssh_host: text.nullish(),
			ssh_idx: text.nullish(),
			ssh_port: count.nullish(),
			machine_dir_ssh_port: count.nullish(),
			machine_id: count.nullish(),
			bundle_id: count.nullish(),
			start_date: count.nullish(),
			end_date: count.nullish(),
			uptime_mins: count.nullish(),
			duration: count.nullish(),
			cpu_arch: text.nullish(),
			cpu_cores: count.nullish(),
			cpu_cores_effective: count.nullish(),
			cpu_name: text.nullish(),
			cpu_ram: count.nullish(),
			cpu_util: count.nullish(),
			mem_limit: count.nullish(),
			mem_usage: count.nullish(),
			vmem_usage: count.nullish(),
			gpu_name: text.nullish(),
			gpu_arch: text.nullish(),
			gpu_totalram: count.nullish(),
			gpu_ram: count.nullish(),
			gpu_util: count.nullish(),
			gpu_temp: count.nullish(),
			gpu_frac: count.nullish(),
			gpu_lanes: count.nullish(),
			gpu_mem_bw: count.nullish(),
			bw_nvlink: count.nullish(),
			disk_name: text.nullish(),
			disk_space: count.nullish(),
			disk_bw: count.nullish(),
			disk_util: count.nullish(),
			disk_usage: count.nullish(),
			direct_port_count: count.nullish(),
			direct_port_start: count.nullish(),
			direct_port_end: count.nullish(),
			ports: z.array(count).nullish(),
			static_ip: flag.nullish(),
			public_ipaddr: text.nullish(),
			geolocation: text.nullish(),
			verification: text.nullish(),
			rentable: flag.nullish(),
			host_id: count.nullish(),
			hosting_type: count.nullish(),
			min_bid: count.nullish(),
			is_bid: flag.nullish(),
			dph_base: count.nullish(),
			dph_total: count.nullish(),
			dlperf: count.nullish(),
			dlperf_per_dphtotal: count.nullish(),
			flops_per_dphtotal: count.nullish(),
			total_flops: count.nullish(),
			score: count.nullish(),
			reliability2: count.nullish(),
			os_version: text.nullish(),
			mobo_name: text.nullish(),
			pci_gen: count.nullish(),
			pcie_bw: count.nullish(),
			num_gpus: count.nullish(),
			logo: text.nullish(),
			webpage: text.nullish(),
			search: map.nullish(),
			instance: map.nullish(),
			storage_cost: count.nullish(),
			storage_total_cost: count.nullish(),
			vram_costperhour: count.nullish(),
			credit_balance: count.nullish(),
			credit_discount: count.nullish(),
			credit_discount_max: count.nullish(),
			client_run_time: count.nullish(),
			host_run_time: count.nullish(),
			external: flag.nullish(),
			time_remaining: text.nullish(),
			time_remaining_isbid: text.nullish(),
		}),
	}),
	'instances.setState': z.looseObject({ success: flag }),
	'instances.setLabel': z.looseObject({ success: flag }),
	'instances.destroy': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'instances.removeSshKey': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'templates.update': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
		template: z
			.looseObject({ id: count.nullish(), hash_id: text.nullish() })
			.nullish(),
	}),
	'instances.runCommand': z.looseObject({
		success: flag.nullish(),
		writeable_path: text.nullish(),
		result_url: text.nullish(),
		msg: text.nullish(),
	}),
	'workergroups.getLogs': z.union([
		z.looseObject({
			info0: text.nullish(),
			info1: text.nullish(),
			debug: text.nullish(),
			trace: text.nullish(),
		}),
		z.looseObject({ error_msg: text.nullish() }),
	]),
	'workergroups.listWorkers': z.union([
		z.looseObject({
			workers: z
				.array(
					z.looseObject({
						id: count.nullish(),
						gpu_name: text.nullish(),
						num_gpus: count.nullish(),
						perf: count.nullish(),
						measured_perf: count.nullish(),
						reliability: count.nullish(),
						dlperf: count.nullish(),
						cur_perf: count.nullish(),
						new_load: count.nullish(),
						cur_load: count.nullish(),
						cur_load_rolling_avg: count.nullish(),
						reqs_working: count.nullish(),
						loaded_at: count.nullish(),
						ready_ever: flag.nullish(),
						started_at: count.nullish(),
						disk_usage: count.nullish(),
						status: text.nullish(),
						available: flag.nullish(),
						outdated: flag.nullish(),
						hidden: flag.nullish(),
						contract_end_date: count.nullish(),
						replaces_worker_id: count.nullish(),
					}),
				)
				.nullish(),
			active_update: flag.nullish(),
		}),
		z.looseObject({ error_msg: text.nullish() }),
	]),
	'endpoints.getLogs': z.union([
		z.looseObject({
			info0: text.nullish(),
			info1: text.nullish(),
			debug: text.nullish(),
			trace: text.nullish(),
		}),
		z.looseObject({ error_msg: text.nullish() }),
	]),
	'endpoints.listWorkers': z.union([
		z.array(
			z.looseObject({
				id: count.nullish(),
				gpu_name: text.nullish(),
				num_gpus: count.nullish(),
				perf: count.nullish(),
				measured_perf: count.nullish(),
				reliability: count.nullish(),
				dlperf: count.nullish(),
				cur_perf: count.nullish(),
				new_load: count.nullish(),
				cur_load: count.nullish(),
				cur_load_rolling_avg: count.nullish(),
				reqs_working: count.nullish(),
				loaded_at: count.nullish(),
				ready_ever: flag.nullish(),
				started_at: count.nullish(),
				disk_usage: count.nullish(),
				status: text.nullish(),
				available: flag.nullish(),
				outdated: flag.nullish(),
				hidden: flag.nullish(),
				contract_end_date: count.nullish(),
				replaces_worker_id: count.nullish(),
			}),
		),
		z.looseObject({ error_msg: text.nullish() }),
	]),
	'team.inviteMember': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'machines.offer': z.looseObject({
		success: flag.nullish(),
		extended: count.nullish(),
		msg: text.nullish(),
	}),
	'instances.getLogs': z.looseObject({
		success: flag.nullish(),
		result_url: text.nullish(),
		msg: text.nullish(),
	}),
	'gpuMetrics.getCurrent': z.looseObject({
		success: flag.nullish(),
		gpus: z
			.array(
				z.looseObject({
					gpu_name: text.nullish(),
					total: count.nullish(),
					available: count.nullish(),
					rented_verified: count.nullish(),
					avail_verified: count.nullish(),
					rented_unverified: count.nullish(),
					avail_unverified: count.nullish(),
					usage: count.nullish(),
					usage_30d: count.nullish(),
					dlperf: count.nullish(),
					tflops: count.nullish(),
					price_p10: count.nullish(),
					price_p25: count.nullish(),
					price_median: count.nullish(),
					price_p75: count.nullish(),
					price_p90: count.nullish(),
					tflops_per_dollar: count.nullish(),
					dlperf_per_dollar: count.nullish(),
				}),
			)
			.nullish(),
	}),
	'gpuMetrics.listLocations': z.looseObject({
		success: flag.nullish(),
		locations: z.array(
			z.looseObject({
				latitude: count.nullish(),
				longitude: count.nullish(),
				city: text.nullish(),
				country_code: text.nullish(),
				gpu_name: text.nullish(),
				rented: flag.nullish(),
				verified: flag.nullish(),
				datacenter: flag.nullish(),
				num_gpus: count.nullish(),
			}),
		),
	}),
	'gpuMetrics.getHistory': z.looseObject({
		success: flag.nullish(),
		gpus: z
			.record(
				z.string(),
				z.looseObject({
					supply_demand: z
						.looseObject({
							timestamps: z.array(count).nullish(),
							rented_verified: z.array(count).nullish(),
							avail_verified: z.array(count).nullish(),
							rented_unverified: z.array(count).nullish(),
							avail_unverified: z.array(count).nullish(),
							total: z.array(count).nullish(),
						})
						.nullish(),
					pricing: z
						.looseObject({
							timestamps: z.array(count).nullish(),
							rented_p10: z.array(count).nullish(),
							rented_median: z.array(count).nullish(),
							rented_p90: z.array(count).nullish(),
							avail_p10: z.array(count).nullish(),
							avail_median: z.array(count).nullish(),
							avail_p90: z.array(count).nullish(),
						})
						.nullish(),
					stats: z
						.looseObject({
							tflops: count.nullish(),
							dlperf: count.nullish(),
							tflops_per_dollar: count.nullish(),
							dlperf_per_dollar: count.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'notifications.listTypes': z.looseObject({
		success: flag.nullish(),
		notification_types: z.array(
			z.looseObject({
				key: text.nullish(),
				slug: text.nullish(),
				context: text.nullish(),
				topic: text.nullish(),
				category: text.nullish(),
				display_name: text.nullish(),
				default_preferences: z.record(z.string(), flag).nullish(),
				mandatory_email: flag.nullish(),
			}),
		),
	}),
	'notifications.getPreferences': z.looseObject({
		success: flag.nullish(),
		notification_preferences: z
			.record(z.string(), z.record(z.string(), z.record(z.string(), flag)))
			.nullish(),
	}),
	'notifications.updatePreferences': z.looseObject({
		success: flag.nullish(),
		notification_preferences: z
			.record(z.string(), z.record(z.string(), z.record(z.string(), flag)))
			.nullish(),
	}),
	'webhooks.list': z.looseObject({
		success: flag.nullish(),
		webhooks: z.array(
			z.looseObject({
				id: count.nullish(),
				user_id: count.nullish(),
				name: text.nullish(),
				webhook_url: text.nullish(),
				event_types: z.array(text).nullish(),
				created_at: count.nullish(),
				updated_at: count.nullish(),
			}),
		),
	}),
	'webhooks.update': z.looseObject({
		success: flag.nullish(),
		webhook: z
			.looseObject({
				id: count.nullish(),
				user_id: count.nullish(),
				name: text.nullish(),
				webhook_url: text.nullish(),
				event_types: z.array(text).nullish(),
				created_at: count.nullish(),
				updated_at: count.nullish(),
			})
			.nullish(),
		enabled_notification_preferences: z.array(text).nullish(),
	}),
	'webhooks.delete': z.looseObject({ success: flag }),
	'webhooks.sendTest': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'instances.prepay': z.looseObject({
		success: flag.nullish(),
		timescale: count.nullish(),
		discount_rate: count.nullish(),
	}),
	'instances.reboot': z.looseObject({ success: flag }),
	'instances.recycle': z.looseObject({ success: flag }),
	'machines.removeDefaultJob': z.looseObject({
		success: flag.nullish(),
		machine_id: count.nullish(),
		user_id: count.nullish(),
	}),
	'teamMembers.remove': z.looseObject({
		status: text.nullish(),
		message: text.nullish(),
	}),
	'machines.listReports': z.array(
		z.looseObject({
			problem: text.nullish(),
			message: text.nullish(),
			created_at: text.nullish(),
		}),
	),
	'machines.scheduleMaintenance': z.looseObject({
		success: flag.nullish(),
		you_sent: text.nullish(),
	}),
	'benchmarks.search': z.array(
		z.looseObject({
			contract_id: count.nullish(),
			id: count.nullish(),
			image: text.nullish(),
			last_update: count.nullish(),
			machine_id: count.nullish(),
			model: text.nullish(),
			name: text.nullish(),
			num_gpus: count.nullish(),
			score: count.nullish(),
		}),
	),
	'offers.search': z.looseObject({ offers: z.array(map) }),
	'volumes.searchOffers': z.looseObject({
		offers: z.array(
			z.looseObject({
				ask_contract_id: count.nullish(),
				bundle_id: count.nullish(),
				cpu_arch: text.nullish(),
				cpu_ghz: count.nullish(),
				cpu_name: text.nullish(),
				cuda_max_good: count.nullish(),
				disk_bw: count.nullish(),
				disk_name: text.nullish(),
				disk_space: count.nullish(),
				driver_vers: text.nullish(),
				driver_version: text.nullish(),
				duration: count.nullish(),
				end_date: count.nullish(),
				external: flag.nullish(),
				geolocation: text.nullish(),
				geolocode: text.nullish(),
				gpu_arch: text.nullish(),
				host_id: count.nullish(),
				id: count.nullish(),
				inet_down: count.nullish(),
				inet_up: count.nullish(),
				machine_id: count.nullish(),
				mobo_name: text.nullish(),
				reliability: count.nullish(),
				reliability2: count.nullish(),
				reliability_mult: count.nullish(),
				start_date: count.nullish(),
				static_ip: flag.nullish(),
				storage_cost: count.nullish(),
				storage_total_cost: count.nullish(),
				vericode: text.nullish(),
				verification: text.nullish(),
				vms_enabled: flag.nullish(),
			}),
		),
	}),
	'machines.setDefaultJob': z.looseObject({
		success: flag.nullish(),
		machine_id: count.nullish(),
		user_id: count.nullish(),
		you_sent: map.nullish(),
	}),
	'machines.setMinimumBid': z.looseObject({
		success: flag.nullish(),
		you_sent: map.nullish(),
	}),
	'billing.listCharges': z.looseObject({
		success: flag.nullish(),
		count: count.nullish(),
		total: count.nullish(),
		next_token: text.nullish(),
		results: z.array(
			z.looseObject({
				start: count.nullish(),
				end: count.nullish(),
				type: text.nullish(),
				source: text.nullish(),
				description: text.nullish(),
				amount: count.nullish(),
				metadata: z
					.looseObject({
						template_id: count.nullish(),
						label: text.nullish(),
						endpoint_id: count.nullish(),
						workergroup_id: count.nullish(),
					})
					.nullish(),
				items: z
					.array(
						z.looseObject({
							start: count.nullish(),
							end: count.nullish(),
							type: text.nullish(),
							source: text.nullish(),
							description: text.nullish(),
							amount: count.nullish(),
							metadata: map.nullish(),
							items: z.array(open).nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'cloudConnections.list': z.array(
		z.looseObject({
			id: count.nullish(),
			cloud_type: text.nullish(),
			name: text.nullish(),
		}),
	),
	'deployments.get': z.looseObject({
		success: flag.nullish(),
		deployment: z
			.looseObject({
				id: count.nullish(),
				name: text.nullish(),
				tag: text.nullish(),
				image: text.nullish(),
				endpoint_id: count.nullish(),
				endpoint_state: text.nullish(),
				env: text.nullish(),
				s3_key: text.nullish(),
				file_hash: text.nullish(),
				search_params: text.nullish(),
				current_version_id: count.nullish(),
				last_healthy_version_id: count.nullish(),
				storage: count.nullish(),
				ttl: count.nullish(),
				last_client_heartbeat: count.nullish(),
				created_at: count.nullish(),
				updated_at: count.nullish(),
			})
			.nullish(),
	}),
	'deployments.list': z.looseObject({
		success: flag.nullish(),
		deployments: z.array(
			z.looseObject({
				id: count.nullish(),
				name: text.nullish(),
				tag: text.nullish(),
				image: text.nullish(),
				endpoint_id: count.nullish(),
				env: text.nullish(),
				file_hash: text.nullish(),
				s3_key: text.nullish(),
				search_params: text.nullish(),
				current_version_id: count.nullish(),
				last_healthy_version_id: count.nullish(),
				storage: count.nullish(),
				ttl: count.nullish(),
				last_client_heartbeat: count.nullish(),
				created_at: count.nullish(),
				updated_at: count.nullish(),
			}),
		),
	}),
	'instances.getDeposit': z.looseObject({
		success: flag.nullish(),
		refundable_deposit: count.nullish(),
		total_discount: count.nullish(),
		discount_months: count.nullish(),
	}),
	'instances.list': z.looseObject({
		success: flag.nullish(),
		instances_found: count.nullish(),
		total_instances: count.nullish(),
		label_counts: map.nullish(),
		next_token: text.nullish(),
		instances: z.array(
			z.looseObject({
				id: count.nullish(),
				actual_status: text.nullish(),
				cur_state: text.nullish(),
				next_state: text.nullish(),
				intended_status: text.nullish(),
				label: text.nullish(),
				template_id: count.nullish(),
				template_hash_id: text.nullish(),
				template_name: text.nullish(),
				image_uuid: text.nullish(),
				image_args: z.array(text).nullish(),
				image_runtype: text.nullish(),
				extra_env: z.array(z.array(text)).nullish(),
				onstart: text.nullish(),
				jupyter_token: text.nullish(),
				status_msg: text.nullish(),
				public_ipaddr: text.nullish(),
				local_ipaddrs: text.nullish(),
				ssh_host: text.nullish(),
				ssh_idx: text.nullish(),
				ssh_port: count.nullish(),
				machine_dir_ssh_port: count.nullish(),
				machine_id: count.nullish(),
				start_date: count.nullish(),
				end_date: count.nullish(),
				uptime_mins: count.nullish(),
				duration: count.nullish(),
				cpu_arch: text.nullish(),
				cpu_cores: count.nullish(),
				cpu_cores_effective: count.nullish(),
				cpu_name: text.nullish(),
				cpu_ram: count.nullish(),
				cpu_util: count.nullish(),
				mem_limit: count.nullish(),
				mem_usage: count.nullish(),
				vmem_usage: count.nullish(),
				gpu_name: text.nullish(),
				gpu_arch: text.nullish(),
				gpu_totalram: count.nullish(),
				gpu_ram: count.nullish(),
				gpu_util: count.nullish(),
				gpu_temp: count.nullish(),
				gpu_frac: count.nullish(),
				gpu_lanes: count.nullish(),
				gpu_mem_bw: count.nullish(),
				bw_nvlink: count.nullish(),
				disk_name: text.nullish(),
				disk_space: count.nullish(),
				disk_bw: count.nullish(),
				disk_util: count.nullish(),
				disk_usage: count.nullish(),
				direct_port_count: count.nullish(),
				direct_port_start: count.nullish(),
				direct_port_end: count.nullish(),
				ports: z
					.record(
						z.string(),
						z.array(
							z.looseObject({
								HostIp: text.nullish(),
								HostPort: text.nullish(),
							}),
						),
					)
					.nullish(),
				static_ip: flag.nullish(),
				geolocation: text.nullish(),
				verification: text.nullish(),
				rentable: flag.nullish(),
				host_id: count.nullish(),
				min_bid: count.nullish(),
				is_bid: flag.nullish(),
				dph_base: count.nullish(),
				dph_total: count.nullish(),
				dlperf: count.nullish(),
				dlperf_per_dphtotal: count.nullish(),
				flops_per_dphtotal: count.nullish(),
				total_flops: count.nullish(),
				score: count.nullish(),
				reliability2: count.nullish(),
				os_version: text.nullish(),
				mobo_name: text.nullish(),
				pci_gen: count.nullish(),
				pcie_bw: count.nullish(),
				num_gpus: count.nullish(),
				webpage: text.nullish(),
				search: map.nullish(),
				instance: map.nullish(),
				storage_cost: count.nullish(),
				storage_total_cost: count.nullish(),
				vram_costperhour: count.nullish(),
				credit_balance: count.nullish(),
				credit_discount: count.nullish(),
				credit_discount_max: count.nullish(),
				client_run_time: count.nullish(),
				host_run_time: count.nullish(),
				external: flag.nullish(),
				time_remaining: text.nullish(),
				time_remaining_isbid: text.nullish(),
				country_code: text.nullish(),
				volume_info: z.array(map).nullish(),
			}),
		),
	}),
	'billing.listInvoices': z.looseObject({
		success: flag.nullish(),
		count: count.nullish(),
		total: count.nullish(),
		next_token: text.nullish(),
		results: z.array(
			z.looseObject({
				start: count.nullish(),
				end: count.nullish(),
				type: text.nullish(),
				source: text.nullish(),
				description: text.nullish(),
				amount: count.nullish(),
				metadata: z
					.looseObject({ invoice_id: count.nullish(), service: text.nullish() })
					.nullish(),
				items: z.array(open).nullish(),
			}),
		),
	}),
	'machines.list': z.looseObject({
		machines: z.array(
			z.looseObject({ id: text.nullish(), name: text.nullish() }),
		),
	}),
	'subaccounts.list': z.looseObject({
		users: z.array(
			z.looseObject({
				id: count.nullish(),
				email: text.nullish(),
				credit: count.nullish(),
				balance: count.nullish(),
				total_spend: count.nullish(),
				parent_id: count.nullish(),
				key_id: count.nullish(),
				created_at: text.nullish(),
				deleted_at: text.nullish(),
			}),
		),
		msg: text.nullish(),
	}),
	'teamMembers.list': z.array(
		z.looseObject({
			id: count.nullish(),
			username: text.nullish(),
			email: text.nullish(),
			fullname: text.nullish(),
			roles: z.array(text).nullish(),
		}),
	),
	'teamRoles.update': z.string(),
	'teamRoles.list': z.array(
		z.looseObject({
			name: text.nullish(),
			permissions: z.array(text).nullish(),
			identifier: text.nullish(),
			id: count.nullish(),
		}),
	),
	'account.get': z.looseObject({
		id: count,
		key_id: count.nullish(),
		email: text.nullish(),
		balance: count.nullish(),
		ssh_key: text.nullish(),
		sid: text.nullish(),
	}),
	'deployments.start': z.looseObject({
		success: flag.nullish(),
		endpoint_state: text.nullish(),
	}),
	'deployments.stop': z.looseObject({
		success: flag.nullish(),
		endpoint_state: text.nullish(),
	}),
	'billing.transferCredit': z.looseObject({ success: flag }),
	'machines.unlist': z.looseObject({
		success: flag.nullish(),
		machine_id: count.nullish(),
		user_id: count.nullish(),
	}),
	'volumes.unlist': z.looseObject({
		success: flag.nullish(),
		msg: text.nullish(),
	}),
	'teamRoles.get': z.looseObject({
		id: count,
		name: text.nullish(),
		permissions: z.array(text).nullish(),
	}),
	'teamRoles.delete': z.looseObject({
		status: text.nullish(),
		message: text.nullish(),
	}),
	'account.listIpAddresses': z.looseObject({
		success: flag.nullish(),
		results: z.array(
			z.looseObject({
				id: count.nullish(),
				user_id: count.nullish(),
				ip_address: text.nullish(),
				timestamp: text.nullish(),
			}),
		),
	}),
	'billing.getEarnings': z.looseObject({
		summary: z
			.looseObject({
				total_gpu: count.nullish(),
				total_stor: count.nullish(),
				total_bwu: count.nullish(),
				total_bwd: count.nullish(),
			})
			.nullish(),
		username: text.nullish(),
		email: text.nullish(),
		fullname: text.nullish(),
		address1: text.nullish(),
		address2: text.nullish(),
		city: text.nullish(),
		zip: text.nullish(),
		country: text.nullish(),
		taxinfo: text.nullish(),
		current: z
			.looseObject({
				balance: count.nullish(),
				service_fee: count.nullish(),
				total: count.nullish(),
				credit: count.nullish(),
			})
			.nullish(),
		per_machine: z
			.array(
				z.looseObject({
					machine_id: count.nullish(),
					gpu_earn: count.nullish(),
					sto_earn: count.nullish(),
					bwu_earn: count.nullish(),
					bwd_earn: count.nullish(),
				}),
			)
			.nullish(),
		per_day: z
			.array(
				z.looseObject({
					day: count.nullish(),
					gpu_earn: count.nullish(),
					sto_earn: count.nullish(),
					bwu_earn: count.nullish(),
					bwd_earn: count.nullish(),
				}),
			)
			.nullish(),
	}),
};
