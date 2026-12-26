import { useRef } from 'react';
import { Wait } from '@/components/site/kit/wait';
import { track } from '@/lib/claim-analytics';
import { HANDLE_MAX_LENGTH } from '@/lib/claim-handle';
import { handleStatus } from './handle-status';
import type { Flow, StartProps } from './use-setup';

// For people who already have a link. It keeps the agent and the skill they picked.
export function SignIn({ href }: { href?: string }) {
	return (
		<p className="setup-login">
			Already have a handle?{' '}
			<a
				className="setup-edit"
				href={href}
				onClick={() => track('lug_handoff', { kind: 'sign_in' })}
			>
				Sign in
			</a>
		</p>
	);
}

/** Step 1: a name for the address. */
export function Handle({
	flow,
	skills,
}: {
	flow: Flow;
	skills: StartProps['skills'];
}) {
	const { api, signIn } = flow;
	const { p, send, problem, suggestion, claimReady } = api;
	const { text, tone } = handleStatus(api, skills);
	const field = useRef<HTMLInputElement>(null);
	return (
		<>
			<label className="setup-label" htmlFor="handle">
				Your handle
			</label>
			<div className="setup-field" data-tone={tone}>
				<input
					ref={field}
					className="ph-no-capture"
					id="handle"
					value={p.handle}
					placeholder="yourname"
					maxLength={HANDLE_MAX_LENGTH}
					autoCapitalize="none"
					autoComplete="off"
					spellCheck={false}
					autoCorrect="off"
					aria-invalid={tone === 'bad'}
					aria-describedby="availability"
					onChange={(e) => send({ type: 'typeHandle', raw: e.target.value })}
				/>
				<span>.lug.dev</span>
			</div>
			<p
				id="availability"
				className="setup-hint ph-no-capture"
				data-tone={tone}
				aria-live="polite"
			>
				{problem === 'checking' ? <Wait live={false}>{text}</Wait> : text}{' '}
				{suggestion && (
					<button
						type="button"
						className="setup-edit"
						onClick={() => {
							send({ type: 'typeHandle', raw: suggestion });
							field.current?.focus();
						}}
					>
						Use {suggestion}
					</button>
				)}
			</p>
			<button className="as-start" type="submit" disabled={!claimReady}>
				Choose apps
			</button>
			<SignIn href={signIn} />
		</>
	);
}
