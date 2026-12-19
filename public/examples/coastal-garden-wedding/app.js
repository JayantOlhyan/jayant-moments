/* Coastal Garden Soiree: Ananya & Dev (Standalone Exemplar #01 v2)
   Crafted by Jayant Moments (Powered by Jayant Systems) */
(function () {
  "use strict";

  var D = window.INVITATION_DATA || {};
  var params = new URLSearchParams(window.location.search);
  var skipGate = params.get("skip") === "1" || Boolean(location.hash);
  var rawGuest = (params.get("to") || params.get("guest") || "").trim();
  var guestName = rawGuest.replace(/\s+/g, " ").slice(0, 60);
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /* ------------------------------------------------------------------
     1. Toast Feedback
     ------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(message) {
    var toast = $("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  /* ------------------------------------------------------------------
     2. Populate Content from Editable window.INVITATION_DATA
     ------------------------------------------------------------------ */
  function hydrateFromConfig() {
    var c = D.couple || {};
    var w = D.wedding || {};

    if ($("gateMonogram")) $("gateMonogram").textContent = c.monogram || "A & D";
    if ($("gateCoupleLine")) $("gateCoupleLine").textContent = (c.shortA || "Ananya") + " & " + (c.shortB || "Dev");
    if ($("heroNameA")) $("heroNameA").textContent = c.shortA || "Ananya";
    if ($("heroNameB")) $("heroNameB").textContent = c.shortB || "Dev";
    if ($("heroDateHeadline")) $("heroDateHeadline").textContent = w.dateHeadline || "";
    if ($("heroVenueShort")) $("heroVenueShort").textContent = (w.venueName || "") + ", North Goa";
    if ($("familyPartnerA")) $("familyPartnerA").textContent = c.partnerA || "";
    if ($("familyParentsA")) $("familyParentsA").textContent = c.parentsA || "";
    if ($("familyPartnerB")) $("familyPartnerB").textContent = c.partnerB || "";
    if ($("familyParentsB")) $("familyParentsB").textContent = c.parentsB || "";
    if ($("venueHeading")) $("venueHeading").textContent = w.venueName || "";
    if ($("venueAddress")) $("venueAddress").textContent = w.venueLocation || "";

    var mapExternal = $("mapsExternalLink");
    if (mapExternal && w.mapQuery) {
      mapExternal.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(w.mapQuery);
    }

    if (guestName && $("guestGreeting")) {
      var ribbon = $("guestGreeting");
      ribbon.textContent = "Warmly inviting " + guestName;
      ribbon.hidden = false;
      if ($("rsvpName")) $("rsvpName").value = guestName;
    }

    if (D.keepsakeNote) {
      if ($("scratchKicker")) $("scratchKicker").textContent = D.keepsakeNote.kicker || "";
      if ($("scratchMessage")) $("scratchMessage").textContent = D.keepsakeNote.message || "";
      if ($("scratchSign")) $("scratchSign").textContent = D.keepsakeNote.signature || "";
    }

    renderStory();
    renderCeremonies();
    renderVenueDirectory();
    renderHospitality();
    renderRsvpOptions();
    renderCompliments();
  }

  function renderStory() {
    var list = $("storyList");
    if (!list || !Array.isArray(D.story)) return;
    list.innerHTML = D.story
      .map(function (step) {
        return (
          '<article class="story-card reveal">' +
          '<p class="story-year">' + escapeHtml(step.year) + "</p>" +
          '<h3 class="story-title">' + escapeHtml(step.title) + "</h3>" +
          '<p class="story-detail">' + escapeHtml(step.detail) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderCeremonies() {
    var tabs = $("ceremonyTabs");
    var stack = $("ceremonyList");
    var items = D.ceremonies || [];
    if (!tabs || !stack || !items.length) return;

    var filterItems = [{ id: "all", label: "All four" }].concat(
      items.map(function (item) {
        return { id: item.id, label: item.filterLabel };
      })
    );

    tabs.innerHTML = filterItems
      .map(function (tab, index) {
        return (
          '<button type="button" role="tab" class="filter-tab" data-filter="' +
          escapeHtml(tab.id) +
          '" aria-selected="' +
          (index === 0 ? "true" : "false") +
          '">' +
          escapeHtml(tab.label) +
          "</button>"
        );
      })
      .join("");

    stack.innerHTML = items
      .map(function (ceremony, index) {
        var reversed = index % 2 === 1 ? " is-reversed" : "";
        var attire = ceremony.attire || {};
        var mapHref = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ceremony.mapQuery || ceremony.venue);
        var swatchMarkup = (attire.swatches || [])
          .map(function (sw, sIdx) {
            return (
              '<button type="button" class="swatch-btn" data-mood="' +
              escapeHtml(sw.mood) +
              '" data-name="' +
              escapeHtml(sw.name) +
              '" aria-pressed="' +
              (sIdx === 0 ? "true" : "false") +
              '">' +
              '<span class="swatch-chip" style="background: var(' +
              escapeHtml(sw.token) +
              ')" aria-hidden="true"></span>' +
              "<span>" +
              escapeHtml(sw.name) +
              "</span></button>"
            );
          })
          .join("");

        var initialMood = attire.swatches && attire.swatches[0]
          ? attire.swatches[0].name + ": " + attire.swatches[0].mood
          : "";

        return (
          '<article class="ceremony-spread' + reversed + ' reveal" data-ceremony="' + escapeHtml(ceremony.id) + '" style="--ceremony-accent: var(' + escapeHtml(ceremony.accentVar || "--gold-ink") + ')">' +
          '<div class="ceremony-media">' +
          '<div class="arch-photo-frame">' +
          '<img src="' + escapeHtml(ceremony.image) + '" alt="' + escapeHtml(ceremony.imageAlt) + '" loading="lazy" width="864" height="1152">' +
          "</div></div>" +
          '<div class="ceremony-copy">' +
          '<div class="ceremony-header-row">' +
          '<span class="ceremony-num">' + escapeHtml(ceremony.number || ("0" + (index + 1))) + "</span>" +
          '<h3 class="ceremony-title">' + escapeHtml(ceremony.title) + "</h3>" +
          "</div>" +
          '<div class="ceremony-meta-grid">' +
          '<div><p class="meta-label">Date</p><p class="meta-value">' + escapeHtml(ceremony.dateLabel) + "</p></div>" +
          '<div><p class="meta-label">Time</p><p class="meta-value">' + escapeHtml(ceremony.timeLabel) + "</p></div>" +
          '<div><p class="meta-label">Venue location</p><p class="meta-value">' + escapeHtml(ceremony.venue) + '</p><p class="meta-address">' + escapeHtml(ceremony.address || "") + "</p></div>" +
          '<div><p class="meta-label">Dress theme</p><p class="meta-value">' + escapeHtml(attire.title || "") + "</p></div>" +
          "</div>" +
          '<p class="ceremony-desc">' + escapeHtml(ceremony.description) + "</p>" +
          '<div class="lookbook-box">' +
          '<div class="lookbook-head">' +
          '<p class="lookbook-heading">What to Wear: ' + escapeHtml(attire.title || "") + "</p>" +
          '<p class="lookbook-subtitle">Women &amp; Men Visual Guide</p>' +
          "</div>" +
          '<div class="lookbook-plate">' +
          '<img src="' + escapeHtml(attire.image) + '" alt="' + escapeHtml(attire.imageAlt) + '" loading="lazy" width="1152" height="864">' +
          "</div>" +
          '<div class="lookbook-guides">' +
          '<div><p class="lookbook-guide-title">For Her</p><p class="lookbook-guide-copy">' + escapeHtml(attire.forHer || "") + "</p></div>" +
          '<div><p class="lookbook-guide-title">For Him</p><p class="lookbook-guide-copy">' + escapeHtml(attire.forHim || "") + "</p></div>" +
          "</div>" +
          '<div class="swatch-row">' + swatchMarkup + "</div>" +
          '<p class="swatch-mood" aria-live="polite">' + escapeHtml(initialMood) + "</p>" +
          "</div>" +
          '<div class="ceremony-actions">' +
          '<a class="btn btn-plum" href="' + escapeHtml(mapHref) + '" target="_blank" rel="noopener noreferrer">Open venue map</a>' +
          '<button type="button" class="btn btn-outline" data-ics-id="' + escapeHtml(ceremony.id) + '">Add to calendar (.ics)</button>' +
          "</div></div></article>"
        );
      })
      .join("");

    tabs.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-filter]");
      if (!btn) return;
      stopAutoScroll();
      var selected = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(tabs.querySelectorAll("[data-filter]"), function (node) {
        node.setAttribute("aria-selected", node === btn ? "true" : "false");
      });
      Array.prototype.forEach.call(stack.querySelectorAll("[data-ceremony]"), function (card) {
        var matches = selected === "all" || card.getAttribute("data-ceremony") === selected;
        card.hidden = !matches;
        if (matches) card.classList.add("is-inview");
      });
    });

    stack.addEventListener("click", function (event) {
      var swBtn = event.target.closest(".swatch-btn");
      if (swBtn) {
        stopAutoScroll();
        var box = swBtn.closest(".lookbook-box");
        Array.prototype.forEach.call(box.querySelectorAll(".swatch-btn"), function (node) {
          node.setAttribute("aria-pressed", node === swBtn ? "true" : "false");
        });
        var moodEl = box.querySelector(".swatch-mood");
        if (moodEl) {
          moodEl.textContent = swBtn.getAttribute("data-name") + ": " + swBtn.getAttribute("data-mood");
        }
        return;
      }

      var icsBtn = event.target.closest("[data-ics-id]");
      if (icsBtn) {
        stopAutoScroll();
        var id = icsBtn.getAttribute("data-ics-id");
        var ceremony = items.find(function (c) { return c.id === id; });
        if (ceremony) downloadIcs([ceremony], "ananya-dev-" + ceremony.id + ".ics");
      }
    });
  }

  function renderVenueDirectory() {
    var dir = $("venueDirectory");
    if (!dir || !Array.isArray(D.ceremonies)) return;
    dir.innerHTML = D.ceremonies
      .map(function (ceremony) {
        var href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(ceremony.mapQuery || ceremony.venue);
        return (
          '<div class="venue-stop" style="--ceremony-accent: var(' + escapeHtml(ceremony.accentVar || "--plum") + ')">' +
          '<div>' +
          '<p class="venue-stop-title">' + escapeHtml(ceremony.number) + " " + escapeHtml(ceremony.filterLabel) + "</p>" +
          '<p class="venue-stop-loc">' + escapeHtml(ceremony.venue) + ", " + escapeHtml(ceremony.address || "") + "</p>" +
          "</div>" +
          '<a class="venue-stop-link" href="' + escapeHtml(href) + '" target="_blank" rel="noopener noreferrer">Open map</a>' +
          "</div>"
        );
      })
      .join("");
  }

  function renderHospitality() {
    var list = $("hospitalityList");
    if (!list || !Array.isArray(D.hospitality)) return;
    list.innerHTML = D.hospitality
      .map(function (entry) {
        return (
          "<li>" +
          '<p class="hosp-title">' + escapeHtml(entry.title) + "</p>" +
          '<p class="hosp-detail">' + escapeHtml(entry.detail) + "</p>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderRsvpOptions() {
    var wrap = $("rsvpCeremonyChecks");
    if (!wrap || !Array.isArray(D.ceremonies)) return;
    wrap.innerHTML = D.ceremonies
      .map(function (ceremony) {
        return (
          '<label class="check-item">' +
          '<input type="checkbox" name="ceremony" value="' + escapeHtml(ceremony.filterLabel) + '" checked>' +
          "<span>" + escapeHtml(ceremony.filterLabel) + " (" + escapeHtml(ceremony.dateLabel) + ")</span>" +
          "</label>"
        );
      })
      .join("");
  }

  function renderCompliments() {
    var r = D.rsvp || {};
    if ($("complimentsHeading") && r.complimentsHeading) $("complimentsHeading").textContent = r.complimentsHeading;
    if ($("complimentsFamily") && r.familiesLine) $("complimentsFamily").textContent = r.familiesLine;
    var list = $("familyContacts");
    if (!list || !Array.isArray(r.contacts)) return;
    list.innerHTML = r.contacts
      .map(function (contact) {
        return (
          "<li><strong>" + escapeHtml(contact.name) + "</strong>, " +
          escapeHtml(contact.role) + " (" + escapeHtml(contact.phone) + ")</li>"
        );
      })
      .join("");
  }

  /* ------------------------------------------------------------------
     3. RFC 5545 Calendar Export (.ics)
     ------------------------------------------------------------------ */
  function toIcsStamp(iso) {
    var d = new Date(iso);
    return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }

  function calendarText(value) {
    return value.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
  }

  function foldLine(line) {
    var result = "", length = 0;
    for (var char of line) {
      var size = new TextEncoder().encode(char).length;
      if (length + size > 75) { result += "\r\n "; length = 1; }
      result += char;
      length += size;
    }
    return result;
  }

  function downloadIcs(events, filename) {
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Jayant Moments//Coastal Garden Wedding//EN",
      "CALSCALE:GREGORIAN"
    ];

    events.forEach(function (ev) {
      lines.push(
        "BEGIN:VEVENT",
        "UID:" + ev.id + "-ananya-dev-2027@jayant-moments.in",
        "DTSTAMP:" + toIcsStamp(new Date().toISOString()),
        "DTSTART:" + toIcsStamp(ev.startIso),
        "DTEND:" + toIcsStamp(ev.endIso),
        "SUMMARY:Ananya & Dev: " + ev.title,
        "LOCATION:" + calendarText(ev.venue + ", " + (ev.address || "North Goa")),
        "DESCRIPTION:" + calendarText(ev.timeLabel + " IST. " + ev.description),
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    var blob = new Blob([lines.map(foldLine).join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    showToast("Calendar invite saved");
  }

  /* ------------------------------------------------------------------
     4. Procedural Web Audio Raag Yaman Santoor & Tanpura Score
     ------------------------------------------------------------------ */
  var audioCtx = null;
  var masterGain = null;
  var musicInterval = null;
  var isMusicPlaying = false;
  var musicStep = 0;
  var yamanScale = [261.63, 293.66, 329.63, 369.99, 392.0, 440.0, 493.88, 523.25];

  function ensureAudioContext() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume().catch(function () {});
      return audioCtx;
    }
    var AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    audioCtx = new AudioCtor();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.24;
    masterGain.connect(audioCtx.destination);
    return audioCtx;
  }

  function pluckNote(freq, delay, duration, volume) {
    if (!audioCtx || !masterGain) return;
    var t = audioCtx.currentTime + delay;
    var osc = audioCtx.createOscillator();
    var overtone = audioCtx.createOscillator();
    var env = audioCtx.createGain();
    osc.type = "triangle";
    overtone.type = "sine";
    osc.frequency.setValueAtTime(freq, t);
    overtone.frequency.setValueAtTime(freq * 2, t);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(volume, t + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(env);
    overtone.connect(env);
    env.connect(masterGain);
    osc.start(t);
    overtone.start(t);
    osc.stop(t + duration + 0.05);
    overtone.stop(t + duration + 0.05);
  }

  function playYamanPhrase() {
    var motif = [0, 2, 4, 3, 4, 6, 7, 4, 2, 1, 0, 2, 4, 5, 4, 2];
    var freq = yamanScale[motif[musicStep % motif.length]];
    pluckNote(freq, 0, 1.85, 0.14);
    if (musicStep % 4 === 0) pluckNote(130.81, 0, 3.8, 0.08);
    if (musicStep % 8 === 0) pluckNote(196.0, 0.15, 3.5, 0.05);
    musicStep++;
  }

  function setMusicState(playing) {
    isMusicPlaying = playing;
    var btn = $("musicToggleBtn");
    if (btn) btn.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function startMusic() {
    if (isMusicPlaying) return;
    var customSrc = D.music && D.music.src;
    var bgAudio = $("bgAudio");
    if (customSrc && bgAudio) {
      if (!bgAudio.src) bgAudio.src = customSrc;
      bgAudio.volume = 0.48;
      bgAudio.play().then(function () {
        setMusicState(true);
      }).catch(function () {
        startSynth();
      });
      return;
    }
    startSynth();
  }

  function startSynth() {
    if (!ensureAudioContext()) return;
    playYamanPhrase();
    musicInterval = setInterval(function () {
      if (!document.hidden && isMusicPlaying) playYamanPhrase();
    }, 950);
    setMusicState(true);
  }

  function stopMusic() {
    var bgAudio = $("bgAudio");
    if (bgAudio) bgAudio.pause();
    clearInterval(musicInterval);
    musicInterval = null;
    setMusicState(false);
  }

  /* ------------------------------------------------------------------
     5. Video-Like Guided Auto-Scroll (Default On After Opening Ritual)
     ------------------------------------------------------------------ */
  var autoScrolling = false;
  var autoTimer = null;
  var autoFrame = null;
  var lastScrollStamp = 0;
  var scrollYAcc = 0;

  function stopAutoScroll() {
    clearTimeout(autoTimer);
    autoTimer = null;
    if (!autoScrolling) {
      var idlePill = $("autoScrollBtn");
      if (idlePill && !idlePill.hidden && idlePill.textContent === "Pause guided scroll") {
        idlePill.textContent = "Resume guided scroll";
      }
      return;
    }
    autoScrolling = false;
    cancelAnimationFrame(autoFrame);
    var pill = $("autoScrollBtn");
    if (pill) pill.textContent = "Resume guided scroll";
  }

  function startAutoScroll() {
    if (reduceMotion) return;
    clearTimeout(autoTimer);
    autoScrolling = true;
    lastScrollStamp = 0;
    scrollYAcc = window.scrollY;
    var pill = $("autoScrollBtn");
    if (pill) {
      pill.hidden = false;
      pill.textContent = "Pause guided scroll";
    }
    function tick(now) {
      if (!autoScrolling) return;
      if (!lastScrollStamp) lastScrollStamp = now;
      var dt = Math.min(48, now - lastScrollStamp);
      lastScrollStamp = now;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollYAcc >= maxScroll - 2) {
        stopAutoScroll();
        if (pill) pill.textContent = "Replay guided tour";
        return;
      }
      /* Yield immediately if the user drags the scrollbar, trackpad, or touch-scrolls */
      if (lastScrollStamp && Math.abs(window.scrollY - scrollYAcc) > 16) {
        stopAutoScroll();
        return;
      }
      /* Float accumulator + instant behavior avoids sub-pixel truncation & smooth-scroll drag */
      scrollYAcc = Math.min(maxScroll, scrollYAcc + dt * 0.055);
      window.scrollTo({ top: scrollYAcc, behavior: "instant" });
      autoFrame = requestAnimationFrame(tick);
    }
    autoFrame = requestAnimationFrame(tick);
  }

  function scheduleAutoScrollAfterGate() {
    if (reduceMotion) return;
    var pill = $("autoScrollBtn");
    if (pill) {
      pill.hidden = false;
      pill.textContent = "Pause guided scroll";
    }
    autoTimer = setTimeout(function () {
      startAutoScroll();
    }, 1800);
  }

  /* ------------------------------------------------------------------
     6. Opening Ritual: Part the Golden Damask Curtains
     ------------------------------------------------------------------ */
  function initGate() {
    var gate = $("gate");
    if (!gate) return;

    try { skipGate = skipGate || sessionStorage.getItem("jm-goa-open") === "1"; } catch {}
    if (skipGate || reduceMotion) {
      gate.remove();
      document.body.classList.remove("gate-locked");
      revealAllVisible();
      if (!reduceMotion && $("autoScrollBtn")) {
        $("autoScrollBtn").hidden = false;
        $("autoScrollBtn").textContent = "Play guided tour";
      }
      return;
    }

    document.body.classList.add("gate-locked");
    var parted = false;

    var dust = $("gateDust");
    var dustCtx = dust && dust.getContext ? dust.getContext("2d") : null;
    var particles = [];
    if (dustCtx) {
      var resizeDust = function () {
        dust.width = window.innerWidth;
        dust.height = window.innerHeight;
      };
      resizeDust();
      window.addEventListener("resize", resizeDust);
      for (var i = 0; i < 28; i++) {
        particles.push({
          x: Math.random() * dust.width,
          y: Math.random() * dust.height,
          r: Math.random() * 2 + 0.8,
          vy: -(Math.random() * 0.25 + 0.08),
          alpha: Math.random() * 0.55 + 0.2
        });
      }
      var animateDust = function () {
        if (parted) return;
        dustCtx.clearRect(0, 0, dust.width, dust.height);
        particles.forEach(function (p) {
          p.y += p.vy;
          if (p.y < -10) {
            p.y = dust.height + 10;
            p.x = Math.random() * dust.width;
          }
          dustCtx.beginPath();
          dustCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          dustCtx.fillStyle = "rgba(246, 223, 159, " + p.alpha + ")";
          dustCtx.fill();
        });
        requestAnimationFrame(animateDust);
      };
      requestAnimationFrame(animateDust);
    }

    function partCurtains(withAudioAndAutoScroll) {
      if (parted) return;
      parted = true;
      gate.classList.add("is-parting");
      document.body.classList.remove("gate-locked");
      /* Always start ambient music right away inside the user gesture */
      startMusic();
      if (withAudioAndAutoScroll) {
        scheduleAutoScrollAfterGate();
      }
      setTimeout(function () {
        gate.classList.add("is-gone");
        revealAllVisible();
        setTimeout(function () {
          gate.remove();
          if (!withAudioAndAutoScroll && !reduceMotion && $("autoScrollBtn")) {
            $("autoScrollBtn").hidden = false;
            $("autoScrollBtn").textContent = "Play guided tour";
          }
        }, 550);
      }, 950);
    }

    var clasp = $("gateClasp");
    var openBtn = $("openCurtainsBtn");
    var skipBtn = $("skipGateBtn");

    if (openBtn) openBtn.addEventListener("click", function () { partCurtains(true); });
    if (skipBtn) skipBtn.addEventListener("click", function () { partCurtains(false); });

    if (clasp) {
      var dragStartX = null;
      clasp.addEventListener("pointerdown", function (e) {
        dragStartX = e.clientX;
      });
      clasp.addEventListener("pointermove", function (e) {
        if (dragStartX === null || parted) return;
        if (Math.abs(e.clientX - dragStartX) > 36) {
          dragStartX = null;
          partCurtains(true);
        }
      });
      clasp.addEventListener("pointerup", function () {
        if (dragStartX !== null) {
          dragStartX = null;
          partCurtains(true);
        }
      });
      clasp.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          partCurtains(true);
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     7. Scroll Reveals
     ------------------------------------------------------------------ */
  function revealAllVisible() {
    var nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      Array.prototype.forEach.call(nodes, function (el) { el.classList.add("is-inview"); });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -20px 0px" }
    );
    Array.prototype.forEach.call(nodes, function (el) { observer.observe(el); });
  }

  /* ------------------------------------------------------------------
     8. Live Countdown
     ------------------------------------------------------------------ */
  function initCountdown() {
    var targetIso = (D.wedding && D.wedding.countdownIso) || "2027-02-14T10:30:00+05:30";
    var targetMs = new Date(targetIso).getTime();

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function update() {
      var diff = Math.max(0, targetMs - Date.now());
      if (!diff) {
        $("keepsakeHeading").textContent = "A note from Ananya and Dev";
        $("countdownRow").hidden = true;
        return;
      }
      if ($("cdDays")) $("cdDays").textContent = String(Math.floor(diff / 86400000));
      if ($("cdHours")) $("cdHours").textContent = pad(Math.floor((diff % 86400000) / 3600000));
      if ($("cdMins")) $("cdMins").textContent = pad(Math.floor((diff % 3600000) / 60000));
      if ($("cdSecs")) $("cdSecs").textContent = pad(Math.floor((diff % 60000) / 1000));
    }

    update();
    setInterval(update, 1000);
  }

  /* ------------------------------------------------------------------
     9. Gold-Leaf Scratch-to-Reveal Note
     ------------------------------------------------------------------ */
  function initScratchCard() {
    var card = $("scratchCard");
    var canvas = $("scratchFoil");
    var revealBtn = $("scratchRevealBtn");
    if (!card || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var revealed = false;

    function paintFoil() {
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      canvas.width = Math.round(rect.width);
      canvas.height = Math.round(rect.height);
      var grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#d8b467");
      grad.addColorStop(0.35, "#f7e6b2");
      grad.addColorStop(0.65, "#b98932");
      grad.addColorStop(1, "#e9c97a");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(63, 29, 43, 0.28)";
      ctx.font = "700 18px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Ananya & Dev", canvas.width / 2, canvas.height / 2 - 4);
    }

    function finishReveal() {
      if (revealed) return;
      revealed = true;
      card.classList.add("is-revealed");
      if (revealBtn) revealBtn.hidden = true;
    }

    if (reduceMotion) {
      finishReveal();
      return;
    }

    paintFoil();
    var drawing = false;
    var scratches = 0;

    function scratchAt(clientX, clientY) {
      if (revealed) return;
      stopAutoScroll();
      var rect = canvas.getBoundingClientRect();
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(clientX - rect.left, clientY - rect.top, 28, 0, Math.PI * 2);
      ctx.fill();
      card.classList.add("is-scratching");
      scratches++;
      if (scratches > 24) finishReveal();
    }

    var scratchPointerStart = null;
    canvas.addEventListener("pointerdown", function (e) {
      scratchPointerStart = { x: e.clientX, y: e.clientY };
      drawing = true;
    });
    window.addEventListener("pointermove", function (e) {
      if (!drawing || !scratchPointerStart) return;
      var dx = Math.abs(e.clientX - scratchPointerStart.x);
      var dy = Math.abs(e.clientY - scratchPointerStart.y);
      /* Only scratch when horizontal intent or sustained press occurs so vertical page scroll stays effortless */
      if (dx >= dy || dx > 10) {
        scratchAt(e.clientX, e.clientY);
      }
    });
    window.addEventListener("pointerup", function () {
      drawing = false;
      scratchPointerStart = null;
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        finishReveal();
      }
    });
    if (revealBtn) revealBtn.addEventListener("click", finishReveal);
    window.addEventListener("resize", function () {
      if (!revealed) paintFoil();
    });
  }

  /* ------------------------------------------------------------------
     10. Interactive Controls (Map, Calendar, Music, Share, RSVP, VIP, Dialog)
     ------------------------------------------------------------------ */
  function initInteractions() {
    var loadMapBtn = $("loadMapBtn");
    if (loadMapBtn) {
      loadMapBtn.addEventListener("click", function () {
        stopAutoScroll();
        var box = $("mapBox");
        var query = (D.wedding && D.wedding.mapQuery) || "Taj Fort Aguada Goa";
        box.innerHTML =
          '<iframe title="Google Maps view of ' +
          escapeHtml(query) +
          '" loading="lazy" referrerpolicy="no-referrer" src="https://maps.google.com/maps?q=' +
          encodeURIComponent(query) +
          '&t=&z=14&ie=UTF8&iwloc=&output=embed"></iframe>';
      });
    }

    var fullIcsBtn = $("downloadFullIcsBtn");
    if (fullIcsBtn) {
      fullIcsBtn.addEventListener("click", function () {
        downloadIcs(D.ceremonies || [], "ananya-dev-goa-wedding-weekend.ics");
      });
    }

    var musicBtn = $("musicToggleBtn");
    if (musicBtn) {
      musicBtn.addEventListener("click", function () {
        if (isMusicPlaying) {
          stopMusic();
          showToast("Ambient music paused");
        } else {
          startMusic();
          showToast("Playing Raag Yaman ambience");
        }
      });
    }

    var shareBtn = $("shareBtn");
    if (shareBtn) {
      shareBtn.addEventListener("click", function () {
        var shareUrl = location.origin + location.pathname;
        if (navigator.share) {
          navigator.share({
            title: "Ananya & Dev: Coastal Garden Wedding",
            text: "14 and 15 February 2027 in North Goa.",
            url: shareUrl
          }).catch(function (error) { if (error.name !== "AbortError") window.prompt("Copy invitation link", shareUrl); });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            showToast("Invitation link copied");
          }).catch(function () {
            window.prompt("Copy this invitation link", shareUrl);
          });
        } else { window.prompt("Copy this invitation link", shareUrl); }
      });
    }

    var autoBtn = $("autoScrollBtn");
    if (autoBtn) {
      autoBtn.addEventListener("click", function () {
        if (autoScrolling || autoTimer) {
          stopAutoScroll();
        } else {
          if (window.scrollY >= document.documentElement.scrollHeight - window.innerHeight - 20) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            autoTimer = setTimeout(startAutoScroll, 600);
          } else {
            startAutoScroll();
          }
        }
      });
    }

    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchstart", function (event) {
      if (event.target !== autoBtn) stopAutoScroll();
    }, { passive: true });
    document.addEventListener("click", function (event) {
      if (event.target.closest("a")) stopAutoScroll();
    });
    window.addEventListener("keydown", function (e) {
      if (e.target !== autoBtn && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].indexOf(e.key) >= 0) {
        stopAutoScroll();
      }
    });

    // Pause guided scroll if visitor focuses a form input
    var formEl = $("rsvpForm");
    if (formEl) {
      formEl.addEventListener("focusin", stopAutoScroll);
    }

    // Ceremony-wise RSVP WhatsApp Composer
    var rsvpOutput = $("rsvpOutput");
    var rsvpError = $("rsvpError");
    var rsvpPreview = $("rsvpMessagePreview");

    if (formEl) {
      formEl.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = ($("rsvpName").value || "").trim();
        var count = $("rsvpCount").value;
        var dietary = $("rsvpDietary").value;
        var note = ($("rsvpNote").value || "").trim();
        var selected = Array.prototype.slice
          .call(formEl.querySelectorAll('input[name="ceremony"]:checked'))
          .map(function (input) { return input.value; });

        if (!name) {
          rsvpError.textContent = "Please enter your name or family name.";
          rsvpError.hidden = false;
          $("rsvpName").focus();
          return;
        }
        if (!selected.length) {
          rsvpError.textContent = "Please select at least one celebration to attend.";
          rsvpError.hidden = false;
          return;
        }

        rsvpError.hidden = true;
        var message = [
          "Namaste! Confirming RSVP for Ananya & Dev's Goa Wedding (14 & 15 Feb 2027).",
          "Guest / Family: " + name,
          "Party size: " + count,
          "Meal preference: " + dietary,
          "Attending: " + selected.join(", ")
        ];
        if (note) message.push("Note: " + note);

        rsvpPreview.textContent = message.join("\n");
        formEl.hidden = true;
        rsvpOutput.hidden = false;
        showToast("RSVP message ready (local exemplar preview)");
      });
    }

    var copyRsvpBtn = $("copyRsvpBtn");
    if (copyRsvpBtn) {
      copyRsvpBtn.addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(rsvpPreview.textContent).then(function () {
            showToast("WhatsApp RSVP text copied");
          }).catch(function () {});
        }
      });
    }

    var editRsvpBtn = $("editRsvpBtn");
    if (editRsvpBtn) {
      editRsvpBtn.addEventListener("click", function () {
        rsvpOutput.hidden = true;
        formEl.hidden = false;
      });
    }

    // Live VIP Link Personalizer
    var genVipBtn = $("generateVipBtn");
    var vipInput = $("vipGuestInput");
    var vipUrl = $("vipPreviewUrl");
    if (genVipBtn && vipInput && vipUrl) {
      vipInput.addEventListener("focus", stopAutoScroll);
      genVipBtn.addEventListener("click", function () {
        var clean = vipInput.value.trim();
        if (!clean) { vipInput.focus(); showToast("Enter a family name"); return; }
        var personalUrl = window.location.origin + window.location.pathname + "?to=" + encodeURIComponent(clean) + "&skip=1";
        vipUrl.innerHTML = 'Open personalized invite: <a href="' + escapeHtml(personalUrl) + '">' + escapeHtml(personalUrl) + "</a>";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(personalUrl).then(function () {
            showToast("Personal link copied for " + clean);
          }).catch(function () {});
        }
      });
    }

    // Native <dialog closedby="any"> with mandatory Safari click-outside fallback
    var modal = $("cardModal");
    var openModalBtn = $("openCardModalBtn");
    if (modal && openModalBtn) {
      openModalBtn.addEventListener("click", function () {
        stopAutoScroll();
        modal.showModal();
      });

      if (!("closedBy" in HTMLDialogElement.prototype)) {
        modal.addEventListener("click", function (event) {
          if (event.target !== modal) return;
          var rect = modal.getBoundingClientRect();
          var inside =
            rect.top <= event.clientY &&
            event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX &&
            event.clientX <= rect.left + rect.width;
          if (!inside) modal.close();
        });
      }
    }
  }

  hydrateFromConfig();
  initCountdown();
  initScratchCard();
  initInteractions();
  initGate();
})();
