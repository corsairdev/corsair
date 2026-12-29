import { execute } from './endpoints/execute';

it('rejects conflicting Drive item and ancestor selectors before fetching', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValue(Response.json({}));
	try {
		await expect(
			execute(
				'activity.query',
				{ key: 'mock-oauth' },
				{
					body: {
						itemName: 'items/example-file',
						ancestorName: 'items/example-folder',
					},
				},
			),
		).rejects.toThrow('Invalid input for Google operation activity.query');
		expect(fetchMock).not.toHaveBeenCalled();
	} finally {
		fetchMock.mockRestore();
	}
});
