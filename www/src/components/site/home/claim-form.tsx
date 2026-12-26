'use client';

import { unstable_rethrow } from 'next/navigation';
import { useActionState, useState } from 'react';
import { analyticsDistinctId } from '@/lib/claim-analytics';
import { currentCampaign } from '@/lib/claim-campaign';
import { HANDLE_MAX_LENGTH, tidyTyped } from '@/lib/claim-handle';
import { Send, Wait } from '../kit/wait';
import { claimHandle } from './claim';

async function claim(previous: string, form: FormData) {
	for (const [key, value] of Object.entries(currentCampaign()))
		form.set(key, value);
	form.set('ph_did', analyticsDistinctId() ?? '');
	try {
		return await claimHandle(previous, form);
	} catch (error) {
		// The way to the sign-in is a redirect, and that arrives as an error too.
		unstable_rethrow(error);
		return 'We couldn’t check that name. Look at your connection and try again.';
	}
}

/** Pick a name for your address. The next page is the sign-in. */
export function ClaimForm({ onSetup }: { onSetup: () => void }) {
	const [handle, setHandle] = useState('');
	const [message, action, pending] = useActionState(claim, '');
	const [edited, setEdited] = useState(false);
	const notice = edited ? '' : message;
	return (
		<>
			<form
				className="gw-line gw-claim"
				action={action}
				onSubmit={() => setEdited(false)}
			>
				<input
					name="handle"
					aria-label="Pick your handle"
					placeholder="Pick your handle"
					autoCapitalize="none"
					autoComplete="off"
					spellCheck={false}
					required
					maxLength={HANDLE_MAX_LENGTH}
					value={handle}
					readOnly={pending}
					onChange={(e) => {
						setHandle(tidyTyped(e.target.value));
						setEdited(true);
					}}
				/>

				<Send busy={pending}>Claim</Send>
			</form>
			{pending ? (
				<p className="gw-caption">
					<Wait>Checking {handle}.lug.dev…</Wait>
				</p>
			) : notice ? (
				<div className="gw-caption" role="status">
					{notice}
				</div>
			) : (
				<p className="gw-caption">
					You get one MCP URL to paste into every agent.
					<br />
					Already have one?{' '}
					<button type="button" className="gw-text" onClick={onSetup}>
						Set up your agent
					</button>
				</p>
			)}
		</>
	);
}
