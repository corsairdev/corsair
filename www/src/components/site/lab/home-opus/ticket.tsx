'use client';
import { useEffect, useState } from 'react';
import { Insignia } from '../home/marks';

// Taken from lib/use-cases.ts, with the schedules removed: each one works once, when pasted.
const jobs = [
	{
		name: 'Slack thread to Linear issue',
		apps: ['slack', 'linear'],
		prompt:
			'Using Corsair, read this Slack thread: <paste the link>. Create a Linear issue with a short title and the problem in two sentences. Then reply in the thread with the issue link.',
	},
	{
		name: 'Replies to unread email',
		apps: ['gmail'],
		prompt:
			'Using Corsair, go through my unread Gmail from the last two days. Where someone needs an answer, leave a short draft reply in the same thread. Don’t send anything.',
	},
	{
		name: 'Pull requests to Slack',
		apps: ['github', 'slack'],
		prompt:
			'Using Corsair, list the pull requests merged in acme/web this week and the ones waiting on review. Post them in #engineering in Slack, with links and authors.',
	},
	{
		name: 'Weekly update in Notion',
		apps: ['linear', 'notion'],
		prompt:
			'Using Corsair, write this week’s update from Linear: issues completed, started and blocked, grouped by project. Add it as a new page under “Weekly updates” in Notion.',
	},
];

export function CopyButton({
	text,
	label,
	className,
}: {
	text: string;
	label: string;
	className: string;
}) {
	const [state, setState] = useState('');
	useEffect(() => {
		if (!state) return;
		const id = setTimeout(() => setState(''), 2400);
		return () => clearTimeout(id);
	}, [state]);
	return (
		<button
			type="button"
			className={className}
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(text);
					setState('Copied');
				} catch {
					setState('Select the text to copy');
				}
			}}
		>
			<span aria-live="polite">{state || label}</span>
		</button>
	);
}

export function Ticket() {
	const [job, setJob] = useState(jobs[0]);
	return (
		<>
			<div className="ho-jobs" role="group" aria-label="Example requests">
				{jobs.map((j) => (
					<button
						key={j.name}
						type="button"
						aria-pressed={j === job}
						onClick={() => setJob(j)}
					>
						{j.name}
					</button>
				))}
			</div>
			<div className="ho-ticket">
				<div className="ho-stub" aria-hidden="true">
					{job.apps.map((app) => (
						<span key={app}>
							<Insignia app={app} />
						</span>
					))}
				</div>
				<div className="ho-request" aria-live="polite">
					<p>{job.prompt}</p>
					<CopyButton
						key={job.name}
						text={job.prompt}
						label="Copy request"
						className="ho-ink-button"
					/>
				</div>
			</div>
		</>
	);
}
