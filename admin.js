import { db } from "./firebase.js";
import { collection, addDoc }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.addNotice = async function () {
  const expiryDate = document.getElementById("expiryDate").value;
const expiryTime = document.getElementById("expiryTime").value;

  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const venue = document.getElementById("venue").value;
  const description = document.getElementById("description").value;
  const pinned = document.getElementById("pin").checked;
  const imageUrl = document.getElementById("imageUrl").value;

  if (!title || !description) {
    alert("Please fill title and description");
    return;
  }
  let expiryAt = null;

if (expiryDate && expiryTime) {
  expiryAt = new Date(`${expiryDate}T${expiryTime}`);
}

  await addDoc(collection(db, "notices"), {
  title,
  category,
  date,
  time,
  venue,
  description,
  pinned,
  imageUrl,
  expiryAt,          // ✅ NEW FIELD
  createdAt: new Date()
});


  alert("✅ Notice added successfully!");

  // Clear form
  document.getElementById("title").value = "";
  document.getElementById("description").value = "";
  document.getElementById("imageUrl").value = "";
  setTimeout(() => {
  window.location.href = "admin-board.html";
}, 800);
};