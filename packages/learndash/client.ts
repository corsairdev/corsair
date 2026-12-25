import { ApiError } from 'corsair/http';
import { routes } from './endpoints/routes';
import { keepOrder, readOutline, writeOutline } from './outline';

// The site root, from the home page or any admin page. A post's address can't be told from a folder.
function siteRoot(value: string) {
	const invalid = new Error(
		'Use the address of your WordPress site, starting with https.',
	);
	if (/[\\\x00-\x20]/.test(value)) throw invalid;
	let u: URL;
	try {
		u = new URL(
			/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : 'https://' + value,
		);
	} catch {
		throw invalid;
	}
	const local = ['localhost', '127.0.0.1', '[::1]'].includes(u.hostname);
	if (
		!u.hostname ||
		u.username ||
		u.password ||
		(u.protocol !== 'https:' && !(u.protocol === 'http:' && local))
	)
		throw invalid;
	return (
		u.origin +
		u.pathname
			.replace(/\/(?:wp-admin|wp-json|wp-login\.php|index\.php)(?:\/.*)?$/, '')
			.replace(/\/+$/, '')
	);
}
const hints: Record<string, string> = {
	rest_no_route:
		'Check the site address and that LearnDash is version 5.0 or newer. The site owner can also have turned its REST API off or renamed the paths.',
	learndash_rest_rejected_course_open:
		'The course is open to everyone, so nobody can be added or removed.',
	learndash_rest_user_not_enrolled: 'The person does not have this course.',
	learndash_rest_admin_auto_enroll:
		'This site gives administrators every course.',
	learndash_rest_invalid_user_id: 'Nobody has this ID.',
	learndash_rest_invalid_course_id: 'No course has this ID.',
	learndash_rest_post_invalid_id: 'Nothing has this ID.',
	incorrect_password:
		'WordPress refused the application password. Make a new one for this username.',
	invalid_username: 'WordPress does not know this username.',
	invalid_email: 'WordPress does not know this email.',
	application_passwords_disabled:
		'Application passwords are turned off on this site.',
	rest_forbidden:
		'This WordPress user is not allowed to do that. Use an administrator.',
	rest_not_logged_in:
		'The site did not receive the password. Some hosts strip the Authorization header.',
	rest_post_invalid_id: 'Nothing has this ID.',
	rest_user_invalid_id: 'Nobody has this ID.',
};
type Id = keyof typeof routes;
// The server raises the quiz score only while the essay isn't marked graded, so the points go first.
// The same points sent twice change nothing, so a grade that stopped halfway can be repeated.
async function gradeEssay(saved: string, id: string | number, points: number) {
	if (points === 0) {
		const essay = await send(saved, 'essays.get', { id });
		if (
			!essay ||
			typeof essay !== 'object' ||
			!('status' in essay) ||
			essay.status !== 'graded'
		)
			throw new Error(
				'LearnDash essays.grade: a first grade of 0 points is not counted, so nothing was changed. Give it in WordPress.',
			);
	}
	await send(
		saved,
		'essays.grade',
		{ id, body: { points_awarded: points } },
		true,
	);
	try {
		return await send(
			saved,
			'essays.grade',
			{ id, body: { status: 'graded' } },
			true,
		);
	} catch {
		throw new Error(
			'LearnDash accepted essays.grade and saved the points, but the essay is not marked as graded. Check the outcome before retrying. Sending the same points again is safe.',
		);
	}
}
// Inputs and replies differ by route. Its own schemas check both, so they stay unknown in this transport.
export async function send(
	saved: string,
	id: Id,
	args: Record<string, unknown>,
	step = false,
): Promise<unknown> {
	if (id === 'essays.grade' && !step) {
		const { points_awarded } = args.body as { points_awarded: number };
		return gradeEssay(saved, args.id as string | number, points_awarded);
	}
	const route = routes[id];
	const { method } = route;
	const target = route.path.replace(/\{([\w-]+)\}/g, (_, field: string) =>
		encodeURIComponent(String(args[field])),
	);
	const { key, username, siteUrl } = JSON.parse(saved) as {
		key: string;
		username: string;
		siteUrl: string;
	};
	const base = siteRoot(siteUrl) + '/wp-json';
	const url = new URL(base + target);
	for (const k of route.query as readonly string[]) {
		const value = args[k];
		if (value == null) continue;
		const name = k;
		if (Array.isArray(value)) {
			for (const item of value)
				url.searchParams.append(name + '[]', String(item));
		} else url.searchParams.append(name, String(value));
	}
	const warning =
		route.riskLevel === 'read' ? '' : ' Check the outcome before retrying.';
	const body =
		args.body === undefined
			? undefined
			: 'outline' in route
				? writeOutline(args.body as Parameters<typeof writeOutline>[0])
				: JSON.stringify(args.body);
	// The reply is unknown until the schema of this operation has read it.
	const run = async (): Promise<unknown> => {
		let accepted = false;
		// WordPress shows the password in groups of four and ignores the spaces.
		const password = key.replaceAll(' ', '');
		const authorization =
			'Basic ' + Buffer.from(username + ':' + password).toString('base64');
		const headers = new Headers({
			Accept: 'application/json',
			Authorization: authorization,
		});

		if (body !== undefined) headers.set('Content-Type', 'application/json');
		try {
			const res = await fetch(url, {
				method,
				headers,
				body,
				redirect: 'manual',
				signal: AbortSignal.timeout(60000),
			});
			accepted = res.ok && route.riskLevel !== 'read';
			// Following a redirect would hand the key to another address.
			if (res.status >= 300 && res.status < 400)
				throw new ApiError(
					{ method, url: id },
					{
						status: res.status,
						ok: false,
						statusText: 'redirected',
						url: id,
						body: undefined,
					},
					'LearnDash ' +
						id +
						' was redirected ' +
						res.status +
						'. Use the exact address your site opens at, with or without www.',
				);
			// Error replies and successful records have different envelopes.
			const text = await read(res).catch((error) => {
				if (res.ok) throw error;
				return '';
			});
			const data = text.trim()
				? parseJson('outline' in route ? keepOrder(text) : text)
				: undefined;
			const info = errorInfo(data);

			// A removal where nothing could be removed answers 422 with a result for each ID.
			if ('results' in route && res.status === 422 && Array.isArray(data))
				return data;
			if (!res.ok || info.failed) {
				const status = res.ok ? info.status : res.status;
				const secrets = [
					key,
					authorization,
					authorization.split(' ').at(-1),
					password,
					username,
				];
				// Error bodies vary: a code can be text, a number or missing.
				const word = (value: unknown) => {
					const text = String(value ?? '');
					return /^[A-Za-z0-9_.:[\]-]{1,96}$/.test(text) &&
						!secrets.includes(text)
						? text
						: '';
				};
				const code = word(info.code);
				const field = word(info.field);
				const detail = [code, field && 'field ' + field]
					.filter(Boolean)
					.join(', ');
				const reason =
					(
						{
							400: 'invalid request',
							401: 'authentication failed',
							402: 'payment required',
							403: 'permission denied',
							404: 'resource not found',
							409: 'conflict',
							412: 'precondition failed',
							413: 'request too large',
							422: 'invalid fields',
							429: 'rate limit reached',
						} as Record<number, string>
					)[status] ??
					(status >= 500 ? 'service unavailable' : 'request refused');
				throw new ApiError(
					{ method, url: id },
					{ status, ok: false, statusText: reason, url: id, body: undefined },
					'LearnDash ' +
						id +
						' ' +
						reason +
						' ' +
						status +
						(detail ? ' (' + detail + ')' : '') +
						(status >= 500 || status === 408
							? '.' + warning.replace(/\.$/, '')
							: '') +
						(hints[code] ? '. ' + hints[code] : ''),
					{ retryAfter: retryAfter(res) },
				);
			}
			// Blank is fine where the vendor sends nothing back. Text that can't be read leaves the outcome open.
			if (route.empty && !text.trim()) return null;
			if (data === undefined) throw new Error();

			if ('outline' in route) return readOutline(data);
			// WordPress keeps the totals of a list in its headers.
			if ('list' in route) {
				if (!Array.isArray(data)) throw new Error();
				const count = (name: string) => {
					const n = res.headers.get(name);
					return n === null ? undefined : Number(n);
				};
				return {
					items: data,
					total: count('X-WP-Total'),
					total_pages: count('X-WP-TotalPages'),
				};
			}
			// The reference shows one record inside a list for some types and bare for others.
			if ('single' in route && Array.isArray(data) && data.length === 1)
				return data[0];
			return data;
		} catch (e) {
			if (e instanceof ApiError) throw e;
			if (accepted)
				throw new Error(
					'LearnDash accepted ' +
						id +
						", but its reply couldn't be read." +
						warning,
				);
			throw new Error(
				'LearnDash ' +
					id +
					(e instanceof Error && e.message === 'Response too large'
						? ' response too large.'
						: ' request failed or response unreadable.') +
					warning,
			);
		}
	};
	return run();
}
// The transport reads untrusted response JSON before applying operation-specific schemas.
function parseJson(text: string): unknown {
	try {
		return JSON.parse(text);
	} catch {
		return undefined;
	}
}
// WordPress sends a code, a sentence and the refused parameters. The sentence can quote a value.
function errorInfo(data: unknown) {
	const e =
		data && typeof data === 'object'
			? (data as { code?: unknown; data?: { params?: unknown } | null })
			: undefined;
	const params = e?.data?.params;
	return {
		failed: false,
		code: e?.code,
		field: Array.isArray(params)
			? params[0]
			: params && typeof params === 'object'
				? Object.keys(params)[0]
				: undefined,
		status: 400,
	};
}

function retryAfter(response: Response) {
	const header = response.headers.get('Retry-After');
	if (!header) return undefined;
	const ms = Number.isFinite(Number(header))
		? Number(header) * 1000
		: Date.parse(header) - Date.now();
	return Number.isFinite(ms) ? Math.max(0, ms) : undefined;
}

async function read(response: Response) {
	if (!response.body) return '';
	const reader = response.body.getReader();
	const parts: Uint8Array[] = [];
	let size = 0;
	try {
		while (true) {
			const chunk = await reader.read();
			if (chunk.done) break;
			size += chunk.value.length;
			if (size > 25 * 1024 * 1024) {
				await reader.cancel();
				throw new Error('Response too large');
			}
			parts.push(chunk.value);
		}
		return Buffer.concat(parts).toString('utf8');
	} finally {
		reader.releaseLock();
	}
}
