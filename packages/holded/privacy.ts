const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|key|accessKey|socialSecurityNumber|nif|nifnie|nie|dni|vatId|fiscalId|taxNumber|taxCode|identityNumber|idNumber|passportNumber|cif|downloadUrl|signedUrl)$/i;

export function protectHoldedOutput(value: unknown, taxCode = false): unknown {
	if (typeof value === 'string' && /^(?:whsec_|hld_)/i.test(value))
		return '[REDACTED]';
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:sig|signature|token|key|secret|code|access_key|api_key|x-amz-.+|x-goog-.+)$/i.test(
						key,
					),
				)
			)
				return '[REDACTED]';
		} catch {
			return '[REDACTED]';
		}
	}
	if (Array.isArray(value))
		return value.map((item) => protectHoldedOutput(item, taxCode));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!(taxCode && key === 'code') &&
					!privateFields.test(key.replace(/[_-]/g, '')),
			)
			.map(([key, item]) => [key, protectHoldedOutput(item, taxCode)]),
	);
}

// Webhook receivers need resource identifiers and state. Keep identifying
// contact fields out of the results forwarded to downstream hooks.
const webhookPersonalField =
	/^(?:name|firstname|lastname|fullname|displayname|contactname|contactemail|contactphone|customername|customeremail|customerphone|recipientname|recipientemail|recipientphone|email|emailaddress|phone|phonenumber|mobile|mobilenumber|address|addresses|billingaddress|shippingaddress|street|streetaddress|addressline[12]|postalcode|zipcode|taxidnumber|nationalidnumber|recipient|billingcontact|shippingcontact|latitude|longitude|browserip|ipaddress)$/i;

export function protectHoldedWebhookOutput(
	value: unknown,
	taxCode = false,
): unknown {
	const redact = (item: unknown): unknown => {
		if (Array.isArray(item)) return item.map(redact);
		if (item === null || typeof item !== 'object') return item;
		return Object.fromEntries(
			Object.entries(item)
				.filter(([key]) => !webhookPersonalField.test(key.replace(/[_-]/g, '')))
				.map(([key, child]) => [key, redact(child)]),
		);
	};
	return redact(protectHoldedOutput(value, taxCode));
}

export function protectHoldedBookingForm(value: unknown): unknown {
	if (value === null || typeof value !== 'object' || Array.isArray(value)) {
		return protectHoldedOutput(value);
	}
	const raw = value as Record<string, unknown>;
	const safe = protectHoldedOutput(value) as Record<string, unknown>;
	if (!Array.isArray(raw.form)) return safe;
	return {
		...safe,
		form: raw.form.map((field: unknown) => {
			if (!field || typeof field !== 'object' || Array.isArray(field))
				return protectHoldedOutput(field);
			const key = (field as Record<string, unknown>).key;
			const visible = protectHoldedOutput(field) as Record<string, unknown>;
			return typeof key === 'string' ? { ...visible, key } : visible;
		}),
	};
}
