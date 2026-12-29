import { Icon } from '../shell/opening';

/** The app's mark and name, for the bar that follows you down its page. */
export const AppName = ({ id, name }: { id: string; name: string }) => (
	<>
		<Icon id={id} />
		<span>{name}</span>
	</>
);
