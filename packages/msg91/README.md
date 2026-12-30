# @corsair-dev/msg91

Send MSG91 SMS, email, WhatsApp and OTP messages, start calls, manage templates and work with Hello tickets.

## Install

```bash
pnpm add @corsair-dev/msg91
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `campaign.runCampaign` | `msg91.api.campaign.runCampaign` | `destructive` | Launch Campaign |
| `email.createNewTemplate` | `msg91.api.email.createNewTemplate` | `write` | Create HTML Template |
| `email.emailValidation` | `msg91.api.email.emailValidation` | `destructive` | Email Validation |
| `email.sendEmail` | `msg91.api.email.sendEmail` | `destructive` | Send Email |
| `email.sendEmailWithHandlebars` | `msg91.api.email.sendEmailWithHandlebars` | `destructive` | Sending Emails Using Handlebars |
| `hello.assignTicket` | `msg91.api.hello.assignTicket` | `write` | Assign Ticket |
| `hello.createDraftEmail` | `msg91.api.hello.createDraftEmail` | `write` | Create Draft/Email |
| `hello.createUpdate` | `msg91.api.hello.createUpdate` | `write` | Create Draft/Whatsapp |
| `hello.deleteDraft` | `msg91.api.hello.deleteDraft` | `destructive` | Delete Draft /Whatsapp |
| `hello.deleteDraftEmail` | `msg91.api.hello.deleteDraftEmail` | `destructive` | Delete Draft/Email |
| `hello.emailInboxList` | `msg91.api.hello.emailInboxList` | `read` | Email Inbox List |
| `hello.getAgentTeamBot` | `msg91.api.hello.getAgentTeamBot` | `read` | Agent Bot List API |
| `hello.getDraft` | `msg91.api.hello.getDraft` | `read` | Get Draft |
| `hello.getSaveFilterListByFilterId` | `msg91.api.hello.getSaveFilterListByFilterId` | `read` | Get Save Filter list by Filter ID |
| `hello.getTickets` | `msg91.api.hello.getTickets` | `read` | Get Tickets |
| `hello.helloMailSend` | `msg91.api.hello.helloMailSend` | `destructive` | Hello Mail Send API |
| `hello.mailTicketList` | `msg91.api.hello.mailTicketList` | `read` | Mail Ticket List |
| `hello.savedFilterList` | `msg91.api.hello.savedFilterList` | `read` | Get Saved Filter List by Agent ID |
| `hello.statechangeapi` | `msg91.api.hello.statechangeapi` | `destructive` | State Change API |
| `hello.updateDraftEmail` | `msg91.api.hello.updateDraftEmail` | `write` | Update Draft/Email |
| `hello.updateDraftWhatsapp` | `msg91.api.hello.updateDraftWhatsapp` | `write` | Update Draft/Whatsapp |
| `otp.editOtpTemplate` | `msg91.api.otp.editOtpTemplate` | `write` | Edit OTP Template |
| `otp.otpAnalytics` | `msg91.api.otp.otpAnalytics` | `read` | OTP Analytics |
| `otp.sendOtp` | `msg91.api.otp.sendOtp` | `destructive` | SendOTP |
| `otp.verifyOtp` | `msg91.api.otp.verifyOtp` | `destructive` | Verify OTP |
| `otpWidget.retryOtp` | `msg91.api.otpWidget.retryOtp` | `destructive` | Retry OTP |
| `otpWidget.sendOtp` | `msg91.api.otpWidget.sendOtp` | `destructive` | Send OTP |
| `otpWidget.verifyOtp` | `msg91.api.otpWidget.verifyOtp` | `destructive` | Verify OTP |
| `rcs.checkRcsPrepaidBalance` | `msg91.api.rcs.checkRcsPrepaidBalance` | `read` | Check RCS Prepaid Balance |
| `segmento.filtersearchContact` | `msg91.api.segmento.filtersearchContact` | `read` | Filter/search Contact |
| `sms.getTemplateVersions` | `msg91.api.sms.getTemplateVersions` | `write` | Get Template Details |
| `sms.listSmsTemplates` | `msg91.api.sms.listSmsTemplates` | `read` | List SMS Templates |
| `sms.markDefault` | `msg91.api.sms.markDefault` | `destructive` | Mark Default |
| `sms.sendSms` | `msg91.api.sms.sendSms` | `destructive` | Send SMS |
| `voice.clickToCall` | `msg91.api.voice.clickToCall` | `destructive` | Click To Call Or 2-way Call |
| `voice.getCallRecording` | `msg91.api.voice.getCallRecording` | `read` | Get Call Recording |
| `voice.getCompanyAgents` | `msg91.api.voice.getCompanyAgents` | `read` | Get company Agents |
| `voice.sendVoiceSms` | `msg91.api.voice.sendVoiceSms` | `destructive` | Send Voice SMS |
| `voice.voiceLogs` | `msg91.api.voice.voiceLogs` | `read` | Voice Logs |
| `whatsapp.approveJoinRequests` | `msg91.api.whatsapp.approveJoinRequests` | `destructive` | Approve Join Requests |
| `whatsapp.checkWhatsappPrepaidBalance` | `msg91.api.whatsapp.checkWhatsappPrepaidBalance` | `read` | Check WhatsApp Prepaid Balance |
| `whatsapp.createGroup` | `msg91.api.whatsapp.createGroup` | `write` | Create Group |
| `whatsapp.createWhatsappTemplate` | `msg91.api.whatsapp.createWhatsappTemplate` | `write` | Create Template (Positional Variable) |
| `whatsapp.deleteGroup` | `msg91.api.whatsapp.deleteGroup` | `destructive` | Delete Group |
| `whatsapp.directSend` | `msg91.api.whatsapp.directSend` | `destructive` | Direct Send (Utility Text) |
| `whatsapp.directSendUtilityUrlButton` | `msg91.api.whatsapp.directSendUtilityUrlButton` | `destructive` | Direct Send (Utility URL Button) |
| `whatsapp.editTemplate` | `msg91.api.whatsapp.editTemplate` | `write` | Edit Template |
| `whatsapp.getGroupById` | `msg91.api.whatsapp.getGroupById` | `read` | Get Group by ID |
| `whatsapp.getGroupByNumber` | `msg91.api.whatsapp.getGroupByNumber` | `read` | Get Group by Number |
| `whatsapp.interactiveWaSendLocation` | `msg91.api.whatsapp.interactiveWaSendLocation` | `destructive` | Interactive Wa Send Location |
| `whatsapp.interactiveWhatsappButtons` | `msg91.api.whatsapp.interactiveWhatsappButtons` | `destructive` | Interactive Wa With Buttons |
| `whatsapp.interactiveWhatsappList` | `msg91.api.whatsapp.interactiveWhatsappList` | `destructive` | Interactive Wa With List |
| `whatsapp.multipleProductCatalog` | `msg91.api.whatsapp.multipleProductCatalog` | `destructive` | Multiple Product Catalog |
| `whatsapp.removeParticipants` | `msg91.api.whatsapp.removeParticipants` | `destructive` | Remove participants |
| `whatsapp.resetGroupInviteLink` | `msg91.api.whatsapp.resetGroupInviteLink` | `destructive` | Reset Group Invite Link |
| `whatsapp.sendMessageInText` | `msg91.api.whatsapp.sendMessageInText` | `destructive` | Send Message (once Session Started) |
| `whatsapp.sendMessageOnGroup` | `msg91.api.whatsapp.sendMessageOnGroup` | `destructive` | Send Message on Group |
| `whatsapp.sendPaymentLinkViaWhatsappPayments` | `msg91.api.whatsapp.sendPaymentLinkViaWhatsappPayments` | `destructive` | Send Payment link via Whatsapp Payments |
| `whatsapp.singleProductCatalog` | `msg91.api.whatsapp.singleProductCatalog` | `destructive` | Single Product Catalog |
| `whatsapp.templateBulk` | `msg91.api.whatsapp.templateBulk` | `destructive` | Send WhatsApp Template |
| `whatsapp.whatsappTypingIndicator` | `msg91.api.whatsapp.whatsappTypingIndicator` | `destructive` | WhatsApp Typing Indicator |
| `whatsapp.whatsappVoiceCall` | `msg91.api.whatsapp.whatsappVoiceCall` | `write` | WhatsApp Voice Call |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/msg91

## License

Apache-2.0
