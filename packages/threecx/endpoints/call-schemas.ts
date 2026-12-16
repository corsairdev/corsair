import { z } from 'zod';

export const device = z.looseObject({
	dn: z.string().nullish(),
	device_id: z.string().nullish(),
	user_agent: z.string().nullish(),
});
export const participant = z.looseObject({
	id: z.number().nullish(),
	status: z.string().nullish(),
	dn: z.string().nullish(),
	device_id: z.string().nullish(),
	callid: z.number().nullish(),
	legid: z.number().nullish(),
	direct_control: z.boolean().nullish(),
	party_dn: z.string().nullish(),
});
export const extension = z.looseObject({
	dn: z.string().nullish(),
	type: z.string().nullish(),
	devices: z.array(device).nullish(),
	participants: z.array(participant).nullish(),
});
export const callResult = z.looseObject({
	finalstatus: z.string().nullish(),
	reason: z.string().nullish(),
	reasontext: z.string().nullish(),
	result: participant.nullish(),
});
export const publicData = z.record(z.string().regex(/^public_/), z.string());
