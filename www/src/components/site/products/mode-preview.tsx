'use client';

import { useState } from 'react';
import { Checkpoint } from '../drawing/checkpoint';
import { modes } from './access-modes';
import '../drawing/prints/print.css';
import './mode-preview.css';
import { Choices } from '../kit/choices';
import { OnView } from '../kit/on-view';

// Pick a rule and the three gates open, wait or stay shut.
export function ModePreview() {
	const [mode, setMode] = useState(2);
	const { note, actions } = modes[mode];
	return (
		<div className="mp" id="modes">
			<OnView className="ad-access">
				<Checkpoint states={actions} />
			</OnView>
			<Choices label="Rule" options={modes} chosen={mode} pick={setMode} />
			<p aria-live="polite">{note}</p>
		</div>
	);
}
