import { routes } from './endpoints/routes';
import type { Problem, Target } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply names the status in words, and its message can hold customer data. So the status is explained here.
function problem(status: number): Problem {
	return {
		text:
			status === 401
				? 'the credentials were not accepted. A personal access token ends after 365 days'
				: undefined,
	};
}

/** Fergus answers with the address of the file, which works for a short time and without the token. */
async function download(id: Id, target: Target, args: Loose) {
	const response = await fetch(
		`${target.base}/attachments/${encodeURIComponent(String(args.id))}/download`,
		{
			headers: { Accept: '*/*', ...target.headers },
			redirect: 'manual',
			signal: AbortSignal.timeout(60_000),
		},
	).catch(() => {
		throw new Error(`Fergus ${id}: no answer from the server.`);
	});
	const address = response.headers.get('Location');
	// A refusal is read and explained like that of any other operation.
	if (response.status !== 302 || !address)
		return run(id, routes[id], { ...target, answer: response }, args, problem);
	await response.body?.cancel();
	if (!address.startsWith('https://'))
		throw new Error(`Fergus ${id}: the address of the file is not secure.`);
	return run(
		id,
		{ ...routes[id], path: '' },
		{ base: address, headers: {}, secrets: [] },
		{},
		// The file store answers in a form of its own.
		() => ({ text: 'the file could not be read. Try again for a new address' }),
	);
}

/** Sends one operation with a personal access token or the token of an OAuth sign-in. */
export async function send(resolved: string, id: Id, args: Loose) {
	const account: { token: string } | { key: string } = JSON.parse(resolved);
	const token = 'token' in account ? account.token : account.key;
	const target: Target = {
		base: 'https://api.fergus.com',
		headers: { Authorization: `Bearer ${token}` },
		secrets: [token],
	};
	return id === 'attachments.download'
		? download(id, target, args)
		: run(id, routes[id], target, args, problem);
}
