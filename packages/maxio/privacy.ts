const protectedField =
	/^(?:sharedkey|apikey|accesstoken|refreshtoken|secret|password|authorization|gatewaytoken|chargifytoken|vaulttoken|paymentprofiletoken|customervaulttoken|selfservicepagetoken|chargifyjskeys|publickey|lastsenturl|paymentprofileupdateurl|obfuscatedtoken|onetimepaymenttoken|onetimecardtoken|fullnumber|cardnumber|cvv|cvc|bankaccountnumber|bankroutingnumber|routingnumber|accountnumber|iban|vatnumber|entityidentifiervalue|electronicaddressvalue|taxid|securetoken|signature|signaturehmacsha256|portalurl|managementurl|publicurl|downloadurl|actionlink|rawbody|responsebody)$/i;

export function protectMaxioOutput(value: unknown): unknown {
	if (Array.isArray(value)) return value.map(protectMaxioOutput);
	if (typeof value === 'string') {
		if (/^\s*[{\[]/.test(value)) {
			try {
				return JSON.stringify(protectMaxioOutput(JSON.parse(value)));
			} catch {
				return value;
			}
		}
		if (/^https?:/i.test(value)) {
			try {
				const url = new URL(value);
				if (
					url.username ||
					url.password ||
					[...url.searchParams.keys()].some((key) =>
						/^(?:token|sig|signature|key|secret|code|x-amz-.+|x-goog-.+)$/i.test(
							key,
						),
					)
				)
					return '[REDACTED]';
			} catch {
				return '[REDACTED]';
			}
		}
	}
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([name]) => !protectedField.test(name.replace(/[_-]/g, '')))
			.map(([name, item]) => [name, protectMaxioOutput(item)]),
	);
}
