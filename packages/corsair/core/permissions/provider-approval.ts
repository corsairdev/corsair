import { randomBytes } from 'node:crypto';
import { v4 as uuidv4 } from 'uuid';
import type { CorsairPermission } from '../../db';
import type { CorsairDatabase } from '../../db/kysely/database';
import type { ApprovalClaim } from './claim';
import { claimApproval } from './claim';
import type {
	ProviderApprovalAnswer,
	ProviderApprovalRequest,
} from './errors/provider-approval';
import { isRefusal } from './errors/provider-approval';

/** The person may be away: a provider keeps its own request for days. */
export const PROVIDER_APPROVAL_TTL_MS = 24 * 60 * 60 * 1_000;

/** How long a refusal answers an identical call before the provider is asked again. */
export const REFUSAL_STANDS_MS = 10 * 60 * 1_000;

/** What a permission record holds of the provider's request, and the choice once made. */
export type StoredProviderRequest = ProviderApprovalRequest & {
	choice?: string;
	/** The account the provider asked about: an answer is one person's, for one sign-in. */
	account?: string;
	/** The answers to what the provider asked earlier in this same call. */
	answered?: ProviderApprovalAnswer[];
};

type HeldCallKey = {
	pluginId: string;
	endpointPath: string;
	/** The args as the guard compares them: JSON. */
	argsJson: string;
	tenantId: string;
	/** The account row the call runs as, where it is known. */
	account?: string;
};

export type ProviderDecision =
	| { state: 'none' }
	| { state: 'denied' | 'used' }
	| {
			state: 'pending';
			record: CorsairPermission;
			request: StoredProviderRequest;
	  }
	/** `claim.answers` is what the person chose, for this question and those before it. */
	| { state: 'approved'; claim: ApprovalClaim };

export function readProviderRequest(
	record: Pick<CorsairPermission, 'provider_request'>,
): StoredProviderRequest | undefined {
	if (!record.provider_request) return undefined;
	try {
		return JSON.parse(record.provider_request) as StoredProviderRequest;
	} catch {
		return undefined;
	}
}

/** What the person decided about the provider's request for this exact call, if it made one. */
export async function providerDecision(
	db: CorsairDatabase,
	call: HeldCallKey,
): Promise<ProviderDecision> {
	const records = await db.db
		.selectFrom('corsair_permissions')
		.selectAll()
		.where('plugin', '=', call.pluginId)
		.where('endpoint', '=', call.endpointPath)
		.where('args', '=', call.argsJson)
		.where('tenant_id', '=', call.tenantId)
		.where('provider_request', 'is not', null)
		.where('status', 'in', ['pending', 'approved', 'denied'])
		.where('expires_at', '>', new Date().toISOString())
		.orderBy('created_at', 'desc')
		.execute();
	// Two identical calls at once can each have asked: an approval waiting to be
	// used comes before a question still open.
	const mine = records.flatMap((record) => {
		const request = readProviderRequest(record);
		return request && request.account === call.account
			? [{ record, request }]
			: [];
	});
	const held = mine.find((m) => m.record.status === 'approved') ?? mine[0];
	if (!held) return { state: 'none' };
	const { record, request } = held;
	if (record.status === 'pending') return { state: 'pending', record, request };
	if (record.status === 'denied') {
		const age = Date.now() - new Date(record.updated_at).getTime();
		return { state: age < REFUSAL_STANDS_MS ? 'denied' : 'none' };
	}
	const claim = await claimApproval(db, record.id);
	if (!claim) return { state: 'used' };
	return {
		state: 'approved',
		claim: { ...claim, answers: answersIn(request) },
	};
}

/** What to send the provider for a request the person approved. */
export function answersIn(
	request: StoredProviderRequest,
): ProviderApprovalAnswer[] {
	return [
		...(request.answered ?? []),
		{
			choice: request.choice ?? defaultChoice(request),
			resume: request.resume,
		},
	];
}

/** What a person who decides sees: everything but what only the provider's client reads. */
export function shownRequest(
	request: ProviderApprovalRequest,
): Omit<ProviderApprovalRequest, 'resume'> {
	const { message, question, choices } = request;
	return { message, question, choices };
}

/**
 * Saves the provider's request beside the call it holds. A call made of several
 * of the provider's can be asked about more than one: `answered` keeps what the
 * person said before, so the repeat gets past it.
 */
export async function holdForProvider(
	db: CorsairDatabase,
	call: HeldCallKey,
	request: ProviderApprovalRequest,
	answered: ProviderApprovalAnswer[] = [],
): Promise<{ id: string; token: string; expiresAt: string }> {
	const id = uuidv4();
	const token = randomBytes(32).toString('hex');
	const expiresAt = new Date(
		Date.now() + PROVIDER_APPROVAL_TTL_MS,
	).toISOString();
	await db.db
		.insertInto('corsair_permissions')
		.values({
			id,
			created_at: new Date(),
			updated_at: new Date(),
			token,
			plugin: call.pluginId,
			endpoint: call.endpointPath,
			args: call.argsJson,
			tenant_id: call.tenantId,
			status: 'pending',
			expires_at: expiresAt,
			provider_request: JSON.stringify({
				...request,
				...(call.account ? { account: call.account } : {}),
				...(answered.length > 0 ? { answered } : {}),
			} satisfies StoredProviderRequest),
		})
		.execute();
	return { id, token, expiresAt };
}

/** The narrowest yes: providers list "once" first. */
function defaultChoice(request: ProviderApprovalRequest): string {
	return request.choices.find((c) => !isRefusal(c.value))?.value ?? '';
}

/**
 * The record's provider request with the person's choice in it, for a decision
 * to save. Throws when the provider did not offer that choice. A plain approve,
 * from a page that shows no choices, takes the narrowest yes.
 */
export function withChoice(
	request: StoredProviderRequest,
	choice: string | undefined,
): string {
	const picked = choice ?? defaultChoice(request);
	if (
		isRefusal(picked) ||
		!request.choices.some((offered) => offered.value === picked)
	) {
		throw new Error('The provider did not offer this choice.');
	}
	return JSON.stringify({ ...request, choice: picked });
}
