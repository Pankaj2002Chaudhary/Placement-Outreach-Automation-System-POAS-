function getReminderBody(company) {

  const template = getEmailTemplate();

  const invitation = replacePlaceholders(template, company);

  return `${invitation}
  `;
}

function sendReminders() {

  const companies = getCompanyData();

  const today = new Date();

  companies.forEach(company => {

    if(company.mailSent !== "Yes") return;

    if(company.replyReceived === "Yes") return;

    if(company.reminderCount >= CONFIG.MAX_REMINDERS) return;

    if(!company.sentTime) return;

    const sentDate = new Date(company.sentTime);

    const diffDays =
      Math.floor(
        (today - sentDate) /
        (1000*60*60*24)
      );

    if(diffDays < CONFIG.REMINDER_AFTER_DAYS)
      return;

    sendReminder(company);

  });

}

function sendReminder(company) {

  try {

    const body = getReminderBody(company);

    sendEmail(company, body);

    updateReminderStatus(company.rowNumber);

    console.log(company.company + " Reminder Sent");

  } catch (err) {

    console.log(err);

  }

}

function updateReminderStatus(rowNumber){

  const sheet = SpreadsheetApp
      .openById(CONFIG.SPREADSHEET_ID)
      .getSheetByName(CONFIG.COMPANY_SHEET);

  const reminderCell =
      sheet.getRange(rowNumber,9);

  let count = reminderCell.getValue();

  reminderCell.setValue(count+1);

  sheet.getRange(rowNumber,10)
      .setValue(new Date());

  sheet.getRange(rowNumber,13)
      .setValue("Reminder Sent");

}