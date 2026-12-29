const privateFields =
	/^(?:accessToken|refreshToken|apiKey|secretKey|webhookSecret|password|token|credentials|endpointAuth|customHeaders|authorization|accountNumber|bankAccountNumber|routingNumber|bankCode|iban|bic|swift|registrationNumber|taxRegistrationNumber|taxId|vatNumber|nationalId|secret|appSecret|apiToken|accessKey|paymentToken|cardNumber|cardPin|cvv|cvc|giftCardCode|checkoutToken|cartToken|pin|sessionToken|orderStatusUrl|bankRoutingNumber|socialSecurityNumber|passportNumber|nric|signedUrl|downloadUrl)$/i;

export function protectShoplineOutput(
	value: unknown,
	giftCard = false,
): unknown {
	if (typeof value === 'string' && /^https?:/i.test(value)) {
		try {
			const url = new URL(value);
			if (
				url.username ||
				url.password ||
				[...url.searchParams.keys()].some((key) =>
					/^(?:sig|signature|token|key|secret|code|x-amz-.+|x-goog-.+)$/i.test(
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
		return value.map((item) => protectShoplineOutput(item, giftCard));
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(
				([key]) =>
					!(giftCard && key === 'code') &&
					!privateFields.test(key.replace(/[_-]/g, '')),
			)
			.map(([key, item]) => [key, protectShoplineOutput(item, giftCard)]),
	);
}

// Webhook receivers need resource identifiers and state. Keep identifying
// contact fields out of the results forwarded to downstream hooks.
const webhookPersonalField =
	/^(?:name|firstname|lastname|fullname|displayname|nickname|birthday|birthdate|dateofbirth|contactname|contactemail|contactphone|customername|customeremail|customerphone|recipientname|recipientemail|recipientphone|email|emailaddress|phone|phonenumber|mobile|mobilenumber|address|addresses|defaultaddress|billingaddress|shippingaddress|street|streetaddress|addressline[12]|address[12]|zip|postalcode|zipcode|taxidnumber|nationalidnumber|recipient|billingcontact|shippingcontact|latitude|longitude|browserip|ipaddress)$/i;

export function protectShoplineWebhookOutput(
	value: unknown,
	giftCard = false,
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
	return redact(protectShoplineOutput(value, giftCard));
}
