'use client';
import { useState } from 'react';
import { AppMark } from './app-mark';
import { OnView } from './on-view';

const steps = [
	['stripe', 'Found two matching charges', 'charges.list', '10:02:01'],
	['linear', 'Flagged the duplicate', 'issues.update', '10:02:02'],
	['stripe', 'Refund extra payment', 'refunds.create', '10:02:03'],
];
export function RunLog() {
	const [approved, setApproved] = useState(false);
	return (
		<OnView className="as-run">
			<div className="as-log">
				<span>Example run</span>
				<span>Cautious mode</span>
			</div>
			<ol>
				{steps.map(([app, action, op, time], index) => {
					const refund = index === steps.length - 1;
					return (
						<li key={op}>
							<AppMark id={app} />
							<span>
								{refund && approved ? 'Refunded the extra payment' : action}
							</span>
							<code>
								{app}.{op}
							</code>
							<time>{time}</time>
							<span data-held={refund && !approved}>
								{refund && !approved ? 'Held' : 'Done'}
							</span>
						</li>
					);
				})}
			</ol>
			<div className="as-log">
				<span aria-live="polite">
					{approved
						? 'Refund approved. Run complete.'
						: 'Refund needs approval'}
				</span>
				<button
					type="button"
					className={approved ? 'as-replay' : 'as-start'}
					onClick={() => setApproved(!approved)}
				>
					{approved ? 'Replay' : 'Approve refund'}
				</button>
			</div>
		</OnView>
	);
}
