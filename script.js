//Kafé hörnet
console.log("Hej från scriptet");

const form = document.querySelector("#signup-form");

// Felmeddelanden

const nameError = document.querySelector("#namnfel");
const emailError = document.querySelector("#mailfel");
const dateError = document.querySelector("#datumfel");
const timeError = document.querySelector("#tidfel");
const memberError = document.querySelector("#antalfel");

//inmatningsfält

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#emails");
const dateInput = document.querySelector("#dates");
const timeInput = document.querySelector("#times");
const partnerInput = document.querySelector("#peepz");

//Bekrfäftelsen

const confirmation = document.querySelector("#bekraftelse");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allOK = true;

  if (nameInput.value.trim() === "") {
    nameError.classList.remove("hidden");
    allOK = false;
  } else {
    nameError.classList.add("hidden");
  }

  if (emailInput.value.includes("@")) {
    emailError.classList.add("hidden");
  } else {
    emailError.classList.remove("hidden");
    allOK = false;
  }
  if (dateInput.value.trim() === "") {
    dateError.classList.remove("hidden");
    allOK = false;
  } else {
    dateError.classList.add("hidden");
  }

  if (timeInput.value.trim() === "") {
    timeError.classList.remove("hidden");
    allOK = false;
  } else {
    timeError.classList.add("hidden");
  }

  if (partnerInput.value.trim() === "") {
    memberError.classList.remove("hidden");
    allOK = false;
  } else {
    memberError.classList.add("hidden");
  }

  if (allOK === true) {
    form.classlist;
  }

  if (allOK) {
    confirmation.textContent =
      "Tack " +
      nameInput.value.trim() +
      "! Du har nu bokat bord för " +
      partnerInput.value.trim() +
      " personer den " +
      dateInput.value.trim() +
      "." +
      " Vi skickar en bekräftelse till " +
      emailInput.value.trim() +
      ".";

    confirmation.classList.remove("hidden");
  }
});
