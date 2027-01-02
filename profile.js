/* StenoLipi Profile & Account Add-on
   Works with the Firebase compat SDK already used by the existing site.
   Add this script AFTER auth.js and Firebase compat scripts. */
(() => {
  "use strict";
  if (!window.firebase || !firebase.apps || !firebase.apps.length) {
    console.warn("StenoLipi Profile: Firebase app is not initialized.");
    return;
  }

  const auth = firebase.auth();
  const db = firebase.firestore();
  const $ = (sel, root=document) => root.querySelector(sel);
  const esc = (s="") => String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = "profile.css";
  document.head.appendChild(style);

  let currentUser = null;
  let userData = {};
  let activeTab = "overview";

  const launcher = document.createElement("button");
  launcher.id = "sl-profile-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Open profile and account menu");
  launcher.innerHTML = `<span class="sl-avatar">👤</span><span class="sl-launcher-label">My Account</span><span aria-hidden="true">⌄</span>`;
  document.body.appendChild(launcher);

  const panel = document.createElement("div");
  panel.id = "sl-profile-panel";
  panel.innerHTML = `
    <div class="sl-panel-backdrop" data-close></div>
    <section class="sl-panel-card" role="dialog" aria-modal="true" aria-label="User profile">
      <header class="sl-panel-head">
        <div><div class="sl-eyebrow">STENOLIPI ACCOUNT</div><h2>My Profile</h2></div>
        <button class="sl-icon-btn" type="button" data-close aria-label="Close">×</button>
      </header>
      <nav class="sl-tabs" aria-label="Profile navigation">
        <button data-tab="overview" class="is-active">Overview</button>
        <button data-tab="edit">Edit profile</button>
        <button data-tab="settings">Settings</button>
      </nav>
      <main id="sl-profile-content" class="sl-content"></main>
      <footer class="sl-panel-foot">
        <span>StenoLipi · Your learning space</span>
        <button class="sl-logout" type="button" id="sl-logout">Log out</button>
      </footer>
    </section>`;
  document.body.appendChild(panel);

  function initials(name, email) {
    const value = (name || email || "User").trim();
    return value.split(/\s+/).slice(0,2).map(x => x[0]).join("").toUpperCase();
  }
  function avatarMarkup(user) {
    return user.photoURL
      ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`
      : `<span>${esc(initials(user.displayName, user.email))}</span>`;
  }
  function openPanel(tab="overview") {
    activeTab = tab;
    panel.classList.add("is-open");
    document.body.classList.add("sl-profile-open");
    render();
  }
  function closePanel() {
    panel.classList.remove("is-open");
    document.body.classList.remove("sl-profile-open");
  }
  function setTab(tab) {
    activeTab = tab;
    panel.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.tab === tab));
    render();
  }
  function showMessage(message, type="info") {
    const box = $("#sl-message");
    if (!box) return;
    box.textContent = message;
    box.className = `sl-message sl-${type}`;
  }

  async function loadUserData(user) {
    try {
      const snap = await db.collection("users").doc(user.uid).get();
      userData = snap.exists ? snap.data() : {};
    } catch (e) {
      userData = {};
      console.warn("Could not load user profile document:", e);
    }
    updateLauncher();
    render();
  }
  function updateLauncher() {
    if (!currentUser) { launcher.hidden = true; return; }
    launcher.hidden = false;
    launcher.innerHTML = `<span class="sl-avatar">${avatarMarkup(currentUser)}</span><span class="sl-launcher-label">${esc(currentUser.displayName || "My Account")}</span><span aria-hidden="true">⌄</span>`;
  }

  function overviewHTML() {
    const name = currentUser.displayName || userData.name || "StenoLipi learner";
    const created = currentUser.metadata && currentUser.metadata.creationTime
      ? new Date(currentUser.metadata.creationTime).toLocaleDateString("en-IN", {day:"2-digit", month:"short", year:"numeric"})
      : "—";
    const status = userData.approved === true ? "Approved" : (userData.approved === false ? "Pending approval" : "Active account");
    return `
      <section class="sl-welcome">
        <div class="sl-profile-identity">
          <div class="sl-large-avatar">${avatarMarkup(currentUser)}</div>
          <div><div class="sl-eyebrow">WELCOME BACK</div><h3>${esc(name)}</h3><p>${esc(currentUser.email || "")}</p></div>
        </div>
        <span class="sl-status">${esc(status)}</span>
      </section>
      <div class="sl-card-grid">
        <article class="sl-info-card"><span class="sl-card-icon">✉</span><small>EMAIL ADDRESS</small><strong>${esc(currentUser.email || "Not available")}</strong></article>
        <article class="sl-info-card"><span class="sl-card-icon">♙</span><small>ACCOUNT CREATED</small><strong>${esc(created)}</strong></article>
        <article class="sl-info-card"><span class="sl-card-icon">⌁</span><small>ACCOUNT STATUS</small><strong>${esc(status)}</strong></article>
        <article class="sl-info-card"><span class="sl-card-icon">▣</span><small>USER ID</small><strong class="sl-uid">${esc(currentUser.uid)}</strong></article>
      </div>
      <section class="sl-section-card">
        <div class="sl-section-title"><div><h3>Learning dashboard</h3><p>Your StenoLipi practice at a glance</p></div><span class="sl-soft-tag">STUDENT</span></div>
        <div class="sl-stats-note"><span>✦</span><div><strong>Keep your practice consistent</strong><p>Your real practice statistics can be shown here when test history is connected to the profile module. No sample scores are displayed as real results.</p></div></div>
        <div class="sl-quick-actions">
          <button type="button" data-go="edit">Edit profile</button>
          <button type="button" data-go="settings" class="sl-secondary">Account settings</button>
        </div>
      </section>
      <div id="sl-message" class="sl-message" aria-live="polite"></div>`;
  }

  function editHTML() {
    const name = currentUser.displayName || userData.name || "";
    return `
      <section class="sl-section-card">
        <div class="sl-section-title"><div><h3>Personal information</h3><p>Update how your account appears on StenoLipi.</p></div></div>
        <form id="sl-edit-form" class="sl-form">
          <label>Full name<input name="name" maxlength="80" value="${esc(name)}" placeholder="Enter your full name" required></label>
          <label>Email address<input value="${esc(currentUser.email || "")}" disabled><small>Email changes are managed through your sign-in provider.</small></label>
          <label>Profile photo URL<input name="photoURL" type="url" value="${esc(currentUser.photoURL || "")}" placeholder="https://example.com/photo.jpg"><small>Use a public image URL. Leave blank to use your initials.</small></label>
          <button class="sl-primary" type="submit">Save changes</button>
          <div id="sl-message" class="sl-message" aria-live="polite"></div>
        </form>
      </section>`;
  }

  function settingsHTML() {
    return `
      <section class="sl-section-card">
        <div class="sl-section-title"><div><h3>Account settings</h3><p>Manage your account preferences and access.</p></div></div>
        <div class="sl-setting-row"><div><strong>Password</strong><p>Receive a secure password reset link by email.</p></div><button type="button" id="sl-reset-password" class="sl-secondary">Send reset link</button></div>
        <div class="sl-setting-row"><div><strong>Theme preference</strong><p>Choose the appearance of your account panel.</p></div><select id="sl-theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>
        <div class="sl-setting-row"><div><strong>Help & support</strong><p>Need help with your StenoLipi account?</p></div><a class="sl-link-btn" href="https://github.com/stenolipi/stenolipi.github.io/issues" target="_blank" rel="noopener">Contact support</a></div>
        <div class="sl-danger-zone"><strong>Sign out from this device</strong><p>Your account will be signed out on this browser.</p><button type="button" id="sl-logout-settings" class="sl-logout">Log out</button></div>
        <div id="sl-message" class="sl-message" aria-live="polite"></div>
      </section>`;
  }

  function render() {
    if (!currentUser) return;
    const content = $("#sl-profile-content");
    if (!content) return;
    content.innerHTML = activeTab === "edit" ? editHTML() : activeTab === "settings" ? settingsHTML() : overviewHTML();
    panel.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("is-active", b.dataset.tab === activeTab));
    content.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => setTab(b.dataset.go)));
    const form = $("#sl-edit-form");
    if (form) form.addEventListener("submit", saveProfile);
    const reset = $("#sl-reset-password");
    if (reset) reset.addEventListener("click", sendPasswordReset);
    const theme = $("#sl-theme");
    if (theme) {
      theme.value = localStorage.getItem("sl-profile-theme") || "system";
      theme.addEventListener("change", () => {
        localStorage.setItem("sl-profile-theme", theme.value);
        panel.classList.toggle("sl-force-dark", theme.value === "dark");
        panel.classList.toggle("sl-force-light", theme.value === "light");
      });
      panel.classList.toggle("sl-force-dark", theme.value === "dark");
      panel.classList.toggle("sl-force-light", theme.value === "light");
    }
    const logout = $("#sl-logout-settings");
    if (logout) logout.addEventListener("click", signOut);
  }

  async function saveProfile(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const photoURL = form.elements.photoURL.value.trim();
    if (!name) return showMessage("Please enter your name.", "error");
    try {
      const update = {displayName:name};
      if (photoURL) update.photoURL = photoURL;
      else update.photoURL = null;
      await currentUser.updateProfile(update);
      await db.collection("users").doc(currentUser.uid).set({
        name, photoURL: photoURL || "", email: currentUser.email || ""
      }, {merge:true});
      userData = {...userData, name, photoURL};
      updateLauncher();
      showMessage("Profile updated successfully.", "success");
      render();
      showMessage("Profile updated successfully.", "success");
    } catch (e) {
      showMessage(e.message || "Could not update profile.", "error");
    }
  }

  async function sendPasswordReset() {
    try {
      if (!currentUser.email) throw new Error("No email address is linked to this account.");
      await auth.sendPasswordResetEmail(currentUser.email);
      showMessage("Password reset link sent to " + currentUser.email, "success");
    } catch (e) {
      showMessage(e.message || "Could not send reset email.", "error");
    }
  }

  async function signOut() {
    if (!confirm("Are you sure you want to log out of StenoLipi?")) return;
    try {
      await auth.signOut();
      closePanel();
      launcher.hidden = true;
    } catch (e) {
      alert(e.message || "Logout failed. Please try again.");
    }
  }

  launcher.addEventListener("click", () => openPanel());
  panel.addEventListener("click", e => {
    if (e.target.matches("[data-close]")) closePanel();
    const tab = e.target.closest("[data-tab]");
    if (tab) setTab(tab.dataset.tab);
  });
  $("#sl-logout").addEventListener("click", signOut);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closePanel(); });

  auth.onAuthStateChanged(async user => {
    currentUser = user;
    if (!user) {
      userData = {};
      launcher.hidden = true;
      closePanel();
      return;
    }
    await loadUserData(user);
  });
})();