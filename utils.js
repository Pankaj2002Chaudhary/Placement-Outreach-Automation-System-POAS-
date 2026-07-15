function getGreeting(hrName) {

  // if (hrName && hrName.trim() !== "") {
  //   return `Dear ${hrName},`;
  // }

  return "Respected Sir/Ma'am,";

}

function replacePlaceholders(template, company) {

  return template
    .replaceAll("{{GREETING}}", getGreeting(company.hrName))
    .replaceAll("{{COMPANY_NAME}}", company.company)
    .replaceAll("{{PC_NAME}}", company.pcName)
    .replaceAll("{{PC_CONTACT}}", company.pcContact);

}
function base64UrlEncode(str) {
  return Utilities.base64EncodeWebSafe(
    Utilities.newBlob(str).getBytes()
  );
}