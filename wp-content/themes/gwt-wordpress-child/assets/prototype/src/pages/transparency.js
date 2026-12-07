import { esc, safeUrl } from "../core/utils.js";
import { BIDS, LGSF_DATA, PPP_DATA, CHARTER_DIVISIONS } from "../data/portal.js";
import { ICONS, pgHead, docRow, accordion, bindDocNotice } from "../components/ui.js";

export const TRANSPARENCY_PAGES = {
  seal: {
    title: "Philippine Transparency Seal",
    crumb: "Transparency Seal",
    render() {
      const subViewEl = typeof document !== "undefined" ? document.getElementById("sub-view") : null;
      const fallbackBase =
        typeof window !== "undefined" && typeof window.ILOILO_PROTO_BASE === "string"
          ? window.ILOILO_PROTO_BASE.replace(/\/+$/, "") + "/"
          : "";
      const sealUrl =
        (subViewEl && subViewEl.getAttribute("data-tp-seal-url")) ||
        fallbackBase + "assets/iloilo-city-seal.png";

      const disclosures = [
        ["The agency’s mandates and functions, names of officials with their position and designation, and contact information", "#governance", "View Governance & Directory"],
        ["Annual reports and Local Government Support Fund utilization disclosures", "#lgsf", "View LGSF Reports"],
        ["Approved budgets and corresponding targets", "#lgsf", "View Budget Utilization"],
        ["Major programs and projects under the five key results areas of E.O. No. 43, s. 2011", "#ppp", "View Major Projects"],
        ["Program and project beneficiaries", "#charter", "View Citizen’s Charter"],
        ["Status of implementation and evaluation or assessment reports", "#lgsf", "View Status Reports"],
        ["Annual procurement plan, contracts awarded, and names of contractors, suppliers and consultants", "#bac", "View BAC Procurement Notices"]
      ];

      return (
        pgHead("Transparency Seal", "Philippine Transparency Seal", "A symbol of openness, Full Disclosure Policy compliance, and accountability in public service") +
        '<div class="pg">' +
        '<div class="card tp-seal-showcase">' +
        '<div class="tp-seal-emblem">' +
        '<img id="tp-seal" src="' + esc(sealUrl) + '" alt="Official Philippine Transparency Seal" width="160" height="160" decoding="async">' +
        "</div>" +
        '<div class="tp-seal-copy">' +
        '<span class="tp-seal-badge">Section 93, R.A. No. 10155 &middot; DBM NBC No. 542</span>' +
        "<h2>City Government of Iloilo &mdash; Official Transparency Seal</h2>" +
        "<p>The Philippine Transparency Seal is a badge of honor symbolizing a government agency’s commitment to openness, fiscal responsibility, and accountability in public service under the national Full Disclosure Policy.</p>" +
        "<p><strong>Symbolism of the Seal:</strong> A pearl buried inside a tightly shut shell is practically worthless. Government information is a pearl meant to be shared with the public to maximize its civic value. The open shell reveals a shining pearl&mdash;inviting every Ilonggo citizen to participate in governance.</p>" +
        "</div>" +
        "</div>" +
        '<div class="card sp">' +
        "<h3>Legal Basis: DBM National Budget Circular No. 542 &amp; R.A. No. 10155</h3>" +
        "<p><strong>Department of Budget and Management (DBM) National Budget Circular No. 542</strong>, issued on August 29, 2012, reiterates mandatory compliance by all national government offices, SUCs, GOCCs, GFIs, and local government units with <strong>Section 93 of the General Appropriations Act of 2012 (Republic Act No. 10155)</strong>.</p>" +
        '<h3 style="margin-top:20px">Section 93 Mandatory Disclosures</h3>' +
        '<ul class="nl">' +
        disclosures.map((row) => (
          "<li><strong>" + esc(row[0]) + "</strong>" +
          '<span><a class="lk" style="margin-top:4px" href="' + esc(safeUrl(row[1])) + '">' + esc(row[2]) + " &rarr;</a></span></li>"
        )).join("") +
        "</ul>" +
        "</div>" +
        "</div>"
      );
    }
  },

  ppp: {
    title: "Public-Private Partnership Projects",
    crumb: "Procurement Projects",
    render() {
      return (
        pgHead("Procurement Projects", "Public-Private Partnership (PPP) Projects", "Joint ventures, infrastructure concessions, and comparative proposal records open to public inspection") +
        '<div class="pg">' +
        '<div id="doc-notice" class="card" hidden style="margin-bottom:18px" role="status" aria-live="polite"></div>' +
        PPP_DATA.map((proj, idx) => {
          const docs = proj[1].map((docName) => docRow(proj[0] + " – " + docName, "422 KB · PDF")).join("");
          return accordion(proj[0], docs, idx === 0);
        }).join("") +
        "</div>"
      );
    },
    mount(root) {
      bindDocNotice(root);
    }
  },

  bac: {
    title: "Bids and Awards Committee",
    crumb: "Procurement Projects",
    wide: true,
    render() {
      return (
        pgHead("Procurement Projects", "Bids and Awards Committee (BAC)", "Requests for quotation, bid notices, and negotiated procurements publicly posted for record") +
        '<div class="pg wide">' +
        '<div class="tb">' +
        '<div class="chips" id="bf" role="group" aria-label="Filter bids by category">' +
        '<button type="button" aria-pressed="true" data-cat="All">All</button>' +
        '<button type="button" aria-pressed="false" data-cat="Goods">Goods</button>' +
        '<button type="button" aria-pressed="false" data-cat="Infrastructure">Infrastructure</button>' +
        "</div>" +
        '<label class="sb">' + ICONS.srch + '<input id="bq" type="search" placeholder="Search by project title or PR number (e.g. 24-145, Drainage, Trauma)" aria-label="Search BAC bids"></label>' +
        "</div>" +
        '<p class="cnt" id="bc"></p>' +
        '<div id="doc-notice" class="card" hidden style="margin-bottom:18px" role="status" aria-live="polite"></div>' +
        '<div id="bl" style="overflow-x:auto"></div>' +
        "</div>"
      );
    },
    mount(root) {
      let activeCat = "All";
      let query = "";
      const listEl = root.querySelector("#bl");
      const countEl = root.querySelector("#bc");
      const chips = root.querySelectorAll("#bf button");
      const searchInput = root.querySelector("#bq");

      function renderBids() {
        const matches = BIDS.filter((row) => {
          const catMatch = activeCat === "All" || row[3] === activeCat;
          const textMatch = !query || (row[0] + " " + row[1] + " " + row[2] + " " + row[3]).toLowerCase().indexOf(query) > -1;
          return catMatch && textMatch;
        });

        countEl.textContent = matches.length + " of " + BIDS.length + " verified bid notices shown (series 378 down to 365)";

        if (!matches.length) {
          listEl.innerHTML = '<div class="card"><p>No bids match your search. Try a different project title, category, or PR number.</p></div>';
          return;
        }

        listEl.innerHTML =
          '<table class="tbl">' +
          "<thead><tr>" +
          "<th>Ref #</th>" +
          "<th>Project Title &amp; PR Number</th>" +
          "<th>Category</th>" +
          "<th>Published</th>" +
          "<th>Closes</th>" +
          "<th>Document</th>" +
          "</tr></thead>" +
          "<tbody>" +
          matches.map((d) => (
            "<tr>" +
            '<td style="font-variant-numeric:tabular-nums"><strong>' + esc(d[0]) + "</strong></td>" +
            "<td><strong>" + esc(d[1]) + '</strong><br><span class="pr">PR: ' + esc(d[2]) + "</span></td>" +
            "<td>" + esc(d[3]) + "</td>" +
            "<td>" + esc(d[4]) + "</td>" +
            "<td>" + esc(d[5]) + "</td>" +
            '<td><button type="button" class="lk" style="background:none;border:0;padding:0;margin:0;cursor:pointer;font:inherit" data-doc-title="BAC Notice #' + esc(d[0]) + " – " + esc(d[1]) + '">Bid PDF</button></td>' +
            "</tr>"
          )).join("") +
          "</tbody></table>";
      }

      chips.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat") || "All";
          chips.forEach((other) => {
            other.setAttribute("aria-pressed", other === btn ? "true" : "false");
          });
          renderBids();
        });
      });

      if (searchInput) {
        searchInput.addEventListener("input", function () {
          query = this.value.trim().toLowerCase();
          renderBids();
        });
      }

      bindDocNotice(root);
      renderBids();
    }
  },

  charter: {
    title: "Citizen’s Charter",
    crumb: "Services",
    render() {
      return (
        pgHead("Services", "Citizen’s Charter", "Service steps, documentary requirements, fees, and guaranteed processing times under Republic Act No. 11032") +
        '<div class="pg">' +
        '<div id="doc-notice" class="card" hidden style="margin-bottom:18px" role="status" aria-live="polite"></div>' +
        '<div class="g3">' +
        CHARTER_DIVISIONS.map((div) => (
          '<div class="card cc">' +
          '<div class="ico">' + ICONS.pdf + "</div>" +
          "<h3>" + esc(div[0]) + "</h3>" +
          '<p style="margin-bottom:16px">' + esc(div[1]) + "</p>" +
          '<button type="button" class="b2" style="border:0;cursor:pointer;font:inherit" data-doc-title="' + esc(div[2]) + '">Request Official PDF</button>' +
          "</div>"
        )).join("") +
        "</div>" +
        '<div class="card sp">' +
        "<h3>Citizen’s Charter Service Pledge</h3>" +
        '<p>In accordance with the Ease of Doing Business and Efficient Government Service Delivery Act of 2018 (R.A. No. 11032), every Iloilo City office commits to <strong>3 working days</strong> for simple transactions, <strong>7 working days</strong> for complex transactions, and <strong>20 working days</strong> for highly technical applications. For feedback or complaints, call <a class="lk" style="margin-top:0" href="tel:+63333331111">(033) 333-1111</a>.</p>' +
        "</div>" +
        "</div>"
      );
    },
    mount(root) {
      bindDocNotice(root);
    }
  },

  lgsf: {
    title: "Local Government Support Funds",
    crumb: "Procurement Projects",
    render() {
      return (
        pgHead("Procurement Projects", "Local Government Support Funds (LGSF)", "Quarterly Fund Utilization Reports (LGSF-FUR) published for civic oversight") +
        '<div class="pg">' +
        '<div class="tb">' +
        '<label class="sb">' + ICONS.srch + '<input id="lq" type="search" placeholder="Search quarterly reports (e.g. 2026, 2025, 3rd Quarter)" aria-label="Search LGSF reports"></label>' +
        "</div>" +
        '<div id="doc-notice" class="card" hidden style="margin-bottom:18px" role="status" aria-live="polite"></div>' +
        '<div style="overflow-x:auto">' +
        '<table class="tbl">' +
        "<thead><tr><th>Report</th><th>Document</th></tr></thead>" +
        '<tbody id="lb"></tbody>' +
        "</table>" +
        "</div>" +
        '<p class="cnt" id="lc" style="margin-top:12px"></p>' +
        "</div>"
      );
    },
    mount(root) {
      const input = root.querySelector("#lq");
      const tbody = root.querySelector("#lb");
      const count = root.querySelector("#lc");

      function renderRows(q) {
        const rows = LGSF_DATA.filter((label) => label.toLowerCase().indexOf(q) > -1);
        if (!rows.length) {
          tbody.innerHTML = '<tr><td colspan="2">No LGSF reports match your search.</td></tr>';
        } else {
          tbody.innerHTML = rows.map((label) => {
            const title = "LGSF-FUR " + label;
            return (
              "<tr>" +
              "<td><strong>" + esc(title) + "</strong></td>" +
              '<td><button type="button" class="lk" style="background:none;border:0;padding:0;margin:0;cursor:pointer;font:inherit" data-doc-title="' + esc(title + ".pdf") + '">' + esc(title) + ".pdf</button></td>" +
              "</tr>"
            );
          }).join("");
        }
        count.textContent = "Showing " + rows.length + " of " + LGSF_DATA.length + " entries";
      }

      if (input) {
        input.addEventListener("input", function () {
          renderRows(this.value.trim().toLowerCase());
        });
      }
      bindDocNotice(root);
      renderRows("");
    }
  }
};
