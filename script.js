let contacts = JSON.parse(
    localStorage.getItem("contacts")
) || [];

function addContact() {
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !phone) {
        alert("Both fields are required.");
        return;
    }

    contacts.push({ name, phone });

    saveContacts();

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";

    displayContacts();
}

function displayContacts() {
    const list = document.getElementById("contactList");

    const search = document.getElementById("search")
        .value.toLowerCase();

    list.innerHTML = "";

    const filtered = contacts.filter(contact =>
        contact.name.toLowerCase().includes(search) ||
        contact.phone.includes(search)
    );

    if (filtered.length === 0) {
        list.innerHTML = '<p class="empty">No contacts found.</p>';
        return;
    }

    filtered.forEach(contact => {
        const item = document.createElement("div");
        item.className = "contact";

        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = contact.name[0].toUpperCase();

        const info = document.createElement("div");
        info.className = "contact-info";

        const name = document.createElement("h3");
        name.textContent = contact.name;

        const phone = document.createElement("p");
        phone.textContent = contact.phone;

        info.append(name, phone);

        const button = document.createElement("button");
        button.className = "delete-btn";
        button.textContent = "Delete";

        button.onclick = () => {
            deleteContact(contacts.indexOf(contact));
        };

        item.append(avatar, info, button);
        list.appendChild(item);
    });
}

function deleteContact(index) {
    if (confirm("Delete this contact?")) {
        contacts.splice(index, 1);
        saveContacts();
        displayContacts();
    }
}

function saveContacts() {
    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );
}

displayContacts();