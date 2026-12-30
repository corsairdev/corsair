import { z } from 'zod';
import { id } from './schemas';

export class UnbounceDeletionReceiptError extends Error {
	constructor(readonly poll?: { pageId: string; requestId: string }) {
		super(
			poll
				? 'Incomplete Unbounce deletion receipt. Check deletions.get with the original connection before taking further action.'
				: 'Unbounce may have accepted the deletion. Stop and verify with Unbounce before resubmitting.',
		);
		this.name = 'UnbounceDeletionReceiptError';
	}
}

// Only a missing ID can be recovered from the exact page location. A present
// ID must be valid and agree with that location, even if other fields are bad.
// Never follow a provider-supplied URL.
const partialReceipt = z.object({
	id: id.optional(),
	page_id: id.nullish(),
	metadata: z.object({ location: z.string().nullish() }).nullish(),
});

// The complete receipt failed validation, so only fields checked here can be trusted.
export function deletionReceiptError(
	{ pageId }: { pageId: string },
	response: unknown,
) {
	const parsed = partialReceipt.safeParse(response);
	if (
		!parsed.success ||
		(parsed.data.page_id != null && parsed.data.page_id !== pageId)
	)
		return new UnbounceDeletionReceiptError();
	const { id: requestId, metadata } = parsed.data;
	const location = metadata?.location;
	if (location != null) {
		const prefix =
			'https://api.unbounce.com/pages/' + pageId + '/lead_deletion_request/';
		const suffix = id.safeParse(location.slice(prefix.length));
		if (
			!location.startsWith(prefix) ||
			!suffix.success ||
			(requestId !== undefined && requestId !== suffix.data)
		)
			return new UnbounceDeletionReceiptError();
		return new UnbounceDeletionReceiptError({ pageId, requestId: suffix.data });
	}
	return new UnbounceDeletionReceiptError(
		requestId ? { pageId, requestId } : undefined,
	);
}
