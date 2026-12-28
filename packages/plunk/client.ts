import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem, Route, Target } from './transport';
import { run } from './transport';

const HOSTED = 'https://next-api.useplunk.com';

/** Accepts the address as people copy it. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return url.origin + url.pathname.replace(/\/+$/, '');
}

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// Lists come from replies that have passed no schema.
const list = (value: unknown) =>
	(Array.isArray(value) ? value : []).map((one) => Object(one) as Loose);

const CODES: Record<string, string> = {
	API_KEY_PERMISSION_DENIED:
		'the API key does not have the permission for this, which is set under Settings > API Keys',
	API_KEY_DOMAIN_NOT_ALLOWED: 'the API key may not send from this domain',
	API_KEY_REVOKED: 'the API key was revoked',
	API_KEY_EXPIRED: 'the API key has expired',
	PROJECT_DISABLED: 'the project is disabled',
	EMAIL_VERIFICATION_REQUIRED:
		'the email address of the account has to be verified first',
	BILLING_LIMIT_EXCEEDED: 'the project has reached its billing limit',
	EMAIL_NOT_SCHEDULED: 'the email is not waiting to be sent any more',
	IDEMPOTENCY_KEY_REUSED:
		'this idempotencyKey was used before, so nothing new was sent. The first call may have failed, see activity.list',
};
/** Said only in the text of the reply: https://github.com/useplunk/plunk */
const SAID: [RegExp, string][] = [
	[
		/is not registered in this project|is not verified/,
		'the sender has to be on a verified domain of the project',
	],
	[/no recipients/, 'nobody would get this campaign'],
	[/[Oo]nly delete draft/, 'only drafts can be deleted'],
	[
		/[Oo]nly archive/,
		'only draft, sent or cancelled campaigns can be archived',
	],
	[/[Oo]nly cancel/, 'the campaign is not scheduled or being sent'],
	[/project members/, 'a test can only go to a member of the project'],
	[
		/Cannot send marketing template/,
		'a MARKETING template only goes to subscribed contacts, and a new address is not one without subscribed',
	],
	[/splice a condition/, 'a CONDITION step cannot be taken out with splice'],
	[/active execution|execution\(s\)/, 'the workflow has runs in progress'],
	[/[Cc]annot delete/, 'something still uses it'],
	[/STATIC segments/, 'only a STATIC segment has a list of its own'],
	[/not enabled$/, 'the workflow is switched off'],
	[/File uploads are not enabled/, 'this server has no storage for files'],
];

/** The text of the server, as "This API key needs contacts: read or emails: write." Only known names are repeated. */
const NEEDS =
	/ needs ((?:(?: or )?\b(?:emails|contacts|segments|campaigns|templates|workflows|events|domains|analytics): (?:read|write)\b)+)\.$/;
// The code of a failed reply can be anything.
const permission = (code: unknown, said: string) => {
	const needed = code === 'API_KEY_PERMISSION_DENIED' && NEEDS.exec(said)?.[1];
	return needed
		? `the API key needs the permission ${needed}, which is set under Settings > API Keys`
		: undefined;
};

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { code, message, errors } = Object(Object(body).error);
	const said = String(message);
	return {
		code,
		text:
			permission(code, said) ??
			(Object.hasOwn(CODES, String(code)) ? CODES[String(code)] : undefined) ??
			(status === 401 ? 'the API key was not accepted' : undefined) ??
			SAID.find(([words]) => words.test(said))?.[1],
		fields: list(errors).map(({ field }) => field),
	};
}

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: baseUrl ? server(baseUrl) : HOSTED,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (values: Loose = args, route: Route = routes[id], to = target) =>
		run(id, route, to, values, problem);
	/** Reads something on the way. Its refusal is reported as one of this operation. */
	const look = (path: string, values: Loose = args, query?: Target['query']) =>
		run(
			id,
			{ method: 'GET', path, riskLevel: 'read', own: true, description: '' },
			{ ...target, query },
			values,
			problem,
		);
	const refuse = (text: string): never => {
		throw new Error(`Plunk ${id}: ${text} Nothing was changed.`);
	};

	switch (id) {
		case 'contacts.create': {
			// The server would change a contact that has this address, and its consent with it.
			const { notFound } = Object(
				await call(
					{ emails: [args.email] },
					{ ...routes['contacts.lookup'], riskLevel: 'read' },
				),
			);
			if (!Array.isArray(notFound) || !notFound.length)
				refuse('there is a contact with this address. Use contacts.update.');
			const reply = await call();
			// Plunk has no request that only creates, so another one can come in between.
			if (Object(Object(reply)._meta).isUpdate === true)
				throw new Error(
					`Plunk ${id}: a contact with this address was added at the same moment, and this changed it. Check it with contacts.get.`,
				);
			return reply;
		}
		case 'contacts.subscribeMany':
		case 'contacts.unsubscribeMany':
		case 'contacts.deleteMany': {
			const { contactIds, filter, excludeIds } = args;
			return call(
				contactIds
					? { mode: 'ids', contactIds }
					: { mode: 'query', filter, excludeIds },
			);
		}
		case 'templates.update': {
			const { workflowSteps, emailsSent } = Object(
				await look('/templates/{id}/usage'),
			);
			if (workflowSteps !== 0 || emailsSent !== 0)
				refuse(
					'the template is part of a workflow or was already sent. Use templates.updateUsed.',
				);
			return call();
		}
		case 'templates.deleteMany':
		case 'campaigns.deleteMany':
		case 'workflows.deleteMany':
			return call({ ...args, delete: true });
		case 'campaigns.update': {
			const { data } = Object(await look('/campaigns/{id}'));
			if (Object(data).status !== 'DRAFT')
				refuse(
					'the campaign is not a draft. Take a scheduled one back with campaigns.cancel first.',
				);
			return call();
		}
		case 'workflows.addStep':
		case 'workflows.insertStep':
		case 'workflows.updateStep':
		case 'workflows.connectSteps': {
			const runs = (status: string) =>
				look('/workflows/{id}/executions', args, { status, pageSize: '1' });
			const [workflow, ...active] = await Promise.all([
				look('/workflows/{id}'),
				runs('RUNNING'),
				runs('WAITING'),
			]);
			if (Object(workflow).enabled !== false)
				refuse(
					'the workflow is on. Switch it off with workflows.configure, or change a copy from workflows.duplicate.',
				);
			if (active.some((page) => Object(page).total !== 0))
				refuse(
					'contacts are still going through the workflow. Change a copy from workflows.duplicate.',
				);
			if (MARKED.test(JSON.stringify(args.config ?? {})))
				refuse(`give the real address and headers in place of ${HIDDEN}.`);
			return hide(await call());
		}
		case 'emails.send': {
			const { idempotencyKey, attachments, ...email } = args;
			const many = Array.isArray(args.to) && args.to.length > 1;
			if (many && args.template) {
				const { type } = Object(
					await look('/templates/{template}', { template: args.template }),
				);
				if (type !== 'TRANSACTIONAL' && type !== 'HEADLESS')
					refuse(
						'a MARKETING template goes to one address here. Send it to more people with campaigns.create and campaigns.send.',
					);
			}
			const sent = call(
				{
					...email,
					attachments: attachments && (await attach(attachments, refuse)),
				},
				routes[id],
				idempotencyKey
					? {
							...target,
							headers: {
								...target.headers,
								'Idempotency-Key': String(idempotencyKey),
							},
						}
					: target,
			);
			if (!many) return sent;
			// The server takes one person after the other and stops at the first it refuses.
			return sent.catch((error) => {
				if (![400, 403, 409, 429].includes(Object(error).status)) throw error;
				// The same error, so that its status and waiting time stay.
				error.message +=
					' Some of these people may already have got it. Check activity.list before sending again.';
				throw error;
			});
		}
		case 'workflows.cancelExecution': {
			const { status } = Object(
				await look('/workflows/{id}/executions/{executionId}'),
			);
			if (status !== 'RUNNING' && status !== 'WAITING')
				refuse('this run has ended already.');
			const run = await call();
			if (Object(run).status !== 'CANCELLED')
				throw new Error(
					`Plunk ${id}: the answer does not show that the run has stopped. Look at it with workflows.getExecution.`,
				);
			return hide(run);
		}
		case 'emails.reschedule':
			return call({ id: args.id, delivery: { at: args.at } });
		case 'domains.add':
			// The server wants an id here and then uses the project of the key.
			return call({
				...args,
				projectId: '00000000-0000-0000-0000-000000000000',
			});
		case 'project.getSetup':
		case 'project.getHealth':
		case 'project.getDeliverability':
		case 'project.unsubscribeBouncing': {
			const project = await projectId(look);
			if (!project)
				refuse('add a domain or a contact first, the project is found by it.');
			return call(args, {
				...routes[id],
				path: routes[id].path.replace('current', String(project)),
			});
		}
		case 'contacts.getImport':
		case 'contacts.getBulkJob': {
			// `data` is the whole uploaded file again.
			const { data: _, ...job } = Object(await call());
			return job;
		}
		default:
			return id.startsWith('workflows.') ? hide(await call()) : call();
	}
}

const HIDDEN = '[set]';
/** The mark as it is, or as an address holds it. */
const MARKED = /(\[|%5b)(s|%73)(e|%65)(t|%74)(\]|%5d)/i;
/** The address and headers of a webhook step carry the keys of other services. */
// Any part of a reply; only webhook steps in it are changed.
function hide(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(hide);
	if (!value || typeof value !== 'object') return value;
	const one = Object.fromEntries(
		Object.entries(value).map(([name, inner]) => [
			name,
			// What the customer stored is left as it is. Rows of a list are in `data` too.
			['context', 'output'].includes(name) ||
			(name === 'data' && !Array.isArray(inner))
				? inner
				: hide(inner),
		]),
	);
	const output = Object(one.output) as Loose;
	if (output.url && 'statusCode' in output)
		return { ...one, output: { ...output, url: address(output.url) } };
	if (one.type !== 'WEBHOOK' || !one.config) return one;
	const { url, headers, ...rest } = Object(one.config);
	const names = Object.keys(Object(headers));
	return {
		...one,
		config: {
			...rest,
			url: address(url),
			...(names.length
				? {
						headers: Object.fromEntries(names.map((name) => [name, HIDDEN])),
					}
				: {}),
		},
	};
}

// An address as it is stored, which can be a template such as {{hook}}.
function address(url: unknown) {
	const host = /^https?:\/\/[^/?#@]+(?=$|[/?#])/i.exec(String(url))?.[0];
	return url === host ? url : `${host ?? ''}/${HIDDEN}`;
}

/** A key does not say which project it belongs to, but its records do. */
async function projectId(
	look: (
		path: string,
		values: Loose,
		query?: Target['query'],
	) => Promise<unknown>,
) {
	const [contact] = list(
		Object(await look('/contacts', {}, { limit: '1' })).data,
	);
	const [found] = contact
		? [contact]
		: list(await look('/domains/project/current', {}));
	const project = found?.projectId;
	return typeof project === 'string' && /^[\w-]+$/.test(project)
		? project
		: undefined;
}

const MB = 1024 * 1024;
// The attachments have passed the input schema.
async function attach(value: unknown, refuse: (text: string) => never) {
	const files: Loose[] = [];
	let size = 0;
	for (const { file, contentId } of list(value)) {
		// The input schema for an attachment is FileInputSchema.
		const one = await resolveFileInput(file as FileInput, {
			maxBytes: 10 * MB,
			httpsOnly: true,
		});
		size += one.bytes.length;
		if (size > 10 * MB) refuse('the attachments are over 10 MB together.');
		files.push({
			filename: one.file.name,
			content: Buffer.from(one.bytes).toString('base64'),
			contentType: one.contentType,
			...(contentId ? { contentId, disposition: 'inline' } : {}),
		});
	}
	return files;
}
