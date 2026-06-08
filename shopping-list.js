const itemNameInput = document.querySelector("#item-name");
const itemQtyInput = document.querySelector("#item-qty");
const addBtn = document.querySelector("#add-btn");
const itemList = document.querySelector("#item-list");
const remainingCount = document.querySelector("#remaining-count");
const errorMsg = document.querySelector("#error-msg");

function updateRemainingCount() {
  const items = itemList.querySelectorAll("li:not(.bought)");
  remainingCount.textContent = `${items.length} item${items.length === 1 ? "" : "s"} remaining`;
}

function createListItem(name, quantity) {
  const li = document.createElement("li");

  const nameSpan = document.createElement("span");
  nameSpan.className = "item-name";
  nameSpan.textContent = name;

  const qtySpan = document.createElement("span");
  qtySpan.className = "item-qty";
  qtySpan.textContent = `×${quantity}`;

  const boughtBtn = document.createElement("button");
  boughtBtn.className = "bought-btn";
  boughtBtn.textContent = "Bought";
  boughtBtn.addEventListener("click", () => {
    li.classList.toggle("bought");
    updateRemainingCount();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateRemainingCount();
  });

  li.appendChild(nameSpan);
  li.appendChild(qtySpan);
  li.appendChild(boughtBtn);
  li.appendChild(deleteBtn);

  return li;
}

function addItem() {
  const name = itemNameInput.value.trim();
  const quantity = parseInt(itemQtyInput.value, 10) || 1;

  if (!name) {
    errorMsg.textContent = "Please enter an item name.";
    return;
  }

  errorMsg.textContent = "";
  itemList.appendChild(createListItem(name, quantity));
  itemNameInput.value = "";
  itemQtyInput.value = "1";
  itemNameInput.focus();
  updateRemainingCount();
}

addBtn.addEventListener("click", addItem);

itemNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    addItem();
  }
});

updateRemainingCount();
