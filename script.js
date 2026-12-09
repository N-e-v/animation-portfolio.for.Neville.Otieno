// ===== 1. GALLERY (array + loop) =====
const pieces = [
  {
    title: "My First Animation",
    image: "images/Project1.png",
    link: "https://canva.link/chu7pgl9kznmjfm",
    note: "This was a short Animation video submitted to the GIYSCC summit"
  }
  // To add another project, put a comma after the } above and copy a block
];

const gallery = document.getElementById("gallery");
for (let i = 0; i < pieces.length; i++) {          // loop builds one card per piece
  const card = document.createElement("a");        // the whole card is a link
  card.className = "piece";
  card.href = pieces[i].link;
  card.target = "_blank";                          // opens the video in a new tab
  card.innerHTML =
    '<img class="thumb" src="' + pieces[i].image + '" alt="' + pieces[i].title + '">' +
    "<h3>" + pieces[i].title + "</h3><p>" + pieces[i].note + "</p>";
  gallery.appendChild(card);
}

// ===== 2. FORM ELEMENTS (DOM objects) =====
const form = document.getElementById("contactForm");
const inquirySelect = document.getElementById("inquiryType");
const followUp = document.getElementById("followUp");
const errorBox = document.getElementById("errors");
const responseBox = document.getElementById("response");

// ===== 3. SWITCH on inquiry type: show different follow-up field =====
function showFollowUp(inquiryType) {
  switch (inquiryType) {
    case "hire":
      followUp.innerHTML =
        '<label>Project budget in USD<input type="number" id="extra" placeholder="e.g. 500"></label>';
      break;
    case "critique":
      followUp.innerHTML =
        '<label>Link to the work you want reviewed<input type="text" id="extra" placeholder="https://..."></label>';
      break;
    case "collaborate":
      followUp.innerHTML =
        '<label>Describe your idea<input type="text" id="extra" placeholder="One sentence is fine"></label>';
      break;
    default:
      followUp.innerHTML = "";
  }
}
inquirySelect.addEventListener("change", function () {
  showFollowUp(inquirySelect.value);
});

// ===== 4. VALIDATION (if / else): returns a list of problems =====
function validateForm(visitorName, visitorEmail, pieceCount, inquiryType) {
  const problems = [];
  if (visitorName === "") {
    problems.push("Please enter your name.");
  }
  if (visitorEmail.indexOf("@") === -1 || visitorEmail.indexOf(".") === -1) {
    problems.push("Please enter a valid email (it needs @ and a dot).");
  }
  if (isNaN(pieceCount) || pieceCount < 1 || pieceCount > 20) {
    problems.push("Pieces to feature must be a whole number from 1 to 20.");
  } else if (pieceCount % 1 !== 0) {
    problems.push("Pieces to feature must be a whole number.");
  }
  if (inquiryType === "") {
    problems.push("Please choose an inquiry type.");
  }
  return problems;
}

// ===== 5. BUILD RESPONSE from the visitor's own input =====
function buildMessage(visitorName, pieceCount, inquiryType, wantsRush, extraText) {
  let message = "Thanks, " + visitorName + "! ";
  switch (inquiryType) {
    case "hire":
      message += "I would love to work with you on " + pieceCount + " piece(s)";
      message += extraText ? " with a budget of $" + extraText + "." : ".";
      break;
    case "critique":
      message += "I will review " + pieceCount + " piece(s)";
      message += extraText ? " starting with " + extraText + "." : ".";
      break;
    case "collaborate":
      message += "Your idea" + (extraText ? " (\"" + extraText + "\")" : "");
      message += " sounds fun. Let's sketch " + pieceCount + " piece(s) together.";
      break;
  }
  if (wantsRush) {
    message += " Rush delivery noted: I will reply within 24 hours.";
  } else {
    message += " I will reply within 3 working days.";
  }
  return message;
}

// ===== 6. SUBMIT HANDLER: input enters here, output leaves here =====
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const visitorName = document.getElementById("visitorName").value.trim();    // string
  const visitorEmail = document.getElementById("visitorEmail").value.trim();  // string
  const pieceCount = Number(document.getElementById("pieceCount").value);     // number
  const inquiryType = inquirySelect.value;                                    // string
  const wantsRush = document.getElementById("rushDelivery").checked;          // boolean
  const extraField = document.getElementById("extra");
  const extraText = extraField ? extraField.value.trim() : "";

  const problems = validateForm(visitorName, visitorEmail, pieceCount, inquiryType);

  if (problems.length > 0) {
    errorBox.textContent = problems.join(" ");
    responseBox.hidden = true;
  } else {
    errorBox.textContent = "";
    responseBox.textContent = buildMessage(visitorName, pieceCount, inquiryType, wantsRush, extraText);
    responseBox.hidden = false;
    responseBox.classList.remove("show");
    void responseBox.offsetWidth;          // restart the pop animation
    responseBox.classList.add("show");
  }
});