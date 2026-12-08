import { execute } from './endpoints/execute';

it('keeps an execution error message and excludes the provider stack', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			done: true,
			error: {
				code: 3,
				message: 'Execution arguments could not be parsed.',
				details: [
					{
						scriptStackTraceElements: [
							{ function: 'internalLaunch', lineNumber: 42 },
						],
					},
				],
			},
		}),
	);
	try {
		await expect(
			execute(
				'scripts.run',
				{ key: 'mock-oauth' },
				{
					scriptId: 'sample-deployment',
					body: { function: 'readSummary' },
				},
			),
		).rejects.toThrow(
			/^Google operation scripts\.run reported a failure: 3: Execution arguments could not be parsed\.$/,
		);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	} finally {
		fetchMock.mockRestore();
	}
});
