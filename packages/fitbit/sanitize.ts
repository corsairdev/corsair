// Google Health doubles may arrive as quoted decimals or as ProtoJSON's
// "NaN", "Infinity" or "-Infinity". Only convert a complete decimal.
function parseTemperature(value: string): number | null {
	const text = value.trim();
	if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) {
		return null;
	}
	const temperature = Number(text);
	return Number.isFinite(temperature) ? temperature : null;
}

// Normalize provider JSON before validation so getSchema still displays
// the optional, nullable numbers that callers receive.
// `unknown` because the data point has not been validated yet.
function normalizeSleepTemperature(point: unknown) {
	if (!isRecord(point) || !isRecord(point.dailySleepTemperatureDerivations)) {
		return point;
	}
	const readings = { ...point.dailySleepTemperatureDerivations };
	for (const field of [
		'baselineTemperatureCelsius',
		'relativeNightlyStddev30dCelsius',
		'nightlyTemperatureCelsius',
	]) {
		const value = readings[field];
		if (typeof value === 'string') readings[field] = parseTemperature(value);
	}
	return { ...point, dailySleepTemperatureDerivations: readings };
}

// `unknown` because the answer is untrusted provider JSON until the output schema parses it.
export function sanitizeFitbitResponse(
	id: string,
	body: unknown,
	_headers: Headers,
): unknown {
	if (!isRecord(body)) return body;
	if (id === 'dataPoints.get') return normalizeSleepTemperature(body);
	if (id === 'dataPoints.list' || id === 'dataPoints.reconcile') {
		if (!Array.isArray(body.dataPoints)) return body;
		return {
			...body,
			dataPoints: body.dataPoints.map(normalizeSleepTemperature),
		};
	}

	// Omit full device identifiers from lists (Y42). pairedDevices.get keeps them.
	if (id !== 'pairedDevices.list') return body;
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
