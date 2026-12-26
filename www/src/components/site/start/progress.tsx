import { Check } from '@phosphor-icons/react/ssr';
import type { Step } from '@/lib/claim-passage';
import { STEPS } from '@/lib/claim-passage';

const names: Record<Step, string> = {
	claim: 'Handle',
	pick: 'Apps',
	review: 'Agents',
};

/** The three steps. You can go back to one that you have done. */
export function Progress({
	step,
	back,
}: {
	step: Step;
	back?: (step: Step) => void;
}) {
	const current = STEPS.indexOf(step);
	return (
		<ol aria-label="Setup progress">
			{STEPS.map((one, i) => {
				const done = i < current;
				const content = (
					<>
						<span>
							{done ? <Check aria-hidden size={15} weight="bold" /> : i + 1}
						</span>
						{names[one]}
					</>
				);
				return (
					<li key={one} aria-current={one === step ? 'step' : undefined}>
						{done ? (
							<button type="button" onClick={() => back?.(one)}>
								{content}
							</button>
						) : (
							content
						)}
					</li>
				);
			})}
		</ol>
	);
}
