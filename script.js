//Kafé hörnet
console.log("Hej från scriptet");

const form = document.querySelector("#signup-form");
const nameError = document.querySelector("#namnfel");
const emailError = document.querySelector("#mailfel");
const memberError = document.querySelector("#antalfel");
const dateError = document.querySelector("#datumfel");
const timeError = document.querySelector("#tidfel");

form.addEventlistener("submit", function (event) {
  event.preventDefault();
  console.log("bokning skickad");
});
