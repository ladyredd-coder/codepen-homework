// DEV.140 · Week 8 · Lecture 15 · START. Type every line with the class. No copy and paste.
// After each step: save, refresh the page.

// TODO slide 8: grab the paragraph with the class "message", change its words,
//   then put the "highlight" sticker (class) on it.

const message = document.querySelector(".message");

message.textContent = "JavaScript changed this sentence!";

message.classList.add("highlight");

// TODO slide 11: the click counter.
//   A box for the count, starting at 0.
//   Grab #count, #add, and #reset.
//   When #add is clicked: add 1, and show the new count in #count.
//   When #reset is clicked: set the count back to 0, and show it.

let count = 0;
const countDisplay = document.querySelector("#count");
const addButton = document.querySelector("#add");
const resetButton = document. querySelector("#reset");

addButton.addEventListener("click", function () {
  count = count + 1;
  countDisplay.textContent = count;
});

resetButton.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});

const nicknameInput = document.querySelector("#nickname");
const preview = document.querySelector("#preview");

nicknameInput.addEventListener("input", function () {
  preview.textContent = nicknameInput.value;
  preview.classList.toggle("too-long", nicknameInput.value.length > 20);
});

const itemInput = document.querySelector("#item-input");
const addItemButton = document.querySelector("#add-item");
const itemList = document.querySelector("#item-list");

addItemButton.addEventListener("click", function () {
  if (itemInput.value.trim() === "") return;

  const newItem = document.createElement("li");
  newItem.textContent = itemInput.value;
  itemList.appendChild(newItem);

  itemInput.value = "";
});
