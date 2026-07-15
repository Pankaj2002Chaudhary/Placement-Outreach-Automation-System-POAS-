function checkReplies() {

  const companies = getCompanyData();

  companies.forEach(company => {

    // Skip if no thread
    if (!company.threadId) return;

    // Already marked as replied
    if (company.replyReceived === "Yes") return;

    try {

      const thread = GmailApp.getThreadById(company.threadId);

      if (!thread) return;

      const messages = thread.getMessages();

      const lastMessage = messages[messages.length - 1];

      const sender = lastMessage.getFrom();

      const myEmail = Session.getActiveUser().getEmail();

      if (!sender.includes(myEmail)) {

          updateReplyStatus(company.rowNumber);

      }

    } catch(err){

      console.log(err);

    }

  });

}