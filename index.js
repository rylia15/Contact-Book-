const readline = require("readline");
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const contacts = [];

function menu() {
  console.log("\\n1. Add contact  2. View contacts  3. Search  4. Exit");
  rl.question("Choose an option: ", choice => {
    if (choice === "1") {
      rl.question("Name: ", name => {
        rl.question("Phone number: ", phone => {
          if (name.trim() && phone.trim()) {
            contacts.push({ name: name.trim(), phone: phone.trim() });
            console.log("Contact added.");
          } else {
            console.log("Both fields are required.");
          }
          menu();
        });
      });
    } else if (choice === "2") {
      if (!contacts.length) console.log("No contacts saved.");
      contacts.forEach(contact => console.log(`${contact.name} - ${contact.phone}`));
      menu();
    } else if (choice === "3") {
      rl.question("Search name: ", term => {
        const matches = contacts.filter(contact =>
          contact.name.toLowerCase().includes(term.trim().toLowerCase())
        );
        if (matches.length) matches.forEach(contact => console.log(`${contact.name} - ${contact.phone}`));
        else console.log("No matching contact found.");
        menu();
      });
    } else if (choice === "4") {
      rl.close();
    } else {
      console.log("Invalid choice.");
      menu();
    }
  });
}

menu();
