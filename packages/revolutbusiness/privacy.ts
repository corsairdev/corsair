const confidentialFields = new Set([
	'accountno',
	'accountnumber',
	'apikey',
	'authorization',
	'bankaccountnumber',
	'bankidentifier',
	'bic',
	'cardnumber',
	'clientsecret',
	'cvv',
	'cvc',
	'email',
	'manualoverrideemail',
	'expirydatecard',
	'iban',
	'nationalid',
	'clabe',
	'ifsc',
	'bsbcode',
	'banknumber',
	'branchcode',
	'businessregistrationid',
	'passportnumber',
	'password',
	'phone',
	'phonenumber',
	'pin',
	'routingnumber',
	'signingsecret',
	'sortcode',
	'swiftcode',
	'taxid',
	'taxnumber',
	'taxpayerid',
	'vatnumber',
]);
const credentialQuery =
	/^(?:access_?key|api_?key|code|secret|sig|signature|token|x-amz-.+)$/i;

function safeString(value: string): string {
	return value
		.replace(/\bwsk_[A-Za-z0-9_-]+/g, '[REDACTED]')
		.replace(/https?:\/\/[^\s"'<>]+/g, (link) => {
			try {
				const url = new URL(link);
				if (
					url.username ||
					url.password ||
					[...url.searchParams.keys()].some((key) => credentialQuery.test(key))
				) {
					return '[REDACTED]';
				}
			} catch {
				return '[REDACTED]';
			}
			return link;
		});
}

export function protectRevolutBusinessOutput(
	value: unknown,
	operation: string,
): unknown {
	if (typeof value === 'string') return safeString(value);
	if (Array.isArray(value))
		return value.map((item) => protectRevolutBusinessOutput(item, operation));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([field]) => {
				const key = field.toLowerCase().replace(/[_-]/g, '');
				return (
					!confidentialFields.has(key) &&
					(key === 'nextpagetoken' ||
						!/(?:token|secret|privatekey)$/.test(key)) &&
					!(
						operation.startsWith('webhooks.') &&
						(key === 'url' || key === 'webhookurl')
					) &&
					!(
						(operation === 'webhooks.event' ||
							operation === 'webhooks.listFailedEvents') &&
						['reference', 'description'].includes(key)
					)
				);
			})
			.map(([field, item]) => [
				field,
				protectRevolutBusinessOutput(item, operation),
			]),
	);
}
