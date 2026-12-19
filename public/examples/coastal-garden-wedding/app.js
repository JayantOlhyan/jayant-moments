/* Coastal Garden Soiree — Ananya & Dev (Standalone Exemplar #01)
   Crafted by Jayant Moments (Powered by Jayant Systems) */
(function () {
  "use strict";

  var D = window.INVITATION_DATA || {};
  var params = new URLSearchParams(window.location.search);
  var skipGate = params.get("skip") === "1";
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
    if ($("heroDateVenue")) $("heroDateVenue").textContent = (w.dateHeadline || "") + ", " + (w.venueName || "") + ", Goa";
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

    var filterItems = [{ id: "all", label: "All ceremonies" }].concat(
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
        var swatchMarkup = (ceremony.swatches || [])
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

        var initialMood = ceremony.swatches && ceremony.swatches[0]
          ? ceremony.swatches[0].name + ": " + ceremony.swatches[0].mood
          : ceremony.attireNote;

        return (
          '<article class="ceremony-spread' + reversed + ' reveal" data-ceremony="' + escapeHtml(ceremony.id) + '">' +
          '<div class="ceremony-media">' +
          '<div class="arch-photo-frame">' +
          '<img src="' + escapeHtml(ceremony.image) + '" alt="' + escapeHtml(ceremony.imageAlt) + '" loading="lazy" width="864" height="1152">' +
          "</div></div>" +
          '<div class="ceremony-copy">' +
          "<h3>" + escapeHtml(ceremony.title) + "</h3>" +
          '<div class="ceremony-meta-grid">' +
          '<div><p class="meta-label">Date</p><p class="meta-value">' + escapeHtml(ceremony.dateLabel) + "</p></div>" +
          '<div><p class="meta-label">Time</p><p class="meta-value">' + escapeHtml(ceremony.timeLabel) + "</p></div>" +
          '<div><p class="meta-label">Venue</p><p class="meta-value">' + escapeHtml(ceremony.venue) + "</p></div>" +
          '<div><p class="meta-label">Dress note</p><p class="meta-value">' + escapeHtml(ceremony.attireNote) + "</p></div>" +
          "</div>" +
          '<p class="ceremony-desc">' + escapeHtml(ceremony.description) + "</p>" +
          '<div class="swatch-section">' +
          '<p class="swatch-heading">Suggested colour palette</p>' +
          '<div class="swatch-row">' + swatchMarkup + "</div>" +
          '<p class="swatch-mood" aria-live="polite">' + escapeHtml(initialMood) + "</p>" +
          "</div>" +
          '<div class="ceremony-actions">' +
          '<button type="button" class="btn btn-plum" data-ics-id="' + escapeHtml(ceremony.id) + '">Add to calendar (.ics)</button>' +
          '<a class="btn btn-outline" href="#rsvp">Confirm attendance</a>' +
          "</div></div></article>"
        );
      })
      .join("");

    tabs.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-filter]");
      if (!btn) return;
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
        var section = swBtn.closest(".swatch-section");
        Array.prototype.forEach.call(section.querySelectorAll(".swatch-btn"), function (node) {
          node.setAttribute("aria-pressed", node === swBtn ? "true" : "false");
        });
        var moodEl = section.querySelector(".swatch-mood");
        if (moodEl) {
          moodEl.textContent = swBtn.getAttribute("data-name") + ": " + swBtn.getAttribute("data-mood");
        }
        return;
      }

      var icsBtn = event.target.closest("[data-ics-id]");
      if (icsBtn) {
        var id = icsBtn.getAttribute("data-ics-id");
        var ceremony = items.find(function (c) { return c.id === id; });
        if (ceremony) downloadIcs([ceremony], "ananya-dev-" + ceremony.id + ".ics");
      }
    });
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
          escapeHtml(contact.role) + " — " + escapeHtml(contact.phone) + "</li>"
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

  function downloadIcs(events, filename) {
    var venueLoc = (D.wedding && D.wedding.venueName ? D.wedding.venueName + ", " : "") + (D.wedding && D.wedding.venueLocation ? D.wedding.venueLocation : "");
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
        "SUMMARY:Ananya & Dev — " + ev.title,
        "LOCATION:" + ev.venue + ", " + venueLoc,
        "DESCRIPTION:" + ev.description.replace(/\n/g, " "),
        "END:VEVENT"
      );
    });

    lines.push("END:VCALENDAR");
    var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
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
     5. Guided Auto-Scroll (with WCAG 2.2.2 Pause mechanism)
     ------------------------------------------------------------------ */
  var autoScrolling = false;
  var autoFrame = null;

  function stopAutoScroll() {
    if (!autoScrolling) return;
    autoScrolling = false;
    cancelAnimationFrame(autoFrame);
    var pill = $("autoScrollBtn");
    if (pill) pill.textContent = "Resume guided scroll";
  }

  function startAutoScroll() {
    if (reduceMotion) return;
    autoScrolling = true;
    var pill = $("autoScrollBtn");
    if (pill) {
      pill.hidden = false;
      pill.textContent = "Pause guided scroll";
    }
    function tick() {
      if (!autoScrolling) return;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 4) {
        stopAutoScroll();
        if (pill) pill.hidden = true;
        return;
      }
      window.scrollBy(0, 0.55);
      autoFrame = requestAnimationFrame(tick);
    }
    autoFrame = requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------
     6. Opening Ritual: Part the Golden Damask Curtains
     ------------------------------------------------------------------ */
  function initGate() {
    var gate = $("gate");
    if (!gate) return;

    if (skipGate || reduceMotion) {
      gate.remove();
      document.body.classList.remove("gate-locked");
      revealAllVisible();
      return;
    }

    document.body.classList.add("gate-locked");
    var parted = false;

    // Gentle ambient golden dust on canvas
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
          dustCtx.fillStyle = "rgba(244, 220, 160, " + p.alpha + ")";
          dustCtx.fill();
        });
        requestAnimationFrame(animateDust);
      };
      requestAnimationFrame(animateDust);
    }

    function partCurtains(withAudioAndScroll) {
      if (parted) return;
      parted = true;
      gate.classList.add("is-parting");
      document.body.classList.remove("gate-locked");
      if (withAudioAndScroll) {
        startMusic();
      }
      setTimeout(function () {
        gate.classList.add("is-gone");
        revealAllVisible();
        setTimeout(function () {
          gate.remove();
          if (withAudioAndScroll) {
            var pill = $("autoScrollBtn");
            if (pill) {
              pill.hidden = false;
              pill.textContent = "Start guided scroll";
            }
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
        var delta = Math.abs(e.clientX - dragStartX);
        if (delta > 36) {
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
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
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
      var days = Math.floor(diff / 86400000);
      var hours = Math.floor((diff % 86400000) / 3600000);
      var mins = Math.floor((diff % 3600000) / 60000);
      var secs = Math.floor((diff % 60000) / 1000);
      if ($("cdDays")) $("cdDays").textContent = String(days);
      if ($("cdHours")) $("cdHours").textContent = pad(hours);
      if ($("cdMins")) $("cdMins").textContent = pad(mins);
      if ($("cdSecs")) $("cdSecs").textContent = pad(secs);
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
      ctx.fillStyle = "rgba(63, 29, 43, 0.2)";
      ctx.font = "600 18px Georgia, serif";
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
      var rect = canvas.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 28, 0, Math.PI * 2);
      ctx.fill();
      card.classList.add("is-scratching");
      scratches++;
      if (scratches > 26) finishReveal();
    }

    canvas.addEventListener("pointerdown", function (e) {
      drawing = true;
      scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener("pointermove", function (e) {
      if (drawing) scratchAt(e.clientX, e.clientY);
    });
    window.addEventListener("pointerup", function () {
      drawing = false;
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
     10. Interactive Map Loader, RSVP Composer, VIP Link Generator, Dialog
     ------------------------------------------------------------------ */
  function initInteractions() {
    var loadMapBtn = $("loadMapBtn");
    if (loadMapBtn) {
      loadMapBtn.addEventListener("click", function () {
        var box = $("mapBox");
        var query = (D.wedding && D.wedding.mapQuery) || "Taj Fort Aguada Goa";
        box.innerHTML =
          '<iframe title="Google Maps view of ' +
          escapeHtml(query) +
          '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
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
        var shareUrl = window.location.href.split("?")[0];
        if (navigator.share) {
          navigator.share({
            title: "Ananya & Dev — Coastal Garden Wedding",
            text: "14–15 February 2027 at Taj Fort Aguada Gardens, North Goa.",
            url: shareUrl
          }).catch(function () {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(function () {
            showToast("Invitation link copied");
          }).catch(function () {
            showToast("Copy the URL from your address bar");
          });
        }
      });
    }

    var autoBtn = $("autoScrollBtn");
    if (autoBtn) {
      autoBtn.addEventListener("click", function () {
        if (autoScrolling) {
          stopAutoScroll();
        } else {
          startAutoScroll();
        }
      });
    }
    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchstart", stopAutoScroll, { passive: true });

    // Ceremony-wise RSVP WhatsApp Composer
    var rsvpForm = $("rsvpForm");
    var rsvpOutput = $("rsvpOutput");
    var rsvpError = $("rsvpError");
    var rsvpPreview = $("rsvpMessagePreview");

    if (rsvpForm) {
      rsvpForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = ($("rsvpName").value || "").trim();
        var count = $("rsvpCount").value;
        var dietary = $("rsvpDietary").value;
        var note = ($("rsvpNote").value || "").trim();
        var selected = Array.prototype.slice
          .call(rsvpForm.querySelectorAll('input[name="ceremony"]:checked'))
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
          "Namaste! Confirming RSVP for Ananya & Dev's Goa Wedding (14–15 Feb 2027).",
          "Guest / Family: " + name,
          "Party size: " + count,
          "Meal preference: " + dietary,
          "Attending: " + selected.join(", ")
        ];
        if (note) message.push("Note: " + note);

        rsvpPreview.textContent = message.join("\n");
        rsvpForm.hidden = true;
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
        rsvpForm.hidden = false;
      });
    }

    // Live VIP Link Personalizer
    var genVipBtn = $("generateVipBtn");
    var vipInput = $("vipGuestInput");
    var vipUrl = $("vipPreviewUrl");
    if (genVipBtn && vipInput && vipUrl) {
      genVipBtn.addEventListener("click", function () {
        var clean = (vipInput.value || "").trim() || "Sharma Family";
        var personalUrl = window.location.origin + window.location.pathname + "?to=" + encodeURIComponent(clean) + "&skip=1";
        vipUrl.innerHTML = 'Personalized link: <a href="' + escapeHtml(personalUrl) + '">' + escapeHtml(personalUrl) + "</a>";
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

  /* ------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------ */
  hydrateFromConfig();
  initCountdown();
  initScratchCard();
  initInteractions();
  initGate();
})();
