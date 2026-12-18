import { OnView } from '../on-view';
import type { Subject } from './subjects';
import { Print, stories } from './subjects';
import './print.css';

export function Illustration({
	subject,
	small = false,
}: {
	subject: Subject;
	small?: boolean;
}) {
	return (
		<OnView className={'ad-art' + (small ? ' ad-card' : '')}>
			<Print subject={subject} small={small} />
		</OnView>
	);
}
export function StoryArt({
	slug,
	small = true,
}: {
	slug: string;
	small?: boolean;
}) {
	return <Illustration subject={stories[slug] ?? 'catalogue'} small={small} />;
}
