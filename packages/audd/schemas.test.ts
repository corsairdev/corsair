import type { z } from 'zod';
import {
	auddEndpointInputSchemas,
	auddEndpointOutputSchemas,
	auddEndpointSchemas,
} from './index';

it('retains operation-specific schema types for music.recognize', () => {
	type Input = z.input<(typeof auddEndpointInputSchemas)['music.recognize']>;
	const input: Input = {
		url: 'https://audd.tech/example.mp3',
		market: 'us',
		return: 'apple_music,spotify',
	};
	const data = {
		status: 'success',
		result: {
			artist: 'Imagine Dragons',
			title: 'Warriors',
			album: 'Warriors',
			release_date: '2014-09-18',
			label: 'Universal Music',
			timecode: '02:32',
			song_link: 'https://lis.tn/Warriors',
			apple_music: { isrc: 'USUM71414163' },
			spotify: { name: 'Warriors' },
		},
	};
	// Only a top type accepts unknown. A concrete fixture alone would also fit a widened schema.
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof auddEndpointOutputSchemas)['music.recognize']>
	> = true;
	expect(typed).toBe(true);
	expect(auddEndpointSchemas['music.recognize'].input.parse(input)).toEqual(
		input,
	);
	expect(auddEndpointInputSchemas['music.recognize'].parse(input)).toEqual(
		input,
	);
	expect(
		auddEndpointSchemas['music.recognize'].output.parse(data).result?.title,
	).toBe('Warriors');
	expect(
		auddEndpointOutputSchemas['music.recognize'].parse(data).result?.title,
	).toBe('Warriors');
});
