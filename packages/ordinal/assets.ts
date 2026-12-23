import { toFileOutput } from 'corsair/http';
import { z } from 'zod';

const attachment = z.looseObject({
	id: z.uuid(),
	name: z.string().optional(),
	url: z.url(),
});
const maxBytes = 25 * 1024 * 1024;

function assetList(value: unknown): unknown[] {
	if (Array.isArray(value)) return value.flatMap(assetList);
	if (!value || typeof value !== 'object') return [];
	return Object.entries(value).flatMap(([field, item]) =>
		field === 'assets' && Array.isArray(item)
			? item
			: field === 'coverPhoto'
				? [item]
				: assetList(item),
	);
}

function isMediaLink(value: unknown): value is string {
	if (typeof value !== 'string') return false;
	try {
		const url = new URL(value);
		return (
			url.origin === 'https://storage.tryordinal.com' &&
			url.pathname.startsWith('/signed/')
		);
	} catch {
		return false;
	}
}

export function maskAmplifyMediaLinks(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(maskAmplifyMediaLinks);
	if (!value || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key, item]) => key !== 'url' || !isMediaLink(item))
			.map(([key, item]) => [key, maskAmplifyMediaLinks(item)]),
	);
}

export async function downloadAmplifyAsset(value: unknown, assetId: string) {
	const media = assetList(value)
		.map((candidate) => attachment.safeParse(candidate))
		.find((candidate) => candidate.success && candidate.data.id === assetId);
	if (!media?.success || !isMediaLink(media.data.url)) {
		throw new Error(
			'Ordinal did not return a supported signed URL for that Amplify asset.',
		);
	}

	let response: Response;
	try {
		response = await fetch(media.data.url, {
			redirect: 'manual',
			signal: AbortSignal.timeout(30_000),
		});
	} catch (error) {
		if (error instanceof Error && error.name === 'TimeoutError')
			throw new Error('The Ordinal asset download timed out.');
		throw new Error('Could not connect to Ordinal asset storage.');
	}
	if (!response.ok) {
		await response.body?.cancel().catch(() => undefined);
		throw new Error(`Ordinal asset storage returned HTTP ${response.status}.`);
	}
	const reader = response.body?.getReader();
	const chunks: Uint8Array[] = [];
	let size = 0;
	if (reader) {
		try {
			for (;;) {
				const result = await reader.read();
				if (result.done) break;
				size += result.value.byteLength;
				if (size > maxBytes) {
					await reader.cancel().catch(() => undefined);
					throw new Error('Ordinal Amplify asset exceeds 25 MiB.');
				}
				chunks.push(result.value);
			}
		} finally {
			reader.releaseLock();
		}
	}
	const output = toFileOutput(
		Buffer.concat(chunks, size),
		response.headers.get('Content-Type'),
		{
			maxBytes,
			filename: media.data.name?.split(/[\\/]/).at(-1),
		},
	);
	if (output.contentOmitted === 'over_limit')
		throw new Error(
			'Ordinal could not return the file through the configured file storage.',
		);
	return output;
}
