// Initial counter value
let counter = 0;

// Get HTML element
const countDisplay = document.getElementById("count");

// Update counter display
function updateCounter() {
  countDisplay.innerText = counter;

  if (counter > 0) {
    countDisplay.style.color = "green";
  } else if (counter < 0) {
    countDisplay.style.color = "red";
  } else {
    countDisplay.style.color = "black";
  }
}

// Increment function
function increment() {
  counter++;
  updateCounter();
}

// Decrement function
function decrement() {
  counter--;
  updateCounter();
}

// Reset function
function resetCounter() {
  counter = 0;
  updateCounter();
}

// Display initial value
updateCounter();
