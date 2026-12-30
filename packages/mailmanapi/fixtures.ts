// The API's own replies, recorded on 2026-12-29 with a test key. Links and
// hashes are replaced by made-up ones.
export const quoteReply = {
	product: 'letter',
	service: 'certified_err',
	options: {
		color: false,
		duplex: false,
	},
	pages: 1,
	line_items: [
		{
			code: 'postage',
			label: 'USPS postage and fees',
			amount_cents: 928,
		},
		{
			code: 'printing',
			label: 'Printing and handling',
			amount_cents: 388,
		},
	],
	provider: 'click2mail',
	total_cents: 1316,
	currency: 'usd',
	card_total_cents: 1316,
};

export const draftReply = {
	id: 'mp_3dstrhwmkwnrd5pkov5x',
	object: 'mailpiece',
	mode: 'test',
	state: 'draft',
	product: 'letter',
	service: 'certified_err',
	options: {
		color: false,
		duplex: false,
	},
	from: {
		name: 'Sam Rivera',
		line1: '206 Washington St SW',
		city: 'Atlanta',
		state: 'GA',
		zip: '30334',
	},
	to: {
		name: 'R. Okafor',
		line1: '700 Poplar St',
		city: 'Macon',
		state: 'GA',
		zip: '31201-2033',
	},
	route: {
		provider: 'fake',
		provider_product: 'letter_certified_err',
	},
	document_sha256:
		'0000000000000000000000000000000000000000000000000000000000000000',
	pages: 1,
	address_status: 'deliverable',
	quote: {
		product: 'letter',
		service: 'certified_err',
		options: {
			color: false,
			duplex: false,
		},
		pages: 1,
		line_items: [
			{
				code: 'postage',
				label: 'USPS postage and fees',
				amount_cents: 928,
			},
			{
				code: 'printing',
				label: 'Printing and handling',
				amount_cents: 388,
			},
			{
				code: 'sales_tax',
				label: 'Georgia sales tax (8.9%)',
				amount_cents: 35,
			},
		],
		provider: 'fake',
		total_cents: 1351,
		currency: 'usd',
	},
	total_cents: 1351,
	reference: 'LEASE-14',
	approval_hash:
		'0000000000000000000000000000000000000000000000000000000000000000',
	approval_url:
		'https://mailmanapi.com/l/mp_3dstrhwmkwnrd5pkov5x/approve?t=yqXd4ZN2l01FrWHGTSe1UQjNND4BL4pkb60CQctdQvo',
	mail_url:
		'https://mailmanapi.com/l/mp_3dstrhwmkwnrd5pkov5x?t=yqXd4ZN2l01FrWHGTSe1UQjNND4BL4pkb60CQctdQvo',
	preview_url:
		'https://mailmanapi.com/v1/mail/mp_3dstrhwmkwnrd5pkov5x/preview?t=yqXd4ZN2l01FrWHGTSe1UQjNND4BL4pkb60CQctdQvo',
	receipt_url: null,
	tracking_number: null,
	payment_notice: null,
	payment_refused: null,
	checkout_pending: false,
	refused_payment_cents: null,
	card_held: false,
	replacement_url: null,
	payment: null,
	cancel_until: null,
	cancel_summary: null,
	timeline: [
		{
			at: '2026-12-29T09:34:11.414Z',
			type: 'created',
			state: 'draft',
			source: 'api',
			note: 'Draft created.',
		},
		{
			at: '2026-12-29T09:34:11.414Z',
			type: 'address_checked',
			state: null,
			source: 'provider',
			note: 'The provider confirmed the recipient address.',
		},
	],
	next_step:
		'Approve it with POST /v1/mail/{id}/approve and its approval_hash, or open approval_url. A test letter is free.',
	status: {
		label: 'Draft',
		person: 'Waiting for you to approve it.',
		cancelable: true,
		step: null,
	},
	cancelable: true,
	drafted_via: 'api',
	to_as_given: null,
	approval: null,
	proof: {
		pages: [],
		checks: [],
	},
	record_url:
		'https://mailmanapi.com/l/mp_3dstrhwmkwnrd5pkov5x/record.pdf?t=yqXd4ZN2l01FrWHGTSe1UQjNND4BL4pkb60CQctdQvo&k=made-up-record-key',
	share_url:
		'https://mailmanapi.com/r/mp_3dstrhwmkwnrd5pkov5x?t=made-up-share-key',
	possible_duplicate: null,
	created_at: '2026-12-29T09:34:11.414Z',
	updated_at: '2026-12-29T09:34:11.414Z',
};

/** The same piece after the person approved it and USPS took it. */
export const mailedReply = {
	...draftReply,
	state: 'in_transit',
	approval_url: null,
	tracking_number: '9407100000000000000000',
	cancelable: false,
	next_step: 'USPS has it. Ask again tomorrow.',
};
