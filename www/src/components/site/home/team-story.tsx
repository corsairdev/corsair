'use client';

import { useState } from 'react';
import { ProductPlate } from '../drawing/product-plate';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import { Outcomes } from '../kit/rows';
import { Slip } from '../kit/slip';
import { slips } from '../kit/slips';
import { Team } from '../products/product-drawings';
import { Story } from './story';

const lent = [
	{ id: 'github', name: 'GitHub', read: 'Read an issue', act: 'Open an issue' },
	{ id: 'notion', name: 'Notion', read: 'Search pages', act: 'Create a page' },
	{ id: 'stripe', name: 'Stripe', read: 'List charges', act: 'Add a customer' },
];
const access = ['Read only', 'Read and act'];
const terms = ['1 day', '7 days', '30 days', 'Until I stop it'];
const keyIcons = {
	account: 'M4 6h16v13H4ZM4 6l3-3h10l3 3M9 13.500h6',
	limit:
		'M12 3l8 3v6c0 5-3.5 7.7-8 9c-4.5-1.3-8-4-8-9V6ZM8.6 12l2.5 2.500l4.5-5',
	end: 'M4 6h16v14H4ZM4 10h16M8 3v5M16 3v5M9 15h6',
};
export function TeamStory() {
	const [open, setOpen] = useState(0);
	const [app, setApp] = useState(0);
	const [may, setMay] = useState(0);
	const [term, setTerm] = useState(1);
	const { id, name, read, act } = lent[app];
	return (
		<Story
			open={open}
			setOpen={setOpen}
			title="Share an account. Keep the key."
			lead="A teammate’s agent can use your account. Your teammate never sees the password."
			link={['See how team sharing works', '/team']}
			hint="Example data."
			figure={
				<ProductPlate
					label={
						'Two keys on hooks. The first opens ' +
						name +
						', and its tag says ' +
						access[may] +
						'.'
					}
				>
					<Team
						app={id}
						access={access[may]}
						until={term === 3 ? 'No end date' : 'For ' + terms[term]}
					/>
				</ProductPlate>
			}
			steps={[
				{
					title: 'Choose the account',
					icon: keyIcons.account,
					now: name,
					body: (
						<>
							<Choices
								label="Account"
								options={lent.map((one) => ({
									name: one.name,
									mark: <AppMark id={one.id} />,
								}))}
								chosen={app}
								pick={setApp}
							/>
							<Slip item={slips[id][0]} note="Ren’s agent sees this" />
						</>
					),
				},
				{
					title: 'Limit access',
					icon: keyIcons.limit,
					now: access[may],
					body: (
						<>
							<Choices
								label="Access"
								options={access.map((one) => ({ name: one }))}
								chosen={may}
								pick={setMay}
							/>
							<Outcomes
								rows={[
									{ name: read, is: 'Runs' },
									{ name: act, is: may ? 'Runs' : 'Blocked' },
								]}
							/>
						</>
					),
				},
				{
					title: 'Set an end date',
					icon: keyIcons.end,
					now: terms[term],
					body: (
						<>
							<Choices
								label="For how long"
								options={terms.map((one) => ({ name: one }))}
								chosen={term}
								pick={setTerm}
							/>
							<p aria-live="polite">
								{term === 3
									? 'Ren keeps access until you stop it.'
									: 'Access ends by itself after ' +
										terms[term] +
										'. You can stop it sooner.'}
							</p>
						</>
					),
				},
			]}
		/>
	);
}
