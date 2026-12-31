'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef } from 'react';
import { number } from '../kit/numbers';
import { useAmount, useChoice } from './budget';
import { advice, keyboardPosition, start, stretchAt } from './credit-scale';
import { plans } from './plans';
import './credit-bar.css';

// How much you use: a bar that asks for a number and fills up to it. Its words
// are there two times, once for the empty part and once for the full part.
export function CreditBar() {
	const { position, credits } = useAmount();
	const { spend } = useChoice();
	const input = useRef<HTMLInputElement>(null);
	// Someone can move the handle before the scripts are ready. Take over from
	// where it stands, so the number and the plan are not left behind.
	useEffect(() => {
		const moved = input.current?.valueAsNumber;
		if (moved !== undefined && Math.abs(moved - start) > 0.001) spend(moved);
		// Only once, when the page wakes up.
	}, []);
	const ask = 'How many credits a month?';
	return (
		<div
			className="bl-track"
			style={{ '--at': position / plans.length } as CSSProperties}
		>
			<div className="bl-bar">
				<label htmlFor="usage">{ask}</label>
				<output htmlFor="usage">{number(credits)}</output>
			</div>
			<div className="bl-bar" data-full aria-hidden="true">
				<span>{ask}</span>
				<b>{number(credits)}</b>
			</div>
			<input
				ref={input}
				id="usage"
				type="range"
				min={0}
				max={plans.length}
				step="any"
				value={position}
				aria-valuetext={
					number(credits) + ' credits a month. ' + advice(credits)
				}
				onChange={(event) => spend(event.currentTarget.valueAsNumber)}
				onKeyDown={(event) => {
					const next = keyboardPosition(
						event.key,
						stretchAt(position),
						credits,
					);
					if (next === undefined) return;
					event.preventDefault();
					spend(next);
				}}
			/>
			<i aria-hidden="true" />
		</div>
	);
}
