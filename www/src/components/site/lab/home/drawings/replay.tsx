'use client';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { OnView } from '../on-view';

export function Sample({
	name,
	meaning,
	children,
	small,
	legacy = false,
}: {
	name: string;
	meaning: string;
	children: ReactNode;
	small: ReactNode;
	legacy?: boolean;
}) {
	const [pass, setPass] = useState(0);
	return (
		<article>
			<div className="ad-label">
				<h3>{name}</h3>
				<button
					type="button"
					aria-label={'Replay ' + name}
					onClick={() => setPass((p) => p + 1)}
				>
					Replay
				</button>
			</div>
			<OnView key={pass} className={'ad-proof' + (legacy ? ' as-sketch' : '')}>
				<div>{children}</div>
				<div>
					<p>{meaning}</p>
					<div>{small}</div>
				</div>
			</OnView>
		</article>
	);
}
