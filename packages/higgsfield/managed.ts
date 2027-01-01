import type { HiggsfieldContext } from '.';
import {
	estimatePath,
	HiggsfieldAPIError,
	isValidRequestId,
	makeHiggsfieldRequest,
	normalizeModelPath,
} from './client';
import type { GenerationsSubmitInput } from './endpoints/types';
import { DEFAULT_MAX_COST_CENTS, MAX_COST_CENTS } from './limits';
import type { PerSecond } from './managed-models';
import { MANAGED_FIELDS, managedModel, quotedRates } from './managed-models';

const PRICE_TIMEOUT_MS = 8_000;

// unknown: each model defines its own input fields; the ones that matter are checked one by one.
type Input = Record<string, unknown>;
type Options = Pick<HiggsfieldContext, 'options'>;

/** What a run on Corsair's key costs in US dollars, and the input to send for exactly that. */
export type ManagedPrice = { usd: number; input: Input };

/** Refused before anything ran. The status is what lets Corsair's cloud keep the words, and the owner's approval. */
const refuse = (message: string): never => {
	throw new HiggsfieldAPIError({
		method: 'POST',
		path: '',
		status: 400,
		statusText: 'Bad Request',
		body: { error: { message: `higgsfield: ${message}` } },
		message: `higgsfield: ${message}`,
	});
};

export const isManaged = (ctx: Options): boolean =>
	ctx.options?.authType === 'managed_pricing';

/** Refuses what can't be offered on Corsair's shared Higgsfield account. */
export function ownKeyOnly(ctx: Options, what: string): void {
	if (isManaged(ctx)) refuse(`${what} needs your own Higgsfield key.`);
}

/**
 * The name of a run on Corsair's key: Higgsfield's request id and the run's price. Higgsfield never says what one
 * request cost, and Hub charges a run when it ends, maybe days later and from another machine. Hub only takes the name
 * it recorded at the start, from the account that started it, so the price in it can't be changed.
 */
export const managedRunId = (requestId: string, usd: number) =>
	`${requestId}~${usd}`;

/** The two parts of a name managedRunId made, or null. */
export function parseManagedRunId(
	value: string,
): { requestId: string; usd: number } | null {
	const [, requestId, usd] =
		/^([^~]+)~(\d{1,3}(?:\.\d{1,6})?)$/.exec(value) ?? [];
	return requestId && usd && isValidRequestId(requestId)
		? { requestId, usd: Number(usd) }
		: null;
}

/** The request id to ask Higgsfield about, and the run's price on Corsair's key. */
export function readRunId(
	ctx: Options,
	value: string,
): { requestId: string; usd?: number } {
	if (!isManaged(ctx)) return { requestId: value };
	return (
		parseManagedRunId(value) ??
		refuse(
			'pass the whole request_id that generations.run or generations.submit returned, with the price at its end.',
		)
	);
}

/**
 * A reply about a run on Corsair's key, under the run's own name and with what it cost once it has ended. Only a
 * completed one costs anything. Higgsfield's two URLs are left out: they answer to our key alone.
 */
export function asManagedRun<T extends { status: string; request_id: string }>(
	reply: T,
	usd: number,
) {
	const ended = ['completed', 'failed', 'nsfw', 'canceled'].includes(
		reply.status,
	);
	return {
		...reply,
		status_url: undefined,
		cancel_url: undefined,
		request_id: managedRunId(reply.request_id, usd),
		...(ended && { cost_usd: reply.status === 'completed' ? usd : 0 }),
	};
}

/** The rate and the input to send, with the fields that set the price always in it. */
function atRate(
	{ by, rates, defaults }: PerSecond,
	given: Input,
): { rate: string; seconds: number; input: Input } {
	const input: Input = { ...defaults, ...given };
	const key = by.map((field) => String(input[field])).join('/');
	const rate = Object.hasOwn(rates, key) ? rates[key] : undefined;
	if (!rate)
		return refuse(
			`on Corsair's key, this model runs with ${by.join('/')} ${Object.keys(rates).join(', ')}.`,
		);
	const seconds = input.duration;
	if (typeof seconds !== 'number' || !Number.isInteger(seconds) || seconds < 1)
		return refuse('duration is a whole number of seconds.');
	return { rate, seconds, input };
}

/**
 * What a run on Corsair's key costs, and the input to send for exactly that. Higgsfield is asked every time, so a price
 * it changes counts at once. Where it quotes rates in a sentence, they all have to be the ones known here.
 */
export async function managedPrice(
	apiKey: string,
	modelPath: string,
	rawInput: Input,
): Promise<ManagedPrice> {
	const model = managedModel(normalizeModelPath(modelPath));
	if (!model)
		return refuse(
			"this model needs your own Higgsfield key. models.list shows the ones Corsair's key runs, with what each costs.",
		);
	// A copy, so that what is sent is what was priced even if the caller changes a list in between.
	const given = Object.fromEntries(
		Object.entries(structuredClone(rawInput)).filter(
			([, value]) => value !== undefined,
		),
	);
	// null can mean "you choose", which has no price.
	const empty = Object.keys(given).filter((field) => given[field] === null);
	if (empty.length)
		refuse(
			`on Corsair's key, leave out ${empty.join(', ')} instead of passing null.`,
		);
	const extra = Object.keys(given).filter(
		(field) => !MANAGED_FIELDS.includes(field),
	);
	if (extra.length)
		refuse(
			`${extra.join(', ')} needs your own Higgsfield key. On Corsair's key a model starts from text, images or audio; models.get shows its fields.`,
		);

	const video = model.perSecond && atRate(model.perSecond, given);
	const input = video?.input ?? given;
	// unknown: the two shapes of an estimate, read field by field.
	const quote = await makeHiggsfieldRequest<
		{ usd?: unknown; pricing_description?: unknown } | undefined
	>(apiKey, estimatePath(modelPath), {
		method: 'POST',
		body: input,
		timeoutMs: PRICE_TIMEOUT_MS,
	});
	const usd = quote?.usd;
	if (typeof usd === 'string' && /^\d+(\.\d+)?$/.test(usd) && Number(usd) > 0)
		return { usd: Number(Number(usd).toFixed(6)), input };
	const quoted = quotedRates(String(quote?.pricing_description ?? ''));
	// Only where there is no price at all: one that can't be read is not a reason to work out another.
	if (usd == null && video && quoted === model.perSecond?.quoted)
		return {
			usd: Number((Number(video.rate) * video.seconds).toFixed(6)),
			input,
		};
	return refuse(
		"Higgsfield's price for this changed or couldn't be read, so Corsair's key doesn't run it for now. Nothing ran. Choose another model, or use your own Higgsfield key.",
	);
}

/**
 * Prices a generation on Corsair's key and lets it start only if it costs no more than `maxCostCents`, the credits
 * Corsair holds for it. Null on the caller's own key, where nothing is checked.
 */
export async function checkManagedRun(
	ctx: Options & { key: string },
	run: GenerationsSubmitInput,
): Promise<ManagedPrice | null> {
	if (!isManaged(ctx)) return null;
	// Higgsfield would sign a delivery with our account's secret, which the caller can't check.
	if (run.webhookUrl) ownKeyOnly(ctx, 'webhookUrl');
	// Keys are the account's: another customer's would answer with their run.
	if (run.idempotencyKey) ownKeyOnly(ctx, 'idempotencyKey');

	const price = await managedPrice(ctx.key, run.modelPath, run.input);
	const cents = Math.ceil(Number((price.usd * 100).toFixed(4)));
	const set = ['duration', 'resolution', 'mode', 'sound']
		.filter((field) => price.input[field] !== undefined)
		.map((field) => `${field} ${price.input[field]}`)
		.join(', ');
	const costs = `this run costs $${price.usd}${set ? ` (${set})` : ''}`;
	if (cents > MAX_COST_CENTS)
		refuse(
			`${costs}, and Corsair's key runs up to $${MAX_COST_CENTS / 100}. Make it shorter or smaller, or use your own Higgsfield key. Nothing ran.`,
		);
	const limit = run.maxCostCents ?? DEFAULT_MAX_COST_CENTS;
	if (cents > limit)
		refuse(
			`${costs} and maxCostCents is ${limit}. Pass maxCostCents: ${cents} to run it. Nothing ran.`,
		);
	return price;
}
