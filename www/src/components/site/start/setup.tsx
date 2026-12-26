'use client';

import { useEffect, useRef } from 'react';
import { ConnectDrawing } from '@/components/site/drawing/page-drawings';
import { Send, Wait } from '@/components/site/kit/wait';
import { claimClientById } from '@/lib/claim-clients';
import { linkProblem } from '@/lib/claim-handle';
import { Agents } from './agents';
import { Handle, SignIn } from './handle';
import { heads } from './heads';
import { Message, OmittedApps, TryAgain } from './message';
import { Picker } from './picker';
import { Progress } from './progress';
import { Next, Summary } from './summary';
import type { StartProps } from './use-setup';
import { useSetup } from './use-setup';
import './setup.css';

export function Setup(props: StartProps) {
	// Do not mount the draft writer until saved app IDs can be validated.
	if (!props.apps.length)
		return (
			<Message title="We couldn’t load the apps.">
				<p>Your saved choices haven’t changed. Try again to continue setup.</p>
				<TryAgain />
			</Message>
		);
	return <GuidedSetup {...props} />;
}

function GuidedSetup(props: StartProps) {
	const flow = useSetup(props);
	const {
		api: { p, send, ready, claimReady, href, discovery },
		leaving,
		handOff,
	} = flow;
	const [title, lead] = heads[p.step];
	const heading = useRef<HTMLHeadingElement>(null);
	const previous = useRef(p.step);
	useEffect(() => {
		if (!ready || previous.current === p.step) return;
		previous.current = p.step;
		heading.current?.focus({ preventScroll: true });
		window.scrollTo({ top: 0, behavior: 'instant' });
	}, [ready, p.step]);
	if (discovery && !discovery.accepted.length)
		return (
			<Message title="None of those apps are available.">
				<p>
					Your saved choices haven’t changed. Open setup to review your choices
					or pick other apps.
				</p>
				<OmittedApps ids={discovery.omitted} />
				<a className="as-start" href="/start">
					Open setup
				</a>
			</Message>
		);
	if (discovery)
		return (
			<Message title="Replace your saved setup?" asks>
				<p>
					Using{' '}
					{new Intl.ListFormat('en-US').format(
						discovery.accepted.map((id) => flow.catalog.byId(id)?.name ?? id),
					)}{' '}
					will replace your saved app list
					{discovery.skill && ' and remove the starter skill from this draft'}.
					Your connected accounts won’t change.
				</p>
				<OmittedApps ids={discovery.omitted} />
				<div className="setup-choice">
					<a href="/start" className="as-start">
						Resume saved setup
					</a>
					<button
						type="button"
						onClick={flow.api.confirmDiscovery}
						className="as-link"
					>
						{discovery.skill
							? 'Replace apps and remove skill'
							: 'Replace saved apps'}
					</button>
				</div>
			</Message>
		);
	if (flow.api.skillBlocked)
		return (
			<Message title="We couldn’t load your skill.">
				<p>
					Your setup link and saved choices are unchanged. Try again to continue
					with your skill.
				</p>
				<TryAgain />
			</Message>
		);
	const review = p.step === 'review';
	const disabled =
		!p.apps.length || (review && (!href || !!linkProblem(p.link) || leaving));
	return (
		<form
			className="setup-flow as-width"
			data-step={p.step}
			noValidate
			aria-busy={!ready}
			onSubmit={(e) => {
				e.preventDefault();
				if (!ready) return;
				if (review) {
					if (!disabled) handOff();
				} else if (p.step === 'claim' ? claimReady : !disabled)
					send({ type: 'next' });
			}}
		>
			<Progress step={p.step} back={(step) => send({ type: 'goto', step })} />
			{/* The server sends the first step whole. It opens when the saved
			    choices are read, so nothing you type is lost and nothing moves. */}
			<div className="setup-main" inert={!ready}>
				<h1 ref={heading} tabIndex={-1}>
					{title}
				</h1>
				<p>{lead}</p>
				<OmittedApps ids={flow.api.omittedApps} />
				{p.step === 'claim' ? (
					<Handle flow={flow} skills={props.skills} />
				) : review ? (
					<Agents flow={flow} />
				) : (
					<Picker flow={flow} skills={props.skills} appNames={props.appNames} />
				)}
			</div>
			{p.step === 'claim' ? (
				<div className="setup-art">
					<ConnectDrawing />
				</div>
			) : (
				<div className="setup-side">
					<Summary key={p.step} flow={flow} />
					<div className="setup-actions">
						<button
							type="button"
							className="setup-edit"
							onClick={() => send({ type: 'back' })}
						>
							Back
						</button>
						{!review && (
							<button
								type="button"
								className="setup-count"
								aria-controls="setup-summary"
								onClick={() =>
									document
										.getElementById('setup-summary')
										?.scrollIntoView({ block: 'center' })
								}
							>
								{p.apps.length} {p.apps.length === 1 ? 'app' : 'apps'}
							</button>
						)}
						<Send busy={leaving} disabled={disabled}>
							{review ? 'Sign in to continue' : 'Choose agents'}
						</Send>
					</div>
					{leaving ? (
						<p className="setup-login">
							<Wait>Opening sign-in…</Wait>
						</p>
					) : (
						<SignIn href={flow.signIn} />
					)}
					{review && <Next agent={claimClientById(p.clients[0]).name} />}
				</div>
			)}
		</form>
	);
}
