const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|salt|key|accessKey|bankRoutingNumber|identityNumber|passportNumber|nric|swiftCode|taxIdentificationNumber|nricFin|cardNumber|cardToken|cvv|cvc|taxNumber|signedUrl|downloadUrl)$/i;

export function protectHitPayOutput(value: unknown): unknown {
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
	if (Array.isArray(value)) return value.map(protectHitPayOutput);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!privateFields.test(key.replace(/[_-]/g, '')) && key !== 'webhook',
			)
			.map(([key, item]) => [key, protectHitPayOutput(item)]),
	);
}

// Webhook receivers need resource identifiers and state. Keep identifying
// contact fields out of the results forwarded to downstream hooks.
const webhookPersonalField =
	/^(?:name|firstname|lastname|fullname|displayname|contactname|contactemail|contactphone|customername|customeremail|customerphone|recipientname|recipientemail|recipientphone|email|emailaddress|phone|phonenumber|mobile|mobilenumber|address|addresses|billingaddress|shippingaddress|street|streetaddress|addressline[12]|postalcode|zipcode|taxidnumber|nationalidnumber|recipient|billingcontact|shippingcontact|latitude|longitude|browserip|ipaddress)$/i;

export function protectHitPayWebhookOutput(value: unknown): unknown {
	const redact = (item: unknown): unknown => {
		if (Array.isArray(item)) return item.map(redact);
		if (item === null || typeof item !== 'object') return item;
		return Object.fromEntries(
			Object.entries(item)
				.filter(([key]) => !webhookPersonalField.test(key.replace(/[_-]/g, '')))
				.map(([key, child]) => [key, redact(child)]),
		);
	};
	return redact(protectHitPayOutput(value));
}
