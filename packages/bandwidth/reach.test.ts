import { callable, callsOnlyReachable, reachable, reachableSip } from './reach';

const inside = (text: string) =>
	'<Bxml><Transfer>' + text + '</Transfer></Bxml>';
const number = (text: string) =>
	inside('<PhoneNumber>' + text + '</PhoneNumber>');
const sip = (text: string) => inside('<SipUri>' + text + '</SipUri>');

it.each([
	'+19195551234',
	'+18005551234',
	'+442071838750',
	'+4930901820',
	'+551140028922',
])('calls the whole number %s', (to) => {
	expect(reachable(to)).toBe(true);
	expect(callsOnlyReachable(number(to))).toBe(true);
});
it.each([
	...['911', '+911', '+1911', '112', '+44999', '000', '+61000', '9195551234'],
	...[
		'+19005551234',
		'+19765551234',
		'+19115551234',
		'+1919555123',
		'９１１',
		'',
	],
])('does not call the number %s', (to) => {
	expect(reachable(to)).toBe(false);
	expect(callable(to)).toBe(false);
	expect(callsOnlyReachable(number(to))).toBe(false);
});

it.each([
	...[
		'sip:sam@example.org',
		'sips:sam.rivera@example.org',
		'sip:pbx.example.org',
	],
	...[
		'sip:1001@pbx.example.org',
		'sip:1000@pbx.example.org',
		'sip:411@pbx.example.org',
		'sip:9112@pbx.example.org',
	],
	...[
		'sip:+19195551234@example.org',
		'sip:%2B19195551234@example.org;transport=tcp',
	],
	'sip:9195551234@example.org',
])('calls the address %s', (to) => {
	expect(reachableSip(to)).toBe(true);
	expect(callsOnlyReachable(sip(to))).toBe(true);
});
it.each([
	['plain', 'sip:911@example.org'],
	['with sips', 'sips:112@example.org'],
	['in capitals', 'SIP:911@example.org'],
	['without a host', 'sip:911'],
	['with a country code', 'sip:+1911@example.org'],
	['with a country code abroad', 'sip:+44999@example.org'],
	['with a line outside', 'sip:9911@example.org'],
	['with a line outside in Europe', 'sip:0112@example.org'],
	['from abroad', 'sip:00112@example.org'],
	['percent encoded', 'sip:%39%31%31@example.org'],
	['percent encoded in part', 'sip:9%311@example.org'],
	['percent encoded twice', 'sip:%2539%2531%2531@example.org'],
	['percent encoded without end', 'sip:' + '%25'.repeat(9) + '39@example.org'],
	['broken encoding', 'sip:%zz911@example.org'],
	['with separators', 'sip:9-1-1@example.org'],
	['with brackets', 'sip:(9)11@example.org'],
	['in quotes', 'sip:"911"@example.org'],
	['in wide digits', 'sip:９１１@example.org'],
	['in Arabic digits', 'sip:٩١١@example.org'],
	['with a code in front', 'sip:*67911@example.org'],
	['with a hash behind', 'sip:911%23@example.org'],
	['with a pause', 'sip:911,,1@example.org'],
	['with parameters', 'sip:911;user=phone@example.org'],
	['with a password', 'sip:911:secret@example.org'],
	['with a phone context', 'sip:11;phone-context=9@example.org'],
	['two at signs', 'sip:sam@911@example.org'],
	['premium with +', 'sip:+19005551234@example.org'],
	['premium with 1', 'sip:19005551234@example.org'],
	['premium', 'sip:900-555-1234@example.org'],
	['premium, encoded', 'sip:%2B1976%35551234@example.org'],
	['another kind', 'tel:911'],
	['with a name around it', '<sip:911@example.org>'],
	['with a space', 'sip:9 11@example.org'],
])(
	'does not call a SIP address with an emergency or premium number: %s',
	(_, to) => {
		expect(reachableSip(to)).toBe(false);
		expect(
			callsOnlyReachable(sip(to.replace(/&/g, '&amp;').replace(/</g, '&lt;'))),
		).toBe(false);
	},
);

// Each of these writes 911, or 9, in a way a reader of XML takes for the same.
const FORMS: [string, string][] = [
	['as it is', '911'],
	['decimal entities', '&#57;&#49;&#49;'],
	['one decimal entity', '&#57;11'],
	['with zeros in front', '&#00057;11'],
	['hexadecimal entities', '&#x39;&#x31;&#x31;'],
	['a capital X', '&#X39;11'],
	['CDATA', '<![CDATA[911]]>'],
	['CDATA in part', '9<![CDATA[1]]>1'],
	['two CDATA', '<![CDATA[9]]><![CDATA[11]]>'],
	['a comment between', '9<!-- one -->11'],
	['an instruction between', '9<?a b?>11'],
	['space around', '\n\t911 '],
	['encoded space around', '&#32;911&#10;'],
];
it.each(FORMS)('finds an emergency number in a transfer: %s', (_, text) => {
	expect(callsOnlyReachable(number(text))).toBe(false);
	expect(callsOnlyReachable(sip('sip:' + text.trim() + '@example.org'))).toBe(
		false,
	);
	expect(callsOnlyReachable(sip('sip:+1' + text.trim() + '@example.org'))).toBe(
		false,
	);
	// The colon, the at sign and the whole address can be encoded too.
	expect(
		callsOnlyReachable(sip('&#115;ip&#58;' + text.trim() + '&#64;example.org')),
	).toBe(false);
});
it('finds a premium number in every form', () => {
	for (const text of [
		'+1900<![CDATA[555]]>1234',
		'+1&#57;005551234',
		'+1&#x39;765551234',
		'+19<!-- -->005551234',
	]) {
		expect(callsOnlyReachable(number(text))).toBe(false);
		expect(callsOnlyReachable(sip('sip:' + text + '@example.org'))).toBe(false);
	}
	// XML around percent encoding.
	expect(callsOnlyReachable(sip('sip:&#37;39%31%31@example.org'))).toBe(false);
});
it('takes a whole number in every one of these forms', () => {
	for (const text of [
		'<![CDATA[+19195551234]]>',
		'&#43;19195551234',
		'+1919<!-- a -->5551234',
		'\n +19195551234 \n',
	])
		expect(callsOnlyReachable(number(text))).toBe(true);
});
it.each([
	['a prefix', '<Bxml xmlns:b="u"><b:PhoneNumber>911</b:PhoneNumber></Bxml>'],
	['another case', inside('<phonenumber>911</PHONENUMBER>')],
	['an attribute with >', inside('<PhoneNumber tag="a>b">911</PhoneNumber>')],
	['a space in the closing tag', inside('<PhoneNumber>911</PhoneNumber >')],
	[
		'the second number',
		inside(
			'<PhoneNumber>+19195551234</PhoneNumber><PhoneNumber>911</PhoneNumber>',
		),
	],
	['a tag inside', inside('<PhoneNumber><b>911</b></PhoneNumber>')],
	['no closing tag', inside('<PhoneNumber>911')],
	['no number', inside('<PhoneNumber/>')],
	['Refer', '<Bxml><Refer><SipUri>sip:911@example.org</SipUri></Refer></Bxml>'],
	['Forward', '<Bxml><Forward to="911" from="+19195551234"/></Bxml>'],
	[
		'Forward, encoded',
		"<Bxml><Forward from='+19195551234' to='&#57;11'/></Bxml>",
	],
	[
		'Forward to a SIP address',
		'<Bxml><Forward to="sip:911@example.org"/></Bxml>',
	],
	['Forward to nobody', '<Bxml><Forward from="+19195551234"/></Bxml>'],
	['Forward without quotes', '<Bxml><Forward to=911 /></Bxml>'],
	[
		'Forward with to behind a text',
		`<Bxml><Forward from="to='+19195551234'" to="911"/></Bxml>`,
	],
	[
		'Forward with to right after a value',
		'<Bxml><Forward to="+19195551234" from="x"to="911"/></Bxml>',
	],
	[
		'Forward with to twice',
		'<Bxml><Forward to="+19195551234" to="911"/></Bxml>',
	],
	[
		'an entity of its own',
		'<!DOCTYPE Bxml [<!ENTITY e "911">]>' + number('&e;'),
	],
	['an entity nobody knows', number('&e;')],
	['an entity that never ends', number('&#57 11')],
	['a comment that never ends', number('+19195551234') + '<!-- '],
	[
		'another encoding',
		'<?xml version="1.0" encoding="UTF-7"?>' + number('+ADk-11'),
	],
])('refuses a document with %s', (_, document) => {
	expect(callsOnlyReachable(document)).toBe(false);
});
it.each([
	'<Bxml><SpeakSentence>For emergencies dial 911 &amp; wait</SpeakSentence></Bxml>',
	'<Bxml><!-- <PhoneNumber>911</PhoneNumber> --><Hangup/></Bxml>',
	'<?xml version="1.0" encoding="UTF-8"?>\n<Bxml><Transfer transferCallerId="+19195550000" tag="a>b"><PhoneNumber tag=\'911\'>+19195551234</PhoneNumber><SipUri>sip:sam@example.org</SipUri></Transfer></Bxml>',
	'<Bxml><Forward to="+19195551234" from="+19195550000"/></Bxml>',
	// The word to inside the text of another attribute is no destination.
	`<Bxml><Forward to="+19195551234" callerDisplayName="route to='911'"/></Bxml>`,
	`<Bxml><Forward callerDisplayName='call to="911"' to = '+19195551234' ></Forward></Bxml>`,
])('takes %s', (document) => {
	expect(callsOnlyReachable(document)).toBe(true);
});
it('reads a large document quickly', () => {
	const started = Date.now();
	for (const piece of [
		'<!-- ',
		'<![CDATA[',
		'<',
		'<a "',
		'&',
		'&#',
		'<PhoneNumber>',
		'a:',
		'<Forward to ',
	])
		callsOnlyReachable(
			'<Bxml>' + piece.repeat(Math.floor(200_000 / piece.length)) + '</Bxml>',
		);
	callsOnlyReachable('<Bxml><' + 'a'.repeat(200_000) + '</Bxml>');
	callsOnlyReachable('<Bxml><a ' + '""'.repeat(100_000) + '</Bxml>');
	reachableSip('sip:' + '%25'.repeat(300) + '9@example.org');
	expect(Date.now() - started).toBeLessThan(2000);
});
