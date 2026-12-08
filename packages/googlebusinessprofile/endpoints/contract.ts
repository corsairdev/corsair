import type { OperationId } from './types';

export function validateRequest(
	id: OperationId,
	args: Record<string, unknown>,
) {
	if (id !== 'attributes.list') return;
	const { parent, categoryName, regionCode, languageCode, showAll } = args;
	if (
		parent &&
		!categoryName &&
		!regionCode &&
		!languageCode &&
		showAll === undefined
	)
		return;
	if (
		!parent &&
		regionCode &&
		(showAll ? Boolean(languageCode) : Boolean(categoryName))
	)
		return;
	throw new Error(
		'Invalid input for Google operation attributes.list: supply parent alone, categoryName and regionCode, or showAll with regionCode and languageCode',
	);
}
