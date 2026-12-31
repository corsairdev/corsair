// Nothing is stored: a letter holds two people's addresses, and its state
// changes at USPS, so it is read from the API each time.
export const MailmanApiSchema = {
	version: '1.0.0',
	entities: {},
} as const;
