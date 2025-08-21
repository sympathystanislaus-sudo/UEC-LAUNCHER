/* app.js
   Main frontend logic for WASM Launcher
   (No sensitive data, just UI wiring)
*/

document.addEventListener("DOMContentLoaded", () => {
  // --- Utilities ---
  const qs = (sel, ctx=document) => ctx.querySelector(sel);
  const qsa = (sel, ctx=document) => [...ctx.querySelectorAll(sel)];
  const $contentSections = qsa(".page-section");

  // --- Navigation switching ---
  qsa("[data-section]").forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const target = link.getAttribute("data-section");
      if (!target) return;
      $contentSections.forEach(sec => sec.classList.remove("active"));
      qs(`#${target}`)?.classList.add("active");
      qsa("[data-section]").forEach(a => a.classList.remove("active"));
      link.classList.add("active");
    });
  });

  // --- Dynamic year and version ---
  qs("#year").textContent = new Date().getFullYear();
  try {
    const cfg = JSON.parse(qs("#client-config").textContent);
    qs("#app-version").textContent = cfg.appVersion || "0.0.0";
  } catch (err) {
    console.warn("Config parse error", err);
  }

  // --- Theme toggle and select ---
  const body = document.body;
  const themeToggle = qs("#theme-toggle");
  themeToggle?.addEventListener("click", () => {
    const current = body.dataset.theme || "auto";
    const next = current === "dark" ? "light" : current === "light" ? "auto" : "dark";
    body.dataset.theme = next;
    themeToggle.setAttribute("aria-pressed", next === "dark");
  });
  qs("#theme-select")?.addEventListener("change", e => {
    body.dataset.theme = e.target.value;
  });

  // --- Auth modal ---
  const authModal = qs("#auth-modal");
  qs("#btn-signin").addEventListener("click", () => authModal.showModal());
  qs("#auth-close").addEventListener("click", () => authModal.close());

  // Show email login fields
  qs("#email-signin").addEventListener("click", () => {
    qs("#auth-email-section").hidden = false;
  });

  // --- Welcome system ---
  const welcomeBtn = qs("#btn-welcome");
  welcomeBtn?.addEventListener("click", () => {
    const uname = qs(".user-name").textContent;
    alert(`Welcome, ${uname}!`);
  });

  // --- Smart search ---
  const smartSearch = qs("#smart-search");
  const searchBtn = qs("#search-btn");
  function performSearch(query) {
    alert("Searching for: " + query);
  }
  smartSearch?.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      performSearch(smartSearch.value);
    }
  });
  searchBtn?.addEventListener("click", () => performSearch(smartSearch.value));

  // --- WASM client launcher placeholders ---
  function loadClients() {
    const clientsList = qs("#clients-list");
    const tpl = qs("#client-card-tpl").content;
    const sampleClients = [
      {name: "Demo Client A", desc: "First WASM client", thumb: "https://via.placeholder.com/48", wasm: "clientA.wasm"},
      {name: "Demo Client B", desc: "Second WASM client", thumb: "https://via.placeholder.com/48", wasm: "clientB.wasm"}
    ];
    sampleClients.forEach(c => {
      const card = tpl.cloneNode(true);
      qs(".client-thumb", card).src = c.thumb;
      qs(".client-title", card).textContent = c.name;
      qs(".client-desc", card).textContent = c.desc;
      qs(".btn-launch-client", card).addEventListener("click", () => {
        alert("Launching " + c.name + " (placeholder, load " + c.wasm + ")");
        // Real code would load WebAssembly module here
      });
      clientsList.appendChild(card);
    });
  }
  loadClients();

  // --- Chat module basics ---
  const chatForm = qs("#chat-form");
  const chatInput = qs("#chat-input");
  const msgList = qs("#message-list");
  const msgTpl = qs("#message-tpl").content;

  chatForm?.addEventListener("submit", e => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    const msg = msgTpl.cloneNode(true);
    qs(".sender-name", msg).textContent = "You";
    qs(".timestamp", msg).textContent = new Date().toLocaleTimeString();
    qs(".message-content", msg).textContent = text;
    qs(".avatar", msg).src = "https://via.placeholder.com/32";
    msgList.appendChild(msg);
    chatInput.value = "";
    msgList.scrollTop = msgList.scrollHeight;
  });

  // Voice input button placeholder
  qs("#voice-btn")?.addEventListener("click", () => {
    alert("Voice input not implemented yet (placeholder)");
  });

  // --- Friends system basics ---
  const friendRequests = qs("#requests-list");
  const friendsList = qs("#friends-list-ul");
  function addFriend(name) {
    const li = document.createElement("li");
    li.textContent = name + " (online)";
    friendsList.appendChild(li);
  }
  qs("#btn-add-friend").addEventListener("click", () => {
    const name = prompt("Enter friend name:");
    if (name) {
      const req = document.createElement("li");
      req.textContent = name;
      const btnAccept = document.createElement("button");
      btnAccept.textContent = "Accept";
      btnAccept.addEventListener("click", () => {
        addFriend(name);
        req.remove();
      });
      req.appendChild(btnAccept);
      friendRequests.appendChild(req);
    }
  });

  // --- News system basics ---
  const newsFeed = qs("#news-feed");
  const newsTpl = qs("#news-item-tpl").content;
  const newsItems = [
    {title: "Launcher Update 0.1", excerpt: "Initial release of WASM launcher.", author: "Admin", date: "2025-08-21"},
    {title: "New Client Released", excerpt: "Try out Client B with new features.", author: "Moderator", date: "2025-08-20"}
  ];
  newsItems.forEach(n => {
    const el = newsTpl.cloneNode(true);
    qs(".news-title", el).textContent = n.title;
    qs(".news-excerpt", el).textContent = n.excerpt;
    qs(".news-author", el).textContent = n.author;
    qs(".news-date", el).textContent = n.date;
    newsFeed.appendChild(el);
  });

  // --- Downloads system basics ---
  const dlList = qs("#downloads-list");
  const dlTpl = qs("#download-item-tpl").content;
  const downloads = [
    {title: "Patch v1.0", desc: "Bug fixes", size: "12MB"},
    {title: "Skin Pack", desc: "Cool themes", size: "8MB"}
  ];
  downloads.forEach(d => {
    const el = dlTpl.cloneNode(true);
    qs(".download-title", el).textContent = d.title;
    qs(".download-desc", el).textContent = d.desc;
    qs(".download-size", el).textContent = d.size;
    qs(".btn-download", el).addEventListener("click", () => alert("Downloading " + d.title));
    dlList.appendChild(el);
  });

  // --- Profile system basics ---
  qs("#save-profile")?.addEventListener("click", () => {
    const uname = qs("#profile-displayname").value || "Guest";
    qs("#profile-username").textContent = uname;
    qs(".user-name").textContent = uname;
    alert("Profile saved");
  });

  // --- Support system basics ---
  qs("#btn-new-ticket")?.addEventListener("click", () => {
    const t = prompt("Enter support issue:");
    if (!t) return;
    const li = document.createElement("li");
    li.textContent = t + " (open)";
    qs("#tickets-list").appendChild(li);
  });

  // --- Forums system basics ---
  const forumsList = qs("#forums-list");
  const threadTpl = qs("#thread-tpl").content;
  const threads = [
    {title: "Welcome to Forums", excerpt: "Introduce yourself!", author: "Admin", date: "2025-08-20", replies: 2}
  ];
  threads.forEach(th => {
    const el = threadTpl.cloneNode(true);
    qs(".thread-title", el).textContent = th.title;
    qs(".thread-excerpt", el).textContent = th.excerpt;
    qs(".thread-author", el).textContent = th.author;
    qs(".thread-date", el).textContent = th.date;
    qs(".thread-replies", el).textContent = th.replies + " replies";
    forumsList.appendChild(el);
  });

  // --- Moderation placeholders ---
  qs("#btn-ban-user")?.addEventListener("click", () => alert("Ban user (placeholder)"));
  qs("#btn-suspend-user")?.addEventListener("click", () => alert("Suspend user (placeholder)"));
  qs("#btn-view-logs")?.addEventListener("click", () => alert("Show logs (placeholder)"));

  // --- Usage Insights (dummy data) ---
  const launchCount = qs("#launch-count");
  const activeUsers = qs("#active-users");
  let count = 0;
  qs("#btn-launch").addEventListener("click", () => {
    count++;
    launchCount.textContent = count;
    activeUsers.textContent = Math.floor(Math.random() * 10) + 1;
  });

  // --- Live wallpapers placeholder ---
  const wallGrid = qs("#live-wallpapers");
  if (wallGrid) {
    ["wall1.jpg","wall2.jpg","wall3.jpg"].forEach(src => {
      const div = document.createElement("div");
      div.style.background = `url(https://via.placeholder.com/200x120?text=${src}) center/cover`;
      div.style.borderRadius = "12px";
      div.style.height = "120px";
      wallGrid.appendChild(div);
    });
  }

  // --- Gesture / voice activation placeholders ---
  qs("#calibrate-gestures")?.addEventListener("click", () => {
    alert("Gesture calibration started");
  });
  qs("#calibrate-voice")?.addEventListener("click", () => {
    alert("Voice calibration started");
  });

});
// getMembership.js
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

export async function getMembership() {
  const user = auth.currentUser;
  if (!user) throw new Error('User not authenticated');

  const docRef = doc(db, 'users', user.uid);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return docSnap.data();
  } else {
    return null;
  }
}
