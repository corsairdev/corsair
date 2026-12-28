# @corsair-dev/doorloop

Work with properties, units, leases, tenants, owners, vendors, tasks, notes, files and the books of a rental business in DoorLoop, the property management software.

## Install

```bash
pnpm add @corsair-dev/doorloop
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `accounts.create` | `doorloop.api.accounts.create` | `write` | Add an account to the chart of accounts. |
| `accounts.delete` | `doorloop.api.accounts.delete` | `destructive` | Delete an account of the books. It cannot be undone. |
| `accounts.get` | `doorloop.api.accounts.get` | `read` | Read one account of the books. |
| `accounts.list` | `doorloop.api.accounts.list` | `read` | List the chart of accounts. Charges, payments, expenses and bills name accounts from here. |
| `accounts.update` | `doorloop.api.accounts.update` | `destructive` | Change an account of the books. A new type moves what is booked on it to another part of the reports. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `communications.create` | `doorloop.api.communications.create` | `write` | Add an email, call or text that took place elsewhere to the communication log. DoorLoop describes it as a log entry and names no sending, so drafts and planned messages are refused here. |
| `communications.delete` | `doorloop.api.communications.delete` | `destructive` | Delete an entry of the communication log. It cannot be undone. |
| `communications.get` | `doorloop.api.communications.get` | `read` | Read one entry of the communication log with its text. |
| `communications.list` | `doorloop.api.communications.list` | `read` | List the log of emails, calls and texts. The text of an email shows only in communications.get. |
| `communications.update` | `doorloop.api.communications.update` | `write` | Change an entry of the communication log. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `expenses.create` | `doorloop.api.expenses.create` | `destructive` | Record an expense that was paid outside of DoorLoop. It moves no money, and changes the books. |
| `expenses.delete` | `doorloop.api.expenses.delete` | `destructive` | Delete an expense. This changes the books. It stops for a payment that DoorLoop itself processed. It cannot be undone. |
| `expenses.get` | `doorloop.api.expenses.get` | `read` | Read one expense. |
| `expenses.list` | `doorloop.api.expenses.list` | `read` | List the expenses, and filter them. |
| `expenses.update` | `doorloop.api.expenses.update` | `destructive` | Change a recorded expense. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `files.delete` | `doorloop.api.files.delete` | `destructive` | Delete a file. It cannot be undone. |
| `files.download` | `doorloop.api.files.download` | `read` | Download a file of up to 32 MB. |
| `files.get` | `doorloop.api.files.get` | `read` | Read the name, size, type and notes of a file. files.download reads the file itself. |
| `files.list` | `doorloop.api.files.list` | `read` | List the files, and search them or filter them by what they belong to. |
| `files.upload` | `doorloop.api.files.upload` | `write` | Add a file of up to 50 MB to a property, unit, lease, tenant, owner, vendor, task or another record. |
| `leaseCharges.create` | `doorloop.api.leaseCharges.create` | `destructive` | Charge the tenants of a lease. This changes what the tenants owe. Accounts can be set to email the tenants an invoice when rent is charged, and this can set it off. |
| `leaseCharges.delete` | `doorloop.api.leaseCharges.delete` | `destructive` | Delete a charge. This changes what the tenants owe. It cannot be undone. |
| `leaseCharges.get` | `doorloop.api.leaseCharges.get` | `read` | Read one charge. |
| `leaseCharges.list` | `doorloop.api.leaseCharges.list` | `read` | List the charges on leases, such as rent and late fees, and filter them by lease, property or date. |
| `leaseCharges.update` | `doorloop.api.leaseCharges.update` | `destructive` | Change a charge on a lease. This changes what the tenants owe. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `leaseCredits.create` | `doorloop.api.leaseCredits.create` | `destructive` | Give the tenants of a lease a credit. This changes what the tenants owe. |
| `leaseCredits.delete` | `doorloop.api.leaseCredits.delete` | `destructive` | Delete a credit. This changes what the tenants owe. It cannot be undone. |
| `leaseCredits.get` | `doorloop.api.leaseCredits.get` | `read` | Read one credit. |
| `leaseCredits.list` | `doorloop.api.leaseCredits.list` | `read` | List the credits on leases, and filter them by lease, property or date. |
| `leaseCredits.update` | `doorloop.api.leaseCredits.update` | `destructive` | Change a credit on a lease. This changes what the tenants owe. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `leasePayments.create` | `doorloop.api.leasePayments.create` | `destructive` | Record a payment that a tenant made outside of DoorLoop. It moves no money. This changes what the tenants owe. |
| `leasePayments.delete` | `doorloop.api.leasePayments.delete` | `destructive` | Delete a payment. This changes what the tenants owe. It stops for a payment that DoorLoop itself processed. A payment that is in a deposit has to be taken out of that deposit in DoorLoop first. No money goes back to the tenant: the API gives no refunds. It cannot be undone. |
| `leasePayments.get` | `doorloop.api.leasePayments.get` | `read` | Read one payment. |
| `leasePayments.list` | `doorloop.api.leasePayments.list` | `read` | List the payments of tenants, and filter them by lease, property or date. |
| `leasePayments.update` | `doorloop.api.leasePayments.update` | `destructive` | Change a recorded payment. This changes what the tenants owe. A payment that is in a deposit has to be taken out of that deposit in DoorLoop first. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `leases.create` | `doorloop.api.leases.create` | `destructive` | Create a lease and move the tenants in, with rent, deposits and charges. They owe these amounts from then on. New tenants are created too, unless the email is known. If anything is wrong, DoorLoop saves nothing. |
| `leases.get` | `doorloop.api.leases.get` | `read` | Read one lease with its dates and balances. |
| `leases.list` | `doorloop.api.leases.list` | `read` | List the leases, and search or filter them. It has no order of its own, so send sort_by when you read more than one page. |
| `leases.listTenants` | `doorloop.api.leases.listTenants` | `read` | List who lives where: each tenant of a lease with the lease, the units and the dates of moving in and out. |
| `leases.moveIn` | `doorloop.api.leases.moveIn` | `destructive` | Move tenants into a lease, and choose whether they get into the tenant portal and a text message. |
| `leases.moveOut` | `doorloop.api.leases.moveOut` | `destructive` | Move tenants out of a lease. In the DoorLoop app this does not work for the only tenant of an active lease: there you end the lease, and the API has no call for that. |
| `notes.create` | `doorloop.api.notes.create` | `write` | Add a note to a property, unit, lease, tenant, owner, vendor or task. |
| `notes.delete` | `doorloop.api.notes.delete` | `destructive` | Delete a note. It cannot be undone. |
| `notes.get` | `doorloop.api.notes.get` | `read` | Read one note. |
| `notes.list` | `doorloop.api.notes.list` | `read` | List the notes, and search them or filter them by what they belong to. |
| `notes.update` | `doorloop.api.notes.update` | `write` | Change a note. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `owners.create` | `doorloop.api.owners.create` | `write` | Create an owner. owners.setTaxInfo adds the tax number. |
| `owners.delete` | `doorloop.api.owners.delete` | `destructive` | Delete an owner. It cannot be undone. |
| `owners.get` | `doorloop.api.owners.get` | `read` | Read one owner. Of the tax number only the last 4 digits show. |
| `owners.list` | `doorloop.api.owners.list` | `read` | List the owners of properties, and filter them. |
| `owners.setActive` | `doorloop.api.owners.setActive` | `destructive` | Make an owner active or inactive. |
| `owners.setTaxInfo` | `doorloop.api.owners.setTaxInfo` | `destructive` | Replace the tax number, name and address of an owner for the 1099 form. |
| `owners.update` | `doorloop.api.owners.update` | `write` | Change the details of an owner. Fields that you leave out stay. A list or an address is replaced as a whole. |
| `portfolios.get` | `doorloop.api.portfolios.get` | `read` | Read one portfolio with its properties. |
| `portfolios.list` | `doorloop.api.portfolios.list` | `read` | List the portfolios, which are groups of properties. |
| `properties.addPicture` | `doorloop.api.properties.addPicture` | `destructive` | Add a listing picture of up to 10 MB to a property, after the others. DoorLoop stores it at a public link and shows it in listings. Sending it twice adds it twice. |
| `properties.get` | `doorloop.api.properties.get` | `read` | Read one property. settings.defaultAccounts.bank_operating is its bank account, which a payment for it needs. |
| `properties.list` | `doorloop.api.properties.list` | `read` | List the properties, and search or filter them. |
| `properties.orderPictures` | `doorloop.api.properties.orderPictures` | `write` | Put the listing pictures of a property in another order. The first picture is the cover photo, also on listing sites. The others follow in their old order. |
| `properties.removePicture` | `doorloop.api.properties.removePicture` | `destructive` | Take a listing picture off a property and delete the file. It cannot be undone. |
| `reports.balanceSheet` | `doorloop.api.reports.balanceSheet` | `read` | Read the balance sheet. |
| `reports.cashFlow` | `doorloop.api.reports.cashFlow` | `read` | Read the cash flow statement. |
| `reports.profitAndLoss` | `doorloop.api.reports.profitAndLoss` | `read` | Read the profit and loss statement. |
| `reports.rentRoll` | `doorloop.api.reports.rentRoll` | `read` | Read the rent roll: every unit with its lease, rent and balance. |
| `returnedPayments.create` | `doorloop.api.returnedPayments.create` | `destructive` | Mark a payment of a tenant as returned, such as a check that bounced. The tenant owes the amount again. Accounts can be set to email the tenant and the assigned users about it, and late fees are then charged for the time since. For a wrong amount use leasePayments.update instead. It stops for a payment that DoorLoop itself processed. |
| `returnedPayments.delete` | `doorloop.api.returnedPayments.delete` | `destructive` | Delete a returned payment. This changes what the tenants owe. It stops for a payment that DoorLoop itself processed. The tenant is not told that the return was a mistake. It cannot be undone. |
| `returnedPayments.get` | `doorloop.api.returnedPayments.get` | `read` | Read one returned payment. |
| `returnedPayments.list` | `doorloop.api.returnedPayments.list` | `read` | List the payments that came back, such as a bounced check, and filter them by lease, property or date. |
| `tasks.create` | `doorloop.api.tasks.create` | `write` | Create a task or a request and tell nobody. tasks.createAndNotify makes work orders for vendors and can notify people. It sends both notification switches as false. DoorLoop does not say whether it saves them, so later notices about this task could stay off too. |
| `tasks.createAndNotify` | `doorloop.api.tasks.createAndNotify` | `destructive` | Create a task, request or work order and choose who is told. A work order goes to a vendor. |
| `tasks.delete` | `doorloop.api.tasks.delete` | `destructive` | Delete a task. It cannot be undone. |
| `tasks.get` | `doorloop.api.tasks.get` | `read` | Read one task. |
| `tasks.list` | `doorloop.api.tasks.list` | `read` | List the tasks, tenant and owner requests and work orders, and search or filter them. |
| `tasks.postUpdate` | `doorloop.api.tasks.postUpdate` | `write` | Write an update on a task, with its new status, and notify nobody. DoorLoop does not say whether tenants can read it in their portal. |
| `tasks.postUpdateAndNotify` | `doorloop.api.tasks.postUpdateAndNotify` | `destructive` | Write an update on a task, with its new status, and choose who is told. |
| `tasks.update` | `doorloop.api.tasks.update` | `write` | Change a task and tell nobody. It sends both notification switches as false. DoorLoop does not say whether it saves them, so later notices about this task could stay off too. Fields that you leave out stay. A list is replaced as a whole. |
| `tasks.updateAndNotify` | `doorloop.api.tasks.updateAndNotify` | `destructive` | Change a task, also its type, requester or work order, and choose who is told. workOrder is replaced as a whole. Fields that you leave out stay. A list is replaced as a whole. |
| `tenants.create` | `doorloop.api.tenants.create` | `write` | Create a prospect, which is a tenant without a lease. leases.create or leases.moveIn makes it a tenant. |
| `tenants.delete` | `doorloop.api.tenants.delete` | `destructive` | Delete a tenant or prospect. It cannot be undone. |
| `tenants.get` | `doorloop.api.tenants.get` | `read` | Read one tenant or prospect. |
| `tenants.list` | `doorloop.api.tenants.list` | `read` | List the tenants and prospects, and search or filter them. A PROSPECT_TENANT has no lease yet. |
| `tenants.setPortalAccess` | `doorloop.api.tenants.setPortalAccess` | `destructive` | Let a tenant into the tenant portal, or shut them out. DoorLoop can write to the tenant about it. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `tenants.update` | `doorloop.api.tenants.update` | `write` | Change the details of a tenant or prospect. tenants.setPortalAccess changes the access to the tenant portal. An address is replaced as a whole. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `units.addPicture` | `doorloop.api.units.addPicture` | `destructive` | Add a listing picture of up to 10 MB to a unit, after the others. DoorLoop stores it at a public link and shows it in listings. Sending it twice adds it twice. |
| `units.get` | `doorloop.api.units.get` | `read` | Read one unit with its rent and listing. |
| `units.list` | `doorloop.api.units.list` | `read` | List the units, and search or filter them. |
| `units.orderPictures` | `doorloop.api.units.orderPictures` | `write` | Put the listing pictures of a unit in another order. The first picture is the cover photo, also on listing sites. The others follow in their old order. |
| `units.removePicture` | `doorloop.api.units.removePicture` | `destructive` | Take a listing picture off a unit and delete the file. It cannot be undone. |
| `units.setActive` | `doorloop.api.units.setActive` | `destructive` | Make a unit active or inactive. Inactive also ends its listing, and DoorLoop forgets the listing. It refuses this for a unit with an active lease. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `units.setListing` | `doorloop.api.units.setListing` | `destructive` | Publish the listing of a unit, change it, or take it off the market. listing.activeListing publishes on partner sites, listing.companySiteListingOnly only on the site of the company, both with the contact details of the user in listing.contact. A published unit always takes applications. To take it off, send all three switches as false. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `units.update` | `doorloop.api.units.update` | `write` | Change the name, size, market rent, description, amenities or address of a unit. The market rent is for reports. The advertised rent is changed with units.setListing. An address is replaced as a whole. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `users.get` | `doorloop.api.users.get` | `read` | Read one user. |
| `users.getCurrent` | `doorloop.api.users.getCurrent` | `read` | Read which user this API key belongs to. |
| `users.list` | `doorloop.api.users.list` | `read` | List the users of the company. |
| `vendorBills.create` | `doorloop.api.vendorBills.create` | `destructive` | Record a bill of a vendor. It pays nothing. The company owes the amount from then on. |
| `vendorBills.delete` | `doorloop.api.vendorBills.delete` | `destructive` | Delete a bill of a vendor. This changes the books. It cannot be undone. |
| `vendorBills.get` | `doorloop.api.vendorBills.get` | `read` | Read one bill of a vendor. |
| `vendorBills.list` | `doorloop.api.vendorBills.list` | `read` | List the bills of vendors, and filter them. |
| `vendorBills.update` | `doorloop.api.vendorBills.update` | `destructive` | Change a bill of a vendor. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `vendorCredits.create` | `doorloop.api.vendorCredits.create` | `destructive` | Record a credit from a vendor. The company owes the vendor less from then on. |
| `vendorCredits.delete` | `doorloop.api.vendorCredits.delete` | `destructive` | Delete a credit of a vendor. This changes the books. It cannot be undone. |
| `vendorCredits.get` | `doorloop.api.vendorCredits.get` | `read` | Read one credit of a vendor. |
| `vendorCredits.list` | `doorloop.api.vendorCredits.list` | `read` | List the credits from vendors, and filter them. |
| `vendorCredits.update` | `doorloop.api.vendorCredits.update` | `destructive` | Change a credit of a vendor. The plugin reads the record right before the change and sends it back with your changes, so fields that you leave out stay. A list is replaced as a whole. DoorLoop cannot refuse a change when somebody else saved in between, so do not change one record in two calls at the same moment. |
| `vendors.create` | `doorloop.api.vendors.create` | `write` | Create a vendor. vendors.setTaxInfo adds the tax number. |
| `vendors.delete` | `doorloop.api.vendors.delete` | `destructive` | Delete a vendor. It cannot be undone. |
| `vendors.get` | `doorloop.api.vendors.get` | `read` | Read one vendor. Of the tax number only the last 4 digits show. |
| `vendors.list` | `doorloop.api.vendors.list` | `read` | List the vendors, and filter them. |
| `vendors.setActive` | `doorloop.api.vendors.setActive` | `destructive` | Make a vendor active or inactive. |
| `vendors.setTaxInfo` | `doorloop.api.vendors.setTaxInfo` | `destructive` | Replace the tax number, name and address of a vendor for the 1099 form. |
| `vendors.update` | `doorloop.api.vendors.update` | `write` | Change the details of a vendor. Fields that you leave out stay. A list or an address is replaced as a whole. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/doorloop

## License

Apache-2.0
