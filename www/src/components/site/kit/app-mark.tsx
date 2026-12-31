import type { CSSProperties } from 'react';
import { DataIcon } from './data-icons';

// Corsair's own tools are drawn. Every other app has its own mark.
const own: Record<string, string> = {
	corsairpeople: 'Corsair People',
	corsairphone: 'Corsair Phone',
	corsairsocial: 'Corsair Social',
	corsairx: 'Corsair X',
};

// An app's logo for a light and for a dark ground. The styles choose.
export const markStyle = (id: string) =>
	({
		'--day': `url(/marks/${id})`,
		'--night': `url(/marks/${id}?theme=dark)`,
	}) as CSSProperties;

export function AppMark({
	id,
	className = 'as-mark',
}: {
	id: string;
	className?: string;
}) {
	if (own[id])
		return (
			<i aria-hidden="true" className={className} data-app={id}>
				<DataIcon name={own[id]} />
			</i>
		);
	return (
		<i
			aria-hidden="true"
			className={className}
			data-app={id}
			style={markStyle(id)}
		/>
	);
}
