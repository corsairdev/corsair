'use client';

import { useEffect, useRef, useState } from 'react';

import { analyticsDistinctId } from '@/lib/claim-analytics';
import { currentCampaign } from '@/lib/claim-campaign';
import { claimUrl } from '@/lib/site/claim';
import { HANDLE_MAX_LENGTH, handleProblem, tidyTyped } from '@/lib/site/handle';
import { useSettled } from '@/lib/site/use-settled';

type Availability =
	| { status: 'idle' }
	| { status: 'checking' }
	| {
			status: 'ready';
			available: boolean;
			reason?: string;
			suggestion?: string;
	  }
	| { status: 'error' };

function useAvailability(handle: string): Availability {
	const local = handleProblem(handle);
	const settled = useSettled(local ? '' : handle, 400);
	// The answer is kept with the handle it was for, so idle and checking are derived, never set from the effect.
	const [result, setResult] = useState<{
		for: string;
		state: Availability;
	} | null>(null);

	useEffect(() => {
		if (!settled) return;
		let cancelled = false;
		fetch(`/api/lug-handle?handle=${encodeURIComponent(settled)}`)
			.then((r) => r.json())
			.then(
				(d: { available?: boolean; reason?: string; suggestion?: string }) => {
					if (cancelled) return;
					const state: Availability =
						typeof d.available !== 'boolean'
							? { status: 'error' }
							: {
									status: 'ready',
									available: d.available,
									reason: d.reason,
									suggestion: d.suggestion,
								};
					setResult({ for: settled, state });
				},
			)
			.catch(
				() =>
					!cancelled && setResult({ for: settled, state: { status: 'error' } }),
			);
		return () => {
			cancelled = true;
		};
	}, [settled]);

	if (!settled || local) return { status: 'idle' };
	if (settled !== handle || result?.for !== settled)
		return { status: 'checking' };
	return result.state;
}

const PROBLEM_TEXT: Record<string, string> = {
	format: 'Lowercase letters, numbers and dashes',
	reserved: 'That name is reserved',
	blocked: 'Try another name',
	taken: 'Taken',
	invalid: 'Lowercase letters, numbers and dashes',
};

function statusLine(
	handle: string,
	state: Availability,
): { text: string; tone: string } {
	const local = handle ? handleProblem(handle) : null;
	if (local)
		return { text: PROBLEM_TEXT[local] ?? 'Try another name', tone: 'bad' };
	if (state.status === 'checking') return { text: 'Checking…', tone: '' };
	if (state.status === 'ready' && state.available)
		return { text: `${handle}.lug.dev is yours to claim`, tone: 'good' };
	if (state.status === 'ready') {
		const why = PROBLEM_TEXT[state.reason ?? 'taken'] ?? 'Taken';
		return {
			text: `${why}${state.suggestion ? ` · try ${state.suggestion}` : ''}`,
			tone: 'bad',
		};
	}
	// The claim still goes through: Hub checks the name again after sign-in.
	if (handle && state.status === 'error')
		return {
			text: "Couldn't check this name. Hub will check it when you sign in.",
			tone: '',
		};
	return { text: 'Free to start. No card.', tone: '' };
}

/** The handle field and the page's one red button. Submitting hands off to the Hub's login with the handle filled in. */
export function ClaimForm({
	apps = [],
	skill,
	id = 'claim',
}: {
	apps?: readonly string[];
	skill?: string;
	/** the form's id; a second form on a page needs its own */
	id?: string;
} = {}) {
	const [handle, setHandle] = useState('');
	const state = useAvailability(handle);
	const blocked =
		!handle ||
		!!handleProblem(handle) ||
		(state.status === 'ready' && !state.available);
	const status = statusLine(handle, state);
	const field = useRef<HTMLInputElement>(null);

	return (
		<form
			id={id}
			className="claim"
			onSubmit={(e) => {
				e.preventDefault();
				// The button is always there; with no usable name yet it sends you to the field.
				if (blocked) {
					field.current?.focus();
					return;
				}
				window.location.href = claimUrl(
					{ handle, apps, clients: [], skill },
					analyticsDistinctId(),
					currentCampaign(),
				);
			}}
		>
			<div className="claim-row">
				<label className="claim-field">
					<span className="sr-only">Your handle</span>
					<input
						ref={field}
						value={handle}
						onChange={(e) =>
							setHandle(tidyTyped(e.target.value).slice(0, HANDLE_MAX_LENGTH))
						}
						placeholder="yourname"
						spellCheck={false}
						autoCapitalize="off"
						autoComplete="off"
					/>
					<span className="suffix">.lug.dev</span>
				</label>
				<button type="submit" className="btn primary claim-btn">
					Claim
				</button>
			</div>
			<p
				className="claim-status"
				data-tone={status.tone || undefined}
				aria-live="polite"
			>
				{status.text}
			</p>
		</form>
	);
}
