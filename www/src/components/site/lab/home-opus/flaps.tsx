'use client';
import { useEffect, useRef, useState } from 'react';

const alphabet = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,';

/** Split-flap cells. On a change each cell steps through a few letters, left to right, then rests. */
export function Flaps({ text, length }: { text: string; length: number }) {
	const target = text.toUpperCase().padEnd(length).slice(0, length);
	const [shown, setShown] = useState(target);
	const last = useRef(target);
	useEffect(() => {
		if (last.current === target) return;
		const from = last.current;
		last.current = target;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			setShown(target);
			return;
		}
		let tick = 0;
		const id = setInterval(() => {
			tick++;
			let settled = true;
			setShown(
				Array.from(target, (letter, i) => {
					if (from[i] === letter || tick > 5 + i * 0.5) return letter;
					settled = false;
					return alphabet[
						(alphabet.indexOf(letter) +
							(5 + Math.ceil(i / 2) - tick) * 3 +
							78) %
							alphabet.length
					];
				}).join(''),
			);
			if (settled) clearInterval(id);
		}, 60);
		return () => {
			clearInterval(id);
			setShown(target);
		};
	}, [target]);
	return (
		<span className="ho-flaps">
			<span className="sr-only">{text}</span>
			{Array.from(shown, (letter, i) => (
				<i key={i} aria-hidden="true">
					{letter}
				</i>
			))}
		</span>
	);
}
