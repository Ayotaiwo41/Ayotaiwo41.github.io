/**
 * Coffee chat booking for Ayomide's portfolio.
 *
 * 1. The website asks for open times. Only start times are shared, never event details.
 * 2. A visitor requests one. You get an email with a private review link.
 * 3. You approve or decline. Approving creates the event, a Google Meet link and the invite.
 */

const TZ = "America/New_York";
const HOURS = { weekday: [15, 16, 17], weekend: [13, 14, 15, 16] }; // start hours, Eastern
const DAYS_AHEAD = 21;
const NOTICE_HOURS = 24;
const HOUR = 60 * 60 * 1000;
const MAX_PENDING = 20;

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.review) return reviewPage_(p.review);
  try {
    return json_({ ok: true, slots: openSlots_() });
  } catch (err) {
    console.error(err);
    return json_({ ok: false });
  }
}

function doPost(e) {
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return fail_("bad", "That request couldn't be read."); }
  if (d.website) return json_({ ok: true }); // a bot filled in the hidden field

  const name = line_(d.name, 80), email = line_(d.email, 120), topic = String(d.topic || "").trim().slice(0, 600);
  if (!name || !topic || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) {
    return fail_("bad", "Check your name, email and topic, then try again.");
  }

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return fail_("busy", "Someone else is booking right now. Try again in a moment.");
  try {
    const waiting = pending_();
    if (waiting.length >= MAX_PENDING) return fail_("full", "I have a lot of requests waiting. Try again in a few days.");
    if (waiting.some(r => r.email.toLowerCase() === email.toLowerCase())) {
      return fail_("already", "You already have a request waiting. I'll reply to that one first.");
    }
    if (openSlots_().indexOf(d.slot) < 0) return fail_("taken", "That time was just taken. Pick another one.");

    const token = Utilities.getUuid() + Utilities.getUuid().slice(0, 8);
    const req = { name: name, email: email, topic: topic, slot: d.slot };
    const props = PropertiesService.getScriptProperties();
    props.setProperty("req_" + token, JSON.stringify(req));
    try {
      const link = ScriptApp.getService().getUrl() + "?review=" + token;
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        replyTo: email,
        subject: "Coffee chat request: " + name + ", " + when_(d.slot),
        htmlBody: "<p><b>" + esc_(name) + "</b> (" + esc_(email) + ") would like to chat on <b>" + when_(d.slot) + "</b>.</p>" +
          "<p>" + esc_(topic).replace(/\n/g, "<br>") + "</p>" +
          '<p><a href="' + link + '">Approve or decline</a></p>',
      });
    } catch (err) {
      props.deleteProperty("req_" + token);
      throw err;
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return fail_("error", "Something went wrong on my side. Email me instead.");
  } finally {
    lock.releaseLock();
  }
}

/** Called by the review page's buttons. The token in your private link is what allows it. */
function decide(token, approve) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const props = PropertiesService.getScriptProperties(), key = "req_" + String(token);
    const raw = props.getProperty(key);
    if (!raw) return "This request was already answered or has expired.";
    const r = JSON.parse(raw), start = new Date(r.slot), end = new Date(start.getTime() + HOUR);

    if (approve !== true) {
      MailApp.sendEmail({
        to: r.email,
        subject: "About your coffee chat request",
        body: "Hi " + r.name + ",\n\nThank you for reaching out. " + when_(r.slot) +
          " doesn't work for me after all. Please pick another time on my site, or reply here with a few that suit you.\n\nAyomide",
      });
      props.deleteProperty(key);
      return "Declined. " + r.name + " has been emailed.";
    }

    if (start.getTime() < Date.now()) return "That time has already passed. Decline it to let " + r.name + " know.";
    if (busy_(start, end).length) return "You now have something else at that time. Decline it to let " + r.name + " know.";
    Calendar.Events.insert({
      summary: "Coffee chat: " + r.name + " and Ayomide",
      description: r.topic,
      start: { dateTime: start.toISOString(), timeZone: TZ },
      end: { dateTime: end.toISOString(), timeZone: TZ },
      attendees: [{ email: r.email }],
      conferenceData: { createRequest: { requestId: String(token), conferenceSolutionKey: { type: "hangoutsMeet" } } },
    }, "primary", { conferenceDataVersion: 1, sendUpdates: "all" });
    props.deleteProperty(key);
    return "Approved. " + r.name + " has a calendar invite with the Meet link.";
  } finally {
    lock.releaseLock();
  }
}

function openSlots_() {
  const now = Date.now(), earliest = now + NOTICE_HOURS * HOUR;
  const noon = Utilities.parseDate(Utilities.formatDate(new Date(now), TZ, "yyyy-MM-dd") + " 12:00", TZ, "yyyy-MM-dd HH:mm").getTime();
  const all = [];
  for (let d = 0; d <= DAYS_AHEAD; d++) {
    const day = new Date(noon + d * 24 * HOUR), date = Utilities.formatDate(day, TZ, "yyyy-MM-dd");
    const weekend = Number(Utilities.formatDate(day, TZ, "u")) > 5;
    (weekend ? HOURS.weekend : HOURS.weekday).forEach(h => {
      const t = Utilities.parseDate(date + " " + h + ":00", TZ, "yyyy-MM-dd HH:mm");
      if (t.getTime() >= earliest) all.push(t);
    });
  }
  if (!all.length) return [];
  const taken = busy_(all[0], new Date(all[all.length - 1].getTime() + HOUR))
    .concat(pending_().map(r => { const s = new Date(r.slot).getTime(); return [s, s + HOUR]; }));
  return all.filter(t => !taken.some(b => b[0] < t.getTime() + HOUR && b[1] > t.getTime())).map(t => t.toISOString());
}

function busy_(from, to) {
  const res = Calendar.Freebusy.query({ timeMin: from.toISOString(), timeMax: to.toISOString(), items: [{ id: "primary" }] });
  const cal = res.calendars.primary;
  if (cal.errors && cal.errors.length) throw new Error("Calendar could not be read");
  return (cal.busy || []).map(b => [new Date(b.start).getTime(), new Date(b.end).getTime()]);
}

/** Requests still waiting for an answer. Ones whose time has passed are cleared. */
function pending_() {
  const props = PropertiesService.getScriptProperties(), all = props.getProperties(), out = [];
  Object.keys(all).forEach(k => {
    if (k.indexOf("req_") !== 0) return;
    const r = JSON.parse(all[k]);
    if (new Date(r.slot).getTime() < Date.now()) props.deleteProperty(k); else out.push(r);
  });
  return out;
}

function reviewPage_(token) {
  const raw = PropertiesService.getScriptProperties().getProperty("req_" + token);
  const css = "<style>body{font:17px/1.5 sans-serif;max-width:520px;margin:40px auto;padding:0 20px}button{font:600 16px sans-serif;padding:14px 22px;margin:8px 8px 0 0;border-radius:8px;border:1px solid #1f4be0;background:#fff;color:#1f4be0}#y{background:#1f4be0;color:#fff}</style>";
  let html;
  if (!raw) html = css + "<p>This request was already answered or has expired.</p>";
  else {
    const r = JSON.parse(raw);
    html = css + "<h2>" + esc_(r.name) + "</h2><p>" + esc_(r.email) + "<br><b>" + when_(r.slot) + "</b></p><p>" + esc_(r.topic).replace(/\n/g, "<br>") +
      '</p><button id="y">Approve and send invite</button><button id="n">Decline</button><p id="m" role="status"></p><script>' +
      'const t="' + token.replace(/[^a-f0-9-]/gi, "") + '",m=document.getElementById("m"),bs=[document.getElementById("y"),document.getElementById("n")];' +
      'bs.forEach((b,i)=>b.onclick=()=>{bs.forEach(x=>x.disabled=true);m.textContent="Working on it.";' +
      'google.script.run.withSuccessHandler(s=>{m.textContent=s;if(/Decline it/.test(s))bs[1].disabled=false})' +
      '.withFailureHandler(()=>{m.textContent="That did not go through. Check your calendar, then try again.";bs.forEach(x=>x.disabled=false)}).decide(t,i===0)});</script>';
  }
  return HtmlService.createHtmlOutput(html).setTitle("Coffee chat request").addMetaTag("viewport", "width=device-width, initial-scale=1");
}

function when_(iso) { return Utilities.formatDate(new Date(iso), TZ, "EEEE, MMMM d 'at' h:mm a") + " Eastern"; }
function line_(s, n) { return String(s || "").replace(/[\r\n\t]+/g, " ").trim().slice(0, n); }
function esc_(s) { return String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";"); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function fail_(error, message) { return json_({ ok: false, error: error, message: message }); }

/** Run this once from the editor to grant access. It logs your open times. */
function setup() { console.log(openSlots_().map(when_).join("\n") || "No open times found."); }
