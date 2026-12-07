import { execute } from './endpoints/execute';

it('reports an execution failure without exposing the provider stack', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue(
		Response.json({
			done: true,
			error: { code: 3, message: 'sample private provider detail' },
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
		).rejects.toThrow(/^Google operation scripts.run reported a failure$/);
		expect(fetchMock).toHaveBeenCalledTimes(1);
	} finally {
		fetchMock.mockRestore();
	}
});
