// Elisa marketing theme runtime, uploaded as theme-assets/elisa-marketing.js.
// Everything here is progressive enhancement: without JS the nav is visible,
// tab panels are stacked and the theme follows the OS preference.
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "elisa-theme";

  function store(value) {
    try {
      if (value) localStorage.setItem(KEY, value);
      else localStorage.removeItem(KEY);
    } catch (e) {}
  }

  function isDark() {
    var forced = root.getAttribute("data-theme");
    if (forced) return forced === "dark";
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function wireTheme() {
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    function sync() {
      var dark = isDark();
      for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute("aria-pressed", String(dark));
    }
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = isDark() ? "light" : "dark";
        // Back to "follow the system" when the choice matches the OS again.
        var system = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        if (next === system) {
          root.removeAttribute("data-theme");
          store(null);
        } else {
          root.setAttribute("data-theme", next);
          store(next);
        }
        sync();
      });
    }
    sync();
  }

  function wireNav() {
    var button = document.querySelector("[data-burger]");
    var nav = document.getElementById("site-nav");
    if (!button || !nav) return;
    function set(open) {
      button.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    button.addEventListener("click", function () {
      set(button.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        set(false);
        button.focus();
      }
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.closest && e.target.closest("a")) set(false);
    });
  }

  // <div class="tabs"><div class="panel"><h3>Label</h3>…</div>…</div>
  // → ARIA tabs (arrow keys, Home/End). Panels keep their heading for SEO and
  // screen readers; it is only hidden visually once the tablist exists.
  var tabsSeq = 0;
  function wireTabs() {
    var groups = document.querySelectorAll(".tabs");
    for (var g = 0; g < groups.length; g++) {
      var group = groups[g];
      var panels = [];
      for (var c = 0; c < group.children.length; c++) {
        if (group.children[c].classList.contains("panel")) panels.push(group.children[c]);
      }
      if (panels.length < 2) continue;
      var list = document.createElement("div");
      list.className = "tablist";
      list.setAttribute("role", "tablist");
      var label = group.getAttribute("data-label");
      if (label) list.setAttribute("aria-label", label);
      var tabs = [];
      tabsSeq++;
      panels.forEach(function (panel, i) {
        var heading = panel.querySelector("h3, h4");
        var id = "tab-" + tabsSeq + "-" + i;
        var tab = document.createElement("button");
        tab.type = "button";
        tab.id = id;
        tab.setAttribute("role", "tab");
        tab.textContent = heading ? heading.textContent : "Tab " + (i + 1);
        panel.id = panel.id || id + "-panel";
        panel.setAttribute("role", "tabpanel");
        panel.setAttribute("aria-labelledby", id);
        panel.setAttribute("tabindex", "0");
        tab.setAttribute("aria-controls", panel.id);
        list.appendChild(tab);
        tabs.push(tab);
      });
      function select(index, focus) {
        tabs.forEach(function (tab, i) {
          var on = i === index;
          tab.setAttribute("aria-selected", String(on));
          tab.tabIndex = on ? 0 : -1;
          panels[i].hidden = !on;
        });
        if (focus) tabs[index].focus();
      }
      (function (tabs, select) {
        tabs.forEach(function (tab, i) {
          tab.addEventListener("click", function () {
            select(i, false);
          });
          tab.addEventListener("keydown", function (e) {
            var n = tabs.length;
            var next = null;
            if (e.key === "ArrowRight") next = (i + 1) % n;
            else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
            else if (e.key === "Home") next = 0;
            else if (e.key === "End") next = n - 1;
            if (next !== null) {
              e.preventDefault();
              select(next, true);
            }
          });
        });
      })(tabs, select);
      group.insertBefore(list, group.firstChild);
      group.classList.add("is-ready");
      select(0, false);
    }
  }

  // Static contact form: ?topic=founding (etc.) fills the hidden topic field
  // and the subject of the mailto it opens. Unknown values are ignored.
  var TOPICS = ["demo", "founding", "engineer", "security", "self-managed", "fully-managed", "migration", "overview"];
  function wireTopic() {
    var form = document.querySelector("form[data-topic-form]");
    if (!form || !window.URLSearchParams) return;
    var topic = new URLSearchParams(window.location.search).get("topic");
    if (!topic || TOPICS.indexOf(topic) < 0) return;
    var field = form.querySelector('input[name="topic"]');
    if (field) field.value = topic;
    var action = form.getAttribute("action") || "";
    if (action.indexOf("mailto:") === 0 && action.indexOf("?") < 0) form.setAttribute("action", action + "?subject=" + encodeURIComponent("Elisa: " + topic));
  }

  // Pricing calculator. The price lists of the page hold the prices
  // ([data-bands="users"] and [data-bands="platform"], one li[data-upto]
  // per band), so a price changes in the page alone. Each user is billed at
  // the price of their band; the platform fee is the band of the user count
  // and applies only when we host. Without JS the calculator stays hidden.
  function readBands(kind) {
    var list = document.querySelector('[data-bands="' + kind + '"]');
    if (!list) return [];
    return Array.prototype.slice
      .call(list.querySelectorAll("li[data-upto]"))
      .map(function (li) {
        return { li: li, upto: Number(li.getAttribute("data-upto")), price: Number(li.getAttribute("data-price")) };
      })
      .filter(function (b) {
        return b.upto > 0 && b.price >= 0;
      })
      .sort(function (a, b) {
        return a.upto - b.upto;
      });
  }
  function bandOf(bands, n) {
    for (var i = 0; i < bands.length; i++) if (n <= bands[i].upto) return bands[i];
    return null;
  }
  function wireCalc() {
    var calc = document.querySelector("[data-calc]");
    var users = readBands("users");
    var platform = readBands("platform");
    if (!calc || !users.length) return;
    var max = users[users.length - 1].upto;
    var locale = calc.getAttribute("data-locale") || root.lang || "fr-FR";
    var currency = calc.getAttribute("data-currency") || "EUR";
    function money(value, cents) {
      try {
        return new Intl.NumberFormat(locale, {
          style: "currency",
          currency: currency,
          minimumFractionDigits: cents ? 2 : 0,
          maximumFractionDigits: cents ? 2 : 0,
        }).format(value);
      } catch (e) {
        return String(Math.round(value)) + " " + currency;
      }
    }
    function q(sel) {
      return calc.querySelector(sel);
    }
    var range = q("[data-calc-users]");
    var number = q("[data-calc-users-number]");
    var radios = calc.querySelectorAll("[data-calc-where]");
    if (!range || !number) return;
    range.max = String(max);
    function hosted() {
      for (var i = 0; i < radios.length; i++) if (radios[i].checked) return radios[i].value !== "self";
      return true;
    }
    function put(sel, text, hide) {
      var el = q(sel);
      if (!el) return;
      if (text !== null) el.textContent = text;
      if (hide !== undefined) el.hidden = hide;
    }
    function mark(bands, current) {
      bands.forEach(function (b) {
        b.li.classList.toggle("is-active", b === current);
      });
    }
    function render(n) {
      var quote = n > max;
      var withFee = hosted();
      var cost = 0;
      var prev = 0;
      users.forEach(function (b) {
        var take = Math.min(n, b.upto) - prev;
        if (take > 0) cost += take * b.price;
        prev = b.upto;
      });
      var feeBand = bandOf(platform, n);
      var fee = withFee && feeBand ? feeBand.price : 0;
      mark(users, quote ? null : bandOf(users, n));
      mark(platform, quote || !withFee ? null : feeBand);
      put("[data-calc-figures]", null, quote);
      put("[data-calc-quote]", null, !quote);
      if (quote) return;
      put("[data-calc-total]", money(cost + fee));
      put("[data-calc-users-cost]", money(cost));
      put("[data-calc-platform]", money(fee));
      put("[data-calc-platform-line]", null, !withFee);
      put("[data-calc-average]", money((cost + fee) / n, true));
    }
    function fromRange() {
      number.value = range.value;
      render(Number(range.value));
    }
    function fromNumber() {
      var n = Math.floor(Number(number.value));
      if (!(n >= 1)) return;
      range.value = String(Math.min(n, max));
      render(n);
    }
    range.addEventListener("input", fromRange);
    number.addEventListener("input", fromNumber);
    for (var i = 0; i < radios.length; i++) radios[i].addEventListener("change", fromNumber);
    calc.hidden = false;
    fromNumber();
  }

  // Hero run: the CSS animation plays once on load. Replay swaps the run for
  // a fresh copy, which restarts every animation in it; the button appears
  // once the run is over, and never when the visitor asks for less motion.
  var RUN_MS = 8600;
  function wireReplay() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var runs = document.querySelectorAll(".viz-live .lr");
    Array.prototype.forEach.call(runs, function (run) {
      function arm(node) {
        var button = node.querySelector("[data-replay]");
        if (!button) return;
        setTimeout(function () {
          button.hidden = false;
        }, RUN_MS);
        button.addEventListener("click", function () {
          var fresh = node.cloneNode(true);
          var b = fresh.querySelector("[data-replay]");
          if (b) b.hidden = true;
          node.parentNode.replaceChild(fresh, node);
          arm(fresh);
          var again = fresh.querySelector("[data-replay]");
          if (again) setTimeout(function () { again.focus(); }, RUN_MS + 50);
        });
      }
      arm(run);
    });
  }

  // Scroll stories: [data-scrub] is a tall block with a sticky stage. The
  // position through it (0..steps) marks every [data-s] reached (is-on, and
  // past [data-off]: off), the current caption (is-cur) and sets --p (0..1).
  // Not run with reduced motion: the CSS then shows the final state.
  function wireScrub() {
    var blocks = document.querySelectorAll("[data-scrub]");
    if (!blocks.length) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // A hint in each sticky stage says the block moves with the scroll; it
    // fades out once the story is over (is-end).
    var hintText = (root.lang || "").indexOf("fr") === 0 ? "Faites défiler" : "Scroll";
    var items = Array.prototype.map.call(blocks, function (el) {
      el.classList.add("is-live");
      var stage = el.firstElementChild;
      if (stage) {
        var hint = document.createElement("p");
        hint.className = "scroll-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.innerHTML = '<span class="scroll-mouse"></span>';
        hint.appendChild(document.createTextNode(hintText));
        stage.appendChild(hint);
      }
      return { el: el, n: Number(el.getAttribute("data-steps")) || 1, marks: el.querySelectorAll("[data-s]"), last: -1 };
    });
    var ticking = false;
    function update() {
      ticking = false;
      var vh = window.innerHeight;
      items.forEach(function (it) {
        var r = it.el.getBoundingClientRect();
        var run = Math.max(1, r.height - vh);
        var p = Math.min(1, Math.max(0, -r.top / run));
        var pos = Math.min(it.n - 0.001, p * it.n);
        if (Math.abs(pos - it.last) < 0.002) return;
        it.last = pos;
        it.el.style.setProperty("--p", p.toFixed(4));
        it.el.classList.toggle("is-end", p > 0.96);
        var cur = Math.floor(pos);
        for (var i = 0; i < it.marks.length; i++) {
          var m = it.marks[i];
          var s = Number(m.getAttribute("data-s"));
          var off = m.getAttribute("data-off");
          m.classList.toggle("is-on", pos >= s && !(off !== null && pos >= Number(off)));
          m.classList.toggle("is-cur", Math.floor(s) === cur && s === Math.floor(s));
        }
      });
    }
    function request() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();
  }

  // Reveal: [data-reveal] blocks fade in once when they enter the view.
  function wireReveal() {
    var els = document.querySelectorAll("[data-reveal]");
    if (!els.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    Array.prototype.forEach.call(els, function (el) {
      el.classList.add("is-armed");
      io.observe(el);
    });
  }

  // A link to a folded section (#id on a <details>) opens it.
  function openTarget() {
    var id = decodeURIComponent((window.location.hash || "").slice(1));
    var el = id && document.getElementById(id);
    if (el && el.tagName === "DETAILS") el.open = true;
  }

  // Campaign tracking (progressive enhancement, no cookie of its own).
  // 1. The utm_* of the landing URL are kept in sessionStorage for the visit.
  // 2. They are added to Calendly links, so a booking says which ad it came from.
  // 3. Clicks on calls to action push "cta_click" to the dataLayer (GTM → GA4),
  //    to see where visitors stop between the landing page and the booking.
  var UTM_KEY = "elisa-utm";
  var UTM_FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];

  function readUtm() {
    try {
      var raw = sessionStorage.getItem(UTM_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function captureUtm() {
    var params;
    try {
      params = new URLSearchParams(window.location.search);
    } catch (e) {
      return readUtm();
    }
    var found = null;
    for (var i = 0; i < UTM_FIELDS.length; i++) {
      var v = params.get(UTM_FIELDS[i]);
      if (v) {
        found = found || {};
        found[UTM_FIELDS[i]] = v.slice(0, 100);
      }
    }
    if (!found) return readUtm();
    found.landing_page = window.location.pathname;
    try {
      sessionStorage.setItem(UTM_KEY, JSON.stringify(found));
    } catch (e) {}
    return found;
  }

  function isCalendly(a) {
    return /(^|\.)calendly\.com$/i.test(a.hostname || "");
  }

  function tagCalendlyLinks(utm) {
    if (!utm) return;
    var links = document.querySelectorAll('a[href*="calendly.com"]');
    for (var i = 0; i < links.length; i++) {
      try {
        var url = new URL(links[i].href);
        for (var j = 0; j < UTM_FIELDS.length; j++) {
          var k = UTM_FIELDS[j];
          if (utm[k] && !url.searchParams.has(k)) url.searchParams.set(k, utm[k]);
        }
        links[i].href = url.toString();
      } catch (e) {}
    }
  }

  // Pages whose links count as calls to action, in every language.
  var CTA_PATH = /\/(fr\/)?(demo|contact|pricing|tarifs)\.html$/;

  function ctaKind(a) {
    if (isCalendly(a)) return "calendly";
    if (a.hostname !== window.location.hostname) return null;
    var m = CTA_PATH.exec(a.pathname || "");
    if (m) return m[2] === "tarifs" ? "pricing" : m[2];
    if (/(^|\s)btn(\s|$)/.test(a.className || "")) return "button";
    return null;
  }

  function wireTracking() {
    var utm = captureUtm();
    tagCalendlyLinks(utm);
    document.addEventListener(
      "click",
      function (e) {
        var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
        if (!a) return;
        var kind = ctaKind(a);
        if (!kind) return;
        var where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : "main";
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "cta_click",
          cta_kind: kind,
          cta_label: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 80),
          cta_location: where,
          cta_page: window.location.pathname,
        });
      },
      true
    );
  }

  function start() {
    openTarget();
    window.addEventListener("hashchange", openTarget);
    wireScrub();
    wireReveal();
    wireReplay();
    wireTopic();
    wireTheme();
    wireNav();
    wireTabs();
    wireCalc();
    wireTracking();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
