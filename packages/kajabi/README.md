# @corsair-dev/kajabi

Manage Kajabi sites, customers, offers, form submissions and purchases, and read courses, orders and payouts.

## Install

```bash
pnpm add @corsair-dev/kajabi
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `blogPosts.blogPostDetails` | `kajabi.api.blogPosts.blogPostDetails` | `read` | Blog post details |
| `blogPosts.listBlogPosts` | `kajabi.api.blogPosts.listBlogPosts` | `read` | List blog posts |
| `contactNotes.contactNoteDetails` | `kajabi.api.contactNotes.contactNoteDetails` | `read` | Contact note details |
| `contactNotes.createContactNote` | `kajabi.api.contactNotes.createContactNote` | `write` | Create contact note |
| `contactNotes.deleteContactNote` | `kajabi.api.contactNotes.deleteContactNote` | `destructive` | Delete contact note |
| `contactNotes.listContactNotes` | `kajabi.api.contactNotes.listContactNotes` | `read` | List contact notes |
| `contactNotes.updateContactNote` | `kajabi.api.contactNotes.updateContactNote` | `write` | Update contact note |
| `contacts.addTagToContact` | `kajabi.api.contacts.addTagToContact` | `destructive` | Add tag to contact |
| `contacts.contactDetails` | `kajabi.api.contacts.contactDetails` | `read` | Contact details |
| `contacts.createAContact` | `kajabi.api.contacts.createAContact` | `write` | Create a contact |
| `contacts.deleteContact` | `kajabi.api.contacts.deleteContact` | `destructive` | Delete contact |
| `contacts.grantOfferToContact` | `kajabi.api.contacts.grantOfferToContact` | `destructive` | Grant offer to contact |
| `contacts.listContacts` | `kajabi.api.contacts.listContacts` | `read` | List contacts |
| `contacts.listContactSOffers` | `kajabi.api.contacts.listContactSOffers` | `read` | List contact's offers |
| `contacts.listContactSTags` | `kajabi.api.contacts.listContactSTags` | `read` | List contact's tags |
| `contacts.removeTagFromContact` | `kajabi.api.contacts.removeTagFromContact` | `destructive` | Remove tag from contact |
| `contacts.replaceOffersForContact` | `kajabi.api.contacts.replaceOffersForContact` | `destructive` | Replace offers for contact |
| `contacts.replaceTagsForContact` | `kajabi.api.contacts.replaceTagsForContact` | `destructive` | Replace tags for contact |
| `contacts.revokeOfferFromContact` | `kajabi.api.contacts.revokeOfferFromContact` | `destructive` | Revoke offer from contact |
| `contacts.updateContact` | `kajabi.api.contacts.updateContact` | `write` | Update contact |
| `contactTags.contactTagDetails` | `kajabi.api.contactTags.contactTagDetails` | `read` | Contact tag details |
| `contactTags.listContactTags` | `kajabi.api.contactTags.listContactTags` | `read` | List contact tags |
| `courses.courseDetails` | `kajabi.api.courses.courseDetails` | `read` | Course details |
| `courses.listCourses` | `kajabi.api.courses.listCourses` | `read` | List courses |
| `customers.customerDetails` | `kajabi.api.customers.customerDetails` | `read` | Customer details |
| `customers.grantOfferToCustomer` | `kajabi.api.customers.grantOfferToCustomer` | `destructive` | Grant offer to customer |
| `customers.listCustomers` | `kajabi.api.customers.listCustomers` | `read` | List customers |
| `customers.listCustomerSOffers` | `kajabi.api.customers.listCustomerSOffers` | `read` | List customer's offers |
| `customers.replaceOffersForCustomer` | `kajabi.api.customers.replaceOffersForCustomer` | `destructive` | Replace offers for customer |
| `customers.revokeOfferFromCustomer` | `kajabi.api.customers.revokeOfferFromCustomer` | `destructive` | Revoke offer from customer |
| `customFields.customFieldDetails` | `kajabi.api.customFields.customFieldDetails` | `read` | Custom field details |
| `customFields.listCustomFields` | `kajabi.api.customFields.listCustomFields` | `read` | List custom fields |
| `forms.formDetails` | `kajabi.api.forms.formDetails` | `read` | Form details |
| `forms.formSubmissionDetails` | `kajabi.api.forms.formSubmissionDetails` | `read` | Form submission details |
| `forms.listForms` | `kajabi.api.forms.listForms` | `read` | List forms |
| `forms.listFormSubmissions` | `kajabi.api.forms.listFormSubmissions` | `read` | List form submissions |
| `forms.submitForm` | `kajabi.api.forms.submitForm` | `destructive` | Submit form |
| `kajabiPaymentsPayouts.getPayoutDetails` | `kajabi.api.kajabiPaymentsPayouts.getPayoutDetails` | `read` | Get payout details |
| `kajabiPaymentsPayouts.listPayouts` | `kajabi.api.kajabiPaymentsPayouts.listPayouts` | `read` | List payouts |
| `landingPages.landingPageDetails` | `kajabi.api.landingPages.landingPageDetails` | `read` | Landing page details |
| `landingPages.listLandingPages` | `kajabi.api.landingPages.listLandingPages` | `read` | List landing pages |
| `me.myUserProfile` | `kajabi.api.me.myUserProfile` | `read` | My user profile |
| `offers.listOffers` | `kajabi.api.offers.listOffers` | `read` | List offers |
| `offers.listOfferSProducts` | `kajabi.api.offers.listOfferSProducts` | `read` | List offer's products |
| `offers.offerDetails` | `kajabi.api.offers.offerDetails` | `read` | Offer details |
| `orders.listOrderItems` | `kajabi.api.orders.listOrderItems` | `read` | List order items |
| `orders.listOrders` | `kajabi.api.orders.listOrders` | `read` | List orders |
| `orders.orderDetails` | `kajabi.api.orders.orderDetails` | `read` | Order details |
| `orders.orderItemDetails` | `kajabi.api.orders.orderItemDetails` | `read` | Order item details |
| `podcasts.listPodcasts` | `kajabi.api.podcasts.listPodcasts` | `read` | List podcasts |
| `podcasts.showPodcast` | `kajabi.api.podcasts.showPodcast` | `read` | Show podcast |
| `products.listProducts` | `kajabi.api.products.listProducts` | `read` | List products |
| `products.productDetails` | `kajabi.api.products.productDetails` | `read` | Product details |
| `purchases.cancelSubscription` | `kajabi.api.purchases.cancelSubscription` | `destructive` | Cancel subscription |
| `purchases.deactivatePurchase` | `kajabi.api.purchases.deactivatePurchase` | `destructive` | Deactivate purchase |
| `purchases.listPurchases` | `kajabi.api.purchases.listPurchases` | `read` | List purchases |
| `purchases.purchaseDetails` | `kajabi.api.purchases.purchaseDetails` | `read` | Purchase details |
| `purchases.reactivatePurchase` | `kajabi.api.purchases.reactivatePurchase` | `destructive` | Reactivate purchase |
| `sites.listSites` | `kajabi.api.sites.listSites` | `read` | List sites |
| `sites.listWebsitePages` | `kajabi.api.sites.listWebsitePages` | `read` | List website pages |
| `sites.siteDetails` | `kajabi.api.sites.siteDetails` | `read` | Site details |
| `sites.websitePageDetails` | `kajabi.api.sites.websitePageDetails` | `read` | Website page details |
| `transactions.listTransactions` | `kajabi.api.transactions.listTransactions` | `read` | List transactions |
| `transactions.transactionDetails` | `kajabi.api.transactions.transactionDetails` | `read` | Transaction details |
| `version.version` | `kajabi.api.version.version` | `read` | Version |
| `webhooks.createHook` | `kajabi.api.webhooks.createHook` | `destructive` | Create hook |
| `webhooks.deleteHook` | `kajabi.api.webhooks.deleteHook` | `destructive` | Delete hook |
| `webhooks.formSubmissionSample` | `kajabi.api.webhooks.formSubmissionSample` | `read` | Form submission sample |
| `webhooks.hookDetails` | `kajabi.api.webhooks.hookDetails` | `read` | Hook details |
| `webhooks.listHooks` | `kajabi.api.webhooks.listHooks` | `read` | List hooks |
| `webhooks.orderCreatedSample` | `kajabi.api.webhooks.orderCreatedSample` | `read` | Order created sample |
| `webhooks.paymentSucceededSample` | `kajabi.api.webhooks.paymentSucceededSample` | `read` | Payment succeeded sample |
| `webhooks.purchaseSample` | `kajabi.api.webhooks.purchaseSample` | `read` | Purchase sample |
| `webhooks.tagAddedSample` | `kajabi.api.webhooks.tagAddedSample` | `read` | Tag added sample |
| `webhooks.tagRemovedSample` | `kajabi.api.webhooks.tagRemovedSample` | `read` | Tag removed sample |

## Auth

Authentication depends on how you configure the plugin factory. See the full reference for supported methods.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/kajabi

## License

Apache-2.0
