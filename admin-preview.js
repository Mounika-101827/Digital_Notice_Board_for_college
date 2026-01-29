import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  query,
  orderBy,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const noticeList = document.getElementById("noticeList");

async function loadAdminNotices() {
  noticeList.innerHTML = "";

  const q = query(
    collection(db, "notices"),
    orderBy("pinned", "desc"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    noticeList.innerHTML = "<p>No notices available</p>";
    return;
  }

  snapshot.forEach(d => {
    const n = d.data();
    const id = d.id; // document ID

    const div = document.createElement("div");
    div.className = "notice-card";

    div.innerHTML = `
      <!-- HEADER ROW -->
      <div class="notice-header">
        <h3>
          ${n.title}
          ${n.pinned ? "📌" : ""}
        </h3>

        <!-- SMALL ICON DELETE BUTTON -->
        <button class="delete-icon-btn" onclick="deleteNotice('${id}')">
          🗑️
        </button>
      </div>

      ${n.imageUrl ? `<img src="${n.imageUrl}" class="notice-img">` : ""}

      <p>${n.description}</p>
      <small>${n.category} | ${n.date || ""}</small>
    `;

    noticeList.appendChild(div);
  });
}

// DELETE FUNCTION
window.deleteNotice = async function (id) {
  const confirmDelete = confirm("Are you sure you want to delete this notice?");
  if (!confirmDelete) return;

  await deleteDoc(doc(db, "notices", id));
  alert("Notice deleted successfully");

  loadAdminNotices(); // refresh list
};

// Load on page open
loadAdminNotices();