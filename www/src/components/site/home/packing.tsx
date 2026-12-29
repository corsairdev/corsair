'use client';

import { useState } from 'react';
import { ProductPlate } from '../drawing/product-plate';
import { AppMark } from '../kit/app-mark';
import { Choices } from '../kit/choices';
import { Outcomes, Switches } from '../kit/rows';
import { Asked, Slip } from '../kit/slip';
import { slips } from '../kit/slips';
import { modes } from '../products/access-modes';
import { Story } from './story';
import { agents, Suitcase } from './suitcase';

type Packed = {
	name: string;
	// Two accounts someone might have: the one to pack, the one to leave out.
	accounts: [string, string];
	// A real read, write and destructive call in this app, in plain words.
	acts: [string, string, string];
	ask: string;
};
const apps: Record<string, Packed> = {
	slack: {
		name: 'Slack',
		accounts: ['Northpine', 'Book club'],
		acts: ['Read a channel', 'Post a message', 'Delete a message'],
		ask: 'What did #launch decide this week?',
	},
	gmail: {
		name: 'Gmail',
		accounts: ['Work inbox', 'Personal inbox'],
		acts: ['Read an email', 'Save a draft', 'Delete a draft'],
		ask: 'Who is still waiting for a reply from me?',
	},
	github: {
		name: 'GitHub',
		accounts: ['northpine', 'Your own repos'],
		acts: ['Read an issue', 'Open an issue', 'Merge a pull request'],
		ask: 'Which pull requests need my review?',
	},
	googlecalendar: {
		name: 'Google Calendar',
		accounts: ['Work calendar', 'Family calendar'],
		acts: ['Read your events', 'Add an event', 'Delete an event'],
		ask: 'When am I free on Thursday?',
	},
	notion: {
		name: 'Notion',
		accounts: ['Team workspace', 'Private workspace'],
		acts: ['Search pages', 'Create a page', 'Archive a page'],
		ask: 'What does our launch checklist say?',
	},
	stripe: {
		name: 'Stripe',
		accounts: ['Test account', 'Live account'],
		acts: ['List charges', 'Add a customer', 'Refund a payment'],
		ask: 'Did this customer pay twice?',
	},
	linear: {
		name: 'Linear',
		accounts: ['Northpine', 'Side project'],
		acts: ['Read an issue', 'Update an issue', 'Delete an issue'],
		ask: 'What is assigned to me?',
	},
};
const icons = {
	account:
		'M4 6h16v13H4ZM4 6l3-3h10l3 3M8 15.500c0-3 6-3 6 0M11 9.200a1.7 1.7 0 1 0 0 3.400a1.7 1.7 0 1 0 0-3.400M16.5 11H18M16.5 14H18',
	limit:
		'M12 3l8 3v6c0 5-3.5 7.7-8 9c-4.5-1.3-8-4-8-9V6ZM8.6 12l2.5 2.500l4.5-5',
	agent: 'M4 8h13l-3-3.500M20 16H7l3 3.5',
};

// Pack the case: an app and its account, what an agent may do with it, and
// who carries it.
export function AppsStory() {
	const [open, setOpen] = useState(0);
	const [app, setApp] = useState('slack');
	const [kept, keep] = useState([true, false]);
	// The account whose slip is on top.
	const [top, setTop] = useState(0);
	const [mode, setMode] = useState(2);
	// The locks are on the case from the first time someone sets a rule.
	const [ruled, setRuled] = useState(false);
	const [agent, setAgent] = useState<number>();
	const { name, accounts, acts, ask } = apps[app];
	const seen = kept[top] ? top : kept.indexOf(true);
	const carrier = agent === undefined ? undefined : agents[agent][0];
	function pick(id: string) {
		setApp(id);
		keep([true, false]);
		setTop(0);
	}
	function step(next: number) {
		setOpen(next);
		if (next === 1) setRuled(true);
	}
	return (
		<Story
			open={open}
			setOpen={step}
			title="Connect your apps once."
			lead="Sign in to Gmail, Slack or Stripe one time. Every agent you use can then work with them."
			link={['Browse all integrations', '/integrations']}
			hint="Tap a sticker to try another app."
			figure={
				<ProductPlate
					live
					label="A suitcase with a sticker for each connected app. Choose a sticker to try that app."
				>
					<Suitcase
						agent={agent}
						chosen={app}
						rule={ruled ? modes[mode].actions : undefined}
						named={open === 1}
						sticker={(id, drawn) => (
							<g
								role="button"
								tabIndex={0}
								className="sc-tap"
								aria-label={apps[id].name}
								aria-pressed={id === app}
								onClick={() => pick(id)}
								onKeyDown={(e) => {
									if (e.key !== 'Enter' && e.key !== ' ') return;
									e.preventDefault();
									pick(id);
								}}
							>
								{drawn}
							</g>
						)}
					/>
				</ProductPlate>
			}
			steps={[
				{
					title: 'Choose the account',
					icon: icons.account,
					now: name,
					body: (
						<>
							<Switches
								label={name}
								options={accounts.map((account) => ({
									name: account,
									mark: <AppMark id={app} />,
								}))}
								on={kept}
								flip={(i) => {
									keep(kept.map((k, j) => (j === i ? !k : k)));
									if (!kept[i]) setTop(i);
								}}
							/>
							<Slip
								item={seen < 0 ? undefined : slips[app][seen]}
								note="Your agent sees this"
								empty={'Your agent can’t see any ' + name + ' account.'}
							/>
						</>
					),
				},
				{
					title: 'Set what it may do',
					icon: icons.limit,
					now: modes[mode].name,
					body: (
						<>
							<Choices
								label="Access"
								options={modes}
								chosen={mode}
								pick={setMode}
							/>
							<Outcomes
								rows={acts.map((act, i) => ({
									name: act,
									is: modes[mode].actions[i],
								}))}
							/>
						</>
					),
				},
				{
					title: 'Switch agents',
					icon: icons.agent,
					now: carrier ?? 'Any',
					body: (
						<>
							<Choices
								label="Agent"
								options={agents.map(([label, logo]) => ({
									name: label,
									mark: <img src={logo} alt="" />,
								}))}
								chosen={agent}
								pick={setAgent}
							/>
							<Asked
								logo={
									agent !== undefined && <img src={agents[agent][1]} alt="" />
								}
							>
								{ask}
							</Asked>
							<Slip
								item={seen < 0 ? undefined : slips[app][seen]}
								note={
									carrier ? carrier + ' finds this' : 'Any agent finds this'
								}
								empty={'No agent can see a ' + name + ' account.'}
							/>
						</>
					),
				},
			]}
		/>
	);
}
