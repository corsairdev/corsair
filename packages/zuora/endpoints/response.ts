import { z } from 'zod';

// Keep new response fields without reintroducing credentials or fields deliberately
// omitted from this integration. Explicit schema fields (e.g. a create-only key)
// have already been validated and take precedence.
const omitted = new Set([
	'BankTransferAccountNumber',
	'CreditCardAddress1',
	'CreditCardAddress2',
	'CreditCardCity',
	'CreditCardCountry',
	'CreditCardExpirationMonth',
	'CreditCardExpirationYear',
	'CreditCardHolderName',
	'CreditCardMaskNumber',
	'CreditCardPhone',
	'CreditCardPostalCode',
	'CreditCardState',
	'Email',
	'Errors',
	'IdentityNumber',
	'Password',
	'Reasons',
	'SecondTokenId',
	'Token',
	'TokenId',
	'accessKey',
	'accessKeyId',
	'accessToken',
	'accountHolderInfo',
	'accountHolderName',
	'additionalEmailAddresses',
	'amazonPayToken',
	'apiKey',
	'appleGatewayToken',
	'authToken',
	'bankABACode',
	'bankAccountName',
	'bankAccountNumber',
	'bankIdentificationNumber',
	'bankRoutingNumber',
	'bankTransferAccountNumber',
	'billingEmail',
	'calloutAuth',
	'calloutBaseurl',
	'calloutParams',
	'cardNumber',
	'card_number',
	'certificate',
	'checkSum',
	'clientCertificatePassword',
	'clientSecret',
	'credentials',
	'creditCardAddress1',
	'creditCardAddress2',
	'creditCardCity',
	'creditCardCountry',
	'creditCardExpirationMonth',
	'creditCardExpirationYear',
	'creditCardHolderName',
	'creditCardMaskNumber',
	'creditCardNumber',
	'creditCardPhone',
	'creditCardPostalCode',
	'creditCardSecurityCode',
	'creditCardState',
	'customRequestBody',
	'cvv',
	'deviceSessionId',
	'downloadUrl',
	'email',
	'errorMessage',
	'errors',
	'eventContext',
	'expirationMonth',
	'expirationYear',
	'fileUrl',
	'googleGatewayToken',
	'googlePaymentToken',
	'headers',
	'hmacSecret',
	'identityNumber',
	'ipAddress',
	'management_urls',
	'maskedAccountNumber',
	'password',
	'paymentMethodSnapshot',
	'paymentMethodToken',
	'personalEmail',
	'privateKey',
	'reasons',
	'requestUrl',
	'request_body',
	'responseContent',
	'response_body',
	'secondTokenId',
	'secretAccessKey',
	'secretKey',
	'securityCode',
	'signature',
	'signedUrl',
	'signed_url',
	'tokenId',
	'tokens',
	'uniqueToken',
	'url',
	'workEmail',
]);
function sensitive(key: string) {
	return (
		omitted.has(key) ||
		/secret|password|authorization|headers|private[_-]?key|api[_-]?key|clientCertificate$|token$|^hmac|signature$/i.test(
			key,
		)
	);
}
function cleanExtra(value: unknown, depth = 0): unknown {
	if (value === null || typeof value !== 'object') return value;
	if (depth >= 32) return undefined;
	if (Array.isArray(value))
		return value.map((item) => cleanExtra(item, depth + 1));
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => !sensitive(key))
			.map(([key, item]) => [key, cleanExtra(item, depth + 1)]),
	);
}
export function responseObject<T extends z.ZodRawShape>(shape: T) {
	return z.looseObject(shape).overwrite((value) => {
		const fields: Record<string, unknown> = value;
		for (const key of Object.keys(fields)) {
			if (Object.hasOwn(shape, key)) continue;
			if (sensitive(key)) delete fields[key];
			else fields[key] = cleanExtra(fields[key]);
		}
		return value;
	});
}
