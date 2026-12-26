'use client';

import { ConnectDrawing } from '@/components/site/drawing/page-drawings';
import { Wait } from '@/components/site/kit/wait';
import { SignIn } from './handle';
import { heads } from './heads';
import { Progress } from './progress';
import './setup.css';

/** The first step while its apps are on their way, at the size it will have. */
export function Waiting() {
	const [title, lead] = heads.claim;
	return (
		<div className="setup-flow as-width" data-step="claim" aria-busy="true">
			<Progress step="claim" />
			<div className="setup-main">
				<h1>{title}</h1>
				<p>{lead}</p>
				<span className="setup-label">Your handle</span>
				<div className="setup-field" />
				<p className="setup-hint" id="availability">
					<Wait>Getting the list of apps…</Wait>
				</p>
				<button type="button" className="as-start" disabled>
					Choose apps
				</button>
				<SignIn />
			</div>
			<div className="setup-art">
				<ConnectDrawing />
			</div>
		</div>
	);
}
