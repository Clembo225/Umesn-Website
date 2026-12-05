/* Umesn — shared page behaviour. No build step, no dependencies. */
(function () {
  "use strict";

  /* ---- Mobile nav ---- */
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Footer year ---- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---- Tracks grid ---- */
  var grid = document.getElementById("tracks");
  if (grid && window.UMESN_TRACKS) {
    var ICON = {
      play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14z"/></svg>',
      pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg>',
      spotify: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.59 14.42a.62.62 0 0 1-.86.21c-2.35-1.44-5.3-1.76-8.79-.96a.62.62 0 1 1-.28-1.22c3.81-.87 7.09-.5 9.72 1.11.3.18.39.57.21.86zm1.22-2.72a.78.78 0 0 1-1.07.26c-2.69-1.65-6.79-2.13-9.97-1.17a.78.78 0 0 1-.45-1.49c3.63-1.1 8.15-.57 11.24 1.33.37.22.48.7.25 1.07zm.11-2.83C14.69 8.95 9.37 8.78 6.3 9.71a.94.94 0 1 1-.54-1.8c3.53-1.07 9.4-.86 13.11 1.34a.94.94 0 0 1-.95 1.62z"/></svg>',
      youtube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>'
    };

    var esc = function (s) {
      return String(s || "").replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    };

    var player = new Audio();
    var current = null;

    function setPlaying(fig, playing) {
      var btn = fig.querySelector(".play");
      fig.classList.toggle("is-playing", playing);
      btn.innerHTML = playing ? ICON.pause : ICON.play;
      btn.setAttribute("aria-label", (playing ? "Pause " : "Play ") + fig.dataset.title);
    }
    player.addEventListener("ended", function () { if (current) setPlaying(current, false); current = null; });

    window.UMESN_TRACKS.forEach(function (t) {
      var fig = document.createElement("figure");
      fig.className = "track reveal";
      fig.dataset.title = t.title;
      var link = function (cls, url, label) {
        return url
          ? '<a class="icon-btn ' + cls + '" href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + label + " " + esc(t.title) + '">' + ICON[cls] + "</a>"
          : "";
      };
      fig.innerHTML =
        '<div class="cover">' +
          '<img src="' + esc(t.cover) + '" alt="Cover of ' + esc(t.title) + '" loading="lazy">' +
          '<div class="cover-actions">' +
            '<button class="icon-btn play" type="button" aria-label="Play ' + esc(t.title) + '">' + ICON.play + "</button>" +
            link("spotify", t.spotify, "Listen on Spotify:") +
            link("youtube", t.youtube, "Watch on YouTube:") +
          "</div>" +
        "</div>" +
        '<figcaption><div class="track-title">' + esc(t.title) + '</div><div class="track-meta">' + esc(t.meta) + "</div></figcaption>";

      var play = fig.querySelector(".play");
      if (!t.audio && !t.spotify) play.classList.add("is-disabled");
      play.addEventListener("click", function () {
        if (!t.audio) { window.open(t.spotify, "_blank", "noopener"); return; }
        if (current === fig) {
          if (player.paused) { player.play(); setPlaying(fig, true); }
          else { player.pause(); setPlaying(fig, false); }
          return;
        }
        if (current) setPlaying(current, false);
        current = fig;
        player.src = t.audio;
        player.play();
        setPlaying(fig, true);
      });
      grid.appendChild(fig);
    });
  }

  /* ---- Reveal on scroll ---- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }
})();
