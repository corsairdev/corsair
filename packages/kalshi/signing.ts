import crypto from 'node:crypto';

export function buildSignedString(
	timestamp: string,
	method: string,
	path: string,
): string {
	const fullPath = path;
	const newPath = fullPath.split('?')[0];
	const signedString = `${timestamp}${method}${newPath}`;
	return signedString;
}

const PEM_BLOCK = /-----BEGIN ([A-Z0-9 ]+)-----([\s\S]*?)-----END \1-----/;

/**
 * Puts a pasted PEM back into the shape OpenSSL reads. A single-line form
 * field removes the line breaks (`-----BEGIN PRIVATE KEY-----MIIE…-----END…`),
 * env files carry literal "\n", and Windows copies add "\r". OpenSSL then
 * fails with "DECODER routines::unsupported". The body is base64, so its
 * whitespace carries nothing: strip it and wrap at 64 characters.
 */
export function normalizePem(input: string): string {
	const text = input.replace(/\\r/g, '').replace(/\\n/g, '\n').trim();
	const block = PEM_BLOCK.exec(text);
	if (!block) return text;
	const label = block[1];
	const body = (block[2] ?? '').replace(/\s+/g, '');
	const lines = body.match(/.{1,64}/g) ?? [];
	return `-----BEGIN ${label}-----\n${lines.join('\n')}\n-----END ${label}-----\n`;
}

const UNREADABLE_KEY =
	"The Kalshi private key can't be read. Paste the whole key file Kalshi gave you, including the -----BEGIN and -----END lines.";

/**
 * The key as a KeyObject. Also accepts the base64 body alone, without its
 * BEGIN/END lines, in PKCS#8 or PKCS#1 form. The error never includes the key.
 */
export function loadPrivateKey(input: string): crypto.KeyObject {
	const pem = normalizePem(input);
	if (PEM_BLOCK.test(pem)) {
		try {
			return crypto.createPrivateKey(pem);
		} catch {
			throw new Error(UNREADABLE_KEY);
		}
	}
	const body = pem.replace(/\s+/g, '');
	if (/^[A-Za-z0-9+/]+={0,2}$/.test(body)) {
		const der = Buffer.from(body, 'base64');
		for (const type of ['pkcs8', 'pkcs1'] as const) {
			try {
				return crypto.createPrivateKey({ key: der, format: 'der', type });
			} catch {
				// try the next encoding
			}
		}
	}
	throw new Error(UNREADABLE_KEY);
}

export function signRequest(
	signedString: string,
	privateKeyPem: string,
): string {
	const message = Buffer.from(signedString);
	const key = loadPrivateKey(privateKeyPem);

	if (key.asymmetricKeyType === 'ed25519') {
		return crypto.sign(null, message, key).toString('base64');
	}

	return crypto
		.sign('sha256', message, {
			key,
			padding: crypto.constants.RSA_PKCS1_PSS_PADDING,
			saltLength: crypto.constants.RSA_PSS_SALTLEN_DIGEST,
		})
		.toString('base64');
}
