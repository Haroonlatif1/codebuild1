import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase/SupabaseClient";
import { mergeCatalog, refreshCatalog, groupCourses, MENU_DEFAULTS, KIDS_AGES } from "./courseCatalog";
import { pkr } from "./courses";
import { CourseCover, ICON_KEYS } from "./CourseArt";

/**
 * Admin editor for every course page (/courses/:slug), the navbar menu and /courses.
 * Use it as a tab in the admin panel:   <CoursesAdmin showToast={showToast} />
 * or on its own page:                   /cbdadmin/courses   (route in App.js)
 * Needs the table from course_overrides.sql.
 */
const css = `
.cad{font-family:"Dosis",system-ui,sans-serif;color:rgba(255,255,255,.88)}
.cad *{box-sizing:border-box}
.cad-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;background:#0b0b14;border-bottom:1px solid rgba(255,255,255,.08)}
.cad-top b{font-size:15px;letter-spacing:.14em;text-transform:uppercase;color:#ffa500}
.cad-top a{font-size:12px;color:rgba(255,255,255,.6);text-decoration:none;border:1px solid rgba(255,255,255,.12);padding:6px 10px;border-radius:6px}
.cad-grid{display:grid;grid-template-columns:320px 1fr;gap:18px;align-items:start}
@media(max-width:900px){.cad-grid{grid-template-columns:1fr}}
.cad-list{border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.03);max-height:78vh;overflow:auto;position:sticky;top:10px}
@media(max-width:900px){.cad-list{position:static;max-height:300px}}
.cad-tools{padding:10px;position:sticky;top:0;background:#0c0c16;z-index:2;border-bottom:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;gap:8px}
.cad-in,.cad-ta,.cad-sel{width:100%;padding:9px 11px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.05);color:#fff;font:500 14px "Dosis",system-ui,sans-serif}
.cad-ta{min-height:86px;resize:vertical;line-height:1.5}
.cad-sel option{color:#000}
.cad-in:focus,.cad-ta:focus,.cad-sel:focus{outline:2px solid #ffa500;outline-offset:1px}
.cad-seg{display:flex;gap:6px}
.cad-seg button{flex:1;padding:7px;border-radius:7px;border:1px solid rgba(255,255,255,.15);background:none;color:#fff;font:700 11px "Dosis",sans-serif;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.cad-seg button.on{background:#ffa500;color:#0a0a0f;border-color:#ffa500}
.cad-gh{padding:8px 12px 4px;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.4)}
.cad-row{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;padding:10px 12px;background:none;border:0;border-left:3px solid transparent;color:#fff;font:600 14px "Dosis",sans-serif;cursor:pointer}
.cad-row:hover{background:rgba(255,255,255,.05)}
.cad-row.on{background:rgba(255,165,0,.1);border-left-color:#ffa500}
.cad-b{font-size:10px;padding:2px 7px;border-radius:99px;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.cad-b.ed{background:rgba(34,197,94,.18);color:#4ade80}.cad-b.hid{background:rgba(239,68,68,.18);color:#f87171}.cad-b.new{background:rgba(0,212,255,.15);color:#22d3ee}
.cad-form{border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.03);padding:20px}
.cad-form h2{font-size:1.35rem;margin:0 0 4px;color:#fff}
.cad-sub{font-size:13px;color:rgba(255,255,255,.55);margin:0 0 16px}
.cad-f{margin-bottom:14px}
.cad-f label{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.6);margin-bottom:5px;font-weight:700}
.cad-f small{display:block;color:rgba(255,255,255,.45);font-size:12px;margin-top:4px}
.cad-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media(max-width:600px){.cad-2{grid-template-columns:1fr}}
.cad-faq{border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:10px;margin-bottom:10px;display:grid;gap:8px}
.cad-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,.08);align-items:center}
.cad-btn{padding:10px 20px;border-radius:7px;border:1px solid #ffa500;background:none;color:#ffa500;font:800 12px "Dosis",sans-serif;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;text-decoration:none;display:inline-block}
.cad-btn.fill{background:#ffa500;color:#0a0a0f}
.cad-btn.red{border-color:#ef4444;color:#f87171}
.cad-btn.sm{padding:6px 12px;font-size:11px}
.cad-btn[disabled]{opacity:.5;cursor:default}
.cad-chk{display:flex;gap:10px;align-items:center;font-size:14px;cursor:pointer}
.cad-chk input{width:18px;height:18px;accent-color:#ffa500}
.cad-toast{position:fixed;right:18px;bottom:18px;padding:12px 18px;border-radius:9px;background:#14532d;color:#fff;font-weight:700;z-index:9999}
.cad-toast.err{background:#7f1d1d}
.cad-pic{display:grid;grid-template-columns:200px 1fr;gap:14px;align-items:start}
@media(max-width:600px){.cad-pic{grid-template-columns:1fr}}
.cad-pic-prev{aspect-ratio:4/3;border-radius:10px;overflow:hidden;border:1px solid rgba(255,255,255,.15);background:#0d0d1c}
.cad-pic-prev img,.cad-pic-prev svg{width:100%;height:100%;object-fit:cover;display:block}
.cad-pic-ctl{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.cad-thumbs{display:flex;flex-wrap:wrap;gap:10px}
.cad-th{position:relative;width:96px;height:72px;border-radius:8px;overflow:hidden;border:1px solid rgba(255,255,255,.15)}
.cad-th img{width:100%;height:100%;object-fit:cover}
.cad-th button{position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;border:0;background:rgba(0,0,0,.75);color:#fff;cursor:pointer;line-height:1}
.cad-th.add{display:grid;place-items:center;font-size:28px;color:#ffa500;border-style:dashed;cursor:pointer}
.cad-views{max-width:380px;margin-bottom:16px}
.cad-warn{padding:14px 16px;border-radius:10px;border:1px solid rgba(239,68,68,.4);background:rgba(239,68,68,.08);margin-bottom:16px;font-size:14px;line-height:1.55}
.cad-warn code{background:rgba(255,255,255,.1);padding:1px 6px;border-radius:4px}
`;

/** Resize to max 1400px wide and save as JPEG, so pages stay fast. */
const shrink = (file) => new Promise((res, rej) => {
  const img = new Image(), u = URL.createObjectURL(file);
  img.onload = () => {
    const k = Math.min(1, 1400 / img.width), cv = document.createElement("canvas");
    cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(u);
    cv.toBlob((b) => (b ? res(b) : rej(new Error("Could not read the image"))), "image/jpeg", 0.85);
  };
  img.onerror = () => rej(new Error("Could not read the image"));
  img.src = u;
});
const slugify = (t) => t.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
const RESERVED = ["kids", "adults"];

const toForm = (c) => ({
  slug: c.slug, custom: !!c.custom, audience: c.audience, grp: c.groupKey || c.group, menuLabel: c.menuName || "", inMenu: c.inMenu !== false,
  name: c.name || "", blurb: c.blurb || "", description: (c.desc || "").replace(/ \(draft\)$/, ""),
  duration: c.duration || "", tag: c.tag || "",
  learn: (c.learn || []).join("\n"),
  feePrice: c.fee ? String(c.fee.price) : "", feeOriginal: c.fee && c.fee.original ? String(c.fee.original) : "",
  faq: (c.faq || []).map((x) => ({ ...x })),
  seoTitle: c.seoTitle || "", seoDesc: c.seoDesc || "",
  icon: c.icon || "book", image: c.image || "", gallery: [...(c.gallery || [])], video: c.video || "",
  visible: !c.hidden,
});

const blank = (aud, grp) => ({
  slug: "", custom: true, audience: aud, grp: grp || "", name: "", blurb: "", description: "", duration: "", tag: "New",
  menuLabel: "", inMenu: true, learn: "", feePrice: "", feeOriginal: "", faq: [], seoTitle: "", seoDesc: "", icon: "book", image: "", gallery: [], video: "", visible: true,
});

export default function CoursesAdmin({ showToast }) {
  const standalone = !showToast;
  const [rows, setRows] = useState(null);
  const [menuRow, setMenuRow] = useState({});
  const [view, setView] = useState("courses");
  const [fatal, setFatal] = useState("");
  const [sel, setSel] = useState(null);          // slug, or "__new"
  const [form, setForm] = useState(null);
  const [aud, setAud] = useState("all");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  const toast = useCallback((m, err = false) => {
    if (showToast) showToast(m, err); else { setMsg({ m, err }); setTimeout(() => setMsg(null), 3200); }
  }, [showToast]);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("course_overrides").select("*");
    if (error) { setFatal(error.message); setRows([]); return; }
    const m = await supabase.from("site_menu").select("*").eq("key", "menu");
    setMenuRow(!m.error && m.data && m.data[0] && m.data[0].value ? m.data[0].value : {});
    setFatal(""); setRows(data || []);
  }, []);
  useEffect(() => { load(); }, [load]);

  const cat = useMemo(() => mergeCatalog(rows || [], menuRow), [rows, menuRow]);
  const rowOf = useCallback((slug) => (rows || []).find((r) => r.slug === slug), [rows]);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return cat.everything.filter((c) => (aud === "all" || c.audience === aud) && (!t || (c.name + " " + c.group).toLowerCase().includes(t)));
  }, [cat, aud, q]);
  const groups = useMemo(() => {
    const m = new Map(); list.forEach((c) => { if (!m.has(c.group)) m.set(c.group, []); m.get(c.group).push(c); }); return [...m.entries()];
  }, [list]);
  const adultGroupNames = useMemo(() => [...new Set(cat.everything.filter((c) => c.audience === "adults").map((c) => c.group))], [cat]);

  const [up, setUp] = useState(false);
  const upload = async (file, forSlug) => {
    if (!file) return "";
    if (!/^image\//.test(file.type)) { toast("Choose an image file", true); return ""; }
    setUp(true);
    try {
      const blob = await shrink(file);
      const path = `${forSlug || "new"}/${Date.now()}.jpg`;
      const { error } = await supabase.storage.from("course-images").upload(path, blob, { contentType: "image/jpeg", upsert: false });
      if (error) throw error;
      return supabase.storage.from("course-images").getPublicUrl(path).data.publicUrl;
    } catch (e) { toast("Upload failed: " + (e.message || e) + ". Did you run the updated course_overrides.sql?", true); return ""; }
    finally { setUp(false); }
  };

  const pick = (c) => { setSel(c.slug); setForm(toForm(c)); };
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    const f = form;
    if (!f.name.trim()) return toast("Course name is required", true);
    let slug = f.slug;
    if (sel === "__new") {
      slug = slugify(slug || f.name);
      if (!slug) return toast("Enter a URL name for the course", true);
      if (RESERVED.includes(slug) || cat.everything.some((c) => c.slug === slug)) return toast("That URL name is already used", true);
      if (f.audience === "adults" && !f.grp.trim()) return toast("Choose or type a group for this adult course", true);
    }
    const price = f.feePrice ? parseInt(f.feePrice, 10) : null, orig = f.feeOriginal ? parseInt(f.feeOriginal, 10) : null;
    if ((f.feePrice && !(price > 0)) || (f.feeOriginal && !(orig > 0))) return toast("Fees must be numbers", true);
    if (orig && price && orig < price) return toast("Regular fee must be higher than the offer fee", true);
    const existing = rowOf(slug);
    const payload = {
      slug, is_custom: sel === "__new" ? true : !!(existing && existing.is_custom),
      ...(sel === "__new" || (existing && existing.is_custom) ? { audience: f.audience, grp: f.audience === "adults" ? f.grp.trim() : null } : {}),
      menu_label: f.menuLabel.trim() || null, in_menu: f.inMenu,
      name: f.name.trim(), blurb: f.blurb.trim(), description: f.description.trim(), duration: f.duration.trim(), tag: f.tag.trim(),
      learn: f.learn.split("\n").map((x) => x.trim()).filter(Boolean),
      fee_price: price, fee_original: orig,
      faq: f.faq.map((x) => ({ q: x.q.trim(), a: x.a.trim() })).filter((x) => x.q && x.a),
      seo_title: f.seoTitle.trim() || null, seo_description: f.seoDesc.trim() || null,
      icon: f.icon, image: f.image.trim() || null, gallery: f.gallery.filter(Boolean), video: f.video.trim() || null,
      hidden: !f.visible, updated_at: new Date().toISOString(),
    };
    setBusy(true);
    const { error } = await supabase.from("course_overrides").upsert(payload, { onConflict: "slug" });
    setBusy(false);
    if (error) return toast("Save failed: " + error.message, true);
    await load(); await refreshCatalog();
    setSel(slug); setForm((x) => ({ ...x, slug }));
    toast("Saved. The website now shows this course with your changes.");
  };

  const reset = async () => {
    if (!window.confirm("Reset this course to the original text from the code? Your edits to it will be removed.")) return;
    setBusy(true);
    const { error } = await supabase.from("course_overrides").delete().eq("slug", sel);
    setBusy(false);
    if (error) return toast("Reset failed: " + error.message, true);
    await load(); await refreshCatalog();
    const c = mergeCatalog([]).everything.find((x) => x.slug === sel);
    if (c) setForm(toForm(c));
    toast("Course reset to the original.");
  };

  const remove = async () => {
    if (!window.confirm("Delete this course for good? Its page will stop working.")) return;
    setBusy(true);
    const { error } = await supabase.from("course_overrides").delete().eq("slug", sel);
    setBusy(false);
    if (error) return toast("Delete failed: " + error.message, true);
    await load(); await refreshCatalog(); setSel(null); setForm(null);
    toast("Course deleted.");
  };

  const cur = sel && sel !== "__new" ? cat.everything.find((c) => c.slug === sel) : null;
  const isCustom = sel === "__new" || (cur && cur.custom);
  const hasRow = sel && sel !== "__new" && !!rowOf(sel);

  return (
    <div className="cad">
      <style>{css}</style>
      {standalone && (
        <div className="cad-top"><b>CodeBuild Admin · Courses</b><a href="/cbdadmin">← Admin panel</a></div>
      )}
      <div style={{ padding: standalone ? 18 : 0 }}>
        {fatal && (
          <div className="cad-warn">
            Could not read the course table: <code>{fatal}</code><br />
            Run <code>course_overrides.sql</code> once in the Supabase SQL editor, then reload this page.
          </div>
        )}
        <p className="cad-sub" style={{ marginBottom: 14 }}>
          Edit any course, hide it, or add a new one. Changes appear on the navbar menu, the course page, the all-courses page and Google's course data. Fees left empty use the default fee list.
        </p>
        <div className="cad-seg cad-views" role="tablist" aria-label="Admin view">
          <button type="button" role="tab" aria-selected={view === "courses"} className={view === "courses" ? "on" : ""} onClick={() => setView("courses")}>Edit courses</button>
          <button type="button" role="tab" aria-selected={view === "menu"} className={view === "menu" ? "on" : ""} onClick={() => setView("menu")}>Menu layout</button>
        </div>
        {view === "menu" ? (
          rows === null ? <p className="cad-sub">Loading…</p> : <MenuLayout cat={cat} rows={rows || []} menuRow={menuRow} toast={toast} reload={async () => { await load(); await refreshCatalog(); }} />
        ) : (
        <div className="cad-grid">
          <aside className="cad-list" aria-label="Courses">
            <div className="cad-tools">
              <div className="cad-seg" role="group" aria-label="Filter">
                {[["all", "All"], ["kids", "Kids"], ["adults", "Adults"]].map(([k, l]) => <button key={k} type="button" className={aud === k ? "on" : ""} onClick={() => setAud(k)}>{l}</button>)}
              </div>
              <input className="cad-in" placeholder="Search courses" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search courses" />
              <button type="button" className="cad-btn fill sm" onClick={() => { setSel("__new"); setForm(blank(aud === "kids" ? "kids" : "adults", adultGroupNames[0])); }}>+ Add new course</button>
            </div>
            {rows === null && <p style={{ padding: 14 }}>Loading…</p>}
            {groups.map(([g, cs]) => (
              <div key={g}>
                <div className="cad-gh">{g}{g === "Kids Courses" ? ` · ${KIDS_AGES}` : ""}</div>
                {cs.map((c) => (
                  <button key={c.slug} type="button" className={`cad-row${sel === c.slug ? " on" : ""}`} onClick={() => pick(c)}>
                    <span>{c.name}</span>
                    <span>
                      {c.hidden && <span className="cad-b hid">Hidden</span>}
                      {!c.hidden && c.custom && <span className="cad-b new">Added</span>}
                      {!c.hidden && !c.custom && c.edited && <span className="cad-b ed">Edited</span>}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </aside>

          <section className="cad-form" aria-live="polite">
            {!form ? (
              <><h2>Choose a course</h2><p className="cad-sub">Pick a course on the left to edit its text, fee, FAQ and search settings, or add a new course.</p></>
            ) : (
              <>
                <h2>{sel === "__new" ? "New course" : form.name || "Course"}</h2>
                <p className="cad-sub">{sel === "__new" ? "Fill in the details and press Save." : <>Page address: <code>/courses/{sel}</code> (the address cannot change, so existing links keep working)</>}</p>

                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-name">Course name</label><input id="c-name" className="cad-in" value={form.name} onChange={(e) => set("name", e.target.value)} /></div>
                  <div className="cad-f"><label htmlFor="c-tag">Small label (optional)</label><input id="c-tag" className="cad-in" value={form.tag} onChange={(e) => set("tag", e.target.value)} placeholder="New, 7-day offer…" /></div>
                </div>

                {sel === "__new" && (
                  <div className="cad-2">
                    <div className="cad-f"><label htmlFor="c-slug">Page address</label><input id="c-slug" className="cad-in" value={form.slug} onChange={(e) => set("slug", slugify(e.target.value))} placeholder={slugify(form.name) || "python-for-beginners"} /><small>Shown as /courses/<b>{form.slug || slugify(form.name) || "…"}</b>. Letters, numbers and dashes only.</small></div>
                    <div className="cad-f"><label htmlFor="c-aud">Who is it for</label>
                      <select id="c-aud" className="cad-sel" value={form.audience} onChange={(e) => set("audience", e.target.value)}><option value="kids">Kids (ages 6–16)</option><option value="adults">Adults (16+)</option></select></div>
                  </div>
                )}
                {isCustom && form.audience === "adults" && (
                  <div className="cad-f"><label htmlFor="c-grp">Menu group</label>
                    <input id="c-grp" className="cad-in" list="cad-groups" value={form.grp} onChange={(e) => set("grp", e.target.value)} placeholder="Pick one or type a new group" />
                    <datalist id="cad-groups">{adultGroupNames.map((g) => <option key={g} value={g} />)}</datalist></div>
                )}

                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-ml">Name in the menu (optional)</label><input id="c-ml" className="cad-in" value={form.menuLabel} onChange={(e) => set("menuLabel", e.target.value)} placeholder="A shorter name, e.g. Web Dev" /><small>Empty = the course name.</small></div>
                  <div className="cad-f"><label>&nbsp;</label><label className="cad-chk" style={{ marginTop: 8 }}><input type="checkbox" checked={form.inMenu} onChange={(e) => set("inMenu", e.target.checked)} /> Show in the navbar menu and footer</label></div>
                </div>
                <div className="cad-f"><label htmlFor="c-blurb">Short line (shown in the menu and on cards)</label><input id="c-blurb" className="cad-in" value={form.blurb} onChange={(e) => set("blurb", e.target.value)} maxLength={110} /></div>
                <div className="cad-f"><label htmlFor="c-desc">Description</label><textarea id="c-desc" className="cad-ta" value={form.description} onChange={(e) => set("description", e.target.value)} /><small>Write one or two clear sentences about what students learn and who it is for. This is also used by search engines.</small></div>
                <div className="cad-f"><label htmlFor="c-learn">What students learn (one point per line)</label><textarea id="c-learn" className="cad-ta" value={form.learn} onChange={(e) => set("learn", e.target.value)} /></div>

                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-dur">Duration</label><input id="c-dur" className="cad-in" value={form.duration} onChange={(e) => set("duration", e.target.value)} placeholder="3 months, 7 days…" /></div>
                  <div />
                </div>
                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-fee">Fee now (PKR)</label><input id="c-fee" className="cad-in" inputMode="numeric" value={form.feePrice} onChange={(e) => set("feePrice", e.target.value.replace(/\D/g, ""))} placeholder="Leave empty for the default fee" />{form.feePrice && <small>Shown as {pkr(form.feePrice)}</small>}</div>
                  <div className="cad-f"><label htmlFor="c-fee2">Regular fee before discount (PKR, optional)</label><input id="c-fee2" className="cad-in" inputMode="numeric" value={form.feeOriginal} onChange={(e) => set("feeOriginal", e.target.value.replace(/\D/g, ""))} /></div>
                </div>

                <div className="cad-f">
                  <label>Main picture</label>
                  <div className="cad-pic">
                    <div className="cad-pic-prev"><CourseCover c={{ name: form.name, slug: sel === "__new" ? (form.slug || "new") : sel, icon: form.icon, audience: form.audience, image: form.image }} /></div>
                    <div className="cad-pic-ctl">
                      <label className="cad-btn sm" style={{ display: "inline-block", cursor: "pointer" }}>{up ? "Uploading…" : "Upload picture"}
                        <input type="file" accept="image/*" hidden disabled={up} onChange={async (e) => { const f = e.target.files[0]; e.target.value = ""; const u = await upload(f, sel === "__new" ? slugify(form.slug || form.name) : sel); if (u) set("image", u); }} /></label>
                      {form.image && <button type="button" className="cad-btn red sm" onClick={() => set("image", "")}>Remove</button>}
                      <input className="cad-in" placeholder="or paste an image link" value={form.image} onChange={(e) => set("image", e.target.value)} aria-label="Main picture link" />
                      <small>Landscape (4:3) works best. With no picture, the page shows a matching illustration.</small>
                    </div>
                  </div>
                </div>
                <div className="cad-f">
                  <label>More pictures (class photos, student projects)</label>
                  <div className="cad-thumbs">
                    {form.gallery.map((g, i) => (
                      <div className="cad-th" key={g + i}><img src={g} alt="" /><button type="button" aria-label={`Remove picture ${i + 1}`} onClick={() => set("gallery", form.gallery.filter((_, j) => j !== i))}>×</button></div>
                    ))}
                    <label className="cad-th add">{up ? "…" : "+"}
                      <input type="file" accept="image/*" multiple hidden disabled={up} onChange={async (e) => { const fs = [...e.target.files]; e.target.value = ""; const out = []; for (const f of fs.slice(0, 6)) { const u = await upload(f, sel === "__new" ? slugify(form.slug || form.name) : sel); if (u) out.push(u); } if (out.length) set("gallery", [...form.gallery, ...out].slice(0, 6)); }} /></label>
                  </div>
                  <small>Up to 6. They appear in "See it in action".</small>
                </div>
                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-vid">YouTube video link (optional)</label><input id="c-vid" className="cad-in" value={form.video} onChange={(e) => set("video", e.target.value)} placeholder="https://www.youtube.com/watch?v=…" /></div>
                  <div className="cad-f"><label htmlFor="c-ic">Icon (used when there is no picture)</label>
                    <select id="c-ic" className="cad-sel" value={form.icon} onChange={(e) => set("icon", e.target.value)}>{ICON_KEYS.map((k) => <option key={k} value={k}>{k}</option>)}</select></div>
                </div>

                <div className="cad-f">
                  <label>Extra questions and answers for this course</label>
                  {form.faq.map((x, i) => (
                    <div className="cad-faq" key={i}>
                      <input className="cad-in" placeholder="Question" value={x.q} aria-label={`Question ${i + 1}`} onChange={(e) => set("faq", form.faq.map((y, j) => (j === i ? { ...y, q: e.target.value } : y)))} />
                      <textarea className="cad-ta" style={{ minHeight: 64 }} placeholder="Answer" value={x.a} aria-label={`Answer ${i + 1}`} onChange={(e) => set("faq", form.faq.map((y, j) => (j === i ? { ...y, a: e.target.value } : y)))} />
                      <div><button type="button" className="cad-btn red sm" onClick={() => set("faq", form.faq.filter((_, j) => j !== i))}>Remove</button></div>
                    </div>
                  ))}
                  <button type="button" className="cad-btn sm" onClick={() => set("faq", [...form.faq, { q: "", a: "" }])}>+ Add a question</button>
                  <small>These appear with the standard questions on the course page and in its Google FAQ data.</small>
                </div>

                <div className="cad-2">
                  <div className="cad-f"><label htmlFor="c-st">Search title (optional)</label><input id="c-st" className="cad-in" value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} maxLength={70} /><small>{form.seoTitle.length}/70. Empty = made automatically from the course name.</small></div>
                  <div className="cad-f"><label htmlFor="c-sd">Search description (optional)</label><textarea id="c-sd" className="cad-ta" style={{ minHeight: 64 }} value={form.seoDesc} onChange={(e) => set("seoDesc", e.target.value)} maxLength={170} /><small>{form.seoDesc.length}/170. Empty = the description above.</small></div>
                </div>

                <label className="cad-chk"><input type="checkbox" checked={form.visible} onChange={(e) => set("visible", e.target.checked)} /> Show this course on the website</label>

                <div className="cad-btns">
                  <button type="button" className="cad-btn fill" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save changes"}</button>
                  {sel !== "__new" && <Link className="cad-btn" to={`/courses/${sel}`} target="_blank" rel="noopener noreferrer">View page</Link>}
                  {hasRow && !isCustom && <button type="button" className="cad-btn red" onClick={reset} disabled={busy}>Reset to original</button>}
                  {hasRow && isCustom && <button type="button" className="cad-btn red" onClick={remove} disabled={busy}>Delete course</button>}
                  <button type="button" className="cad-btn" onClick={() => { setSel(null); setForm(null); }}>Close</button>
                </div>
              </>
            )}
          </section>
        </div>
        )}
      </div>
      {msg && <div className={`cad-toast${msg.err ? " err" : ""}`} role="status">{msg.m}</div>}
    </div>
  );
}

/* ───────────────────────── Menu layout: order, groups and wording of the navbar ───────────────────────── */
const mcss = `
.cml{display:grid;gap:18px}
.cml-box{border:1px solid rgba(255,255,255,.1);border-radius:12px;background:rgba(255,255,255,.03);padding:18px}
.cml-box h2{font-size:1.1rem;margin:0 0 4px;color:#fff}
.cml-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:700px){.cml-2{grid-template-columns:1fr}}
.cml-cols{display:grid;grid-template-columns:1fr 1.6fr;gap:18px;align-items:start}@media(max-width:900px){.cml-cols{grid-template-columns:1fr}}
.cml-li{display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:8px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);margin-bottom:6px}
.cml-li.off{opacity:.55}
.cml-li .nm{flex:1;min-width:0;font-weight:600;font-size:14px;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cml-li label{display:flex;align-items:center;gap:5px;font-size:12px;color:rgba(255,255,255,.65);white-space:nowrap;cursor:pointer}
.cml-li input[type=checkbox]{accent-color:#ffa500}
.cml-ib{width:28px;height:28px;border-radius:6px;border:1px solid rgba(255,255,255,.2);background:none;color:#fff;cursor:pointer;line-height:1}
.cml-ib:disabled{opacity:.3;cursor:default}
.cml-li select{max-width:130px;padding:5px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.2);background:#0d0d18;color:#fff;font-size:12px}
.cml-gh{display:flex;gap:8px;align-items:center;margin:12px 0 8px}
.cml-gh input{flex:1;min-width:0}
.cml-bar{position:sticky;bottom:0;display:flex;gap:10px;align-items:center;padding:12px 0;background:#07070f}
`;
const SETTING_FIELDS = [
  ["coursesLabel", "Menu item name"],
  ["kidsTitle", "Kids section title"], ["kidsSub", "Kids section small text"], ["kidsIntro", "Kids section sentence"],
  ["adultsTitle", "Adults section title"], ["adultsSub", "Adults section small text"], ["adultsIntro", "Adults section sentence"],
  ["allLabel", "Link to all courses"], ["helpLabel", "WhatsApp help link"],
];

function MenuLayout({ cat, rows, menuRow, toast, reload }) {
  const fromCat = () => {
    const kidsList = cat.everything.filter((c) => c.audience === "kids").sort((a, b) => a.ord - b.ord);
    const groups = groupCourses(cat.everything.filter((c) => c.audience === "adults"), cat.groupOrder).map((g) => ({ key: g.key, name: g.name, slugs: g.courses.map((c) => c.slug) }));
    const inMenu = {}; cat.everything.forEach((c) => { inMenu[c.slug] = c.inMenu !== false; });
    return { s: { ...cat.menu }, kids: kidsList.map((c) => c.slug), groups, inMenu };
  };
  const [d, setD] = useState(fromCat);
  const [busy, setBusy] = useState(false);
  const info = (slug) => cat.everything.find((c) => c.slug === slug) || { name: slug };
  const swap = (arr, i, j) => { const a = [...arr]; [a[i], a[j]] = [a[j], a[i]]; return a; };
  const setS = (k, v) => setD((x) => ({ ...x, s: { ...x.s, [k]: v } }));

  const row = (slug, i, len, up, down, extra) => {
    const c = info(slug);
    return (
      <div className={`cml-li${d.inMenu[slug] ? "" : " off"}`} key={slug}>
        <button type="button" className="cml-ib" aria-label={`Move ${c.name} up`} disabled={i === 0} onClick={up}>↑</button>
        <button type="button" className="cml-ib" aria-label={`Move ${c.name} down`} disabled={i === len - 1} onClick={down}>↓</button>
        <span className="nm" title={c.name}>{c.menuName || c.name}{c.hidden ? " (hidden page)" : ""}</span>
        {extra}
        <label><input type="checkbox" checked={!!d.inMenu[slug]} onChange={(e) => setD((x) => ({ ...x, inMenu: { ...x.inMenu, [slug]: e.target.checked } }))} /> In menu</label>
      </div>
    );
  };

  const moveTo = (slug, gi) => setD((x) => ({ ...x, groups: x.groups.map((g, k) => ({ ...g, slugs: k === gi ? [...g.slugs.filter((s) => s !== slug), slug] : g.slugs.filter((s) => s !== slug) })) }));
  const addGroup = () => { const n = window.prompt("Name of the new group"); if (!n || !n.trim()) return; const key = n.trim(); if (d.groups.some((g) => g.key === key || g.name === key)) return toast("That group already exists", true); setD((x) => ({ ...x, groups: [...x.groups, { key, name: key, slugs: [] }] })); };

  const save = async () => {
    setBusy(true);
    const kidsBy = new Set(d.kids);
    const patches = [];
    d.kids.forEach((slug, i) => patches.push({ slug, sort_order: i * 10, in_menu: !!d.inMenu[slug], grp: null }));
    let n = 0;
    d.groups.forEach((g) => g.slugs.forEach((slug) => { patches.push({ slug, sort_order: n * 10, in_menu: !!d.inMenu[slug], grp: g.key }); n++; }));
    const want = patches.filter((p) => !kidsBy.has(p.slug) || true);
    // write only what changed
    const changed = want.filter((p) => { const c = info(p.slug); return c.ord !== p.sort_order || (c.inMenu !== false) !== p.in_menu || (c.audience === "adults" && c.groupKey !== p.grp); });
    const groupNames = {}; d.groups.forEach((g) => { if (g.name !== g.key) groupNames[g.key] = g.name; });
    const settings = {}; Object.entries(d.s).forEach(([k, v]) => { if (String(v).trim() !== String(MENU_DEFAULTS[k])) settings[k] = String(v).trim(); });
    const value = { settings, groupNames, groupOrder: d.groups.map((g) => g.key) };
    let err = null;
    if (changed.length) { const r = await supabase.from("course_overrides").upsert(changed, { onConflict: "slug" }); err = r.error; }
    if (!err) { const r = await supabase.from("site_menu").upsert({ key: "menu", value, updated_at: new Date().toISOString() }, { onConflict: "key" }); err = r.error; }
    setBusy(false);
    if (err) return toast("Save failed: " + err.message + ". Did you run the updated course_overrides.sql?", true);
    await reload();
    toast("Menu saved. The navbar and footer now use this layout.");
  };

  const reset = () => { if (window.confirm("Throw away the changes you have not saved?")) setD(fromCat()); };

  return (
    <div className="cml">
      <style>{mcss}</style>
      <div className="cml-box">
        <h2>Menu wording</h2>
        <p className="cad-sub">The titles and sentences in the Courses menu. Leave a box empty to go back to the original wording.</p>
        <div className="cml-2">
          {SETTING_FIELDS.map(([k, label]) => (
            <div className="cad-f" key={k}><label htmlFor={"ms-" + k}>{label}</label><input id={"ms-" + k} className="cad-in" value={d.s[k] || ""} placeholder={MENU_DEFAULTS[k]} onChange={(e) => setS(k, e.target.value)} /></div>
          ))}
        </div>
      </div>

      <div className="cml-cols">
        <div className="cml-box">
          <h2>{d.s.kidsTitle || "Kids"}</h2>
          <p className="cad-sub">Use the arrows to change the order. Untick "In menu" to remove a course from the menu and footer (its page stays online).</p>
          {d.kids.map((slug, i) => row(slug, i, d.kids.length, () => setD((x) => ({ ...x, kids: swap(x.kids, i, i - 1) })), () => setD((x) => ({ ...x, kids: swap(x.kids, i, i + 1) }))))}
        </div>

        <div className="cml-box">
          <h2>{d.s.adultsTitle || "Adults"}</h2>
          <p className="cad-sub">Rename a group, move groups up or down, and move a course to another group.</p>
          {d.groups.map((g, gi) => (
            <div key={g.key}>
              <div className="cml-gh">
                <button type="button" className="cml-ib" aria-label={`Move group ${g.name} up`} disabled={gi === 0} onClick={() => setD((x) => ({ ...x, groups: swap(x.groups, gi, gi - 1) }))}>↑</button>
                <button type="button" className="cml-ib" aria-label={`Move group ${g.name} down`} disabled={gi === d.groups.length - 1} onClick={() => setD((x) => ({ ...x, groups: swap(x.groups, gi, gi + 1) }))}>↓</button>
                <input className="cad-in" aria-label="Group name" value={g.name} onChange={(e) => setD((x) => ({ ...x, groups: x.groups.map((y, k) => (k === gi ? { ...y, name: e.target.value } : y)) }))} />
              </div>
              {g.slugs.length === 0 && <p className="cad-sub">Empty groups are not shown. Move a course here from another group.</p>}
              {g.slugs.map((slug, i) => row(slug, i, g.slugs.length,
                () => setD((x) => ({ ...x, groups: x.groups.map((y, k) => (k === gi ? { ...y, slugs: swap(y.slugs, i, i - 1) } : y)) })),
                () => setD((x) => ({ ...x, groups: x.groups.map((y, k) => (k === gi ? { ...y, slugs: swap(y.slugs, i, i + 1) } : y)) })),
                <select aria-label={`Move ${info(slug).name} to a group`} value={gi} onChange={(e) => moveTo(slug, Number(e.target.value))}>{d.groups.map((y, k) => <option key={y.key} value={k}>{y.name}</option>)}</select>))}
            </div>
          ))}
          <button type="button" className="cad-btn sm" onClick={addGroup}>+ New group</button>
        </div>
      </div>

      <div className="cml-bar">
        <button type="button" className="cad-btn fill" onClick={save} disabled={busy}>{busy ? "Saving…" : "Save menu"}</button>
        <button type="button" className="cad-btn" onClick={reset} disabled={busy}>Undo unsaved changes</button>
      </div>
    </div>
  );
}