import type { z } from 'zod';
import { endpointSchemas } from './catalog';
export const EndpointInputSchemas = {
	'account.getBalance': endpointSchemas['account.getBalance'].input,
	'account.listCreditHistory':
		endpointSchemas['account.listCreditHistory'].input,
	'account.listGiftCreditHistory':
		endpointSchemas['account.listGiftCreditHistory'].input,
	'artwork.list': endpointSchemas['artwork.list'].input,
	'artwork.create': endpointSchemas['artwork.create'].input,
	'artwork.get': endpointSchemas['artwork.get'].input,
	'artwork.update': endpointSchemas['artwork.update'].input,
	'artwork.delete': endpointSchemas['artwork.delete'].input,
	'contactLists.list': endpointSchemas['contactLists.list'].input,
	'contactLists.create': endpointSchemas['contactLists.create'].input,
	'contactLists.get': endpointSchemas['contactLists.get'].input,
	'contactLists.delete': endpointSchemas['contactLists.delete'].input,
	'contacts.list': endpointSchemas['contacts.list'].input,
	'contacts.create': endpointSchemas['contacts.create'].input,
	'contacts.deleteByIdentifier':
		endpointSchemas['contacts.deleteByIdentifier'].input,
	'contacts.get': endpointSchemas['contacts.get'].input,
	'contacts.update': endpointSchemas['contacts.update'].input,
	'contacts.delete': endpointSchemas['contacts.delete'].input,
	'contacts.search': endpointSchemas['contacts.search'].input,
	'contacts.sync': endpointSchemas['contacts.sync'].input,
	'doodles.list': endpointSchemas['doodles.list'].input,
	'fonts.list': endpointSchemas['fonts.list'].input,
	'invitations.list': endpointSchemas['invitations.list'].input,
	'invitations.create': endpointSchemas['invitations.create'].input,
	'invitations.deleteByEmail':
		endpointSchemas['invitations.deleteByEmail'].input,
	'invitations.get': endpointSchemas['invitations.get'].input,
	'invitations.delete': endpointSchemas['invitations.delete'].input,
	'invitations.find': endpointSchemas['invitations.find'].input,
	'invitations.resendByEmail':
		endpointSchemas['invitations.resendByEmail'].input,
	'invitations.resend': endpointSchemas['invitations.resend'].input,
	'media.list': endpointSchemas['media.list'].input,
	'orders.list': endpointSchemas['orders.list'].input,
	'orders.get': endpointSchemas['orders.get'].input,
	'orders.preview': endpointSchemas['orders.preview'].input,
	'orders.place': endpointSchemas['orders.place'].input,
	'templates.list': endpointSchemas['templates.list'].input,
	'users.list': endpointSchemas['users.list'].input,
	'users.deleteByEmail': endpointSchemas['users.deleteByEmail'].input,
	'users.get': endpointSchemas['users.get'].input,
	'users.delete': endpointSchemas['users.delete'].input,
	'users.find': endpointSchemas['users.find'].input,
	'webhooks.list': endpointSchemas['webhooks.list'].input,
	'webhooks.get': endpointSchemas['webhooks.get'].input,
	'webhooks.update': endpointSchemas['webhooks.update'].input,
	'webhooks.delete': endpointSchemas['webhooks.delete'].input,
	'writingStyles.list': endpointSchemas['writingStyles.list'].input,
};
export const EndpointOutputSchemas = {
	'account.getBalance': endpointSchemas['account.getBalance'].output,
	'account.listCreditHistory':
		endpointSchemas['account.listCreditHistory'].output,
	'account.listGiftCreditHistory':
		endpointSchemas['account.listGiftCreditHistory'].output,
	'artwork.list': endpointSchemas['artwork.list'].output,
	'artwork.create': endpointSchemas['artwork.create'].output,
	'artwork.get': endpointSchemas['artwork.get'].output,
	'artwork.update': endpointSchemas['artwork.update'].output,
	'artwork.delete': endpointSchemas['artwork.delete'].output,
	'contactLists.list': endpointSchemas['contactLists.list'].output,
	'contactLists.create': endpointSchemas['contactLists.create'].output,
	'contactLists.get': endpointSchemas['contactLists.get'].output,
	'contactLists.delete': endpointSchemas['contactLists.delete'].output,
	'contacts.list': endpointSchemas['contacts.list'].output,
	'contacts.create': endpointSchemas['contacts.create'].output,
	'contacts.deleteByIdentifier':
		endpointSchemas['contacts.deleteByIdentifier'].output,
	'contacts.get': endpointSchemas['contacts.get'].output,
	'contacts.update': endpointSchemas['contacts.update'].output,
	'contacts.delete': endpointSchemas['contacts.delete'].output,
	'contacts.search': endpointSchemas['contacts.search'].output,
	'contacts.sync': endpointSchemas['contacts.sync'].output,
	'doodles.list': endpointSchemas['doodles.list'].output,
	'fonts.list': endpointSchemas['fonts.list'].output,
	'invitations.list': endpointSchemas['invitations.list'].output,
	'invitations.create': endpointSchemas['invitations.create'].output,
	'invitations.deleteByEmail':
		endpointSchemas['invitations.deleteByEmail'].output,
	'invitations.get': endpointSchemas['invitations.get'].output,
	'invitations.delete': endpointSchemas['invitations.delete'].output,
	'invitations.find': endpointSchemas['invitations.find'].output,
	'invitations.resendByEmail':
		endpointSchemas['invitations.resendByEmail'].output,
	'invitations.resend': endpointSchemas['invitations.resend'].output,
	'media.list': endpointSchemas['media.list'].output,
	'orders.list': endpointSchemas['orders.list'].output,
	'orders.get': endpointSchemas['orders.get'].output,
	'orders.preview': endpointSchemas['orders.preview'].output,
	'orders.place': endpointSchemas['orders.place'].output,
	'templates.list': endpointSchemas['templates.list'].output,
	'users.list': endpointSchemas['users.list'].output,
	'users.deleteByEmail': endpointSchemas['users.deleteByEmail'].output,
	'users.get': endpointSchemas['users.get'].output,
	'users.delete': endpointSchemas['users.delete'].output,
	'users.find': endpointSchemas['users.find'].output,
	'webhooks.list': endpointSchemas['webhooks.list'].output,
	'webhooks.get': endpointSchemas['webhooks.get'].output,
	'webhooks.update': endpointSchemas['webhooks.update'].output,
	'webhooks.delete': endpointSchemas['webhooks.delete'].output,
	'writingStyles.list': endpointSchemas['writingStyles.list'].output,
};
export type CardlyOperationId = keyof typeof EndpointInputSchemas;
export type CardlyEndpointInputs = {
	[K in CardlyOperationId]: z.input<(typeof EndpointInputSchemas)[K]>;
};
export type CardlyEndpointOutputs = {
	[K in CardlyOperationId]: z.output<(typeof EndpointOutputSchemas)[K]>;
};
