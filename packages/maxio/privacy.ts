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

// These values identify a public browser integration and are not signing keys.
export function protectMaxioSiteKeys(input: unknown): unknown {
	if (!input || typeof input !== 'object' || Array.isArray(input)) {
		return protectMaxioOutput(input);
	}
	const raw = input as Record<string, unknown>;
	const safe = protectMaxioOutput(input) as Record<string, unknown>;
	if (!Array.isArray(raw.chargify_js_keys)) return safe;
	return {
		...safe,
		chargify_js_keys: raw.chargify_js_keys.flatMap((entry) => {
			if (
				!entry ||
				typeof entry !== 'object' ||
				typeof entry.public_key !== 'string'
			)
				return [];
			const { public_key, requires_security_token, created_at } = entry;
			return [
				{
					public_key,
					...(typeof requires_security_token === 'boolean'
						? { requires_security_token }
						: {}),
					...(typeof created_at === 'string' ? { created_at } : {}),
				},
			];
		}),
	};
}

// Webhook receivers need resource identifiers and state. Keep identifying
// contact fields out of the results forwarded to downstream hooks.
const webhookPersonalField =
	/^(?:name|firstname|lastname|fullname|displayname|contactname|contactemail|contactphone|customername|customeremail|customerphone|recipientname|recipientemail|recipientphone|email|emailaddress|ccemails|phone|phonenumber|mobile|mobilenumber|address|address1|address2|addresses|organization|billingaddress|shippingaddress|street|streetaddress|addressline[12]|postalcode|zipcode|taxidnumber|nationalidnumber|recipient|billingcontact|shippingcontact|latitude|longitude|browserip|ipaddress)$/i;

export function protectMaxioWebhookOutput(value: unknown): unknown {
	const redact = (item: unknown): unknown => {
		if (Array.isArray(item)) return item.map(redact);
		if (item === null || typeof item !== 'object') return item;
		return Object.fromEntries(
			Object.entries(item)
				.filter(([key]) => !webhookPersonalField.test(key.replace(/[_-]/g, '')))
				.map(([key, child]) => [key, redact(child)]),
		);
	};
	return redact(protectMaxioOutput(value));
}
