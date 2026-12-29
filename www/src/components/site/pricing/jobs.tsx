'use client';

import { useState } from 'react';
import { Choices } from '../kit/choices';
import { Answer } from '../kit/kit';
import './jobs.css';

export type Receipt = {
	name: string;
	calls: { app: string; call: string; did: string }[];
	total: string;
};
// Pick a job and see every call it makes, with the price of each.
export function Jobs({ jobs, stamp }: { jobs: Receipt[]; stamp: string }) {
	const [chosen, choose] = useState(0);
	return (
		<div className="bl-job">
			<div>
				<h3>What does a whole job cost?</h3>
				<p>
					A job can mix paid calls with calls to your own apps. Only the paid
					calls use your balance.
				</p>
				<Choices label="Job" options={jobs} chosen={chosen} pick={choose} />
			</div>
			<div aria-live="polite">
				{jobs.map(({ name, calls, total }, i) => (
					<div key={name} hidden={i !== chosen}>
						<Answer
							title={name}
							kind="Example job"
							calls={calls}
							rows={[['Taken from your balance', total]]}
						/>
					</div>
				))}
				<p className="bl-stamp">{stamp}.</p>
			</div>
		</div>
	);
}
