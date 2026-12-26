'use client';

import { CheckCircle } from '@phosphor-icons/react';
import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { Send, Wait } from '@/components/site/kit/wait';

import {
	PARTNER_AUTH,
	PARTNER_COMPANY_ACCOUNT,
	PARTNER_INBOX,
	PARTNER_SURFACES,
	PARTNER_TEST_ACCOUNT,
	PARTNER_TRACKS,
} from '@/lib/site/partners';

type State =
	| { status: 'idle' }
	| { status: 'sending' }
	| { status: 'sent'; track: string }
	| { status: 'error'; message: string; fields?: Record<string, string> };

function Choices({
	legend,
	name,
	options,
	type = 'checkbox',
}: {
	legend: string;
	name: string;
	options: readonly { value: string; label: string }[];
	type?: 'checkbox' | 'radio';
}) {
	return (
		<fieldset className="flex flex-col gap-2.5">
			<legend className="mb-1.5 text-sm font-medium text-foreground">
				{legend}
			</legend>
			<div className="grid gap-2 sm:grid-cols-3">
				{options.map((o) => (
					<label
						key={o.value}
						className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-foreground/15 px-3 py-2.5 text-sm text-foreground has-[:checked]:border-foreground/60"
					>
						<input
							type={type}
							name={name}
							value={o.value}
							className="size-4 shrink-0 accent-[var(--primary)]"
						/>
						{o.label}
					</label>
				))}
			</div>
		</fieldset>
	);
}

const input =
	'w-full rounded-lg border border-foreground/15 bg-background px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-foreground/35 outline-none transition-colors focus:border-foreground/50 aria-[invalid=true]:border-primary';

function Field({
	label,
	required,
	error,
	htmlFor,
	children,
}: {
	label: string;
	required?: boolean;
	error?: string;
	htmlFor: string;
	children: ReactNode;
}) {
	return (
		<div className="flex flex-col gap-1.5">
			<label htmlFor={htmlFor} className="text-sm font-medium text-foreground">
				{label}
				{required ? (
					<span aria-hidden className="text-primary">
						{' '}
						*
					</span>
				) : null}
			</label>
			{children}
			{error ? (
				<p id={`${htmlFor}-error`} className="text-[13px] text-primary">
					{error}
				</p>
			) : null}
		</div>
	);
}

/** The application at the foot of /partners. Sends to /api/partners, which emails the team. */
export function PartnerForm({ defaultTrack }: { defaultTrack?: string }) {
	const [state, setState] = useState<State>({ status: 'idle' });
	const [track, setTrack] = useState<string>(
		defaultTrack ?? PARTNER_TRACKS[0].value,
	);
	const [noKey, setNoKey] = useState(defaultTrack === 'managed');
	// A new choice on the page changes the partnership and keeps the answers.
	const [given, setGiven] = useState(defaultTrack);
	if (defaultTrack && defaultTrack !== given) {
		setGiven(defaultTrack);
		setTrack(defaultTrack);
		if (defaultTrack === 'managed') setNoKey(true);
	}
	const showPricing = noKey || track === 'managed';
	const fields = state.status === 'error' ? (state.fields ?? {}) : {};
	const errorProps = (name: string) =>
		fields[name]
			? { 'aria-invalid': true, 'aria-describedby': `p-${name}-error` }
			: {};

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const formEl = event.currentTarget;
		const form = new FormData(formEl);
		const text = (name: string) => String(form.get(name) ?? '');
		const choice = (name: string) => text(name) || undefined;
		setState({ status: 'sending' });
		try {
			const res = await fetch('/api/partners', {
				method: 'POST',
				signal: AbortSignal.timeout(30_000),
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					name: text('name'),
					email: text('email'),
					company: text('company'),
					role: text('role'),
					website: text('website'),
					track: text('track'),
					docs: text('docs'),
					surfaces: form.getAll('surfaces').map(String),
					auth: form.getAll('auth').map(String),
					testAccount: choice('testAccount'),
					noKey: showPricing,
					pricingPage: showPricing ? text('pricingPage') : '',
					billing: showPricing ? text('billing') : '',
					partnerPricing: showPricing ? text('partnerPricing') : '',
					companyAccount: showPricing ? choice('companyAccount') : undefined,
					message: text('message'),
					nickname: text('nickname'),
				}),
			});
			if (res.ok) {
				setState({ status: 'sent', track: text('track') });
				return;
			}
			const data = (await res.json().catch(() => null)) as {
				error?: string;
				fields?: Record<string, string>;
			} | null;
			if (data?.error === 'invalid') {
				setState({
					status: 'error',
					message: 'Check the fields marked in red.',
					fields: data.fields,
				});
				// After the render that marks them, take the person to the first one.
				requestAnimationFrame(() =>
					formEl.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
				);
			} else if (data?.error === 'rate_limited') {
				setState({
					status: 'error',
					message: `That's a lot of sends. Try again in a few minutes, or email ${PARTNER_INBOX}.`,
				});
			} else {
				throw new Error('send failed');
			}
		} catch {
			setState({
				status: 'error',
				message: `We couldn't confirm that your application arrived. Try again, or email ${PARTNER_INBOX}.`,
			});
		}
	}

	// Another partnership chosen since then is a new application.
	if (state.status === 'sent' && state.track === track) {
		return (
			<div
				role="status"
				ref={(el) =>
					el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
				}
				className="flex flex-col items-start gap-3 rounded-xl border border-foreground/10 bg-card p-6 sm:p-8"
			>
				<CheckCircle
					size={28}
					weight="fill"
					className="text-primary"
					aria-hidden
				/>
				<p className="text-lg font-medium text-foreground">
					Thanks, we have your application.
				</p>
				<p className="text-muted-foreground">
					A person on the team reads every one and replies from {PARTNER_INBOX}.
				</p>
			</div>
		);
	}

	return (
		<form
			onSubmit={onSubmit}
			noValidate
			className="flex flex-col gap-6 rounded-xl border border-foreground/10 bg-card p-5 sm:p-8"
		>
			<div className="grid gap-5 sm:grid-cols-2">
				<Field label="Full name" required htmlFor="p-name" error={fields.name}>
					<input
						id="p-name"
						name="name"
						required
						autoComplete="name"
						maxLength={120}
						className={input}
						{...errorProps('name')}
					/>
				</Field>
				<Field
					label="Work email"
					required
					htmlFor="p-email"
					error={fields.email}
				>
					<input
						id="p-email"
						name="email"
						type="email"
						required
						autoComplete="email"
						maxLength={200}
						placeholder="you@company.com"
						className={input}
						{...errorProps('email')}
					/>
				</Field>
				<Field
					label="Company"
					required
					htmlFor="p-company"
					error={fields.company}
				>
					<input
						id="p-company"
						name="company"
						required
						autoComplete="organization"
						maxLength={120}
						className={input}
						{...errorProps('company')}
					/>
				</Field>
				<Field label="Your role" htmlFor="p-role">
					<input
						id="p-role"
						name="role"
						autoComplete="organization-title"
						maxLength={120}
						placeholder="Founder, Head of Partnerships…"
						className={input}
					/>
				</Field>
				<Field label="Website" htmlFor="p-website" error={fields.website}>
					<input
						id="p-website"
						name="website"
						inputMode="url"
						autoComplete="url"
						maxLength={300}
						placeholder="company.com"
						className={input}
						{...errorProps('website')}
					/>
				</Field>
				<Field label="Partnership" required htmlFor="p-track">
					<select
						id="p-track"
						name="track"
						value={track}
						onChange={(e) => {
							setTrack(e.target.value);
							if (e.target.value === 'managed') setNoKey(true);
						}}
						className={input}
					>
						{PARTNER_TRACKS.map((t) => (
							<option key={t.value} value={t.value}>
								{t.label}
							</option>
						))}
					</select>
				</Field>
			</div>

			<div className="border-t border-foreground/10 pt-6">
				<p className="eyebrow mb-2">Your API</p>
				<p className="mb-5 max-w-[560px] text-sm text-muted-foreground">
					Skip what doesn&apos;t apply. Never paste an API key or client secret
					here; we&apos;ll ask for a test account when we need one.
				</p>
				<div className="grid gap-5">
					<Field
						label="Developer documentation"
						htmlFor="p-docs"
						error={fields.docs}
					>
						<input
							id="p-docs"
							name="docs"
							inputMode="url"
							maxLength={300}
							placeholder="developers.company.com"
							className={input}
							{...errorProps('docs')}
						/>
					</Field>
					<Choices
						legend="What your product offers today"
						name="surfaces"
						options={PARTNER_SURFACES}
					/>
					<Choices
						legend="How people sign in"
						name="auth"
						options={PARTNER_AUTH}
					/>
					<Choices
						legend="Can we have a test account?"
						name="testAccount"
						type="radio"
						options={PARTNER_TEST_ACCOUNT}
					/>
					<label className="flex cursor-pointer gap-3 rounded-lg border border-foreground/15 p-4 has-[:checked]:border-foreground/60">
						<input
							type="checkbox"
							checked={showPricing}
							disabled={track === 'managed'}
							onChange={(e) => setNoKey(e.target.checked)}
							className="mt-0.5 size-4 shrink-0 accent-[var(--primary)]"
						/>
						<span className="flex flex-col gap-1">
							<span className="text-sm font-medium text-foreground">
								Offer my API on Corsair without a customer key
							</span>
							<span className="text-sm text-muted-foreground">
								Developers call your API from their Corsair credits, with no
								account of their own, and Corsair pays you for every call.
							</span>
						</span>
					</label>
					{showPricing ? (
						<div className="grid gap-5 rounded-lg border border-dashed border-foreground/20 p-4 sm:p-5">
							<div className="grid gap-5 sm:grid-cols-2">
								<Field
									label="Your pricing page"
									htmlFor="p-pricingPage"
									error={fields.pricingPage}
								>
									<input
										id="p-pricingPage"
										name="pricingPage"
										inputMode="url"
										maxLength={300}
										placeholder="company.com/pricing"
										className={input}
										{...errorProps('pricingPage')}
									/>
								</Field>
								<Field label="How is usage billed?" htmlFor="p-billing">
									<input
										id="p-billing"
										name="billing"
										maxLength={500}
										placeholder="Per request, per credit, per token…"
										className={input}
									/>
								</Field>
							</div>
							<Field
								label="What partner pricing could you offer?"
								htmlFor="p-partner-pricing"
							>
								<input
									id="p-partner-pricing"
									name="partnerPricing"
									maxLength={500}
									placeholder="A volume discount, credits to start, a wholesale rate…"
									className={input}
								/>
							</Field>
							<Choices
								legend="Can Corsair hold one company account and bill its users per call?"
								name="companyAccount"
								type="radio"
								options={PARTNER_COMPANY_ACCOUNT}
							/>
						</div>
					) : null}
				</div>
			</div>

			<Field label="Anything else?" htmlFor="p-message">
				<textarea
					id="p-message"
					name="message"
					rows={4}
					maxLength={4000}
					placeholder="What you'd like to do together, who your users are, links…"
					className={`${input} resize-y`}
				/>
			</Field>

			{/* Hidden from people and screen readers; bots fill it. */}
			<div
				aria-hidden
				className="absolute -left-[9999px] h-px w-px overflow-hidden"
			>
				<label>
					Nickname
					<input name="nickname" tabIndex={-1} autoComplete="off" />
				</label>
			</div>

			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p
					aria-live="polite"
					className={`text-sm ${state.status === 'error' ? 'text-primary' : 'text-muted-foreground'}`}
				>
					{state.status === 'sending' ? (
						<Wait live={false}>Sending your application…</Wait>
					) : state.status === 'error' ? (
						state.message
					) : state.status === 'sent' ? (
						`We have your application for “${PARTNER_TRACKS.find((t) => t.value === state.track)?.label}”. Send this one too if you want both.`
					) : (
						`Or email ${PARTNER_INBOX}.`
					)}
				</p>
				<Send
					busy={state.status === 'sending'}
					className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 disabled:opacity-60"
				>
					Send application
				</Send>
			</div>
		</form>
	);
}
