'use client';

import { useState } from 'react';
import { Choices } from '@/components/site/kit/choices';
import { Outcomes } from '@/components/site/kit/rows';
import { modes } from '@/components/site/products/access-modes';

// What each call does, in the order of modes[].actions: read, write, destructive.
const calls = [
	['Read a ticket', 0],
	['Save a draft', 1],
	['Send an email', 1],
	['Delete a draft', 2],
] as const;
const off = {
	name: 'Not connected',
	note: 'Your agent can’t read or search this inbox until you connect it.',
	actions: ['Blocked', 'Blocked', 'Blocked'],
};
const rules = [...modes, off];
const inboxes = ['Support inbox', 'Work inbox', 'Personal inbox'];

// Three accounts of one app. Give each its own rule and see what may run.
export function Inboxes() {
	const [inbox, open] = useState(0);
	// Support starts on Read, Work on Strict, and Personal is not connected.
	const [chosen, choose] = useState([0, 2, rules.length - 1]);
	const rule = rules[chosen[inbox]];
	return (
		<figure className="k-panel ap-inboxes">
			<figcaption>
				<strong>Three Gmail accounts</strong>
				<span>Example</span>
			</figcaption>
			<div>
				<h3>Choose an account</h3>
				<Choices
					label="Account"
					options={inboxes.map((name) => ({ name }))}
					chosen={inbox}
					pick={open}
				/>
				<h3>Set its rule</h3>
				<Choices
					label={'Rule for the ' + inboxes[inbox].toLowerCase()}
					options={rules}
					chosen={chosen[inbox]}
					pick={(next) =>
						choose(chosen.map((one, i) => (i === inbox ? next : one)))
					}
				/>
				<p aria-live="polite">{rule.note}</p>
				<Outcomes
					rows={calls.map(([name, kind]) => ({
						name,
						is: rule.actions[kind],
					}))}
				/>
			</div>
		</figure>
	);
}
