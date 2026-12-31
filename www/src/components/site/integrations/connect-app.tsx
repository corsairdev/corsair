import type { ReactNode } from 'react';
import { hubMcpConnectUrl } from '@/lib/site-links';
import { TrackedLink } from '../tracked-link';
import type { App } from './data';
import type { signInLine } from './sign-in';

/** The way to connect this app in Hub. */
export function ConnectApp({
	app: { id, name },
	surface,
	signIn,
	children,
}: {
	app: Pick<App, 'id' | 'name'>;
	surface: 'integration_hero' | 'integration_bar';
	signIn: Pick<Awaited<ReturnType<typeof signInLine>>, 'method'>;
	children: ReactNode;
}) {
	return (
		<TrackedLink
			className="as-start"
			href={hubMcpConnectUrl(id)}
			aria-label={'Connect ' + name}
			cta={{ surface, plugin: id, connect_method: signIn.method ?? 'unknown' }}
		>
			{children}
		</TrackedLink>
	);
}
