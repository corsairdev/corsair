import type { z } from 'zod';
import {
	userstackEndpointInputSchemas,
	userstackEndpointOutputSchemas,
	userstackEndpointSchemas,
} from './index';

it('retains operation-specific schema types for agents.detect', () => {
	type Input = z.input<(typeof userstackEndpointInputSchemas)['agents.detect']>;
	const input: Input = {
		ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
	};
	const data = {
		ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15',
		type: 'browser',
		browser: { name: 'Safari', version: '17.0', engine: 'WebKit' },
		device: { is_mobile_device: false, type: 'desktop', brand: null },
	};
	expect(userstackEndpointSchemas['agents.detect'].input.parse(input)).toEqual(
		input,
	);
	expect(userstackEndpointInputSchemas['agents.detect'].parse(input)).toEqual(
		input,
	);
	expect(
		userstackEndpointSchemas['agents.detect'].output.parse(data).browser?.name,
	).toBe('Safari');
	expect(
		userstackEndpointOutputSchemas['agents.detect'].parse(data).browser?.name,
	).toBe('Safari');
});
