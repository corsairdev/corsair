import {
	downloadPublicFile,
	FILE_OUTPUT_MAX_BYTES,
	toFileOutput,
} from 'corsair/http';

export async function downloadDocument(value: unknown) {
	const data = value as
		| { downloadUrl?: unknown; fileName?: unknown }
		| undefined;
	const url =
		typeof data?.downloadUrl === 'string' ? URL.parse(data.downloadUrl) : null;
	if (!url || url.protocol !== 'https:' || url.username || url.password) {
		throw new Error('Digits returned no HTTPS document link.');
	}
	const file = await downloadPublicFile(url.href, {
		maxBytes: FILE_OUTPUT_MAX_BYTES,
		timeoutMs: 60_000,
	}).catch((error: unknown) => {
		if (
			error instanceof TypeError &&
			'code' in error &&
			error.code === 'ERR_INVALID_URL'
		)
			throw new Error('Digits returned an invalid document redirect URL.');
		const reason = error instanceof Error ? error.message : 'Download failed.';
		throw new Error(reason.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED]'));
	});
	return toFileOutput(file.bytes, file.contentType, {
		filename:
			file.filename ??
			(typeof data?.fileName === 'string' ? data.fileName : 'digits-document'),
	});
}
