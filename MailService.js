function getEmailTemplate() {

  return HtmlService
      .createHtmlOutputFromFile("emailTemplate")
      .getContent();

}
function testTemplate() {

  const template = getEmailTemplate();

  console.log(template);

}

function sendEmail(company, htmlBody) {

  GmailApp.sendEmail(
    company.hrEmail.trim(),
    CONFIG.SUBJECT,
    "Your email client does not support HTML emails.",
    {
      htmlBody: htmlBody
    }
  );

}

// function getLatestThread(email, subject) {

//   Utilities.sleep(3000);   // Give Gmail a few seconds to create the thread

//   const threads = GmailApp.search(
//     'to:' + email + ' subject:"' + subject + '" newer_than:1d'
//   );

//   if (threads.length > 0) {
//     return threads[0].getId();
//   }

//   return "";
// }
function getLatestThread(email) {

  Utilities.sleep(8000);

  const threads = GmailApp.search(`in:sent to:${email}`);

  console.log("Threads Found: " + threads.length);

  threads.forEach((t, i) => {
    console.log(i + " : " + t.getFirstMessageSubject());
  });

  if (threads.length > 0) {
    return threads[0].getId();
  }

  return "";
}

function sendScheduledEmails() {

  const companies = getCompanyData();
  const template = getEmailTemplate();
  const now = new Date();

  console.log("Companies Found: " + companies.length);

  companies.forEach(company => {

    console.log("--------------------");
    console.log("Company: " + company.company);

    console.log("Mail Sent: " + company.mailSent);

    console.log("Send Date: " + company.sendDate);

    console.log("Current Time: " + now);

    if (String(company.mailSent).trim() === "Yes") {

      console.log("Skipped because already sent.");

      return;

    }

    if (company.sendDate > now) {

      console.log("Skipped because future date.");

      return;

    }

    console.log("Trying to send email...");

    const body = replacePlaceholders(template, company);

    try {

      sendEmail(company, body);

      console.log("Email Sent Successfully");

      // const threadId = getLatestThread(
      //   company.hrEmail,
      //   CONFIG.SUBJECT
      // );
      const threadId = getLatestThread(company.hrEmail);

      console.log("Thread ID = " + threadId);

      updateMailStatus(
        company.rowNumber,
        threadId
      );

      console.log("Sheet Updated");

    } catch(err){

      console.log(err);

    }

  });
}