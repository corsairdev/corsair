// Generated from stripe/openapi@19469236f0bc (2026-11-18.endive). Run the Stripe generator to update.

import type { FileOutput } from 'corsair/http';
import type * as D from './operation-type-defs';
export type StripeOperationOutputs = {
	'account.get': D.Out_account;
	'accountLinks.create': D.Out_account_link;
	'accountSessions.create': D.Out_account_session;
	'accounts.create': D.Out_account;
	'accounts.createExternalAccount': D.Out_external_account;
	'accounts.createLoginLink': D.Out_login_link;
	'accounts.createPerson': D.Out_person;
	'accounts.delete': D.Out_deleted_account;
	'accounts.deleteExternalAccount': D.Out_deleted_external_account;
	'accounts.deletePerson': D.Out_deleted_person;
	'accounts.get': D.Out_account;
	'accounts.getCapability': D.Out_capability;
	'accounts.getExternalAccount': D.Out_external_account;
	'accounts.getPerson': D.Out_person;
	'accounts.list': {
		data?: Array<D.Out_account | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'accounts.listCapabilities': {
		data?: Array<D.Out_capability | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'accounts.listExternalAccounts': {
		data?: Array<D.Out_external_account | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'accounts.listPersons': {
		data?: Array<D.Out_person | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'accounts.reject': D.Out_account;
	'accounts.unreject': D.Out_account;
	'accounts.update': D.Out_account;
	'accounts.updateCapability': D.Out_capability;
	'accounts.updateExternalAccount': D.Out_external_account;
	'accounts.updatePerson': D.Out_person;
	'applePay.domains.create': D.Out_apple_pay_domain;
	'applePay.domains.delete': D.Out_deleted_apple_pay_domain;
	'applePay.domains.get': D.Out_apple_pay_domain;
	'applePay.domains.list': {
		data?: Array<D.Out_apple_pay_domain | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'applicationFees.createRefund': D.Out_fee_refund;
	'applicationFees.get': D.Out_application_fee;
	'applicationFees.getRefund': D.Out_fee_refund;
	'applicationFees.list': {
		data?: Array<D.Out_application_fee | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'applicationFees.listRefunds': {
		data?: Array<D.Out_fee_refund | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'applicationFees.updateRefund': D.Out_fee_refund;
	'apps.installs.create': D.Out_apps_install;
	'apps.installs.get': D.Out_apps_install;
	'apps.installs.list': {
		data?: Array<D.Out_apps_install | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'apps.installs.uninstall': D.Out_apps_install;
	'apps.installs.update': D.Out_apps_install;
	'apps.secrets.create': D.Out_apps_secret;
	'apps.secrets.deleteWhere': D.Out_apps_secret;
	'apps.secrets.find': D.Out_apps_secret;
	'apps.secrets.list': {
		data?: Array<D.Out_apps_secret | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'balanceSettings.get': D.Out_balance_settings;
	'balanceSettings.update': D.Out_balance_settings;
	'balanceTransactions.get': D.Out_balance_transaction;
	'balanceTransactions.list': {
		data?: Array<D.Out_balance_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.alerts.activate': D.Out_billing_alert;
	'billing.alerts.archive': D.Out_billing_alert;
	'billing.alerts.create': D.Out_billing_alert;
	'billing.alerts.deactivate': D.Out_billing_alert;
	'billing.alerts.get': D.Out_billing_alert;
	'billing.alerts.list': {
		data?: Array<D.Out_billing_alert | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.creditBalanceSummary.get': D.Out_billing_credit_balance_summary;
	'billing.creditBalanceTransactions.get': D.Out_billing_credit_balance_transaction;
	'billing.creditBalanceTransactions.list': {
		data?: Array<D.Out_billing_credit_balance_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.creditGrants.create': D.Out_billing_credit_grant;
	'billing.creditGrants.expire': D.Out_billing_credit_grant;
	'billing.creditGrants.get': D.Out_billing_credit_grant;
	'billing.creditGrants.list': {
		data?: Array<D.Out_billing_credit_grant | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.creditGrants.update': D.Out_billing_credit_grant;
	'billing.creditGrants.voidGrant': D.Out_billing_credit_grant;
	'billing.feedbackOptions.create': D.Out_billing_feedback_option;
	'billing.feedbackOptions.deactivate': D.Out_billing_feedback_option;
	'billing.feedbackOptions.get': D.Out_billing_feedback_option;
	'billing.feedbackOptions.list': {
		data?: Array<D.Out_billing_feedback_option | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.feedbackOptions.update': D.Out_billing_feedback_option;
	'billing.meterEventAdjustments.create': D.Out_billing_meter_event_adjustment;
	'billing.meterEvents.create': D.Out_billing_meter_event;
	'billing.meters.create': D.Out_billing_meter;
	'billing.meters.deactivate': D.Out_billing_meter;
	'billing.meters.get': D.Out_billing_meter;
	'billing.meters.list': {
		data?: Array<D.Out_billing_meter | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.meters.listEventSummaries': {
		data?: Array<D.Out_billing_meter_event_summary | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billing.meters.reactivate': D.Out_billing_meter;
	'billing.meters.update': D.Out_billing_meter;
	'billingPortal.configurations.create': D.Out_billing_portal_configuration;
	'billingPortal.configurations.get': D.Out_billing_portal_configuration;
	'billingPortal.configurations.list': {
		data?: Array<D.Out_billing_portal_configuration | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'billingPortal.configurations.update': D.Out_billing_portal_configuration;
	'billingPortal.sessions.create': D.Out_billing_portal_session;
	'charges.capture': D.Out_charge;
	'charges.getRefund': D.Out_refund;
	'charges.listRefunds': {
		data?: Array<D.Out_refund | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'charges.search': {
		data?: Array<D.Out_charge | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'checkout.sessions.create': D.Out_checkout_session;
	'checkout.sessions.expire': D.Out_checkout_session;
	'checkout.sessions.get': D.Out_checkout_session;
	'checkout.sessions.list': {
		data?: Array<D.Out_checkout_session | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'checkout.sessions.listLineItems': {
		data?: Array<D.Out_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'checkout.sessions.update': D.Out_checkout_session;
	'climate.orders.cancel': D.Out_climate_order;
	'climate.orders.create': D.Out_climate_order;
	'climate.orders.get': D.Out_climate_order;
	'climate.orders.list': {
		data?: Array<D.Out_climate_order | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'climate.orders.update': D.Out_climate_order;
	'climate.products.get': D.Out_climate_product;
	'climate.products.list': {
		data?: Array<D.Out_climate_product | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'climate.suppliers.get': D.Out_climate_supplier;
	'climate.suppliers.list': {
		data?: Array<D.Out_climate_supplier | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'confirmationTokens.get': D.Out_confirmation_token;
	'countrySpecs.get': D.Out_country_spec;
	'countrySpecs.list': {
		data?: Array<D.Out_country_spec | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'coupons.delete': D.Out_deleted_coupon;
	'coupons.get': D.Out_coupon;
	'coupons.update': D.Out_coupon;
	'creditNotes.create': D.Out_credit_note;
	'creditNotes.get': D.Out_credit_note;
	'creditNotes.list': {
		data?: Array<D.Out_credit_note | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'creditNotes.listLines': {
		data?: Array<D.Out_credit_note_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'creditNotes.preview': D.Out_credit_note;
	'creditNotes.previewLines': {
		data?: Array<D.Out_credit_note_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'creditNotes.update': D.Out_credit_note;
	'creditNotes.voidCreditNote': D.Out_credit_note;
	'customerSessions.create': D.Out_customer_session;
	'customers.createBalanceTransaction': D.Out_customer_balance_transaction;
	'customers.createFundingInstructions': D.Out_funding_instructions;
	'customers.createSource': D.Out_payment_source;
	'customers.createTaxId': D.Out_tax_id;
	'customers.deleteDiscount': D.Out_deleted_discount;
	'customers.deleteSource': D.Out_payment_source | D.Out_deleted_payment_source;
	'customers.deleteTaxId': D.Out_deleted_tax_id;
	'customers.getBalanceTransaction': D.Out_customer_balance_transaction;
	'customers.getCashBalance': D.Out_cash_balance;
	'customers.getCashBalanceTransaction': D.Out_customer_cash_balance_transaction;
	'customers.getPaymentMethod': D.Out_payment_method;
	'customers.getSource': D.Out_payment_source;
	'customers.getTaxId': D.Out_tax_id;
	'customers.listBalanceTransactions': {
		data?: Array<D.Out_customer_balance_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.listCashBalanceTransactions': {
		data?: Array<D.Out_customer_cash_balance_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.listPaymentMethods': {
		data?: Array<D.Out_payment_method | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.listSources': {
		data?: Array<D.Out_payment_source | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.listTaxIds': {
		data?: Array<D.Out_tax_id | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.search': {
		data?: Array<D.Out_customer | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'customers.update': D.Out_customer;
	'customers.updateBalanceTransaction': D.Out_customer_balance_transaction;
	'customers.updateCashBalance': D.Out_cash_balance;
	'customers.updateSource': D.Out_card | D.Out_bank_account | D.Out_source;
	'customers.verify': D.Out_bank_account;
	'disputes.close': D.Out_dispute;
	'disputes.get': D.Out_dispute;
	'disputes.list': {
		data?: Array<D.Out_dispute | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'disputes.update': D.Out_dispute;
	'entitlements.activeEntitlements.get': D.Out_entitlements_active_entitlement;
	'entitlements.activeEntitlements.list': {
		data?: Array<D.Out_entitlements_active_entitlement | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'entitlements.features.create': D.Out_entitlements_feature;
	'entitlements.features.get': D.Out_entitlements_feature;
	'entitlements.features.list': {
		data?: Array<D.Out_entitlements_feature | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'entitlements.features.update': D.Out_entitlements_feature;
	'ephemeralKeys.create': D.Out_ephemeral_key;
	'ephemeralKeys.delete': D.Out_ephemeral_key;
	'events.get': D.Out_event;
	'events.list': {
		data?: Array<D.Out_event | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'exchangeRates.get': D.Out_exchange_rate;
	'exchangeRates.list': {
		data?: Array<D.Out_exchange_rate | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'fileLinks.create': D.Out_file_link;
	'fileLinks.get': D.Out_file_link;
	'fileLinks.list': {
		data?: Array<D.Out_file_link | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'fileLinks.update': D.Out_file_link;
	'files.create': D.Out_file;
	'files.get': D.Out_file;
	'files.list': {
		data?: Array<D.Out_file | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'financialConnections.accounts.disconnect': D.Out_financial_connections_account;
	'financialConnections.accounts.get': D.Out_financial_connections_account;
	'financialConnections.accounts.list': {
		data?: Array<D.Out_financial_connections_account | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'financialConnections.accounts.listOwners': {
		data?: Array<D.Out_financial_connections_account_owner | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'financialConnections.accounts.refresh': D.Out_financial_connections_account;
	'financialConnections.accounts.subscribe': D.Out_financial_connections_account;
	'financialConnections.accounts.unsubscribe': D.Out_financial_connections_account;
	'financialConnections.sessions.create': D.Out_financial_connections_session;
	'financialConnections.sessions.get': D.Out_financial_connections_session;
	'financialConnections.transactions.get': D.Out_financial_connections_transaction;
	'financialConnections.transactions.list': {
		data?: Array<D.Out_financial_connections_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'forwarding.requests.create': D.Out_forwarding_request;
	'forwarding.requests.get': D.Out_forwarding_request;
	'forwarding.requests.list': {
		data?: Array<D.Out_forwarding_request | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'identity.verificationReports.get': D.Out_identity_verification_report;
	'identity.verificationReports.list': {
		data?: Array<D.Out_identity_verification_report | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'identity.verificationSessions.cancel': D.Out_identity_verification_session;
	'identity.verificationSessions.create': D.Out_identity_verification_session;
	'identity.verificationSessions.get': D.Out_identity_verification_session;
	'identity.verificationSessions.list': {
		data?: Array<D.Out_identity_verification_session | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'identity.verificationSessions.redact': D.Out_identity_verification_session;
	'identity.verificationSessions.update': D.Out_identity_verification_session;
	'invoicePayments.get': D.Out_invoice_payment;
	'invoicePayments.list': {
		data?: Array<D.Out_invoice_payment | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoiceRenderingTemplates.archive': D.Out_invoice_rendering_template;
	'invoiceRenderingTemplates.get': D.Out_invoice_rendering_template;
	'invoiceRenderingTemplates.list': {
		data?: Array<D.Out_invoice_rendering_template | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoiceRenderingTemplates.unarchive': D.Out_invoice_rendering_template;
	'invoiceitems.create': D.Out_invoiceitem;
	'invoiceitems.delete': D.Out_deleted_invoiceitem;
	'invoiceitems.get': D.Out_invoiceitem;
	'invoiceitems.list': {
		data?: Array<D.Out_invoiceitem | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoiceitems.update': D.Out_invoiceitem;
	'invoices.addLines': D.Out_invoice;
	'invoices.attachPayment': D.Out_invoice;
	'invoices.create': D.Out_invoice;
	'invoices.createPreview': D.Out_invoice;
	'invoices.delete': D.Out_deleted_invoice;
	'invoices.finalizeInvoice': D.Out_invoice;
	'invoices.get': D.Out_invoice;
	'invoices.list': {
		data?: Array<D.Out_invoice | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoices.listLines': {
		data?: Array<D.Out_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoices.markUncollectible': D.Out_invoice;
	'invoices.pay': D.Out_invoice;
	'invoices.removeLines': D.Out_invoice;
	'invoices.search': {
		data?: Array<D.Out_invoice | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'invoices.sendInvoice': D.Out_invoice;
	'invoices.update': D.Out_invoice;
	'invoices.updateLine': D.Out_line_item;
	'invoices.updateLines': D.Out_invoice;
	'invoices.voidInvoice': D.Out_invoice;
	'issuing.authorizations.get': D.Out_issuing_authorization;
	'issuing.authorizations.list': {
		data?: Array<D.Out_issuing_authorization | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.authorizations.update': D.Out_issuing_authorization;
	'issuing.cardholders.create': D.Out_issuing_cardholder;
	'issuing.cardholders.get': D.Out_issuing_cardholder;
	'issuing.cardholders.list': {
		data?: Array<D.Out_issuing_cardholder | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.cardholders.update': D.Out_issuing_cardholder;
	'issuing.cards.create': D.Out_issuing_card;
	'issuing.cards.get': D.Out_issuing_card;
	'issuing.cards.list': {
		data?: Array<D.Out_issuing_card | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.cards.update': D.Out_issuing_card;
	'issuing.disputes.create': D.Out_issuing_dispute;
	'issuing.disputes.get': D.Out_issuing_dispute;
	'issuing.disputes.list': {
		data?: Array<D.Out_issuing_dispute | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.disputes.submit': D.Out_issuing_dispute;
	'issuing.disputes.update': D.Out_issuing_dispute;
	'issuing.personalizationDesigns.create': D.Out_issuing_personalization_design;
	'issuing.personalizationDesigns.get': D.Out_issuing_personalization_design;
	'issuing.personalizationDesigns.list': {
		data?: Array<D.Out_issuing_personalization_design | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.personalizationDesigns.update': D.Out_issuing_personalization_design;
	'issuing.physicalBundles.get': D.Out_issuing_physical_bundle;
	'issuing.physicalBundles.list': {
		data?: Array<D.Out_issuing_physical_bundle | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.tokens.get': D.Out_issuing_token;
	'issuing.tokens.list': {
		data?: Array<D.Out_issuing_token | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.tokens.update': D.Out_issuing_token;
	'issuing.transactions.get': D.Out_issuing_transaction;
	'issuing.transactions.list': {
		data?: Array<D.Out_issuing_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'issuing.transactions.update': D.Out_issuing_transaction;
	'mandates.get': D.Out_mandate;
	'paymentAttemptRecords.get': D.Out_payment_attempt_record;
	'paymentAttemptRecords.list': {
		data?: Array<D.Out_payment_attempt_record | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentIntents.applyCustomerBalance': D.Out_payment_intent;
	'paymentIntents.cancel': D.Out_payment_intent;
	'paymentIntents.capture': D.Out_payment_intent;
	'paymentIntents.confirm': D.Out_payment_intent;
	'paymentIntents.incrementAuthorization': D.Out_payment_intent;
	'paymentIntents.listAmountDetailsLineItems': {
		data?: Array<D.Out_payment_intent_amount_details_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentIntents.search': {
		data?: Array<D.Out_payment_intent | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentIntents.verifyMicrodeposits': D.Out_payment_intent;
	'paymentLinks.create': D.Out_payment_link;
	'paymentLinks.get': D.Out_payment_link;
	'paymentLinks.list': {
		data?: Array<D.Out_payment_link | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentLinks.listLineItems': {
		data?: Array<D.Out_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentLinks.update': D.Out_payment_link;
	'paymentMethodConfigurations.create': D.Out_payment_method_configuration;
	'paymentMethodConfigurations.get': D.Out_payment_method_configuration;
	'paymentMethodConfigurations.list': {
		data?: Array<D.Out_payment_method_configuration | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentMethodConfigurations.update': D.Out_payment_method_configuration;
	'paymentMethodDomains.create': D.Out_payment_method_domain;
	'paymentMethodDomains.get': D.Out_payment_method_domain;
	'paymentMethodDomains.list': {
		data?: Array<D.Out_payment_method_domain | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentMethodDomains.update': D.Out_payment_method_domain;
	'paymentMethodDomains.validate': D.Out_payment_method_domain;
	'paymentMethods.attach': D.Out_payment_method;
	'paymentMethods.create': D.Out_payment_method;
	'paymentMethods.detach': D.Out_payment_method;
	'paymentMethods.get': D.Out_payment_method;
	'paymentMethods.list': {
		data?: Array<D.Out_payment_method | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentMethods.update': D.Out_payment_method;
	'paymentRecords.get': D.Out_payment_record;
	'paymentRecords.list': {
		data?: Array<D.Out_payment_record | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'paymentRecords.reportPayment': D.Out_payment_record;
	'paymentRecords.reportPaymentAttempt': D.Out_payment_record;
	'paymentRecords.reportPaymentAttemptCanceled': D.Out_payment_record;
	'paymentRecords.reportPaymentAttemptFailed': D.Out_payment_record;
	'paymentRecords.reportPaymentAttemptGuaranteed': D.Out_payment_record;
	'paymentRecords.reportPaymentAttemptInformational': D.Out_payment_record;
	'paymentRecords.reportRefund': D.Out_payment_record;
	'payouts.cancel': D.Out_payout;
	'payouts.create': D.Out_payout;
	'payouts.get': D.Out_payout;
	'payouts.list': {
		data?: Array<D.Out_payout | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'payouts.reverse': D.Out_payout;
	'payouts.update': D.Out_payout;
	'plans.create': D.Out_plan;
	'plans.delete': D.Out_deleted_plan;
	'plans.get': D.Out_plan;
	'plans.list': {
		data?: Array<D.Out_plan | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'plans.update': D.Out_plan;
	'prices.get': D.Out_price;
	'prices.search': {
		data?: Array<D.Out_price | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'prices.update': D.Out_price;
	'productCatalog.trialOffers.create': D.Out_product_catalog_trial_offer;
	'productCatalog.trialOffers.get': D.Out_product_catalog_trial_offer;
	'productCatalog.trialOffers.list': {
		data?: Array<D.Out_product_catalog_trial_offer | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'productCatalog.trialOffers.update': D.Out_product_catalog_trial_offer;
	'products.create': D.Out_product;
	'products.createFeature': D.Out_product_feature;
	'products.delete': D.Out_deleted_product;
	'products.deleteFeature': D.Out_deleted_product_feature;
	'products.get': D.Out_product;
	'products.getFeature': D.Out_product_feature;
	'products.list': {
		data?: Array<D.Out_product | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'products.listFeatures': {
		data?: Array<D.Out_product_feature | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'products.search': {
		data?: Array<D.Out_product | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'products.update': D.Out_product;
	'promotionCodes.create': D.Out_promotion_code;
	'promotionCodes.get': D.Out_promotion_code;
	'promotionCodes.list': {
		data?: Array<D.Out_promotion_code | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'promotionCodes.update': D.Out_promotion_code;
	'quotes.accept': D.Out_quote;
	'quotes.cancel': D.Out_quote;
	'quotes.create': D.Out_quote;
	'quotes.finalizeQuote': D.Out_quote;
	'quotes.get': D.Out_quote;
	'quotes.list': {
		data?: Array<D.Out_quote | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'quotes.listComputedUpfrontLineItems': {
		data?: Array<D.Out_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'quotes.listLineItems': {
		data?: Array<D.Out_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'quotes.pdf': FileOutput;
	'quotes.update': D.Out_quote;
	'radar.earlyFraudWarnings.get': D.Out_radar_early_fraud_warning;
	'radar.earlyFraudWarnings.list': {
		data?: Array<D.Out_radar_early_fraud_warning | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'radar.paymentEvaluations.create': D.Out_radar_payment_evaluation;
	'radar.valueListItems.create': D.Out_radar_value_list_item;
	'radar.valueListItems.delete': D.Out_deleted_radar_value_list_item;
	'radar.valueListItems.get': D.Out_radar_value_list_item;
	'radar.valueListItems.list': {
		data?: Array<D.Out_radar_value_list_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'radar.valueLists.create': D.Out_radar_value_list;
	'radar.valueLists.delete': D.Out_deleted_radar_value_list;
	'radar.valueLists.get': D.Out_radar_value_list;
	'radar.valueLists.list': {
		data?: Array<D.Out_radar_value_list | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'radar.valueLists.update': D.Out_radar_value_list;
	'refunds.cancel': D.Out_refund;
	'refunds.create': D.Out_refund;
	'refunds.get': D.Out_refund;
	'refunds.list': {
		data?: Array<D.Out_refund | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'refunds.update': D.Out_refund;
	'reporting.reportRuns.create': D.Out_reporting_report_run;
	'reporting.reportRuns.get': D.Out_reporting_report_run;
	'reporting.reportRuns.list': {
		data?: Array<D.Out_reporting_report_run | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'reporting.reportTypes.get': D.Out_reporting_report_type;
	'reporting.reportTypes.list': {
		data?: Array<D.Out_reporting_report_type | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'reviews.approve': D.Out_review;
	'reviews.get': D.Out_review;
	'reviews.list': {
		data?: Array<D.Out_review | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'setupAttempts.list': {
		data?: Array<D.Out_setup_attempt | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'setupIntents.cancel': D.Out_setup_intent;
	'setupIntents.confirm': D.Out_setup_intent;
	'setupIntents.create': D.Out_setup_intent;
	'setupIntents.get': D.Out_setup_intent;
	'setupIntents.list': {
		data?: Array<D.Out_setup_intent | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'setupIntents.update': D.Out_setup_intent;
	'setupIntents.verifyMicrodeposits': D.Out_setup_intent;
	'shippingRates.create': D.Out_shipping_rate;
	'shippingRates.get': D.Out_shipping_rate;
	'shippingRates.list': {
		data?: Array<D.Out_shipping_rate | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'shippingRates.update': D.Out_shipping_rate;
	'sigma.scheduledQueryRuns.get': D.Out_scheduled_query_run;
	'sigma.scheduledQueryRuns.list': {
		data?: Array<D.Out_scheduled_query_run | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'sources.sourceTransactions': {
		data?: Array<D.Out_source_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'sources.update': D.Out_source;
	'sources.verify': D.Out_source;
	'subscriptionItems.create': D.Out_subscription_item;
	'subscriptionItems.delete': D.Out_deleted_subscription_item;
	'subscriptionItems.get': D.Out_subscription_item;
	'subscriptionItems.list': {
		data?: Array<D.Out_subscription_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'subscriptionItems.update': D.Out_subscription_item;
	'subscriptionSchedules.cancel': D.Out_subscription_schedule;
	'subscriptionSchedules.create': D.Out_subscription_schedule;
	'subscriptionSchedules.get': D.Out_subscription_schedule;
	'subscriptionSchedules.list': {
		data?: Array<D.Out_subscription_schedule | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'subscriptionSchedules.release': D.Out_subscription_schedule;
	'subscriptionSchedules.update': D.Out_subscription_schedule;
	'subscriptions.cancel': D.Out_subscription;
	'subscriptions.create': D.Out_subscription;
	'subscriptions.deleteDiscount': D.Out_deleted_discount;
	'subscriptions.get': D.Out_subscription;
	'subscriptions.list': {
		data?: Array<D.Out_subscription | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'subscriptions.migrate': D.Out_subscription;
	'subscriptions.pause': D.Out_subscription;
	'subscriptions.resume': D.Out_subscription;
	'subscriptions.search': {
		data?: Array<D.Out_subscription | null> | null;
		has_more?: boolean | null;
		next_page?: string | null;
		object?: 'search_result' | (string & {}) | null;
		total_count?: number | null;
		url?: string | null;
	} & Record<string, unknown>;
	'subscriptions.update': D.Out_subscription;
	'tax.associations.find': D.Out_tax_association;
	'tax.calculations.create': D.Out_tax_calculation;
	'tax.calculations.get': D.Out_tax_calculation;
	'tax.calculations.listLineItems': {
		data?: Array<D.Out_tax_calculation_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'tax.locations.create': D.Out_tax_location;
	'tax.locations.get': D.Out_tax_location;
	'tax.locations.list': {
		data?: Array<D.Out_tax_location | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'tax.registrations.create': D.Out_tax_registration;
	'tax.registrations.get': D.Out_tax_registration;
	'tax.registrations.list': {
		data?: Array<D.Out_tax_registration | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'tax.registrations.update': D.Out_tax_registration;
	'tax.settings.get': D.Out_tax_settings;
	'tax.settings.update': D.Out_tax_settings;
	'tax.transactions.createFromCalculation': D.Out_tax_transaction;
	'tax.transactions.createReversal': D.Out_tax_transaction;
	'tax.transactions.get': D.Out_tax_transaction;
	'tax.transactions.listLineItems': {
		data?: Array<D.Out_tax_transaction_line_item | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'taxCodes.get': D.Out_tax_code;
	'taxCodes.list': {
		data?: Array<D.Out_tax_code | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'taxIds.create': D.Out_tax_id;
	'taxIds.delete': D.Out_deleted_tax_id;
	'taxIds.get': D.Out_tax_id;
	'taxIds.list': {
		data?: Array<D.Out_tax_id | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'taxRates.create': D.Out_tax_rate;
	'taxRates.get': D.Out_tax_rate;
	'taxRates.list': {
		data?: Array<D.Out_tax_rate | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'taxRates.update': D.Out_tax_rate;
	'terminal.configurations.create': D.Out_terminal_configuration;
	'terminal.configurations.delete': D.Out_deleted_terminal_configuration;
	'terminal.configurations.get':
		| D.Out_terminal_configuration
		| D.Out_deleted_terminal_configuration;
	'terminal.configurations.list': {
		data?: Array<D.Out_terminal_configuration | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'terminal.configurations.update':
		| D.Out_terminal_configuration
		| D.Out_deleted_terminal_configuration;
	'terminal.connectionTokens.create': D.Out_terminal_connection_token;
	'terminal.locations.create': D.Out_terminal_location;
	'terminal.locations.delete': D.Out_deleted_terminal_location;
	'terminal.locations.get':
		| D.Out_terminal_location
		| D.Out_deleted_terminal_location;
	'terminal.locations.list': {
		data?: Array<D.Out_terminal_location | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'terminal.locations.update':
		| D.Out_terminal_location
		| D.Out_deleted_terminal_location;
	'terminal.onboardingLinks.create': D.Out_terminal_onboarding_link;
	'terminal.readers.cancelAction':
		| D.Out_terminal_reader
		| D.Out_deleted_terminal_reader;
	'terminal.readers.collectInputs': D.Out_terminal_reader;
	'terminal.readers.collectPaymentMethod': D.Out_terminal_reader;
	'terminal.readers.confirmPaymentIntent': D.Out_terminal_reader;
	'terminal.readers.create': D.Out_terminal_reader;
	'terminal.readers.delete': D.Out_deleted_terminal_reader;
	'terminal.readers.get': D.Out_terminal_reader | D.Out_deleted_terminal_reader;
	'terminal.readers.list': {
		data?: Array<D.Out_terminal_reader | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'terminal.readers.processPaymentIntent': D.Out_terminal_reader;
	'terminal.readers.processSetupIntent': D.Out_terminal_reader;
	'terminal.readers.refundPayment': D.Out_terminal_reader;
	'terminal.readers.setReaderDisplay': D.Out_terminal_reader;
	'terminal.readers.update':
		| D.Out_terminal_reader
		| D.Out_deleted_terminal_reader;
	'testHelpers.confirmationTokens.create': D.Out_confirmation_token;
	'testHelpers.customers.fundCashBalance': D.Out_customer_cash_balance_transaction;
	'testHelpers.issuing.authorizations.capture': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.create': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.expire': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.finalizeAmount': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.increment': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.respond': D.Out_issuing_authorization;
	'testHelpers.issuing.authorizations.reverse': D.Out_issuing_authorization;
	'testHelpers.issuing.cards.deliverCard': D.Out_issuing_card;
	'testHelpers.issuing.cards.failCard': D.Out_issuing_card;
	'testHelpers.issuing.cards.returnCard': D.Out_issuing_card;
	'testHelpers.issuing.cards.shipCard': D.Out_issuing_card;
	'testHelpers.issuing.cards.submitCard': D.Out_issuing_card;
	'testHelpers.issuing.personalizationDesigns.activate': D.Out_issuing_personalization_design;
	'testHelpers.issuing.personalizationDesigns.deactivate': D.Out_issuing_personalization_design;
	'testHelpers.issuing.personalizationDesigns.reject': D.Out_issuing_personalization_design;
	'testHelpers.issuing.transactions.createForceCapture': D.Out_issuing_transaction;
	'testHelpers.issuing.transactions.createUnlinkedRefund': D.Out_issuing_transaction;
	'testHelpers.issuing.transactions.refund': D.Out_issuing_transaction;
	'testHelpers.refunds.expire': D.Out_refund;
	'testHelpers.terminal.readers.presentPaymentMethod': D.Out_terminal_reader;
	'testHelpers.terminal.readers.succeedInputCollection': D.Out_terminal_reader;
	'testHelpers.terminal.readers.timeoutInputCollection': D.Out_terminal_reader;
	'testHelpers.testClocks.advance': D.Out_test_helpers_test_clock;
	'testHelpers.testClocks.create': D.Out_test_helpers_test_clock;
	'testHelpers.testClocks.delete': D.Out_deleted_test_helpers_test_clock;
	'testHelpers.testClocks.get': D.Out_test_helpers_test_clock;
	'testHelpers.testClocks.list': {
		data?: Array<D.Out_test_helpers_test_clock | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'testHelpers.treasury.inboundTransfers.fail': D.Out_treasury_inbound_transfer;
	'testHelpers.treasury.inboundTransfers.returnInboundTransfer': D.Out_treasury_inbound_transfer;
	'testHelpers.treasury.inboundTransfers.succeed': D.Out_treasury_inbound_transfer;
	'testHelpers.treasury.outboundPayments.fail': D.Out_treasury_outbound_payment;
	'testHelpers.treasury.outboundPayments.post': D.Out_treasury_outbound_payment;
	'testHelpers.treasury.outboundPayments.returnOutboundPayment': D.Out_treasury_outbound_payment;
	'testHelpers.treasury.outboundPayments.update': D.Out_treasury_outbound_payment;
	'testHelpers.treasury.outboundTransfers.fail': D.Out_treasury_outbound_transfer;
	'testHelpers.treasury.outboundTransfers.post': D.Out_treasury_outbound_transfer;
	'testHelpers.treasury.outboundTransfers.returnOutboundTransfer': D.Out_treasury_outbound_transfer;
	'testHelpers.treasury.outboundTransfers.update': D.Out_treasury_outbound_transfer;
	'testHelpers.treasury.receivedCredits.create': D.Out_treasury_received_credit;
	'testHelpers.treasury.receivedDebits.create': D.Out_treasury_received_debit;
	'threeDSecure.authentications.cancel': D.Out_three_d_secure_authentication;
	'threeDSecure.authentications.create': D.Out_three_d_secure_authentication;
	'threeDSecure.authentications.get': D.Out_three_d_secure_authentication;
	'threeDSecure.authentications.list': {
		data?: Array<D.Out_three_d_secure_authentication | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'threeDSecure.authentications.submit': D.Out_three_d_secure_authentication;
	'tokens.get': D.Out_token;
	'topups.cancel': D.Out_topup;
	'topups.create': D.Out_topup;
	'topups.get': D.Out_topup;
	'topups.list': {
		data?: Array<D.Out_topup | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'topups.update': D.Out_topup;
	'transfers.create': D.Out_transfer;
	'transfers.createReversal': D.Out_transfer_reversal;
	'transfers.get': D.Out_transfer;
	'transfers.getReversal': D.Out_transfer_reversal;
	'transfers.list': {
		data?: Array<D.Out_transfer | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'transfers.listReversals': {
		data?: Array<D.Out_transfer_reversal | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'transfers.update': D.Out_transfer;
	'transfers.updateReversal': D.Out_transfer_reversal;
	'treasury.creditReversals.create': D.Out_treasury_credit_reversal;
	'treasury.creditReversals.get': D.Out_treasury_credit_reversal;
	'treasury.creditReversals.list': {
		data?: Array<D.Out_treasury_credit_reversal | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.debitReversals.create': D.Out_treasury_debit_reversal;
	'treasury.debitReversals.get': D.Out_treasury_debit_reversal;
	'treasury.debitReversals.list': {
		data?: Array<D.Out_treasury_debit_reversal | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.financialAccounts.close': D.Out_treasury_financial_account;
	'treasury.financialAccounts.create': D.Out_treasury_financial_account;
	'treasury.financialAccounts.get': D.Out_treasury_financial_account;
	'treasury.financialAccounts.getFeatures': D.Out_treasury_financial_account_features;
	'treasury.financialAccounts.list': {
		data?: Array<D.Out_treasury_financial_account | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.financialAccounts.update': D.Out_treasury_financial_account;
	'treasury.financialAccounts.updateFeatures': D.Out_treasury_financial_account_features;
	'treasury.inboundTransfers.cancel': D.Out_treasury_inbound_transfer;
	'treasury.inboundTransfers.create': D.Out_treasury_inbound_transfer;
	'treasury.inboundTransfers.get': D.Out_treasury_inbound_transfer;
	'treasury.inboundTransfers.list': {
		data?: Array<D.Out_treasury_inbound_transfer | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.outboundPayments.cancel': D.Out_treasury_outbound_payment;
	'treasury.outboundPayments.create': D.Out_treasury_outbound_payment;
	'treasury.outboundPayments.get': D.Out_treasury_outbound_payment;
	'treasury.outboundPayments.list': {
		data?: Array<D.Out_treasury_outbound_payment | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.outboundTransfers.cancel': D.Out_treasury_outbound_transfer;
	'treasury.outboundTransfers.create': D.Out_treasury_outbound_transfer;
	'treasury.outboundTransfers.get': D.Out_treasury_outbound_transfer;
	'treasury.outboundTransfers.list': {
		data?: Array<D.Out_treasury_outbound_transfer | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.receivedCredits.get': D.Out_treasury_received_credit;
	'treasury.receivedCredits.list': {
		data?: Array<D.Out_treasury_received_credit | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.receivedDebits.get': D.Out_treasury_received_debit;
	'treasury.receivedDebits.list': {
		data?: Array<D.Out_treasury_received_debit | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.transactionEntries.get': D.Out_treasury_transaction_entry;
	'treasury.transactionEntries.list': {
		data?: Array<D.Out_treasury_transaction_entry | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'treasury.transactions.get': D.Out_treasury_transaction;
	'treasury.transactions.list': {
		data?: Array<D.Out_treasury_transaction | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'webhookEndpoints.create': D.Out_webhook_endpoint;
	'webhookEndpoints.delete': D.Out_deleted_webhook_endpoint;
	'webhookEndpoints.get': D.Out_webhook_endpoint;
	'webhookEndpoints.list': {
		data?: Array<D.Out_webhook_endpoint | null> | null;
		has_more?: boolean | null;
		object?: 'list' | (string & {}) | null;
		url?: string | null;
	} & Record<string, unknown>;
	'webhookEndpoints.update': D.Out_webhook_endpoint;
};
