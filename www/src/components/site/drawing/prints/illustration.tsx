import { OnView } from '../../kit/on-view';
import type { Subject } from './subjects';
import { Print, storySubject } from './subjects';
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
	return <Illustration subject={storySubject(slug)} small={small} />;
}
