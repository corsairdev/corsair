'use client';

import { Choices } from '../kit/choices';
import { number } from '../kit/numbers';
import { useAmount, useChoice } from './budget';
import type { costExamples } from './examples';
import { plans } from './plans';
import { ProviderMark } from './provider-mark';
import './buys.css';

// How often the credits pay for a job. The amount is the slider's, and a plan
// here moves the slider to what that plan includes.
export function Buys({
	jobs,
	stamp,
}: {
	jobs: ReturnType<typeof costExamples>;
	stamp: string;
}) {
	const { credits } = useAmount();
	const { spend } = useChoice();
	const offers = plans.filter((plan) => plan.credits);
	return (
		<div className="bl-buys">
			<div>
				<p>
					<strong>{number(credits)}</strong> credits a month
				</p>
				<Choices
					label="Credits a month"
					options={offers}
					chosen={offers.findIndex((plan) => plan.credits === credits)}
					pick={(i) => spend(i + 1)}
				/>
			</div>
			<ul>
				{jobs.map((job) => (
					<li key={job.name + job.title}>
						<h3>
							<ProviderMark name={job.name} />
							{job.title}
						</h3>
						<p>
							<strong>{number(Math.floor(credits / job.total))}</strong> times
						</p>
						<small>
							{number(job.total)} credits each<span> · {job.name}</span>
						</small>
					</li>
				))}
			</ul>
			<p className="bl-fine">1,000 credits pay for $1 of calls. {stamp}.</p>
		</div>
	);
}
