/*
  Navigation, scroll effects, and safe fallbacks for missing media.
  Blog posts are handled in blog.js.
*/

(function () {
  document.documentElement.classList.add("js");

  var header = document.getElementById("site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (!menu || !toggle) return;
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (header) header.classList.toggle("is-menu-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });

    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1040) setMenu(false);
    });
  }

  function setActive(id) {
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href") || "";
      var active = href === "#" + id || href.endsWith("#" + id);
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if (sections.length && "IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        var visible = entries.filter(function (entry) {
          return entry.isIntersecting;
        });
        if (!visible.length) return;
        visible.sort(function (a, b) {
          return b.intersectionRatio - a.intersectionRatio;
        });
        setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    document.querySelectorAll(".reveal").forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  var heroMedia = document.getElementById("hero-media");
  var video = document.getElementById("hero-video");

  function showVideoFallback() {
    if (heroMedia) heroMedia.classList.add("is-fallback");
  }

  if (video && heroMedia) {
    var videoReady = false;
    video.muted = true;

    video.addEventListener("loadeddata", function () {
      videoReady = true;
      heroMedia.classList.remove("is-fallback");
    });

    function onVideoProblem() {
      if (!videoReady) showVideoFallback();
    }

    video.addEventListener("error", onVideoProblem);
    var source = video.querySelector("source");
    if (source) source.addEventListener("error", onVideoProblem);

    var playAttempt = video.play();
    if (playAttempt && typeof playAttempt.catch === "function") {
      playAttempt.catch(function () {
        /* Autoplay can be blocked. The poster image stays visible. */
      });
    }
  }

  var photo = document.querySelector(".profile-photo");
  if (photo) {
    photo.addEventListener("error", function () {
      photo.remove();
    });
  }
})();
