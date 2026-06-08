const LIMIT = 280;
const WARNING_THRESHOLD = 261;

const textarea = document.querySelector("#tweet-input");
const charCount = document.querySelector("#char-count");
const submitBtn = document.querySelector("#submit-btn");
const form = document.querySelector("#counter-form");

function updateCount() {
  const length = textarea.value.length;

  charCount.textContent = `${length}/${LIMIT} characters`;

  textarea.classList.remove("warning", "error");
  charCount.classList.remove("warning", "error");

  if (length > LIMIT) {
    textarea.classList.add("error");
    charCount.classList.add("error");
    submitBtn.disabled = true;
  } else if (length >= WARNING_THRESHOLD) {
    textarea.classList.add("warning");
    charCount.classList.add("warning");
    submitBtn.disabled = false;
  } else {
    submitBtn.disabled = false;
  }
}

textarea.addEventListener("input", updateCount);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (textarea.value.length <= LIMIT) {
    alert("Posted!");
    textarea.value = "";
    updateCount();
  }
});

updateCount();
