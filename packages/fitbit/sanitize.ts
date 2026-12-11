/**
 * What the plugin changes in a Google Health answer before it is parsed:
 * `pairedDevices.list` leaves out each device's `macAddress`, a full device
 * identifier (the batch's personal-data default, Y42: no full identifiers in
 * list outputs); `pairedDevices.get` keeps it.
 */
// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeFitbitResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	if (id !== 'pairedDevices.list' || !isRecord(body)) return body;
	const devices = body.pairedDevices;
	if (!Array.isArray(devices)) return body;
	return {
		...body,
		pairedDevices: devices.map((device) => {
			if (!isRecord(device)) return device;
			const { macAddress: _macAddress, ...rest } = device;
			return rest;
		}),
	};
}

// `unknown` because the answer is untrusted provider JSON.
function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}
