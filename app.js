/*
 * app.js — rendering, filtering, and self-check for the
 * Abliterated & Uncensored Model Index.
 *
 * Dependency-free, classic script (works from file:// with no build step).
 * All data comes from window.ABLITERATED_INDEX_DATA (data.js).
 *
 * Ground rules enforced here:
 * - Capability labels are rendered verbatim (no synonym substitution).
 * - Prices are rendered exactly as recorded; null values render "Unknown".
 * - Nothing is fetched, stored, or transmitted; the page is fully static.
 */
"use strict";

(function () {
  var DATA = window.ABLITERATED_INDEX_DATA;

  /* ---------- helpers ---------- */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  // Render a number exactly as recorded in the data. null/undefined => "Unknown".
  function fmtNumber(n) {
    if (n === null || n === undefined) return "Unknown";
    return String(n); // String() round-trips these catalog values exactly (e.g. 0.00375)
  }

  function fmtContext(n) {
    if (n === null || n === undefined) return "Unknown";
    return Number(n).toLocaleString("en-US") + " tokens";
  }

  function isAbliterated(model) {
    return model.name.indexOf("Abliterated") !== -1;
  }

  /* ---------- filters ---------- */

  function uniqueValues(key) {
    var seen = [];
    DATA.models.forEach(function (m) {
      var v = key === "tools" ? m.capabilities.tools : m[key];
      if (Array.isArray(v)) {
        v.forEach(function (x) {
          if (seen.indexOf(x) === -1) seen.push(x);
        });
      } else if (v !== null && v !== undefined && seen.indexOf(v) === -1) {
        seen.push(v);
      }
    });
    return seen.sort();
  }

  var ROUTE_LABELS = {
    api: "API",
    cli: "CLI",
    web_chat: "Web chat"
  };

  function buildFilterFieldset(fieldsetId, legendText, options, namePrefix) {
    var fs = document.getElementById(fieldsetId);
    options.forEach(function (opt) {
      var label = el("label", "filter-option");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.value = opt;
      input.name = namePrefix;
      input.addEventListener("change", applyFilters);
      label.appendChild(input);
      label.appendChild(document.createTextNode(ROUTE_LABELS[opt] || opt));
      fs.appendChild(label);
    });
  }

  function getChecked(name) {
    var boxes = document.querySelectorAll('input[name="' + name + '"]:checked');
    var out = [];
    boxes.forEach(function (b) { out.push(b.value); });
    return out;
  }

  function modelPassesFilters(model) {
    var families = getChecked("filter-family");
    if (families.length && families.indexOf(model.family) === -1) return false;

    var routes = getChecked("filter-route");
    if (routes.length) {
      for (var i = 0; i < routes.length; i++) {
        if (model.routes.indexOf(routes[i]) === -1) return false;
      }
    }

    var tools = getChecked("filter-tool");
    if (tools.length && tools.indexOf(model.capabilities.tools) === -1) return false;

    return true;
  }

  /* ---------- rendering ---------- */

  function renderPricing(model) {
    var table = el("table", "pricing");
    var caption = el("caption", null,
      "Catalog prices (USD per 1 million tokens, as recorded)");
    table.appendChild(caption);

    var thead = el("thead");
    var headRow = el("tr");
    ["Prompt tier", "Input", "Cached input", "Output"].forEach(function (h) {
      var th = el("th", null, h);
      th.setAttribute("scope", "col");
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = el("tbody");
    if (!model.pricing_tiers || model.pricing_tiers.length === 0) {
      var tr = el("tr");
      var td = el("td", null, "Unknown");
      td.colSpan = 4;
      tr.appendChild(td);
      tbody.appendChild(tr);
    } else {
      model.pricing_tiers.forEach(function (tier, idx) {
        var row = el("tr");
        var threshold = el("td");
        if (tier.minimum_prompt_tokens === null || tier.minimum_prompt_tokens === undefined) {
          threshold.textContent = "Unknown";
        } else if (idx === 0 && tier.minimum_prompt_tokens === 0) {
          threshold.textContent = "All prompts";
        } else {
          threshold.textContent =
            "At " + Number(tier.minimum_prompt_tokens).toLocaleString("en-US") +
            "+ prompt tokens";
        }
        row.appendChild(threshold);
        [tier.input_per_million, tier.cached_input_per_million, tier.output_per_million]
          .forEach(function (v) {
            var cell = el("td", "num", fmtNumber(v));
            row.appendChild(cell);
          });
        tbody.appendChild(row);
      });
    }
    table.appendChild(tbody);
    return table;
  }

  function renderCard(model) {
    var card = el("article", "model-card");
    card.setAttribute("data-model-id", model.id);

    card.appendChild(el("h3", null, model.name));
    card.appendChild(el("p", "model-id", model.id));

    var badges = el("ul", "badges");
    function badge(text, strong) {
      var li = el("li", "badge" + (strong ? " badge-strong" : ""));
      li.textContent = text;
      return li;
    }
    badges.appendChild(badge(model.family_name, true));
    badges.appendChild(badge("uncensored: true"));
    if (model.zdr === true) {
      badges.appendChild(badge("ZDR: true (upstream deployments only)", true));
    }
    // Capability labels verbatim:
    badges.appendChild(badge("tools: " + model.capabilities.tools));
    badges.appendChild(badge("vision: " + model.capabilities.vision));
    badges.appendChild(badge("streaming: " + model.capabilities.streaming));
    model.routes.forEach(function (r) {
      badges.appendChild(badge("route: " + (ROUTE_LABELS[r] || r)));
    });
    card.appendChild(badges);

    card.appendChild(renderPricing(model));

    var basis = model.pricing_tiers && model.pricing_tiers[0];
    var noteBits = ["Context: " + fmtContext(model.context_tokens)];
    if (basis) {
      noteBits.push("Price basis: " + basis.basis + " · scope: " + basis.scope);
    }
    noteBits.push("Price checked: " +
      (model.evidence.pricing_checked_at || "Unknown") +
      " · price evidence: " + (model.evidence.pricing_evidence || "Unknown"));
    card.appendChild(el("p", "meta-note", noteBits.join(" · ")));

    var links = el("p", "card-links");
    var a = el("a", null, "Catalog page: " + model.evidence.model_url);
    a.href = model.evidence.model_url;
    a.rel = "noopener";
    links.appendChild(a);
    card.appendChild(links);

    return card;
  }

  function applyFilters() {
    var abliterated = document.getElementById("list-abliterated");
    var other = document.getElementById("list-other");
    abliterated.textContent = "";
    other.textContent = "";

    var shown = 0;
    DATA.models.forEach(function (m) {
      if (!modelPassesFilters(m)) return;
      shown++;
      var target = isAbliterated(m) ? abliterated : other;
      target.appendChild(renderCard(m));
    });

    [abliterated, other].forEach(function (list, idx) {
      if (list.children.length === 0) {
        list.appendChild(el("p", "group-note",
          idx === 0
            ? "No “Abliterated”-named records match the current filters."
            : "No other uncensored-labelled records match the current filters."));
      }
    });

    document.getElementById("result-status").textContent =
      "Showing " + shown + " of " + DATA.models.length + " uncensored-labelled records.";
  }

  /* ---------- self-check ---------- */

  function selfCheck() {
    var results = [];
    function check(name, ok, detail) {
      results.push({ name: name, ok: ok, detail: detail || "" });
    }

    var models = DATA.models;

    // 1. Record set is exactly the uncensored subset.
    check("Only uncensored records included",
      models.length === DATA.meta.uncensored_model_count &&
      models.length === 8 &&
      models.every(function (m) { return m.uncensored === true; }),
      models.length + " records, all uncensored: true");

    // 2. Abliterated split is disjoint and complete.
    var abl = models.filter(isAbliterated);
    var oth = models.filter(function (m) { return !isAbliterated(m); });
    check("Abliterated split disjoint and complete",
      abl.length + oth.length === models.length &&
      abl.length === 5 && oth.length === 3 &&
      abl.every(function (m) { return m.name.indexOf("Abliterated") !== -1; }) &&
      oth.every(function (m) { return m.name.indexOf("Abliterated") === -1; }),
      abl.length + " named “Abliterated”, " + oth.length + " other uncensored");

    // 3. Capability labels are verbatim (from the closed catalog vocabulary).
    var allowed = ["supported", "unsupported", "unverified"];
    check("Capability labels verbatim",
      models.every(function (m) {
        return ["tools", "vision", "streaming"].every(function (k) {
          return allowed.indexOf(m.capabilities[k]) !== -1;
        });
      }),
      "values limited to supported / unsupported / unverified");

    // 4. Prices exact, with currency; unknowns remain unknown.
    check("Prices exact and currency-tagged",
      models.every(function (m) {
        return m.pricing_tiers.every(function (t) {
          return t.currency === "USD" &&
            typeof t.input_per_million === "number" &&
            typeof t.cached_input_per_million === "number" &&
            typeof t.output_per_million === "number";
        });
      }),
      "every tier numeric with currency USD; null would render Unknown");

    // 5. Unknown context renders as Unknown (Kimi K3.1 Pro Abliterated).
    var kimi = models.filter(function (m) { return m.id === "kimi-k3.1-pro-abliterated"; })[0];
    check("Unknown context stays Unknown",
      kimi && kimi.context_tokens === null && fmtContext(kimi.context_tokens) === "Unknown",
      "kimi-k3.1-pro-abliterated context_tokens: null");

    // 6. Rendered DOM prices round-trip exactly against the data.
    var roundTrip = true;
    document.querySelectorAll(".model-card").forEach(function (card) {
      var id = card.getAttribute("data-model-id");
      var model = models.filter(function (m) { return m.id === id; })[0];
      if (!model) { roundTrip = false; return; }
      card.querySelectorAll(".pricing tbody td.num").forEach(function (td) {
        // every rendered numeric cell must equal String(source value)
        var found = model.pricing_tiers.some(function (t) {
          return [t.input_per_million, t.cached_input_per_million, t.output_per_million]
            .some(function (v) { return fmtNumber(v) === td.textContent; });
        });
        if (!found) roundTrip = false;
      });
    });
    check("Rendered prices match data exactly", roundTrip);

    // 7. Model links use the catalog model_url per record.
    check("Model links per record",
      models.every(function (m) {
        return m.evidence.model_url === "https://nolimitsai.net/models/" + m.id;
      }));

    // 8. Deep links to safety and privacy pages are present.
    var hrefs = [];
    document.querySelectorAll("a[href]").forEach(function (a) { hrefs.push(a.getAttribute("href")); });
    check("Safety and privacy deep links present",
      hrefs.filter(function (h) { return h === "https://nolimitsai.net/safety"; }).length >= 2 &&
      hrefs.filter(function (h) { return h === "https://nolimitsai.net/privacy"; }).length >= 2);

    // 9. No external assets: scripts and stylesheets are local relative files.
    var externalAssets = [];
    document.querySelectorAll("script[src], link[rel='stylesheet'][href]").forEach(function (n) {
      var u = n.src || n.href;
      if (/^https?:\/\//i.test(u)) externalAssets.push(u);
    });
    check("No external assets (file:// compatible)", externalAssets.length === 0,
      externalAssets.length ? externalAssets.join(", ") : "all local");

    // 10. Disclosure visible in the DOM.
    var disclosures = document.querySelectorAll(".disclosure");
    check("Operated-by / commercial-interest disclosure visible",
      disclosures.length >= 2 &&
      Array.prototype.some.call(disclosures, function (d) {
        return /commercial provider/i.test(d.textContent);
      }));

    // 11. Filter behavior: select the "supported" tool status and confirm only
    //     matching records render; then reset and confirm full set returns.
    var toolBox = document.querySelector('input[name="filter-tool"][value="supported"]');
    var before = document.querySelectorAll(".model-card").length;
    if (toolBox) {
      toolBox.checked = true;
      applyFilters();
      var after = [];
      document.querySelectorAll(".model-card").forEach(function (c) {
        var id = c.getAttribute("data-model-id");
        var m = models.filter(function (x) { return x.id === id; })[0];
        after.push(m && m.capabilities.tools === "supported");
      });
      check("Filter by tool status works",
        after.length > 0 && after.every(Boolean) && after.length < before,
        after.length + " record" + (after.length === 1 ? "" : "s") +
        " with tools: supported");
      toolBox.checked = false;
      applyFilters();
      check("Filter reset restores full set",
        document.querySelectorAll(".model-card").length === models.length);
    } else {
      check("Filter by tool status works", false, "tool-status filter missing");
    }

    // Render results
    var list = document.getElementById("selfcheck-results");
    list.textContent = "";
    results.forEach(function (r) {
      var li = el("li", r.ok ? "check-pass" : "check-fail");
      li.textContent = r.name + (r.detail ? " — " + r.detail : "");
      list.appendChild(li);
    });
    var allPass = results.every(function (r) { return r.ok; });
    var summary = el("li", allPass ? "check-pass" : "check-fail");
    summary.textContent = "Self-check summary: " +
      results.filter(function (r) { return r.ok; }).length + " / " +
      results.length + " checks passed.";
    list.appendChild(summary);

    if (typeof console !== "undefined") {
      console[allPass ? "log" : "warn"]("[abliterated-index] self-check:",
        allPass ? "all checks passed" : "failures present");
      if (typeof console.table === "function") {
        console.table(results.map(function (r) {
          return { check: r.name, result: r.ok ? "pass" : "FAIL", detail: r.detail };
        }));
      }
    }
    return allPass;
  }

  /* ---------- init ---------- */

  function init() {
    buildFilterFieldset("family-filter", "Family", uniqueValues("family"), "filter-family");
    buildFilterFieldset("route-filter", "Route", uniqueValues("routes"), "filter-route");
    buildFilterFieldset("tool-filter", "Tool status", uniqueValues("tools"), "filter-tool");
    document.getElementById("filters").addEventListener("reset", function () {
      // reset fires before checkboxes clear; defer to next tick
      setTimeout(applyFilters, 0);
    });
    applyFilters();
    selfCheck();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();