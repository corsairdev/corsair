'use client';

import type { ReactNode } from 'react';
import { createContext, use, useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { Answer } from '@/components/site/kit/kit';
import { PartnerForm } from '@/components/site/partners/partner-form';

const Shared = createContext<{
	track: string;
	apply: (track: string) => void;
} | null>(null);
function usePartnership() {
	const shared = use(Shared);
	if (!shared) throw new Error('Put this inside <Partnership>');
	return shared;
}
// The way someone picks at the top is the one the form starts with.
export function Partnership({ children }: { children: ReactNode }) {
	const [track, apply] = useState(ways[0].track);
	return <Shared value={{ track, apply }}>{children}</Shared>;
}

const ways: {
	track: string;
	name: string;
	rows: [string, string][];
}[] = [
	{
		track: 'integration',
		name: 'List your app',
		rows: [
			[
				'You get',
				'A page on corsair.dev, a page in our docs, and your actions in Claude, ChatGPT and Cursor through Corsair.',
			],
			['We need', 'Your API docs and a test account.'],
			['A first task', 'Create an issue and show its link.'],
		],
	},
	{
		track: 'one-click',
		name: 'One-click sign-in',
		rows: [
			[
				'You get',
				'People connect your app without making a developer app first. We register with you and pass your review.',
			],
			['We need', 'Your OAuth scopes, and the steps of your app review.'],
			['A first task', 'Sign in on your page and read one record.'],
		],
	},
	{
		track: 'managed',
		name: 'Get paid per call',
		rows: [
			[
				'You get',
				'Agents use your API without a key. We buy the usage and pay you for each call, at your list price or a rate we agree on.',
			],
			[
				'We need',
				'A price list, and an example of a result and of an empty result.',
			],
			[
				'An example rule',
				'“A search returns three records. We bill for each record, one at least. A failed request is free.”',
			],
		],
	},
	{
		track: 'platform',
		name: 'Build on Corsair',
		rows: [
			[
				'You get',
				'1,700+ apps inside your product, with your brand on the sign-in page.',
			],
			[
				'We need',
				'A walkthrough of your sign-in, and where your customers’ data must stay.',
			],
			['A first task', 'One customer connects one account.'],
		],
	},
];
export function Ways() {
	const { track, apply } = usePartnership();
	return (
		<div className="k-stack">
			<Choices
				label="Ways to partner"
				options={ways}
				chosen={ways.findIndex((way) => way.track === track)}
				pick={(i) => apply(ways[i].track)}
			/>
			<div aria-live="polite">
				{ways.map((way) => (
					<div key={way.track} hidden={way.track !== track}>
						<Answer title={way.name} kind="Partnership" rows={way.rows}>
							<a className="as-start" href="#apply">
								Apply for this
							</a>
						</Answer>
					</div>
				))}
			</div>
		</div>
	);
}

export function Apply() {
	const { track } = usePartnership();
	return (
		<div className="pr-form">
			<PartnerForm defaultTrack={track} />
		</div>
	);
}
