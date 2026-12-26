import { X } from '@phosphor-icons/react';
import { useState } from 'react';
import { Steps } from '@/components/site/kit/kit';
import { linkProblem } from '@/lib/claim-handle';
import { AppIcon } from './app-icon';
import type { Flow } from './use-setup';

/** What you have chosen so far. */
export function Summary({ flow }: { flow: Flow }) {
	const {
		api: { p, send },
		catalog,
	} = flow;
	const review = p.step === 'review';
	const invalid = !!linkProblem(p.link);
	const [editing, setEditing] = useState(invalid);
	return (
		<aside className="setup-summary" aria-label="Your setup" id="setup-summary">
			<div className="setup-line">
				<strong>Your MCP URL</strong>
				<button
					type="button"
					className="setup-edit"
					onClick={() => send({ type: 'goto', step: 'claim' })}
				>
					Edit handle
				</button>
			</div>
			<code className="ph-no-capture">
				https://{p.handle}.lug.dev/<b>{p.link}</b>
			</code>
			{review && (
				<details
					open={editing}
					onToggle={(e) => setEditing(e.currentTarget.open)}
				>
					<summary>{invalid ? 'Fix the URL path' : 'Rename the path'}</summary>
					<div className="setup-field">
						<span>/</span>
						<input
							className="ph-no-capture"
							aria-label="Path"
							aria-invalid={invalid}
							aria-describedby="path-help"
							value={p.link}
							maxLength={32}
							placeholder="work"
							autoComplete="off"
							autoCapitalize="none"
							spellCheck={false}
							onKeyDown={(e) => {
								if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
									e.preventDefault();
									if (!invalid) {
										setEditing(false);
										e.currentTarget
											.closest('details')
											?.querySelector('summary')
											?.focus();
									}
								}
							}}
							onChange={(e) => send({ type: 'typeLink', raw: e.target.value })}
						/>
					</div>
					<p
						className="setup-hint"
						id="path-help"
						data-tone={invalid ? 'bad' : 'note'}
					>
						{invalid
							? 'Use lowercase letters and numbers, with single hyphens between words.'
							: 'Choose a name like work or personal.'}
					</p>
				</details>
			)}
			<div className="setup-line">
				<strong>Selected apps</strong>
				{review && (
					<button
						className="setup-edit"
						type="button"
						onClick={() => send({ type: 'goto', step: 'pick' })}
					>
						Edit apps
					</button>
				)}
			</div>
			{p.apps.length === 0 ? (
				<p>Choose at least one app to continue.</p>
			) : (
				<>
					<ul>
						{p.apps.map((id) => {
							const name = catalog.byId(id)?.name ?? id;
							return (
								<li key={id}>
									<AppIcon id={id} name={name} size={18} />
									{name}
									{!review && (
										<button
											type="button"
											aria-label={'Remove ' + name}
											onClick={() => send({ type: 'toggleApp', id })}
										>
											<X size={14} aria-hidden />
										</button>
									)}
								</li>
							);
						})}
					</ul>
					<p className="setup-hint">
						{catalog.actionsOf(p.apps).toLocaleString('en-US')} actions across{' '}
						{p.apps.length === 1 ? 'one app' : p.apps.length + ' apps'}
					</p>
				</>
			)}
		</aside>
	);
}

// What waits after the sign-in.
export function Next({ agent }: { agent: string }) {
	return (
		<div className="setup-next">
			<strong>After you sign in</strong>
			<Steps
				steps={[
					{
						title: 'Connect your accounts',
						body: 'Corsair asks for each app you chose.',
					},
					{
						title: 'Pick a rule',
						body: 'New links start on Open, which almost never asks. Choose Read for your first test.',
					},
					{
						title: 'Try it in ' + agent,
						body: 'Ask which accounts it can reach. Then ask for one record you know.',
					},
				]}
			/>
		</div>
	);
}
