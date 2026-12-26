import { markStyle } from '../kit/app-mark';
import { count as countOf } from '../kit/numbers';
import { firstTasks } from './first-tasks';

export type Row = {
	id: string;
	name: string;
	count: number;
	category: string;
	webhooks: number;
	summary: string;
	exampleTitle?: string;
	sdkOnly: boolean;
};
// A first thing to do with the app, when we have one.
export function task({ id, exampleTitle }: Row) {
	if (exampleTitle) return exampleTitle;
	return id === 'slack' ? 'Catch up on a channel.' : firstTasks[id];
}
export const size = ({ sdkOnly, count, webhooks }: Row) =>
	(sdkOnly ? 'SDK only · ' : '') +
	countOf(count, 'operation') +
	(webhooks > 0 ? ' · ' + countOf(webhooks, 'webhook') : '');

// One app in the directory. The whole card is the link.
export function AppCard({
	id,
	name,
	line,
	note,
}: {
	id: string;
	name: string;
	line: string;
	note: string;
}) {
	return (
		<a href={'/integrations/' + id}>
			<i className="ae-icon" data-app={id} style={markStyle(id)} />
			<strong>{name}</strong>
			<span>{line}</span>
			<small>{note}</small>
		</a>
	);
}
