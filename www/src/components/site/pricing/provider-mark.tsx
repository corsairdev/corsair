import { AppMark } from '../kit/app-mark';
import { DataIcon } from '../kit/data-icons';

// A provider's own mark, or the drawn one for a tool of ours.
export function ProviderMark({ name }: { name: string }) {
	return name.startsWith('Corsair ') ? (
		<DataIcon name={name} />
	) : (
		<AppMark id={name.toLowerCase().replace(/[^a-z0-9]/g, '')} />
	);
}
