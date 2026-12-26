import type { ReactNode } from 'react';
import { MAX_APPS } from '@/lib/claim-passage';

/** One message in place of the steps: what went wrong, or what to choose first. */
export function Message({
	title,
	asks = false,
	children,
}: {
	title: string;
	// It asks something, so it is not an alert.
	asks?: boolean;
	children: ReactNode;
}) {
	return (
		<div className="setup-flow as-width">
			<div className="setup-main" role={asks ? undefined : 'alert'}>
				<h1>{title}</h1>
				{children}
			</div>
		</div>
	);
}

export const TryAgain = () => (
	<button
		type="button"
		className="as-start"
		onClick={() => window.location.reload()}
	>
		Try again
	</button>
);

/** The apps of a link that we could not add. */
export function OmittedApps({ ids }: { ids: string[] }) {
	if (!ids.length) return null;
	const names = ids
		.slice(0, MAX_APPS)
		.map((id) => (/^[a-z0-9_-]{1,64}$/.test(id) ? id : 'an invalid app'))
		.join(', ');
	return (
		<p role="status" className="setup-omitted">
			We couldn’t add {names}
			{ids.length > MAX_APPS && ' and ' + (ids.length - MAX_APPS) + ' more'}.
			Choose up to {MAX_APPS} available apps before signing in.
		</p>
	);
}
