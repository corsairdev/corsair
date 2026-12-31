'use client';

import { unstable_rethrow } from 'next/navigation';
import { useActionState, useRef, useState } from 'react';
import { analyticsDistinctId, track } from '@/lib/claim-analytics';
import { currentCampaign } from '@/lib/claim-campaign';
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

/** Start free, with a name for your address if you want one now. */
export function ClaimForm({ onSetup }: { onSetup: () => void }) {
	const [handle, setHandle] = useState('');
	const [message, action, pending] = useActionState(claim, '');
	const [edited, setEdited] = useState(false);
	const typed = useRef(false);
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
					aria-label="Pick a name for your address. You can leave this empty."
					placeholder="yourname.lug.dev"
					autoCapitalize="none"
					autoComplete="off"
					spellCheck={false}
					// A name of 32 letters, also when somebody types the whole address.
					maxLength={40}
					value={handle}
					readOnly={pending}
					onChange={(e) => {
						if (!typed.current) {
							typed.current = true;
							track('lug_handle_typed', {});
						}
						setHandle(e.target.value.toLowerCase().replace(/\s/g, '-'));
						setEdited(true);
					}}
				/>

				<Send busy={pending}>Start free</Send>
			</form>
			{pending ? (
				<p className="gw-caption">
					<Wait>
						{handle
							? `Checking ${handle.replace(/\.lug\.dev$/, '')}.lug.dev…`
							: 'Opening the sign-in…'}
					</Wait>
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
