import { verifyV3 } from './signature-v3';

// plivo-python: get_signature_v3('fixture', construct_post_url(url, params).decode(), '1234')
it.each([
	[
		'https://example.org/voice%20status?z=first&b=caf%C3%A9&z=second&a=',
		'Tag=z&CallStatus=completed&Tag=a',
		'R3q62/nmScxWBdr7VPS3pOd59UA62r10ToL3Qmt1d6A=',
	],
	[
		'https://example.org/hook',
		'CallStatus=ringing',
		'4OcAWgARZrMPH1Dqsk7taMVCQqobe/qearnG/k6zvmc=',
	],
	[
		'https://example.org/hook?b=2&a=1',
		'',
		'SfqKq7U1DxF3O3TCP6BUrhxEHV4XhXF3PEc0ZtBj5xg=',
	],
])('matches the Plivo V3 SDK for %s', (url, body, signature) => {
	expect(verifyV3(url, body, '1234', 'other,' + signature, 'fixture')).toBe(
		true,
	);
	expect(verifyV3(url, body + '&extra=1', '1234', signature, 'fixture')).toBe(
		false,
	);
});
