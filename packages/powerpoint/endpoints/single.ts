import { logEventFromContext } from 'corsair/core';
import type { PowerPointContext } from '..';
import type { PresentationTarget } from '../drive';
import { editPresentation, targetOf } from './edit';
import type { Edit } from './types';

/**
 * An operation that is one edit of a presentation in OneDrive: slides.add is
 * the addSlide action of presentations.edit, and so on.
 */
export function single<A extends Edit['action']>(operation: string, action: A) {
	type Fields = Omit<Extract<Edit, { action: A }>, 'action'>;
	return async (
		ctx: PowerPointContext,
		input: PresentationTarget & { eTag?: string } & Fields,
	) => {
		// Zod has checked the fields against this action's own schema, so with
		// its name they are that edit; the target and eTag beside them are unused.
		const edit = { ...input, action } as unknown as Edit;
		const { presentation, results } = await editPresentation(
			ctx.key,
			{ ...targetOf(input), eTag: input.eTag },
			[edit],
		);
		const { action: _action, ...result } = results[0] ?? {
			action,
			changed: false,
		};
		await logEventFromContext(
			ctx,
			`powerpoint.${operation}`,
			{ id: presentation.id },
			'completed',
		);
		return { presentation, ...result };
	};
}
