const privateFields =
	/^(?:accesstoken|refreshtoken|oauthcode|clientsecret|privatekey|apikey|password|secret|cvc|cvv|pin|cardnumber|bankaccountnumber|accountnumber|routingnumber|iban|taxid|tin|ssn|downloadurl)$/i;

export function protectTremendousOutput(
	value: unknown,
	allowIssuanceLink = false,
): unknown {
	if (
		typeof value === 'string' &&
		/^https?:/i.test(value) &&
		!allowIssuanceLink
	) {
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
		return value.map((item) =>
			protectTremendousOutput(item, allowIssuanceLink),
		);
	if (value === null || typeof value !== 'object') return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([key]) => {
				const compact = key.replace(/[_-]/g, '');
				return (
					!privateFields.test(compact) &&
					(allowIssuanceLink ||
						!/^(?:link|url|rewardurl|redemptionurl|redeemurl)$/i.test(compact))
				);
			})
			.map(([key, item]) => [
				key,
				protectTremendousOutput(item, allowIssuanceLink),
			]),
	);
}
