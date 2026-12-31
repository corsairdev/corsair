import type { FileInput } from 'corsair/http';
import { resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import type { Problem } from './transport';
import { run } from './transport';

// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, unknown>;
type Id = keyof typeof routes;

// The body of a failed reply can be anything.
function problem(status: number, body: unknown): Problem {
	const { errors } = Object(body);
	return {
		text:
			status === 401
				? 'the token is wrong or expired. A legacy API key does not work here, so make an API token in Atera'
				: status === 403
					? 'the token lacks the permission for this domain, or does not allow the address the call came from'
					: undefined,
		// Problem details name the fields; what is said about them can hold data.
		fields: Object.keys(Object(errors)),
	};
}

/** Puts the arguments in the form Atera takes. */
async function prepare(id: Id, args: Loose): Promise<Loose> {
	if (args.ticketIds !== undefined) return { body: args.ticketIds };
	if (id === 'tickets.reply' || id === 'tickets.addInternalNote') {
		const { TechnicianId, TechnicianEmail, ...rest } = args;
		return {
			...rest,
			TechnicianCommentDetails: {
				TechnicianId,
				TechnicianEmail,
				IsInternal: id === 'tickets.addInternalNote',
			},
		};
	}
	if (id === 'tickets.addContactComment') {
		const { EnduserId, ...rest } = args;
		return { ...rest, EnduserCommentDetails: { EnduserId } };
	}
	if (id === 'customers.addAttachment') {
		// The input schema for a file is FileInputSchema.
		const file = await resolveFileInput(args.file as FileInput, {
			maxBytes: 20 * 1024 * 1024,
			httpsOnly: true,
		});
		if (!/\.\w+$/.test(file.filename))
			throw new Error('Atera needs a file name with an extension.');
		return {
			body: {
				CustomerId: args.CustomerId,
				Name: file.filename,
				ContentBase64: Buffer.from(file.bytes).toString('base64'),
			},
		};
	}
	return args;
}

/** Leaves out the community name, which opens a device to whoever has it. */
// The reply has passed no schema yet.
function withoutCommunity(device: unknown) {
	if (typeof device !== 'object' || !device || Array.isArray(device))
		return device;
	const { Community: _, ...rest } = device as Loose;
	return rest;
}

/** Sends one operation. */
export async function send(resolved: string, id: Id, args: Loose) {
	const { key }: { key: string } = JSON.parse(resolved);
	const reply = await run(
		id,
		routes[id],
		{
			base: 'https://api.atera.com',
			headers: { Authorization: `Bearer ${key}` },
			secrets: [key],
		},
		await prepare(id, args),
		problem,
	);
	if (id === 'devices.listSnmp') {
		const { items } = Object(reply);
		return Array.isArray(items)
			? { ...Object(reply), items: items.map(withoutCommunity) }
			: reply;
	}
	return id === 'devices.getSnmp' || id === 'devices.getSnmpByGuid'
		? withoutCommunity(reply)
		: reply;
}
