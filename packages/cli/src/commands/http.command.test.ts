jest.mock('corsair/hub', () => ({ CORSAIR_TUNNEL_PATH: '/api/corsair/tunnel' }), {
	virtual: true,
});

const runTunnelMock = jest.fn();
jest.mock(
	'corsair/hub/tunnel/run-tunnel',
	() => ({ runTunnel: (...args: unknown[]) => runTunnelMock(...args) }),
	{ virtual: true },
);

jest.mock('../lib/banner', () => ({ corsairBanner: (s: string) => s }));
jest.mock('../utils/corsair', () => ({ extractInternalConfig: jest.fn() }));
jest.mock('./base.command', () => ({ __esModule: true, default: class {} }));

import HttpCommand from './http.command';
import { extractInternalConfig } from '../utils/corsair';

const NO_VALID_PORT =
	'[corsair]: No valid port. Usage: corsair http [port] (or set PORT).';

describe('HttpCommand port parsing', () => {
	beforeEach(() => {
		jest.spyOn(console, 'error').mockImplementation(() => {});
		jest.spyOn(console, 'log').mockImplementation(() => {});
		jest.spyOn(process, 'exit').mockImplementation((() => {
			throw new Error('process.exit');
		}) as typeof process.exit);
		jest.spyOn(process, 'once').mockImplementation(((event: string, cb: () => void) => {
			if (event === 'SIGINT') queueMicrotask(cb);
			return process;
		}) as typeof process.once);
		(extractInternalConfig as jest.Mock).mockResolvedValue({
			hub: { apiUrl: 'https://hub.example', projectApiKey: 'key' },
		});
		runTunnelMock.mockReset();
		runTunnelMock.mockResolvedValue({
			url: 'https://tunnel.example',
			stop: jest.fn(),
		});
	});

	afterEach(() => {
		jest.restoreAllMocks();
		runTunnelMock.mockReset();
	});

	it('accepts a port with surrounding whitespace', async () => {
		let thrown: unknown;
		try {
			await new HttpCommand().action({ args: ['  3000\n'] } as never);
		} catch (error) {
			thrown = error;
		}
		expect(thrown).toBeUndefined();
		expect(runTunnelMock).toHaveBeenCalledWith(
			expect.objectContaining({ port: 3000 }),
		);
	});

	it.each(['abc', '0', '99999'])('rejects %p', async (raw) => {
		await expect(
			new HttpCommand().action({ args: [raw] } as never),
		).rejects.toThrow('process.exit');
		expect(process.exit).toHaveBeenCalledWith(1);
		expect(console.error).toHaveBeenCalledWith(NO_VALID_PORT);
		expect(runTunnelMock).not.toHaveBeenCalled();
	});
});
