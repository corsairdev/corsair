import { z } from 'zod';

// QuickNode Streams and Webhooks post the filtered blockchain data as JSON: a
// Stream without a filter sends `{ data, metadata }`, a filter function or a
// Webhook template sends whatever it returns. Every Streams delivery also names
// its stream in headers (Stream-Id, Stream-Name, Stream-Network,
// Stream-Dataset, Batch-Start-Range, Batch-End-Range):
// https://www.quicknode.com/docs/streams/data-sources#stream-metadata.

/** One delivery: the stream it came from (when named) and its JSON body as sent. */
export const quicknodeDeliveryPayload = z.object({
	/** The stream id (Stream-Id header, else `metadata.stream_id` in the body). */
	streamId: z.string().optional(),
	streamName: z.string().optional(),
	/** The network, such as ethereum-mainnet. */
	network: z.string().optional(),
	/** The dataset, such as block or logs. */
	dataset: z.string().optional(),
	/** First and last block (or epoch) of the batch. */
	batchStartRange: z.number().optional(),
	batchEndRange: z.number().optional(),
	/** The JSON body as QuickNode sent it: the filter's output, or `{ data, metadata }`. */
	payload: z.unknown(),
});

export type QuickNodeDelivery = z.infer<typeof quicknodeDeliveryPayload>;
