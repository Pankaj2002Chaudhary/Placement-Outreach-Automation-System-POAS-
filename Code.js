function testReadSheet() {

  const companies = getCompanyData();

  console.log(companies);

}
function createTriggers() {

  deleteTriggers();

  // Send Scheduled Emails
  ScriptApp.newTrigger("sendScheduledEmails")
    .timeBased()
    .everyMinutes(30)
    .create();

  // Send Reminders
  ScriptApp.newTrigger("sendReminders")
    .timeBased()
    .everyDays(1)
    .atHour(9)
    .create();

  // Check Replies
  ScriptApp.newTrigger("checkReplies")
    .timeBased()
    .everyHours(1)
    .create();

}
function deleteTriggers() {

  const triggers = ScriptApp.getProjectTriggers();

  triggers.forEach(trigger => {
    ScriptApp.deleteTrigger(trigger);
  });

}