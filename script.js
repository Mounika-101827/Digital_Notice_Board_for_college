import { db } from "./firebase.js";
import {
  collection,
  getDocs,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const noticeList = document.getElementById("noticeList");
let allNotices = [];
let latestTime = null;

// Load all notices once from Firebase
async function loadNotices() {
  const q = query(
    collection(db, "notices"),
    orderBy("pinned", "desc"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  allNotices = [];
  latestTime = null;

  snapshot.forEach(doc => {
    const data = doc.data();
    allNotices.push(data);

    // Find latest notice time (for NEW tag)
    if (data.createdAt) {
      const t = data.createdAt.toMillis();
      if (!latestTime || t > latestTime) {
        latestTime = t;
      }
    }
  });
}

// Called when category dropdown changes
window.filterNotices = function (category) {
  noticeList.innerHTML = "";
  noticeList.style.display = "block";

  if (!category) {
    noticeList.style.display = "none";
    return;
  }

  const filtered =
    category === "All"
      ? allNotices
      : allNotices.filter(n => n.category === category);

  if (filtered.length === 0) {
    noticeList.innerHTML = "<p>No notices found</p>";
    return;
  }

  const now = new Date(); // ✅ CURRENT TIME

  filtered.forEach(n => {

    // ✅ EXPIRY CHECK (THIS IS THE NEW PART)
    if (n.expiryAt && n.expiryAt.toDate() < now) {
      return; // skip expired notice
    }

    const div = document.createElement("div");
    div.className = "notice-card";

    const isNewest =
      n.createdAt &&
      n.createdAt.toMillis() === latestTime;

    div.innerHTML = `
      <h3>
        ${n.title}
        ${n.pinned ? "📌" : ""}
        ${isNewest ? `<span class="new-badge">NEW</span>` : ""}
      </h3>

      ${n.imageUrl ? `<img src="${n.imageUrl}" class="notice-img">` : ""}

      <p>${n.description}</p>
      <small>${n.category} | ${n.date || ""}</small>
    `;

    noticeList.appendChild(div);
  });
};

// Load notices when page opens
loadNotices();