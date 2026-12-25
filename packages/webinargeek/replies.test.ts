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
