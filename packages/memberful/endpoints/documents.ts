import type { routes } from './routes';

type Id = keyof typeof routes;
// Field names follow Memberful's API guide and its published schema.
export const documents: Record<Id, string> = {
	'members.list':
		'query($first:Int,$after:String,$last:Int,$before:String,$state:MemberState){members(first:$first,after:$after,last:$last,before:$before,state:$state){nodes{id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}',
	'members.get':
		'query($id:ID!){member(id:$id){id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country} customField subscriptions{id active autorenew expiresAt plan{id label pass{id name}}}}}',
	'members.getByEmail':
		'query($email:String!){memberByEmail(email:$email){id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country} customField subscriptions{id active autorenew expiresAt plan{id label pass{id name}}}}}',
	'members.create':
		'mutation($email:String!,$fullName:String!,$phoneNumber:String,$username:String,$customField:String,$metadata:JSON,$stripeCustomerId:String,$sendWelcomeEmail:Boolean,$sendPasswordResetEmail:Boolean,$unrestrictedAccess:Boolean){memberCreate(email:$email,fullName:$fullName,phoneNumber:$phoneNumber,username:$username,customField:$customField,metadata:$metadata,stripeCustomerId:$stripeCustomerId,sendWelcomeEmail:$sendWelcomeEmail,sendPasswordResetEmail:$sendPasswordResetEmail,unrestrictedAccess:$unrestrictedAccess){member{id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country}}}}',
	'members.invite':
		'mutation($email:String!,$fullName:String!,$phoneNumber:String,$username:String,$customField:String,$metadata:JSON,$stripeCustomerId:String,$password:String,$unrestrictedAccess:Boolean,$sendWelcomeEmail:Boolean,$sendPasswordResetEmail:Boolean){memberCreate(email:$email,fullName:$fullName,phoneNumber:$phoneNumber,username:$username,customField:$customField,metadata:$metadata,stripeCustomerId:$stripeCustomerId,password:$password,unrestrictedAccess:$unrestrictedAccess,sendWelcomeEmail:$sendWelcomeEmail,sendPasswordResetEmail:$sendPasswordResetEmail){member{id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country}}}}',
	'members.update':
		'mutation($id:ID!,$fullName:String,$phoneNumber:String,$address:AddressInput,$customField:String,$metadata:Metadata,$trackingParams:JSON){memberUpdate(id:$id,fullName:$fullName,phoneNumber:$phoneNumber,address:$address,customField:$customField,metadata:$metadata,trackingParams:$trackingParams){member{id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country}}}}',
	'members.updateAccess':
		'mutation($id:ID!,$email:String,$username:String,$password:String,$unrestrictedAccess:Boolean){memberUpdate(id:$id,email:$email,username:$username,password:$password,unrestrictedAccess:$unrestrictedAccess){member{id email fullName username phoneNumber discordUserId stripeCustomerId unrestrictedAccess totalOrders totalSpendCents metadata trackingParams address{street line2 city state postalCode country}}}}',
	'members.remove': 'mutation($id:ID!){memberDelete(id:$id){id}}',
	'subscriptions.list':
		'query($first:Int,$after:String,$last:Int,$before:String){subscriptions(first:$first,after:$after,last:$last,before:$before){nodes{id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}',
	'subscriptions.get':
		'query($id:ID!){subscription(id:$id){id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}}}',
	'subscriptions.listMembers':
		'query($id:ID!,$first:Int,$after:String){subscription(id:$id){id members(first:$first,after:$after){edges{role node{id email fullName}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}}',
	'subscriptions.create':
		'mutation($memberId:ID!,$planId:ID!,$chargeMember:Boolean,$sendTeamManagerWelcomeEmail:Boolean){subscriptionCreate(memberId:$memberId,planId:$planId,chargeMember:$chargeMember,sendTeamManagerWelcomeEmail:$sendTeamManagerWelcomeEmail){subscription{id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}} order{uuid createdAt status type currency totalCents taxAmountCents couponDiscountAmountCents purchasableType purchasable{...on Plan{id label} ...on Download{id name}} member{id email fullName} subscription{id} coupon{id code}}}}',
	'subscriptions.changeExpiration':
		'mutation($id:ID!,$expiresAt:Int!){subscriptionChangeExpirationTime(id:$id,expiresAt:$expiresAt){subscription{id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}}}}',
	'subscriptions.setAutoRenew':
		'mutation($id:ID!,$autorenew:Boolean!){subscriptionSetAutoRenew(id:$id,autorenew:$autorenew){subscription{id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}}}}',
	'subscriptions.addCoupon':
		'mutation($subscriptionId:ID!,$couponCode:String!){subscriptionAddCoupon(subscriptionId:$subscriptionId,couponCode:$couponCode){subscription{id active autorenew pastDue additionalMembers createdAt activatedAt expiresAt trialStartAt trialEndAt member{id email fullName} plan{id label pass{id name}} coupon{id code}} coupon{id code state type amountOffCents isPercentage maximumNumberOfRedemptions recurringLimit plans{id label} downloads{id name}}}}',
	'subscriptions.remove': 'mutation($id:ID!){subscriptionDelete(id:$id){id}}',
	'orders.list':
		'query($first:Int,$after:String,$last:Int,$before:String,$createdAt:CreatedAtFilter){orders(first:$first,after:$after,last:$last,before:$before,createdAt:$createdAt){nodes{uuid createdAt status type currency totalCents taxAmountCents couponDiscountAmountCents purchasableType purchasable{...on Plan{id label} ...on Download{id name}} member{id email fullName} subscription{id} coupon{id code}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}',
	'orders.get':
		'query($uuid:String!){order(uuid:$uuid){uuid createdAt status type currency totalCents taxAmountCents couponDiscountAmountCents purchasableType purchasable{...on Plan{id label} ...on Download{id name}} member{id email fullName} subscription{id} coupon{id code}}}',
	'activities.list':
		'query($first:Int,$after:String,$last:Int,$before:String,$createdAt:CreatedAtFilter,$type:ActivityType){activities(first:$first,after:$after,last:$last,before:$before,createdAt:$createdAt,type:$type){nodes{id type createdAt member{id email fullName} subscription{id}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}',
	'coupons.list':
		'query($first:Int,$after:String,$last:Int,$before:String){coupons(first:$first,after:$after,last:$last,before:$before){nodes{id code state type amountOffCents isPercentage maximumNumberOfRedemptions recurringLimit plans{id label} downloads{id name}} pageInfo{startCursor endCursor hasNextPage hasPreviousPage}}}',
	'coupons.create':
		'mutation($code:String!,$amountOffCents:Int!,$isPercentage:Boolean!,$couponType:CouponType!,$maximumNumberOfRedemptions:Int,$recurringLimit:Int,$limitScope:Boolean,$planIds:[ID!]){couponCreate(code:$code,amountOffCents:$amountOffCents,isPercentage:$isPercentage,couponType:$couponType,maximumNumberOfRedemptions:$maximumNumberOfRedemptions,recurringLimit:$recurringLimit,limitScope:$limitScope,planIds:$planIds){coupon{id code state type amountOffCents isPercentage maximumNumberOfRedemptions recurringLimit plans{id label} downloads{id name}}}}',
	'coupons.createMany':
		'mutation($discountId:ID!,$coupons:[CouponInput!]!){createCoupons(discountId:$discountId,coupons:$coupons){coupons{code} errors{key messages{attribute message}}}}',
	'coupons.remove':
		'mutation($code:String!){deleteCoupon(code:$code){id code}}',
	'plans.list':
		'query{plans{id label slug type priceCents intervalUnit intervalCount renewalDay renewalMonth forSale trialType trialPriceCents includedMembers additionalMemberPriceCents afterCheckoutRedirectUrl pass{id name}}}',
	'plans.get':
		'query($id:ID!){plan(id:$id){id label slug type priceCents intervalUnit intervalCount renewalDay renewalMonth forSale trialType trialPriceCents includedMembers additionalMemberPriceCents afterCheckoutRedirectUrl pass{id name}}}',
	'passes.list': 'query{passes{id name slug}}',
	'passes.get': 'query($id:ID!){pass(id:$id){id name slug}}',
	'downloads.list': 'query{downloads{id name slug priceCents forSale}}',
	'downloads.get':
		'query($id:ID!){download(id:$id){id name slug priceCents forSale}}',
};
// Where each reply sits under data.
export const roots: Record<Id, string> = {
	'members.list': 'members',
	'members.get': 'member',
	'members.getByEmail': 'memberByEmail',
	'members.create': 'memberCreate',
	'members.invite': 'memberCreate',
	'members.update': 'memberUpdate',
	'members.updateAccess': 'memberUpdate',
	'members.remove': 'memberDelete',
	'subscriptions.list': 'subscriptions',
	'subscriptions.get': 'subscription',
	'subscriptions.listMembers': 'subscription',
	'subscriptions.create': 'subscriptionCreate',
	'subscriptions.changeExpiration': 'subscriptionChangeExpirationTime',
	'subscriptions.setAutoRenew': 'subscriptionSetAutoRenew',
	'subscriptions.addCoupon': 'subscriptionAddCoupon',
	'subscriptions.remove': 'subscriptionDelete',
	'orders.list': 'orders',
	'orders.get': 'order',
	'activities.list': 'activities',
	'coupons.list': 'coupons',
	'coupons.create': 'couponCreate',
	'coupons.createMany': 'createCoupons',
	'coupons.remove': 'deleteCoupon',
	'plans.list': 'plans',
	'plans.get': 'plan',
	'passes.list': 'passes',
	'passes.get': 'pass',
	'downloads.list': 'downloads',
	'downloads.get': 'download',
};
// Sent with every call so a quiet operation never relies on a default.
export const fixed: Partial<Record<Id, Record<string, boolean>>> = {
	'members.create': {
		sendWelcomeEmail: false,
		sendPasswordResetEmail: false,
		unrestrictedAccess: false,
	},
};
