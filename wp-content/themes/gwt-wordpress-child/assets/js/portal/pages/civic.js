import { esc, safeUrl } from "../core/utils.js";
import {
  PERMITS,
  OBO_FORMS,
  HISTORY_ERAS,
  HISTORY_SIGNIFICANCE,
  CITY_PROFILE,
  CITY_RECOGNITIONS,
  EMERGENCY_NUMBERS
} from "../data/portal.js";
import { ICONS, pgHead, docRow, accordion, bindDocNotice } from "../components/ui.js";

export const CIVIC_PAGES = {
  permits: {
    title: "Business Permits and Licensing Portal",
    crumb: "Services",
    render() {
      return (
        pgHead("Services", "Business Permits and Licensing Portal", "City of Iloilo – Public Information & Business Center") +
        '<div class="pg">' +
        '<div class="hl">' +
        "<h2>Apply for or Renew a Business Permit</h2>" +
        "<p>Start your application online via the Iloilo City eLGU-BPLS Portal or visit the Iloilo City Business Center at City Hall.</p>" +
        '<a class="b2" href="' + esc(safeUrl(PERMITS.portalUrl)) + '" target="_blank" rel="noopener noreferrer">Access Official eLGU-BPLS Portal</a>' +
        "</div>" +
        '<div class="card sp">' +
        "<h3>Welcome to the Business Center</h3>" +
        "<p>Access complete information on business permits, local tax assessments, OBO endorsements, and renewal schedules for the City of Iloilo. Our Business Permits and Licensing Division ensures fast, transparent registration for micro, small, and enterprise businesses.</p>" +
        "</div>" +
        '<div class="sp">' +
        '<div class="tabs2" role="tablist" id="permit-tabs" aria-label="Permit checklist type">' +
        '<button type="button" role="tab" aria-selected="true" data-ptab="new">New Business Checklist</button>' +
        '<button type="button" role="tab" aria-selected="false" data-ptab="renew">Annual Renewal Checklist</button>' +
        "</div>" +
        '<div id="permit-checklist" class="card"></div>' +
        "</div>" +
        '<div class="g3 sp">' +
        PERMITS.cards.map((c) => {
          const url = safeUrl(c[2]);
          const ext = url.indexOf("https://") === 0 ? ' target="_blank" rel="noopener noreferrer"' : "";
          return (
            '<div class="card">' +
            '<div class="ico">' + ICONS[c[4]] + "</div>" +
            "<h3>" + esc(c[0]) + "</h3>" +
            "<p>" + esc(c[1]) + "</p>" +
            '<a class="lk" href="' + esc(url) + '"' + ext + ">" + esc(c[3]) + " &rarr;</a>" +
            "</div>"
          );
        }).join("") +
        "</div>" +
        '<div class="assist sp">' +
        "<h2>Need Assistance?</h2>" +
        "<p>Our Business Permits and Licensing Office and Offsite Payment Centers are ready to assist you.</p>" +
        '<div class="of"><strong>Office Hours:</strong> Monday to Friday, 8:00 AM – 5:00 PM</div>' +
        '<div class="g3">' +
        '<div class="card"><h3>Business Permit and Licensing Division</h3><p>Iloilo City Business Center, Iloilo City Hall, Plaza Libertad<br>Mobile: <a href="tel:+639097607108">0909 760 7108</a><br>Messenger: iloilocity bpld<br>Email: <a href="mailto:bpld_iloilocity@gmail.com">bpld_iloilocity@gmail.com</a></p></div>' +
        '<div class="card"><h3>Local Economic Development &amp; Investment Promotions Office</h3><p>Iloilo City Business Center<br>Tel: <a href="tel:+63333321368">(033) 332 1368</a><br>Email: <a href="mailto:investiniloilocity@gmail.com">investiniloilocity@gmail.com</a></p></div>' +
        '<div class="card"><h3>Offsite Payment Centers</h3><p>2/F Festive Walk Parade Bldg<br>2/F The Atrium<br>2/F Marymart Mall (food court area)<br>SM City Iloilo, South Wing, lower ground floor</p></div>' +
        "</div></div>" +
        "</div>"
      );
    },
    mount(root) {
      const box = root.querySelector("#permit-checklist");
      const tabs = root.querySelectorAll("#permit-tabs button");
      if (!box || !tabs.length) return;

      function showTab(key) {
        const d = PERMITS.checklists[key] || PERMITS.checklists["new"];
        box.innerHTML =
          "<h3>" + esc(d.title) + "</h3>" +
          '<ul class="nl">' +
          d.items.map((item, idx) => (
            "<li><strong>Step " + (idx + 1) + ":</strong> <span>" + esc(item) + "</span></li>"
          )).join("") +
          "</ul>";
      }

      tabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.getAttribute("data-ptab");
          tabs.forEach((other) => {
            other.setAttribute("aria-selected", other === btn ? "true" : "false");
          });
          showTab(key);
        });
      });

      showTab("new");
    }
  },

  obo: {
    title: "OBO Downloadable Forms",
    crumb: "Services",
    render() {
      return (
        pgHead("Services", "OBO Downloadable Forms", "Office of the Building Official — Application Forms & Requirement Checklists") +
        '<div class="pg">' +
        '<div class="tb">' +
        '<label class="sb">' + ICONS.srch + '<input id="obo-filter" type="search" placeholder="Search OBO permit forms (e.g. Occupancy, Solar, Mechanical)" aria-label="Filter OBO forms"></label>' +
        "</div>" +
        '<p class="cnt" id="obo-count"></p>' +
        '<div id="doc-notice" class="card" hidden style="margin-bottom:18px" role="status" aria-live="polite"></div>' +
        '<div id="obo-list"></div>' +
        "</div>"
      );
    },
    mount(root) {
      const input = root.querySelector("#obo-filter");
      const list = root.querySelector("#obo-list");
      const count = root.querySelector("#obo-count");

      function renderList(q) {
        const filtered = OBO_FORMS.filter((item) => (
          (item.name + " " + item.code + " " + item.note).toLowerCase().indexOf(q) > -1
        ));
        count.textContent = "Showing " + filtered.length + " of " + OBO_FORMS.length + " Office of the Building Official form categories";
        if (!filtered.length) {
          list.innerHTML = '<div class="card"><p>No OBO forms match "' + esc(q) + '". Try clearing your filter or browsing all permit categories.</p></div>';
          return;
        }
        list.innerHTML = filtered.map((item, idx) => {
          const body =
            '<div style="grid-column:1/-1"><p style="margin:0 0 10px">' + esc(item.note) + "</p></div>" +
            docRow(item.name + " – Application Form", "Office of the Building Official (" + item.code + ") · PDF") +
            docRow(item.name + " – Checklist of Requirements", "Office of the Building Official (" + item.code + ") · PDF");
          return accordion(item.name, body, idx === 0 && !q);
        }).join("");
      }

      if (input) {
        input.addEventListener("input", function () {
          renderList(this.value.trim().toLowerCase());
        });
      }
      bindDocNotice(root);
      renderList("");
    }
  },

  history: {
    title: "History of Iloilo City",
    crumb: "About Iloilo",
    render() {
      return (
        pgHead("About Iloilo", "History of Iloilo City", "From Pre-Colonial Irong-Irong and Queen Regent’s Most Loyal City to Modern Smart & Bike Capital") +
        '<div class="pg">' +
        '<div class="tabs2" role="tablist" id="ht" aria-label="About Iloilo City tabs">' +
        '<button type="button" role="tab" aria-selected="true" data-htab="0">Historical Timeline</button>' +
        '<button type="button" role="tab" aria-selected="false" data-htab="1">City Profile</button>' +
        '<button type="button" role="tab" aria-selected="false" data-htab="2">Vision &amp; Mission</button>' +
        '<button type="button" role="tab" aria-selected="false" data-htab="3">Recognitions</button>' +
        "</div>" +
        '<div id="hp0">' +
        '<div class="card"><h3>The Queen City of the South</h3><p>Iloilo City stands at the heart of Panay Island as one of the Philippines’ most storied civic, commercial, and educational capitals—blending centuries-old heritage with sustainable modern urbanism.</p></div>' +
        '<div class="tl">' +
        HISTORY_ERAS.map((item) => (
          '<div class="card"><h3>' + esc(item.era) + "</h3><p>" + esc(item.text) + "</p></div>"
        )).join("") +
        "</div>" +
        '<div class="sp"><h2>Pillars of Historical Significance</h2><div class="card">' +
        HISTORY_SIGNIFICANCE.map((sig) => (
          '<div class="ix">' + ICONS.bldg + "<div><strong>" + esc(sig[0]) + "</strong><p>" + esc(sig[1]) + "</p></div></div>"
        )).join("") +
        "</div></div>" +
        "</div>" +
        '<div id="hp1" hidden>' +
        '<div class="card"><h3>Iloilo City Profile</h3>' +
        '<ul class="nl">' +
        CITY_PROFILE.map((r) => "<li><strong>" + esc(r[0]) + "</strong><span>" + esc(r[1]) + "</span></li>").join("") +
        "</ul></div>" +
        "</div>" +
        '<div id="hp2" hidden>' +
        '<div class="g2">' +
        '<div class="card"><h3>City Vision</h3><p>A premier, livable, resilient, and sustainable heritage city in the Visayas—powered by transparent governance, green mobility, inclusive economic opportunity, and empowered Ilonggo families.</p></div>' +
        '<div class="card"><h3>City Mission</h3><p>To deliver responsive, citizen-first public services, uphold fiscal accountability, modernize civic infrastructure, and cultivate a safe, educated, and culturally vibrant Iloilo City where every resident thrives.</p></div>' +
        "</div>" +
        "</div>" +
        '<div id="hp3" hidden>' +
        '<div class="g2">' +
        CITY_RECOGNITIONS.map((rec) => (
          '<div class="card"><h3>' + esc(rec[0]) + "</h3><p>" + esc(rec[1]) + "</p></div>"
        )).join("") +
        "</div>" +
        "</div>" +
        "</div>"
      );
    },
    mount(root) {
      const btns = root.querySelectorAll("#ht button");
      btns.forEach((btn) => {
        btn.addEventListener("click", () => {
          btns.forEach((other, j) => {
            const selected = other === btn;
            other.setAttribute("aria-selected", selected ? "true" : "false");
            const panel = root.querySelector("#hp" + j);
            if (panel) panel.hidden = !selected;
          });
        });
      });
    }
  },

  contact: {
    title: "Contact Us",
    crumb: "Contact",
    render() {
      return (
        pgHead("Contact", "Contact Us & Emergency Directory", "Reach Iloilo City Hall, public service desks, and 24/7 emergency response hotlines") +
        '<div class="pg">' +
        '<div class="g3">' +
        '<div class="card"><h3>City Hall Address</h3><p>Iloilo City Hall, Plaza Libertad,<br>Iloilo City, Philippines 5000</p></div>' +
        '<div class="card"><h3>City Hall Hotline</h3><p><a class="lk" style="margin-top:0;font-size:18px" href="tel:+63333331111">(033) 333-1111</a></p><p style="margin-top:6px">Direct trunkline for citizen inquiries and department routing.</p></div>' +
        '<div class="card"><h3>Office Hours</h3><p>Monday to Friday<br>8:00 AM – 5:00 PM (PST)</p></div>' +
        "</div>" +
        '<div class="sp">' +
        "<h2>Emergency and Important Numbers</h2>" +
        '<div class="g3">' +
        EMERGENCY_NUMBERS.map((cat) => (
          '<div class="card">' +
          '<div class="emg-hd">' +
          '<span class="emg-ico emg-ico--' + esc(cat.variant) + '" aria-hidden="true">' + ICONS[cat.icon] + "</span>" +
          "<h3>" + esc(cat.group) + "</h3>" +
          "</div>" +
          '<ul class="nl">' +
          cat.items.map((row) => (
            "<li><strong>" + esc(row[0]) + "</strong>" +
            '<a class="emg-row" href="' + esc(safeUrl(row[2])) + '">' +
            ICONS.emgPhone +
            "<span>" + esc(row[1]) + "</span></a></li>"
          )).join("") +
          "</ul></div>"
        )).join("") +
        "</div>" +
        "</div>" +
        '<div class="sp">' +
        '<div class="card map-card">' +
        "<h3>Iloilo City Hall Location</h3>" +
        '<p style="margin-bottom:14px">Located at Plaza Libertad, Iloilo City, Philippines 5000 (10.6926° N, 122.5731° E).</p>' +
        '<iframe class="map-frame" title="Iloilo City Hall, Plaza Libertad Location Map" src="https://www.openstreetmap.org/export/embed.html?bbox=122.5665%2C10.6885%2C122.5795%2C10.6968&amp;layer=mapnik&amp;marker=10.6926%2C122.5731" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        '<div style="margin-top:14px"><a class="b2" href="https://www.openstreetmap.org/search?query=Iloilo%20City%20Hall" target="_blank" rel="noopener noreferrer">View on OpenStreetMap</a></div>' +
        "</div>" +
        "</div>" +
        '<div class="sp">' +
        "<h2>Get in Touch</h2>" +
        '<p style="margin:0 0 14px;color:var(--mut)">Send us a message on Facebook</p>' +
        '<a class="fb-contact-card" href="https://www.facebook.com/iloilocitygov/" target="_blank" rel="noopener noreferrer">' +
        '<span class="fb-badge" aria-hidden="true">' +
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z"/></svg>' +
        "</span>" +
        '<span style="flex:1;min-width:0"><strong style="display:block;font-size:1.05rem;color:var(--ink)">Iloilo City Government</strong><span style="display:block;font-size:0.9rem;color:var(--mut)">Click to message us on Facebook</span></span>' +
        '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4l5 5-5 5"/></svg>' +
        "</a>" +
        "</div>" +
        "</div>"
      );
    }
  }
};
