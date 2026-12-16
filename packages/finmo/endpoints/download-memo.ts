import {
	downloadPublicFile,
	FILE_OUTPUT_MAX_BYTES,
	toFileOutput,
} from 'corsair/http';

export async function downloadMemo(value: unknown) {
	const data = (value as { data?: { download_url?: unknown } } | undefined)
		?.data;
	const url =
		typeof data?.download_url === 'string'
			? URL.parse(data.download_url)
			: null;
	if (!url || url.protocol !== 'https:' || url.username || url.password) {
		throw new Error('Finmo returned no HTTPS memo link.');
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
			throw new Error('Finmo returned an invalid memo redirect URL.');
		const reason = error instanceof Error ? error.message : 'Download failed.';
		throw new Error(reason.replace(/https?:\/\/[^\s"'<>]+/gi, '[REDACTED]'));
	});
	if (new TextDecoder().decode(file.bytes.subarray(0, 5)) !== '%PDF-') {
		throw new Error('Finmo memo storage did not return a PDF.');
	}
	return toFileOutput(file.bytes, 'application/pdf', {
		filename: 'finmo-payment-memo.pdf',
	});
}
