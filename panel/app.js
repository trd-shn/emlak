/* Portföy Avcısı — Ofis Paneli
 * Tüm veriler Supabase'te; silme = soft delete (deleted_at) + audit_log. */
const { createClient } = window.supabase;
const supabase = createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

let me = null; // { id, email, full_name, role }

/* ---------- Auth ---------- */
async function init() {
  const { data: session } = await supabase.auth.getSession();
  if (session?.session?.user) await afterLogin();
  bindEvents();
}

async function afterLogin() {
  const u = (await supabase.auth.getUser()).data.user;
  const { data: p } = await supabase.from("profiles").select("*").eq("id", u.id).single();
  me = p;
  document.getElementById("topbar").classList.remove("hidden");
  document.getElementById("authView").classList.add("hidden");
  document.getElementById("userInfo").textContent = `${me.full_name || me.email} (${me.role})`;
  if (me.role !== "admin") document.querySelector('[data-view="users"]').classList.add("hidden");
  await showView("listings");
}

function bindEvents() {
  document.getElementById("loginBtn").onclick = doLogin;
  document.getElementById("regBtn").onclick = doRegister;
  document.getElementById("logoutBtn").onclick = () => supabase.auth.signOut();
  document.querySelectorAll("nav button[data-view]").forEach(b =>
    b.onclick = () => showView(b.dataset.view));
  document.getElementById("addListingBtn").onclick = () => openModal("İlan Ekle/Güncelle", listingForm(), saveListing);
  document.getElementById("addLeadBtn").onclick = () => openModal("Lead Ekle", leadForm(), saveLead);
  document.getElementById("modalCancel").onclick = closeModal;
  document.getElementById("searchInput").oninput = renderListings;
  document.getElementById("statusFilter").onchange = renderListings;
}

async function doLogin() {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPass").value;
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  setMsg("authMsg", error?.message || "Giriş başarılı, gerekiyorsa onay e-postasını kontrol et.");
  if (!error) { document.getElementById("loginPass").value = ""; await afterLogin(); }
}

async function doRegister() {
  const full_name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPass").value;
  const { error } = await supabase.auth.signUp({ email, password, options: { data: { full_name } } });
  setMsg("regMsg", error?.message || "Kayıt alındı. E-posta onayı gerekebilir (Supabase ayarlarından).");
}

function setMsg(id, t) { document.getElementById(id).textContent = t; }

/* ---------- Views ---------- */
async function showView(name) {
  ["authView", "listingsView", "leadsView", "usersView", "auditView"].forEach(v =>
    document.getElementById(v).classList.add("hidden"));
  document.getElementById(name + "View").classList.remove("hidden");
  if (name === "listings") await renderListings();
  if (name === "leads") await renderLeads();
  if (name === "users") await renderUsers();
  if (name === "audit") await renderAudit();
}

/* ---------- Listings ---------- */
async function renderListings() {
  const q = document.getElementById("searchInput").value.trim();
  const st = document.getElementById("statusFilter").value;
  let sql = supabase.from("listings").select("*").is("deleted_at", null);
  if (st) sql = sql.eq("status", st);
  if (q) sql = sql.ilike("title", `%${q}%`);
  const { data, error } = await sql.order("created_at", { ascending: false });
  const box = document.getElementById("listingList");
  if (error) { box.innerHTML = `<p class="msg">${error.message}</p>`; return; }
  box.innerHTML = (data || []).map(l => `
    <div class="card">
      <h4>${esc(l.title || "(isimsiz)")}</h4>
      <div class="meta">Fiyat: ${l.price ?? "—"} · ${l.source} · ${new Date(l.created_at).toLocaleDateString("tr-TR")}</div>
      <span class="badge ${l.status}">${l.status}</span>
      ${l.url ? `<div class="meta"><a href="${esc(l.url)}" target="_blank" style="color:var(--acc)"> link</a></div>` : ""}
      <div class="card-actions">
        <button onclick="openModal('İlan Düzenle', listingForm(${JSON.stringify(l).replace(/'/g, "&#39;")}), saveListing)">Düzenle</button>
        <button class="btn-danger" onclick="softDelete('listings', '${l.id}')">Sil (arşivle)</button>
      </div>
    </div>`).join("");
}

function listingForm(l = {}) {
  return `
    <label>Başlık</label><input name="title" value="${esc(l.title || "")}" required>
    <label>URL</label><input name="url" value="${esc(l.url || "")}">
    <label>Fiyat</label><input name="price" value="${l.price ?? ""}" type="number">
    <label>Durum</label>
    <select name="status">
      ${["active", "sold", "cancelled", "archived"].map(s =>
        `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
    </select>
    <label>Notlar (JSON)</label><input name="detail" value="${esc(typeof l.detail === "object" ? JSON.stringify(l.detail) : l.detail || "")}" placeholder='{"il":"İstanbul","sehir":"Kadıköy"}'>`;
}

async function saveListing(form) {
  const v = Object.fromEntries(new FormData(form).entries());
  const detail = v.detail ? JSON.parse(v.detail) : null;
  if (form.dataset.id) {
    await supabase.from("listings").update({
      title: v.title, url: v.url, price: v.price || null,
      status: v.status, detail, updated_at: new Date().toISOString()
    }).eq("id", form.dataset.id);
    audit("update", "listings", form.dataset.id, { title: v.title });
  } else {
    const { data } = await supabase.from("listings").insert({
      owner_id: me.id, title: v.title, url: v.url,
      price: v.price || null, status: v.status, detail
    }).select("id").single();
    audit("insert", "listings", data.id, { title: v.title });
  }
  closeModal(); await renderListings();
}

/* ---------- Leads ---------- */
async function renderLeads() {
  const { data, error } = await supabase.from("leads").select("*, listings(title)").is("deleted_at", null).order("created_at", { ascending: false });
  const box = document.getElementById("leadList");
  if (error) { box.innerHTML = `<p class="msg">${error.message}</p>`; return; }
  box.innerHTML = (data || []).map(l => `
    <div class="card">
      <h4>${esc(l.note || "(not)")}</h4>
      <div class="meta">Ilan: ${esc(l.listings?.title || "—")} · <span class="badge ${l.status}">${l.status}</span></div>
      <div class="card-actions">
        <button onclick="openModal('Lead Düzenle', leadForm(${JSON.stringify(l).replace(/'/g, "&#39;")}), saveLead)">Düzenle</button>
        <button class="btn-danger" onclick="softDelete('leads', '${l.id}')">Sil (arşivle)</button>
      </div>
    </div>`).join("");
}

function leadForm(l = {}) {
  return `
    <label>Not</label><input name="note" value="${esc(l.note || "")}" required>
    <label>İlan ID (opsiyonel)</label><input name="listing_id" value="${l.listing_id || ""}" placeholder="uuid">
    <label>Durum</label>
    <select name="status">
      ${["new", "contacted", "deal", "closed", "archived"].map(s =>
        `<option ${l.status === s ? "selected" : ""}>${s}</option>`).join("")}
    </select>`;
}

async function saveLead(form) {
  const v = Object.fromEntries(new FormData(form).entries());
  if (form.dataset.id) {
    await supabase.from("leads").update({ note: v.note, status: v.status, listing_id: v.listing_id || null, updated_at: new Date().toISOString() }).eq("id", form.dataset.id);
    audit("update", "leads", form.dataset.id, { note: v.note });
  } else {
    const { data } = await supabase.from("leads").insert({ owner_id: me.id, note: v.note, status: v.status, listing_id: v.listing_id || null }).select("id").single();
    audit("insert", "leads", data.id, { note: v.note });
  }
  closeModal(); await renderLeads();
}

/* ---------- Users (admin) ---------- */
async function renderUsers() {
  const { data } = await supabase.from("profiles").select("*").order("created_at");
  document.getElementById("userList").innerHTML = `<div class="card"><table style="width:100%;border-collapse:collapse">
    <tr><th style="text-align:left;padding:6px">E-posta</th><th style="text-align:left;padding:6px">Ad</th><th style="text-align:left;padding:6px">Rol</th><th></th></tr>
    ${(data || []).map(u => `<tr>
      <td style="padding:6px">${esc(u.email)}</td><td style="padding:6px">${esc(u.full_name || "")}</td>
      <td style="padding:6px"><span class="badge ${u.role === "admin" ? "sold" : "new"}">${u.role}</span></td>
      <td style="padding:6px">${me.role === "admin" ? `<button onclick="setRole('${u.id}', '${u.role === "admin" ? "member" : "admin"}')">${u.role === "admin" ? "Üye yap" : "Admin yap"}</button>` : ""}</td></tr>`).join("")}
    </table></div>`;
}

async function setRole(id, role) {
  await supabase.from("profiles").update({ role }).eq("id", id);
  audit("update", "profiles", id, { role });
  await renderUsers();
}

/* ---------- Audit ---------- */
async function renderAudit() {
  const { data } = await supabase.from("audit_log").select("*").order("created_at", { ascending: false }).limit(100);
  document.getElementById("auditList").innerHTML = (data || []).map(a => `
    <div class="card">
      <div class="meta">${new Date(a.created_at).toLocaleString("tr-TR")} · <span class="badge ${a.action}">${a.action}</span> ${esc(a.entity || "")}</div>
      <div class="meta">${esc(JSON.stringify(a.meta || {}))}</div>
    </div>`).join("");
}

/* ---------- Soft delete + audit ---------- */
async function softDelete(table, id) {
  await supabase.from(table).update({ deleted_at: new Date().toISOString(), status: "archived", updated_at: new Date().toISOString() }).eq("id", id);
  audit("soft_delete", table, id, null);
  if (!document.getElementById("listingsView").classList.contains("hidden")) await renderListings();
  if (!document.getElementById("leadsView").classList.contains("hidden")) await renderLeads();
}

async function audit(action, entity, entity_id, meta) {
  await supabase.from("audit_log").insert({ actor_id: me.id, action, entity, entity_id, meta }).catch(() => {});
}

/* ---------- Modal ---------- */
function openModal(title, formHtml, saveFn) {
  document.getElementById("modalTitle").textContent = title;
  const form = document.getElementById("modalForm");
  form.innerHTML = formHtml;
  form.onsubmit = e => { e.preventDefault(); saveFn(form); };
  document.getElementById("modal").classList.remove("hidden");
}
function closeModal() { document.getElementById("modal").classList.add("hidden"); }

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

init();
