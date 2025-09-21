const apiURL = "https://jsonplaceholder.typicode.com/users"; // mock API
let contacts = [];

// Fetch contacts from API
async function fetchContacts() {
  try {
    const res = await fetch(apiURL);
    const data = await res.json();
    contacts = data.map(user => ({ id: user.id, name: user.name, phone: user.phone }));
    displayContacts(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
}

// Display contacts
function displayContacts(list) {
  const container = document.getElementById("contacts");
  container.innerHTML = "";
  list.forEach(c => {
    const div = document.createElement("div");
    div.className = "contact";
    div.innerHTML = `
      <span>${c.name} - ${c.phone}</span>
      <span>
        <button onclick="updateContact(${c.id})">Edit</button>
        <button onclick="deleteContact(${c.id})">Delete</button>
      </span>
    `;
    container.appendChild(div);
  });
}

// Add contact
function addContact() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  if (!name || !phone) {
    alert("Please enter both name and phone.");
    return;
  }
  const newContact = { id: Date.now(), name, phone };
  contacts.push(newContact);
  displayContacts(contacts);
  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// Update contact
function updateContact(id) {
  const contact = contacts.find(c => c.id === id);
  const newName = prompt("Enter new name:", contact.name);
  const newPhone = prompt("Enter new phone:", contact.phone);
  if (newName && newPhone) {
    contact.name = newName;
    contact.phone = newPhone;
    displayContacts(contacts);
  }
}

// Delete contact
function deleteContact(id) {
  contacts = contacts.filter(c => c.id !== id);
  displayContacts(contacts);
}

// Search contacts
function searchContacts() {
  const term = document.getElementById("search").value.toLowerCase();
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(term) || c.phone.includes(term)
  );
  displayContacts(filtered);
}

// Event listeners
document.getElementById("addBtn").addEventListener("click", addContact);
document.getElementById("search").addEventListener("input", searchContacts);

// Load contacts on page load
fetchContacts();