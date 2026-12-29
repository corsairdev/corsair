import type { z } from 'zod';
import {
	joggaiEndpointInputSchemas,
	joggaiEndpointOutputSchemas,
	joggaiEndpointSchemas,
} from './index';

it('retains operation-specific schema types for videos.create', () => {
	type Input = z.input<(typeof joggaiEndpointInputSchemas)['videos.create']>;
	const input: Input = {
		avatar: { avatar_type: 0, avatar_id: 123 },
		voice: {
			type: 'script',
			voice_id: 'en-US-ChristopherNeural',
			script: 'Welcome to the studio.',
		},
		aspect_ratio: 'portrait',
		screen_style: 1,
		caption: true,
	};
	const data = { code: 0, data: { video_id: 'video_123456' } };
	// Test against the top type so a schema that loses its output type fails compilation.
	type IsSpecific<T> = 0 extends 1 & T
		? false
		: unknown extends T
			? false
			: true;
	const typed: IsSpecific<
		z.output<(typeof joggaiEndpointOutputSchemas)['videos.create']>
	> = true;
	expect(typed).toBe(true);
	expect(joggaiEndpointSchemas['videos.create'].input.parse(input)).toEqual(
		input,
	);
	expect(joggaiEndpointInputSchemas['videos.create'].parse(input)).toEqual(
		input,
	);
	expect(
		joggaiEndpointSchemas['videos.create'].output.parse(data).data.video_id,
	).toBe('video_123456');
	expect(
		joggaiEndpointOutputSchemas['videos.create'].parse(data).data.video_id,
	).toBe('video_123456');
});
