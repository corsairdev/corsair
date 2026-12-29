# @corsair-dev/brilliantdirectories

Manage members, leads, posts, forms, contacts, reviews and membership plans on a Brilliant Directories site.

## Install

```bash
pnpm add @corsair-dev/brilliantdirectories
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `albums.count` | `brilliantdirectories.api.albums.count` | `read` | Count matching albums records using the same filters as the list operation. |
| `albums.create` | `brilliantdirectories.api.albums.create` | `destructive` | The data_type parameter is required. The value can be obtained from the Post Types endpoint ( data_categories/get ). |
| `albums.delete` | `brilliantdirectories.api.albums.delete` | `destructive` | Delete an Album Group using the directory’s users_portfolio_groups resource. |
| `albums.get` | `brilliantdirectories.api.albums.get` | `read` | Retrieve an Album Group using the directory’s users_portfolio_groups resource. |
| `albums.list` | `brilliantdirectories.api.albums.list` | `read` | List Album Groups using the directory’s users_portfolio_groups resource. |
| `albums.listFields` | `brilliantdirectories.api.albums.listFields` | `read` | List writable fields and their metadata for the users_portfolio_groups resource. |
| `albums.search` | `brilliantdirectories.api.albums.search` | `read` | Search Album Groups using the directory’s users_portfolio_groups resource. |
| `albums.update` | `brilliantdirectories.api.albums.update` | `destructive` | Update an Album Group using the directory’s users_portfolio_groups resource. |
| `contacts.count` | `brilliantdirectories.api.contacts.count` | `read` | Count matching contacts records using the same filters as the list operation. |
| `contacts.create` | `brilliantdirectories.api.contacts.create` | `write` | Create a Contact using the directory’s contacts resource. |
| `contacts.delete` | `brilliantdirectories.api.contacts.delete` | `destructive` | Delete a Contact using the directory’s contacts resource. |
| `contacts.get` | `brilliantdirectories.api.contacts.get` | `read` | Retrieve a Contact using the directory’s contacts resource. |
| `contacts.list` | `brilliantdirectories.api.contacts.list` | `read` | List Contacts using the directory’s contacts resource. |
| `contacts.listFields` | `brilliantdirectories.api.contacts.listFields` | `read` | List writable fields and their metadata for the contacts resource. |
| `contacts.update` | `brilliantdirectories.api.contacts.update` | `write` | Update a Contact using the directory’s contacts resource. |
| `formInquiries.count` | `brilliantdirectories.api.formInquiries.count` | `read` | Count matching formInquiries records using the same filters as the list operation. |
| `formInquiries.create` | `brilliantdirectories.api.formInquiries.create` | `destructive` | Create a Form Inquiry using the directory’s form_inquiries resource. |
| `formInquiries.delete` | `brilliantdirectories.api.formInquiries.delete` | `destructive` | Delete a Form Inquiry using the directory’s form_inquiries resource. |
| `formInquiries.get` | `brilliantdirectories.api.formInquiries.get` | `read` | Retrieve a Form Inquiry using the directory’s form_inquiries resource. |
| `formInquiries.list` | `brilliantdirectories.api.formInquiries.list` | `read` | Returns a paginated list of form inquiry records. |
| `formInquiries.listFields` | `brilliantdirectories.api.formInquiries.listFields` | `read` | List writable fields and their metadata for the form_inquiries resource. |
| `formInquiries.update` | `brilliantdirectories.api.formInquiries.update` | `destructive` | Update a Form Inquiry using the directory’s form_inquiries resource. |
| `forms.count` | `brilliantdirectories.api.forms.count` | `read` | Count matching forms records using the same filters as the list operation. |
| `forms.create` | `brilliantdirectories.api.forms.create` | `destructive` | Create a Form using the directory’s form resource. |
| `forms.delete` | `brilliantdirectories.api.forms.delete` | `destructive` | Delete a Form using the directory’s form resource. |
| `forms.get` | `brilliantdirectories.api.forms.get` | `read` | Retrieve a Form using the directory’s form resource. |
| `forms.list` | `brilliantdirectories.api.forms.list` | `read` | Returns a paginated list of form records. |
| `forms.listFields` | `brilliantdirectories.api.forms.listFields` | `read` | List writable fields and their metadata for the form resource. |
| `forms.update` | `brilliantdirectories.api.forms.update` | `destructive` | Update a Form using the directory’s form resource. |
| `leads.count` | `brilliantdirectories.api.leads.count` | `read` | Count matching leads records using the same filters as the list operation. |
| `leads.create` | `brilliantdirectories.api.leads.create` | `destructive` | Creates a new lead. A lead created through the API is silent by default: it is not matched to any member and no email is sent unless you pass the options below. |
| `leads.delete` | `brilliantdirectories.api.leads.delete` | `destructive` | Delete a Lead using the directory’s leads resource. |
| `leads.get` | `brilliantdirectories.api.leads.get` | `read` | Retrieve a Lead using the directory’s leads resource. |
| `leads.list` | `brilliantdirectories.api.leads.list` | `read` | List Leads using the directory’s leads resource. |
| `leads.listFields` | `brilliantdirectories.api.leads.listFields` | `read` | List writable fields and their metadata for the leads resource. |
| `leads.match` | `brilliantdirectories.api.leads.match` | `destructive` | Matches an existing lead to the members you list in users_to_match . Only those members are matched; this endpoint does not search by category, location or service area. To auto-match by those criteria, pass auto_match=1 when you create the lead . |
| `leads.update` | `brilliantdirectories.api.leads.update` | `destructive` | A top_id , sub_id or sub_sub_id that does not exist, or is not under the parent sent with it, is not saved: the lead keeps its current value, the rest of the update is saved, and the response notices names each skipped ID. A valid sub_id sent without a valid top_id sets top_id to that sub category's top category. |
| `memberships.count` | `brilliantdirectories.api.memberships.count` | `read` | Count matching memberships records using the same filters as the list operation. |
| `memberships.create` | `brilliantdirectories.api.memberships.create` | `destructive` | Create a Membership Plan using the directory’s subscription_types resource. |
| `memberships.delete` | `brilliantdirectories.api.memberships.delete` | `destructive` | Delete a Membership Plan using the directory’s subscription_types resource. |
| `memberships.get` | `brilliantdirectories.api.memberships.get` | `read` | Retrieve a Membership Plan using the directory’s subscription_types resource. |
| `memberships.list` | `brilliantdirectories.api.memberships.list` | `read` | List Membership Plans using the directory’s subscription_types resource. |
| `memberships.listFields` | `brilliantdirectories.api.memberships.listFields` | `read` | List writable fields and their metadata for the subscription_types resource. |
| `memberships.update` | `brilliantdirectories.api.memberships.update` | `destructive` | Both stored plan columns and plan dashboard settings can be updated through this endpoint — a setting such as show_profile_photo is written to the plan's key/value store exactly as a column such as monthly_amount is written to the table. |
| `messages.count` | `brilliantdirectories.api.messages.count` | `read` | Count matching messages records using the same filters as the list operation. |
| `messages.create` | `brilliantdirectories.api.messages.create` | `destructive` | Create a Message using the directory’s messages resource. |
| `messages.delete` | `brilliantdirectories.api.messages.delete` | `destructive` | Delete a Message using the directory’s messages resource. |
| `messages.get` | `brilliantdirectories.api.messages.get` | `read` | Retrieve a Message using the directory’s messages resource. |
| `messages.list` | `brilliantdirectories.api.messages.list` | `read` | List Messages using the directory’s messages resource. |
| `messages.listFields` | `brilliantdirectories.api.messages.listFields` | `read` | List writable fields and their metadata for the messages resource. |
| `messages.update` | `brilliantdirectories.api.messages.update` | `destructive` | Update a Message using the directory’s messages resource. |
| `photos.count` | `brilliantdirectories.api.photos.count` | `read` | Count matching photos records using the same filters as the list operation. |
| `photos.create` | `brilliantdirectories.api.photos.create` | `destructive` | Create an Album Photo using the directory’s users_portfolio resource. |
| `photos.delete` | `brilliantdirectories.api.photos.delete` | `destructive` | Delete an Album Photo using the directory’s users_portfolio resource. |
| `photos.get` | `brilliantdirectories.api.photos.get` | `read` | Retrieve an Album Photo using the directory’s users_portfolio resource. |
| `photos.list` | `brilliantdirectories.api.photos.list` | `read` | List Album Photos using the directory’s users_portfolio resource. |
| `photos.listFields` | `brilliantdirectories.api.photos.listFields` | `read` | List writable fields and their metadata for the users_portfolio resource. |
| `photos.update` | `brilliantdirectories.api.photos.update` | `destructive` | Update an Album Photo using the directory’s users_portfolio resource. |
| `posts.count` | `brilliantdirectories.api.posts.count` | `read` | Count matching posts records using the same filters as the list operation. |
| `posts.create` | `brilliantdirectories.api.posts.create` | `destructive` | Creates a new post. The user_id , data_id (post type ID), and data_type are required. The data_type value can be obtained from the Post Types endpoint ( data_categories/get ). |
| `posts.delete` | `brilliantdirectories.api.posts.delete` | `destructive` | Delete a Post using the directory’s data_posts resource. |
| `posts.get` | `brilliantdirectories.api.posts.get` | `read` | Retrieve a Post using the directory’s data_posts resource. |
| `posts.list` | `brilliantdirectories.api.posts.list` | `read` | List Posts using the directory’s data_posts resource. |
| `posts.listFields` | `brilliantdirectories.api.posts.listFields` | `read` | List writable fields and their metadata for the data_posts resource. |
| `posts.search` | `brilliantdirectories.api.posts.search` | `read` | Performs a full-text post search with category and location filtering. Results vary by post type configuration -- passing data_id to scope the search to a specific post type is strongly recommended. Some post types may require additional parameters depending on their configuration. |
| `posts.update` | `brilliantdirectories.api.posts.update` | `destructive` | Update a Post using the directory’s data_posts resource. |
| `postTypes.count` | `brilliantdirectories.api.postTypes.count` | `read` | Count matching postTypes records using the same filters as the list operation. |
| `postTypes.create` | `brilliantdirectories.api.postTypes.create` | `destructive` | Create a Post Type using the directory’s data_categories resource. |
| `postTypes.delete` | `brilliantdirectories.api.postTypes.delete` | `destructive` | Delete a Post Type using the directory’s data_categories resource. |
| `postTypes.get` | `brilliantdirectories.api.postTypes.get` | `read` | Retrieve a Post Type using the directory’s data_categories resource. |
| `postTypes.list` | `brilliantdirectories.api.postTypes.list` | `read` | List Post Types using the directory’s data_categories resource. |
| `postTypes.listCustomFields` | `brilliantdirectories.api.postTypes.listCustomFields` | `read` | Returns the custom fields configured for a specific post type form. |
| `postTypes.listFields` | `brilliantdirectories.api.postTypes.listFields` | `read` | List writable fields and their metadata for the data_categories resource. |
| `postTypes.update` | `brilliantdirectories.api.postTypes.update` | `destructive` | Update a Post Type using the directory’s data_categories resource. |
| `reviews.count` | `brilliantdirectories.api.reviews.count` | `read` | Count matching reviews records using the same filters as the list operation. |
| `reviews.create` | `brilliantdirectories.api.reviews.create` | `destructive` | Create a Review using the directory’s users_reviews resource. |
| `reviews.delete` | `brilliantdirectories.api.reviews.delete` | `destructive` | Delete a Review using the directory’s users_reviews resource. |
| `reviews.get` | `brilliantdirectories.api.reviews.get` | `read` | Retrieve a Review using the directory’s users_reviews resource. |
| `reviews.list` | `brilliantdirectories.api.reviews.list` | `read` | List Reviews using the directory’s users_reviews resource. |
| `reviews.listFields` | `brilliantdirectories.api.reviews.listFields` | `read` | List writable fields and their metadata for the users_reviews resource. |
| `reviews.search` | `brilliantdirectories.api.reviews.search` | `read` | Search Reviews using the directory’s users_reviews resource. |
| `reviews.update` | `brilliantdirectories.api.reviews.update` | `destructive` | Update a Review using the directory’s users_reviews resource. |
| `site.get` | `brilliantdirectories.api.site.get` | `read` | Returns the current website's curated configuration as a single object. Takes no parameters beyond authentication. |
| `unsubscribes.count` | `brilliantdirectories.api.unsubscribes.count` | `read` | Count matching unsubscribes records using the same filters as the list operation. |
| `unsubscribes.create` | `brilliantdirectories.api.unsubscribes.create` | `destructive` | Adds an email address to the unsubscribe list. The date , code , and website_id fields are set automatically. |
| `unsubscribes.delete` | `brilliantdirectories.api.unsubscribes.delete` | `destructive` | Removes an email from the unsubscribe list, re-enabling emails to that address. |
| `unsubscribes.get` | `brilliantdirectories.api.unsubscribes.get` | `read` | Retrieve an Unsubscribe Record using the directory’s unsubscribe_list resource. |
| `unsubscribes.list` | `brilliantdirectories.api.unsubscribes.list` | `read` | List Unsubscribe Records using the directory’s unsubscribe_list resource. |
| `unsubscribes.listFields` | `brilliantdirectories.api.unsubscribes.listFields` | `read` | List writable fields and their metadata for the unsubscribe_list resource. |
| `unsubscribes.update` | `brilliantdirectories.api.unsubscribes.update` | `destructive` | Update an Unsubscribe Record using the directory’s unsubscribe_list resource. |
| `userClicks.count` | `brilliantdirectories.api.userClicks.count` | `read` | Count matching userClicks records using the same filters as the list operation. |
| `userClicks.create` | `brilliantdirectories.api.userClicks.create` | `write` | Create a Click Record using the directory’s users_clicks resource. |
| `userClicks.delete` | `brilliantdirectories.api.userClicks.delete` | `destructive` | Delete a Click Record using the directory’s users_clicks resource. |
| `userClicks.get` | `brilliantdirectories.api.userClicks.get` | `read` | Retrieve a Click Record using the directory’s users_clicks resource. |
| `userClicks.list` | `brilliantdirectories.api.userClicks.list` | `read` | List Users Clicked Links using the directory’s users_clicks resource. |
| `userClicks.listFields` | `brilliantdirectories.api.userClicks.listFields` | `read` | List writable fields and their metadata for the users_clicks resource. |
| `userClicks.update` | `brilliantdirectories.api.userClicks.update` | `write` | Update a Click Record using the directory’s users_clicks resource. |
| `users.count` | `brilliantdirectories.api.users.count` | `read` | Count matching users records using the same filters as the list operation. |
| `users.create` | `brilliantdirectories.api.users.create` | `destructive` | Creates a new user. The email , password , and subscription_id fields are required. |
| `users.delete` | `brilliantdirectories.api.users.delete` | `destructive` | Permanently deletes a user and all associated data. The user_id is required. Set delete_images to 1 to also remove the user's uploaded image files. |
| `users.get` | `brilliantdirectories.api.users.get` | `read` | Returns a single user by their user_id . |
| `users.list` | `brilliantdirectories.api.users.list` | `read` | Returns a paginated list of users. Supports filtering and sorting via query parameters. Add include_labels=1 to also return the labels of Dropdown, Checkbox and Radio fields on every row (see Select-Field Labels below). |
| `users.listFields` | `brilliantdirectories.api.users.listFields` | `read` | List writable fields and their metadata for the user resource. |
| `users.listSubscriptions` | `brilliantdirectories.api.users.listSubscriptions` | `read` | Returns the billing subscriptions for a specific member, current and ended, each with its invoices. |
| `users.listTransactions` | `brilliantdirectories.api.users.listTransactions` | `read` | Returns every billing invoice for a specific member, each with the subscription it belongs to. |
| `users.search` | `brilliantdirectories.api.users.search` | `read` | Performs a full member directory search with keyword, category, and location filtering. This endpoint mirrors the front-end member search functionality. |
| `users.sendTemplate` | `brilliantdirectories.api.users.sendTemplate` | `destructive` | Renders an existing email template and sends it to one or more members of the site, on demand. The email goes out at the moment the call is made rather than waiting on an automated site event, which makes this the endpoint to use for approval notices, requests for more information, and any other member-facing email an integration needs to trigger itself. |
| `users.update` | `brilliantdirectories.api.users.update` | `destructive` | Updates an existing user. The user_id is required in the request body. Only include the fields you want to change. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/brilliantdirectories

## License

Apache-2.0
