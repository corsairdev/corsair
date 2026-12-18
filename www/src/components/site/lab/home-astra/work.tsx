'use client';

import { useRef, useState } from 'react';
import { Checkpoint } from '../home/drawings/checkpoint';
import { repeat, ring, ticks } from '../home/drawings/line';
import { Insignia } from '../home/marks';

function Junction({ narrow = false }: { narrow?: boolean }) {
	const pitch = narrow ? 232 : 132;
	const middle = pitch * 1.5;
	const branch = 'M0 0H67C151 0 150 ' + pitch + ' 250 ' + pitch + 'H304';
	const straight = 'M0 ' + middle + 'H304';

	return (
		<svg
			viewBox={'0 0 332 ' + pitch * 3}
			className={narrow ? 'as-draft ra-narrow' : 'as-draft ra-wide'}
			aria-hidden="true"
		>
			<path
				d={
					repeat(3, (i) => 'M0 ' + pitch * (i + 0.5) + 'H332') +
					[22, 100, 202, 294]
						.map((x) => 'M' + x + ' 10v' + (pitch * 3 - 20))
						.join(' ')
				}
				strokeDasharray="13 4 2 4"
				opacity=".45"
			/>

			{[-1, 1].map((dir) => (
				<g
					key={dir}
					transform={'translate(0 ' + middle + ') scale(1 ' + dir + ')'}
				>
					<path d={branch} strokeWidth="27" strokeDasharray="3 7" />
					<path d={branch} strokeWidth="16" />
					<path d={branch} stroke="var(--warm)" strokeWidth="10" />
					<path
						d="M49 19V112H142M49 97L57 105M49 101H60M187 27H257V91M249 35L257 27"
						opacity=".6"
						strokeDasharray="5 3"
					/>
				</g>
			))}
			<path d={straight} strokeWidth="27" strokeDasharray="3 7" />
			<path d={straight} strokeWidth="16" />
			<path d={straight} stroke="var(--warm)" strokeWidth="10" />
			{[middle - pitch, middle, middle + pitch].map((y, i) => (
				<g key={y} transform={'translate(294 ' + y + ')'}>
					<circle r="26" fill="var(--paper)" strokeWidth="2" />
					<circle r="21" fill="currentColor" />
					<path
						d={i === 2 ? 'M-5 -9V9M5 -9V9' : 'M-10 -1L-3 7L11 -8'}
						stroke="var(--paper)"
						strokeWidth="4"
					/>
				</g>
			))}
			{[0, 1, 2].map((i) => (
				<g
					key={i}
					transform={'translate(' + (i * 73 + 32) + ' ' + middle + ')'}
				>
					<path
						fill="currentColor"
						d="M-29 -17H22Q33 -17 33 -7V7Q33 17 22 17H-29Z"
						strokeWidth="2"
					/>
					<path
						stroke="var(--paper)"
						d="M-25 -12H22Q28 -12 28 -7V7Q28 12 22 12H-25ZM20 -12V12M-17 -12V12"
					/>
					<path
						d={repeat(6, (k) => 'M' + (k * 5 - 12) + ' -8v16')}
						stroke="var(--paper)"
						strokeWidth="2.4"
					/>
				</g>
			))}
		</svg>
	);
}
const trail = [
	['stripe', 'stripe.charges.list', 'Two $48 charges found'],
	['linear', 'linear.issues.update', 'BILL-27 updated'],
	['stripe', 'stripe.refunds.create', 'Refund needs approval'],
];
export function Run() {
	return (
		<section className="ra-warm" id="request">
			<div className="as-width ra-split">
				<div>
					<span className="as-sign">Example request</span>
					<h2>
						One request.
						<br />
						Two apps.
					</h2>
					<p>
						“Check Stripe for a duplicate charge, flag it in Linear and refund
						the extra payment.”
					</p>
					<a className="as-link" href="#permissions">
						Try different permissions
					</a>
				</div>
				<div className="ra-run" data-lead="">
					<div className="ra-legend">
						<span>Example run</span>
						<span>Cautious mode</span>
					</div>
					<div className="ra-lines">
						<Junction />
						<Junction narrow />
						<ol>
							{trail.map(([id, call, outcome]) => (
								<li key={call}>
									<div>
										<Insignia app={id} />
										<code>{call}</code>
									</div>
									<strong>{outcome}</strong>
								</li>
							))}
						</ol>
					</div>
				</div>
			</div>
		</section>
	);
}

const modes = [
	{
		name: 'Read',
		actions: ['Runs', 'Blocked', 'Blocked'],
		result: 'Your agent can only read the charges.',
	},
	{
		name: 'Cautious',
		actions: ['Runs', 'Runs', 'Ask first'],
		result: 'The issue updates. The refund needs your approval.',
	},
	{
		name: 'Strict',
		actions: ['Runs', 'Ask first', 'Blocked'],
		result: 'The update needs approval. The refund is blocked.',
	},
	{
		name: 'Open',
		actions: ['Runs', 'Runs', 'Runs'],
		result: 'All three calls run without asking.',
	},
];
const approvals = [
	{
		app: 'Linear',
		action: 'issues.update',
		args: { id: 'BILL-27', input: { title: 'Duplicate payment' } },
	},
	{
		app: 'Stripe',
		action: 'refunds.create',
		args: { charge: 'ch_example', reason: 'duplicate' },
	},
];

function Approval({ index }: { index: number }) {
	const modal = useRef<HTMLDialogElement>(null);
	const [choice, decide] = useState('');
	const call = approvals[index - 1];
	return (
		<>
			<button
				type="button"
				className="ra-review"
				onClick={() => {
					decide('');
					modal.current?.showModal();
				}}
			>
				Review {index === 2 ? 'refund' : 'update'}
			</button>
			<dialog ref={modal} aria-labelledby="approval-title">
				<span className="as-sign">Example approval</span>
				<h3 id="approval-title">Approve this action?</h3>
				<dl>
					<dt>Plugin</dt>
					<dd>{call.app}</dd>
					<dt>Action</dt>
					<dd>{call.action}</dd>
					<dt>Arguments</dt>
					<dd>
						<code>{JSON.stringify(call.args, null, 2)}</code>
					</dd>
				</dl>
				<div aria-live="polite">
					{!choice ? (
						<p>This example won’t change your accounts.</p>
					) : (
						<p>
							{choice === 'approve'
								? 'Approved. Ask the agent to try again. This approval allows one retry.'
								: 'Denied. The agent cannot run this call.'}
						</p>
					)}
				</div>
				<form method="dialog">
					{!choice && (
						<>
							<button type="button" onClick={() => decide('approve')}>
								Approve
							</button>
							<button type="button" onClick={() => decide('deny')}>
								Deny
							</button>
						</>
					)}
					<button type="submit">Close</button>
				</form>
			</dialog>
		</>
	);
}

export function Gates() {
	const [mode, set] = useState(modes[1]);
	const asks = mode.actions.indexOf('Ask first');
	return (
		<section id="permissions">
			<div className="as-width">
				<div className="ra-head">
					<div>
						<h2>When should your agent ask?</h2>
						<p>Try the same request in each mode. New links start Open.</p>
					</div>
					<div className="ra-modes">
						<span className="as-sign">Example mode</span>
						<div className="ra-choices" role="group" aria-label="Example mode">
							{modes.map((item) => (
								<button
									type="button"
									key={item.name}
									aria-pressed={mode === item}
									onClick={() => set(item)}
								>
									{item.name}
								</button>
							))}
						</div>
					</div>
				</div>
				<div className="ra-crossing" data-lead="">
					<Checkpoint states={mode.actions} />
					<div className="ra-decision">
						<p role="status">{mode.result}</p>
						{asks >= 0 && <Approval index={asks} />}
					</div>
				</div>
			</div>
		</section>
	);
}

const agents = ['Claude Code', 'Codex'];
function Gantry() {
	return (
		<svg className="as-draft" viewBox="0 0 720 134" aria-hidden="true">
			<path
				d="M0 14H720M0 44H720M0 49H720M0 8H720M0 56H720M64 56V134M72 56V134M648 56V134M656 56V134"
				strokeWidth="2"
			/>
			<path
				d={
					repeat(24, (i) => 'M' + 30 * i + ' 14l15 30 15 -30') +
					repeat(
						7,
						(i) => 'M64 ' + (i * 10 + 65) + 'h8M648 ' + (i * 10 + 65) + 'h8',
					)
				}
				strokeWidth="1.6"
			/>
			<path d="M0 49H720V56H0Z" fill="currentColor" />
			<path
				d="M0 97H720M360 0V134M68 0V134M652 0V134"
				strokeDasharray="10 5 2 5"
				opacity=".6"
			/>
			<circle
				cx="360"
				cy="72"
				r="56"
				fill="var(--background)"
				strokeWidth="3"
			/>
			<path
				d={ring(360, 72, 50) + ring(360, 72, 48) + ticks(360, 72, 47, 60)}
				strokeWidth="1.5"
			/>
			<path d="M340 59L360 72L386 55" strokeWidth="5" />
			<circle cx="360" cy="72" r="5" fill="currentColor" />
		</svg>
	);
}
export function Board() {
	const [owner, setOwner] = useState(agents[0]);
	const [notice, show] = useState('');
	function claim(agent: string) {
		if (owner === agent) {
			show(agent + ' released the task. Either agent can claim it.');
			setOwner('');
		} else if (owner)
			show(agent + ' can’t claim this task while ' + owner + ' holds it.');
		else {
			setOwner(agent);
			show(agent + ' claimed the task for ten minutes.');
		}
	}
	return (
		<section id="board" className="ra-warm">
			<div className="as-width ra-split">
				<div>
					<span className="as-sign">Team board</span>
					<h2>
						Two agents.
						<br />
						One task.
					</h2>
					<p>
						Claude Code and Codex share a board. Only one can hold the task at a
						time.
					</p>
				</div>
				<div className="ra-gantry" data-lead="">
					<Gantry />
					<div className="ra-assignment">
						<div className="ra-legend">
							<span>Example task</span>
							<span>BILL-27</span>
						</div>
						<h3>Investigate the duplicate charge</h3>
						<div aria-live="polite" className="ra-holder">
							<span key={owner}>
								{owner ? 'Claimed by ' + owner : 'Ready to claim'}
							</span>
						</div>
						<div className="ra-claim">
							{agents.map((agent) => (
								<button type="button" key={agent} onClick={() => claim(agent)}>
									{agent === owner ? 'Release as ' : 'Claim as '}
									{agent}
								</button>
							))}
						</div>
					</div>
					<p role="status">
						{notice || 'A claim lasts ten minutes unless renewed.'}
					</p>
				</div>
			</div>
		</section>
	);
}
