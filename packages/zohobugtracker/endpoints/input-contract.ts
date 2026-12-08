import type { RefinementCtx } from 'zod';

export function checkInputContract(
	id: string,
	value: unknown,
	ctx: RefinementCtx,
): void {
	if (id !== 'projects.create' && id !== 'projects.update') return;
	if (!value || typeof value !== 'object' || !('customFields' in value)) return;
	const fields = value.customFields;
	if (!fields || typeof fields !== 'object') return;
	for (const key of Object.keys(fields)) {
		if (/^UDF_[A-Za-z0-9_]+$/.test(key)) continue;
		ctx.addIssue({
			code: 'custom',
			path: ['customFields', key],
			message: 'Use the field_id from projects.customFields.list.',
		});
	}
}
