'use client';

import { useState } from 'react';
import { DOCS_URL } from '@/lib/site-links';
import { Code } from '../../kit/code';
import { Tile } from '../../kit/tile';
import { parts } from './samples';
import './sdk.css';

export function Parts() {
	const [open, setOpen] = useState(0);
	return (
		<div className="sk-parts">
			<div role="group" aria-label="What Corsair does for you">
				{parts.map(({ title, icon }, i) => (
					<button
						key={title}
						type="button"
						aria-pressed={open === i}
						onClick={() => setOpen(i)}
					>
						<Tile icon={icon} />
						{title}
					</button>
				))}
			</div>
			{parts.map(({ title, without, body, file, code, note, link }, i) => (
				<div key={title} className="sk-part" hidden={open !== i}>
					<h3 className="sr-only">{title}</h3>
					<dl>
						<div>
							<dt>On your own</dt>
							<dd>{without}</dd>
						</div>
						<div>
							<dt>With Corsair</dt>
							<dd>{body}</dd>
						</div>
					</dl>
					<Code file={file} code={code} />
					<p className="sk-note">
						{note}{' '}
						<a className="as-link" href={DOCS_URL + link[1]}>
							{link[0]} in the docs
						</a>
					</p>
				</div>
			))}
		</div>
	);
}
