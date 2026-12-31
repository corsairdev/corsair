import type { ReactNode } from 'react';
import { AppMark } from '../kit/app-mark';

export const Icon = ({ id }: { id: string }) => (
	<AppMark id={id} className="ae-icon" />
);

export type Opened = {
	title: string;
	lead: string;
	art?: ReactNode;
	icon?: string;
	// The words people search for, small, above the title. Part of the H1.
	kicker?: string;
	facts?: ReactNode;
	actions?: ReactNode;
	compact?: boolean;
};

/** The top of a page: its title, what it is about and what to do first. */
export function Opening({
	title,
	lead,
	art,
	icon,
	kicker,
	facts,
	actions,
	compact = false,
}: Opened) {
	return (
		<div className="as-width">
			<section
				className={
					'ae-intro' + (art ? ' ae-art' : '') + (compact ? ' ae-compact' : '')
				}
			>
				<div>
					{icon && !kicker && <Icon id={icon} />}
					{kicker ? (
						<h1>
							<span className="ae-kicker">
								{icon && <Icon id={icon} />}
								{kicker}
							</span>{' '}
							<span className="ae-title">{title}</span>
						</h1>
					) : (
						<h1>{title}</h1>
					)}
					<p>{lead}</p>
					{actions && <div className="as-actions">{actions}</div>}
					{facts}
				</div>
				{art}
			</section>
		</div>
	);
}
