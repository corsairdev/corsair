import { endpoints } from './endpoints';

// Contexts in these tests hold the key alone, which is all the client reads.
const ctx = { key: 'mock' } as Parameters<typeof endpoints.jobs.update>[0];
const answer = (body: object) =>
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
const form = (spy: ReturnType<typeof answer>) =>
	Object.fromEntries(
		new URLSearchParams(String(spy.mock.calls.at(-1)![1]?.body)),
	);
// The records are full reads: the reply examples and the formats of the includes in the
// reference. Each update gets back what the read showed.
const idsOf = (list: { data: { id: number }[] }) => list.data.map((x) => x.id);
const place = {
	id: 327,
	address: 'Teasley Lane',
	address_line_1: '',
	city: '',
	state_id: 5,
	state: { id: 5, name: 'California', code: 'CA' },
	country_id: 1,
	country: { id: 1, name: 'United States', code: 'US' },
	zip: '77375',
	lat: 10.812973,
	long: -16.978363,
};
// What an update takes of a saved address.
const { address, city, state_id, country_id, zip, lat, long } = place;

it('takes a customer back as it was read', async () => {
	const { id, phones, rep, flags, ...read } = {
		id: 375,
		company_name: '',
		first_name: 'Rachna',
		last_name: 'Verma',
		email: 'rachna@example.org',
		additional_emails: [],
		referred_by_type: 'referral' as const,
		referred_by_id: 123,
		referred_by_note: '',
		call_required: false,
		appointment_required: false,
		note: '',
		is_commercial: 0 as const,
		management_company: '',
		property_name: null,
		phones: {
			data: [{ label: 'home' as const, number: '2125550123', ext: null }],
		},
		rep: { id: 25 },
		flags: { data: [{ id: 3 }] },
	};
	const spy = answer({
		message: 'Prospect / Customer updated successfully.',
		customer: { id },
	});
	await endpoints.customers.update(ctx, {
		customer_id: id,
		body: {
			...read,
			phones: phones.data,
			rep_id: rep.id,
			flag_ids: idsOf(flags),
			address: { address, city, state_id, country_id, zip, lat, long },
		},
	});
	const sent = form(spy);
	expect(sent).toMatchObject({
		first_name: 'Rachna',
		note: '',
		property_name: '',
		is_commercial: '0',
		referred_by_id: '123',
		rep_id: '25',
		'phones[0][number]': '2125550123',
		'flag_ids[0]': '3',
		'address[city]': '',
		'address[zip]': '77375',
	});
	expect(Object.keys(sent)).not.toContain('phones[0][ext]');
});
it('takes a job back as it was read', async () => {
	const { id, trades, reps, estimators, sub_contractors, work_types, ...read } =
		{
			id: 60,
			name: '',
			customer_id: 25,
			description: '',
			same_as_customer_address: 1 as const,
			call_required: false,
			appointment_required: false,
			alt_id: '',
			lead_number: '',
			duration: null,
			completion_date: null,
			contract_signed_date: null,
			insurance: 0 as const,
			trades: { data: [{ id: 8 }] },
			reps: { data: [{ id: 25 }] },
			estimators: { data: [{ id: 33 }] },
			sub_contractors: { data: [{ id: 28 }] },
			work_types: { data: [{ id: 12 }] },
		};
	const spy = answer({
		message: 'Job updated successfully.',
		data: { id, customer_id: 25 },
	});
	await endpoints.jobs.update(ctx, {
		job_id: id,
		body: {
			...read,
			trades: idsOf(trades),
			rep_ids: idsOf(reps),
			estimator_ids: idsOf(estimators),
			sub_contractor_ids: idsOf(sub_contractors),
			work_types: idsOf(work_types),
			address: { address, city, state_id, country_id, zip },
		},
	});
	expect(form(spy)).toMatchObject({
		description: '',
		duration: '',
		insurance: '0',
		same_as_customer_address: '1',
		completion_date: '',
		'trades[0]': '8',
		'rep_ids[0]': '25',
		'estimator_ids[0]': '33',
		'sub_contractor_ids[0]': '28',
		'work_types[0]': '12',
		'address[city]': '',
	});
});
it('takes an item back as Leap returned it', async () => {
	// The reply example in the reference, with its cost as text.
	const { id, active, category, supplier, ...read } = {
		id: 331,
		category_id: 29,
		name: 'new ladder',
		unit: '15',
		unit_cost: '32.00',
		code: '784dd',
		description: 'Ladder',
		selling_price: '35.00',
		supplier_id: '4',
		styles: ['Modern'],
		sizes: ['14'],
		colors: ['Light green'],
		active: 1,
		for_all_trades: 0 as const,
		category: { id: 29, name: 'MATERIALS' },
		supplier: { id: 4, name: 'You' },
	};
	const spy = answer({
		data: { id, unit_cost: '32.00', selling_price: '35.00' },
	});
	await endpoints.items.update(ctx, { item_id: id, body: read });
	expect(form(spy)).toEqual({
		category_id: '29',
		name: 'new ladder',
		unit: '15',
		unit_cost: '32.00',
		code: '784dd',
		description: 'Ladder',
		selling_price: '35.00',
		supplier_id: '4',
		'styles[0]': 'Modern',
		'sizes[0]': '14',
		'colors[0]': 'Light green',
		for_all_trades: '0',
	});
});
it('takes records back in which nothing optional is set', async () => {
	const { customers, jobs, items, appointments } = endpoints;
	const none = { data: [] };
	let spy = answer({ data: { id: 1 } });
	await items.update(ctx, {
		item_id: 1,
		body: {
			category_id: 29,
			unit: 'SQ',
			unit_cost: 0,
			name: 'Shingles',
			description: '',
			code: null,
			selling_price: null,
			colors: null,
			styles: none.data,
			sizes: none.data,
			supplier_id: null,
			for_all_trades: 1,
			trade_ids: none.data,
		},
	});
	const item = form(spy);
	expect(item).toMatchObject({
		description: '',
		code: '',
		selling_price: '',
		for_all_trades: '1',
	});
	// A form can't hold an empty list.
	expect(
		Object.keys(item).filter((name) =>
			/^(colors|styles|sizes|trade_ids)/.test(name),
		),
	).toEqual([]);
	spy = answer({ data: { id: 1, customer_id: 2 } });
	await jobs.update(ctx, {
		job_id: 1,
		body: {
			customer_id: 2,
			description: '',
			trades: [3],
			estimator_ids: none.data,
			rep_ids: none.data,
			sub_contractor_ids: none.data,
			work_types: none.data,
			job_types: null,
			division_id: null,
			custom_fields: none.data,
			address: {
				address: '',
				city: null,
				state_id: null,
				country_id: null,
				zip: '',
			},
		},
	});
	expect(form(spy)).toEqual({
		customer_id: '2',
		description: '',
		'trades[0]': '3',
		division_id: '',
		'address[address]': '',
		'address[city]': '',
		'address[state_id]': '',
		'address[country_id]': '',
		'address[zip]': '',
	});
	spy = answer({ customer: { id: 1 } });
	await customers.update(ctx, {
		customer_id: 1,
		body: {
			first_name: '',
			last_name: null,
			company_name: 'Binny Homes',
			is_commercial: 1,
			phones: [{ label: 'cell', number: '2125550123' }],
			email: '',
			rep_id: null,
			additional_emails: none.data,
			customer_contacts: none.data,
			custom_fields: none.data,
			flag_ids: none.data,
			canvasser_type: null,
			canvasser_id: null,
			call_center_rep_type: '',
			call_center_rep: null,
		},
	});
	expect(form(spy)).toMatchObject({
		first_name: '',
		last_name: '',
		company_name: 'Binny Homes',
		rep_id: '',
		canvasser_type: '',
	});
	spy = answer({ appointment: { id: 1 } });
	await appointments.update(ctx, {
		appointment_id: 1,
		body: {
			title: 'a',
			start_date_time: '2027-04-13 04:00:00',
			end_date_time: '2027-04-13 05:00:00',
			date: null,
			user_id: null,
			customer_id: null,
			location_type: null,
			job_ids: none.data,
			attendees: null,
			invites: none.data,
			by_day: null,
		},
	});
	expect(form(spy)).toEqual({
		title: 'a',
		start_date_time: '2027-04-13 04:00:00',
		end_date_time: '2027-04-13 05:00:00',
		user_id: '',
		customer_id: '',
	});
});
it('still asks for what a record needs', async () => {
	const spy = jest.spyOn(globalThis, 'fetch');
	const item = { category_id: 29, unit: 'SQ', unit_cost: 32 };
	await expect(
		endpoints.items.update(ctx, {
			item_id: 1,
			body: { ...item, name: '', description: null },
		}),
	).rejects.toThrow('body.name');
	await expect(
		endpoints.items.update(ctx, {
			item_id: 1,
			body: { ...item, name: 'a', unit_cost: '32,00' },
		}),
	).rejects.toThrow('body.unit_cost');
	const phones = [{ label: 'cell' as const, number: '2125550123' }];
	const customer = { first_name: 'A', last_name: 'B', phones };
	await expect(
		endpoints.customers.update(ctx, {
			customer_id: 1,
			body: { ...customer, last_name: '' },
		}),
	).rejects.toThrow('last_name');
	await expect(
		endpoints.customers.update(ctx, {
			customer_id: 1,
			body: { ...customer, canvasser_type: 'user', canvasser_id: null },
		}),
	).rejects.toThrow('body.canvasser_id');
	expect(spy).not.toHaveBeenCalled();
});
it('takes an appointment back as it was read', async () => {
	const { id, attendees_ids, reminders, jobs, ...read } = {
		id: 2,
		title: 'Todo Meeting',
		description: '',
		start_date_time: '2027-04-13 04:00:00',
		end_date_time: '2027-04-13 05:00:00',
		location: 'Main Street 1',
		customer_id: 172,
		user_id: 30,
		attendees_ids: [30],
		full_day: 0 as const,
		location_type: 'customer' as const,
		invites: ['john@example.org'],
		repeat: null,
		occurence: null,
		by_day: [],
		until_date: null,
		is_recurring: false as const,
		interval: 0 as const,
		reminders: {
			data: [
				{ id: 123, type: 'email', minutes: 10, time_type: 'minutes' as const },
			],
		},
		jobs: { data: [{ id: 175 }] },
	};
	const spy = answer({
		message: 'Appointment updated successfully.',
		appointment: { id },
	});
	await endpoints.appointments.update(ctx, {
		appointment_id: id,
		body: {
			...read,
			attendees: attendees_ids,
			reminders: reminders.data,
			job_ids: idsOf(jobs),
		},
	});
	const sent = form(spy);
	expect(sent).toMatchObject({
		description: '',
		full_day: '0',
		'attendees[0]': '30',
		'invites[0]': 'john@example.org',
		'job_ids[0]': '175',
		'reminders[0][minutes]': '10',
	});
	// Not set in the record, so not sent.
	for (const name of [
		'repeat',
		'occurence',
		'until_date',
		'is_recurring',
		'interval',
	])
		expect(sent).not.toHaveProperty(name);
});
it('takes a schedule back as it was read, with its crew', async () => {
	const { id, ...read } = {
		id: 7625,
		title: 'Tear off and dry in',
		description: null,
		start_date_time: '2027-12-01 08:00:00',
		end_date_time: '2027-12-01 16:30:00',
		repeat: null,
		occurence: 0 as const,
		full_day: 0 as const,
	};
	const body = {
		...read,
		sub_contractor_ids: [8821],
		rep_ids: [640],
		trade_ids: [8],
		work_type_ids: [9],
		work_crew_note_ids: [125],
		reminders: [{ id: 202, type: 'email', minutes: '10' }],
		suppress_notifications: 1 as const,
	};
	const spy = answer({
		message: 'Schedule updated successfully.',
		data: { id },
	});
	await endpoints.schedules.update(ctx, { schedule_id: id, body });
	const { repeat, occurence, ...kept } = body;
	expect([repeat, occurence]).toEqual([null, 0]);
	expect(JSON.parse(String(spy.mock.calls.at(-1)![1]?.body))).toEqual({
		...kept,
		reminders: [{ type: 'email', minutes: 10 }],
	});
	// Nobody on the crew is an answer, and it has to be said.
	answer({ message: 'Schedule updated successfully.', data: { id } });
	const empty = {
		sub_contractor_ids: [],
		rep_ids: [],
		trade_ids: [],
		work_type_ids: [],
		work_crew_note_ids: [],
		reminders: [],
	};
	await endpoints.schedules.update(ctx, {
		schedule_id: id,
		body: { ...body, ...empty },
	});
});
