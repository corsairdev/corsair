import type { Item } from './slip';

// Example data: one thing from each of two accounts someone might have. The
// first account is the one the homepage starts with.
export const slips: Record<string, [Item, Item]> = {
	slack: [
		{
			app: 'slack',
			place: '#launch',
			kind: 'message',
			who: 'Maya',
			at: '9:12 AM',
			text: 'We launch on Thursday at 10.',
		},
		{
			app: 'slack',
			place: '#next-read',
			kind: 'message',
			who: 'Ines',
			at: '8:40 PM',
			text: 'Chapter four for Sunday.',
		},
	],
	gmail: [
		{
			app: 'gmail',
			place: 'Work inbox',
			kind: 'mail',
			from: 'Ren Ito',
			subject: 'Copy for the pricing page',
			text: 'Can you approve it by noon?',
		},
		{
			app: 'gmail',
			place: 'Personal inbox',
			kind: 'mail',
			from: 'City Dental',
			subject: 'Your visit on Monday',
			text: 'We see you at 8:30.',
		},
	],
	github: [
		{
			app: 'github',
			place: 'northpine/shop',
			kind: 'issue',
			ref: '#214',
			title: 'Checkout fails on phones',
			is: 'Needs your review',
		},
		{
			app: 'github',
			place: 'Your own repos',
			kind: 'issue',
			ref: '#9',
			title: 'Add a dark theme',
			is: 'Merged',
		},
	],
	googlecalendar: [
		{
			app: 'googlecalendar',
			place: 'Work calendar',
			kind: 'event',
			day: 'Thu',
			date: '24',
			title: 'Launch review',
			time: '10:00 to 10:30',
		},
		{
			app: 'googlecalendar',
			place: 'Family calendar',
			kind: 'event',
			day: 'Sat',
			date: '26',
			title: 'Swimming lesson',
			time: '9:00 to 10:00',
		},
	],
	notion: [
		{
			app: 'notion',
			place: 'Launch checklist',
			kind: 'page',
			items: [
				['Write the changelog', true],
				['Email the customers', false],
				['Update the docs', false],
			],
		},
		{
			app: 'notion',
			place: 'Packing list',
			kind: 'page',
			items: [
				['Passport', true],
				['Charger', true],
				['Rain jacket', false],
			],
		},
	],
	stripe: [
		{
			app: 'stripe',
			place: 'Test account',
			kind: 'charge',
			amount: '$20.00',
			is: 'Paid',
			who: 'Test card, 4242',
		},
		{
			app: 'stripe',
			place: 'Live account',
			kind: 'charge',
			amount: '$49.00',
			is: 'Paid',
			who: 'Maya Chen, card 1881',
		},
	],
	linear: [
		{
			app: 'linear',
			place: 'Northpine',
			kind: 'issue',
			ref: 'LIN-482',
			title: 'Checkout bug on phones',
			is: 'In progress',
		},
		{
			app: 'linear',
			place: 'Side project',
			kind: 'issue',
			ref: 'SID-7',
			title: 'Pick a name',
			is: 'Todo',
		},
	],
};
