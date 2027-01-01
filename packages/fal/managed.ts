import type { FalContext } from '.';
import type { QueueSubmitInput } from './endpoints/types';
import { DEFAULT_MAX_COST_CENTS, MAX_COST_CENTS } from './limits';
import type { Input } from './managed-models';
import { MANAGED_MODELS, refuse } from './managed-models';

export const isManaged = (ctx: Pick<FalContext, 'options'>): boolean =>
	ctx.options?.authType === 'managed_pricing';

/**
 * Refuses what can't be offered on Corsair's shared fal account: its requests,
 * usage and balance are every customer's together.
 */
export function ownKeyOnly(
	ctx: Pick<FalContext, 'options'>,
	what: string,
): void {
	if (isManaged(ctx))
		refuse(
			`${what} needs your own fal key. Corsair's key runs models and follows their runs.`,
		);
}

/**
 * On Corsair's key a run is named by its responseUrl alone, the value Corsair
 * checked against the caller's own runs. An endpointId and requestId beside it
 * would be read instead, and could be someone else's.
 */
export function checkManagedRef(
	ctx: Pick<FalContext, 'options'>,
	ref: { endpointId?: string; requestId?: string; responseUrl?: string },
): void {
	if (!isManaged(ctx)) return;
	if (!ref.responseUrl || ref.endpointId || ref.requestId)
		refuse(
			"on Corsair's key, pass only the responseUrl that models.run or queue.submit returned.",
		);
}

/**
 * Lets a run start on Corsair's key only if it is known to cost no more than
 * `maxCostCents`, the credits Corsair holds for it. What fal really charges is
 * settled afterwards, so an estimate above it costs the caller nothing.
 */
export function checkManagedRun(
	ctx: Pick<FalContext, 'options'>,
	run: QueueSubmitInput,
): void {
	if (!isManaged(ctx)) return;
	// fal would sign a delivery for Corsair's account, which the caller can't check.
	if (run.webhookUrl) ownKeyOnly(ctx, 'webhookUrl');
	if (run.hint) ownKeyOnly(ctx, 'hint');

	const id = run.endpointId.trim().replace(/^\/+|\/+$/g, '');
	const model = Object.hasOwn(MANAGED_MODELS, id)
		? MANAGED_MODELS[id]
		: undefined;
	if (!model)
		return refuse(
			"this model needs your own fal key. models.search lists the ones Corsair's key runs, with what each costs.",
		);

	// unknown: each model has its own fields.
	const input: Input = run.input;
	// null can mean "you choose", which for a video's length has no price.
	const empty = Object.keys(input).filter((field) => input[field] === null);
	if (empty.length)
		refuse(
			`on Corsair's key, leave out ${empty.join(', ')} instead of passing null.`,
		);
	const extra = Object.keys(input).filter(
		(field) => input[field] !== undefined && !model.fields.includes(field),
	);
	if (extra.length)
		refuse(
			`on Corsair's key, this model doesn't take ${extra.join(', ')}. It takes ${model.fields.join(', ')}.`,
		);
	// fal reads "false" and 0 as false too, so only true passes.
	if ((input.enable_safety_checker ?? true) !== true)
		refuse("the safety checker stays on with Corsair's key.");
	if (input.safety_tolerance != null && !(Number(input.safety_tolerance) <= 4))
		refuse("safety_tolerance is at most 4 on Corsair's key.");

	const cents = Math.ceil(Number((model.maxCost(input) * 100).toFixed(6)));
	if (cents > MAX_COST_CENTS)
		refuse(
			`this run can cost up to $${(cents / 100).toFixed(2)}, and Corsair's key runs up to $${MAX_COST_CENTS / 100}. Make it shorter or smaller, or use your own fal key. Nothing ran.`,
		);
	const limit = run.maxCostCents ?? DEFAULT_MAX_COST_CENTS;
	if (cents > limit)
		refuse(
			`this run can cost up to ${cents} cents and maxCostCents is ${limit}. Pass maxCostCents: ${cents} to run it. Nothing ran.`,
		);
}
