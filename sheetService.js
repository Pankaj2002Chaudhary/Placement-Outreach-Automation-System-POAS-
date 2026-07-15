function getCompanyData() {

  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  const sheet = spreadsheet.getSheetByName(CONFIG.COMPANY_SHEET);

  if (!sheet) {
    throw new Error("Sheet '" + CONFIG.COMPANY_SHEET + "' not found.");
  }

  const data = sheet.getDataRange().getValues();

  const companies = [];

  for (let i = 2; i < data.length; i++) {

    const row = data[i];

    companies.push({

      rowNumber: i + 1,

      company: row[0],

      hrName: row[1],

      hrEmail: row[2],

      pcName: row[3],

      pcContact: row[4],

      sendDate: new Date(row[5]),

      mailSent: row[6],

      sentTime: row[7],

      reminderCount: row[8],

      lastReminder: row[9],

      replyReceived: row[10],

      threadId: row[11],

      status: row[12]

    });

  }

  return companies;

}

function updateMailStatus(rowNumber, threadId) {

  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(CONFIG.COMPANY_SHEET);

  // G -> Mail Sent
  sheet.getRange(rowNumber, 7).setValue("Yes");

  // H -> Sent Time
  sheet.getRange(rowNumber, 8).setValue(new Date());

  // L -> Thread ID
  sheet.getRange(rowNumber, 12).setValue(threadId);

  // M -> Status
  sheet.getRange(rowNumber, 13).setValue("Sent");

}

function updateReplyStatus(rowNumber){

  const spreadsheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);

  const sheet = spreadsheet.getSheetByName(CONFIG.COMPANY_SHEET);

  // K -> Reply Received
  sheet.getRange(rowNumber,11).setValue("Yes");

  // M -> Status
  sheet.getRange(rowNumber,13).setValue("Replied");

}