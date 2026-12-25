import { webinargeekEndpointOutputSchemas as outputs } from './endpoints/types';

it('takes a registration without its episode', () => {
	const made = {
		id: 1,
		email: 'sam@example.org',
		watch_link: 'https://a.example.org/w',
	};
	for (const id of [
		'broadcasts.subscribe',
		'subscriptions.unsubscribe',
	] as const) {
		expect(outputs[id].parse(made)).toEqual(made);
		expect(outputs[id].safeParse({}).success).toBe(false);
	}
});

it('types what a webinar asks for and how long someone watched', () => {
	const webinar = outputs['webinars.get'].parse({
		id: 1,
		registration_fields: [
			{ name: 'email', mandatory: true, extra_field: false },
		],
	});
	expect(webinar.registration_fields?.[0]?.mandatory).toBe(true);
	const registration = outputs['subscriptions.get'].parse({
		id: 2,
		viewing_sessions: [{ start_at: 1793383200, duration: 60 }],
		// The names of these fields are the account's own.
		extra_fields: { 'T-shirt size': 'M', Diet: null },
	});
	expect(registration.viewing_sessions?.[0]?.duration).toBe(60);
	expect(registration.extra_fields?.['T-shirt size']).toBe('M');
	expect(
		outputs['subscriptions.get'].safeParse({ id: 2, viewing_sessions: 'none' })
			.success,
	).toBe(false);
});
