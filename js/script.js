$(function () {
  const $menuToggle = $(".menu-toggle");
  const $siteNav = $("#site-nav");
  const $themeToggle = $("#theme-toggle");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const menuSpeed = prefersReducedMotion ? 0 : 180;
  const scrollSpeed = prefersReducedMotion ? 0 : 350;

  function setTheme(theme) {
    if (theme === "light") {
      document.documentElement.dataset.theme = "light";
      $themeToggle.text("☾ Dark mode").attr("aria-label", "Switch to dark mode");
    } else {
      delete document.documentElement.dataset.theme;
      $themeToggle.text("☀ Light mode").attr("aria-label", "Switch to light mode");
    }

    localStorage.setItem("resume-theme", theme);
  }

  setTheme(localStorage.getItem("resume-theme") === "light" ? "light" : "dark");

  $themeToggle.on("click", function () {
    const isLight = document.documentElement.dataset.theme === "light";
    setTheme(isLight ? "dark" : "light");
  });

  $menuToggle.on("click", function () {
    const isExpanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", String(!isExpanded));
    $siteNav.stop(true, true).slideToggle(menuSpeed);
  });

  $siteNav.find("a").on("click", function () {
    if (window.matchMedia("(max-width: 760px)").matches) {
      $menuToggle.attr("aria-expanded", "false");
      $siteNav.stop(true, true).slideUp(menuSpeed);
    }
  });

  $('a[href^="#"]').on("click", function (event) {
    const targetId = $(this).attr("href");
    const $target = $(targetId);

    if ($target.length) {
      event.preventDefault();
      $("html, body").stop(true).animate({
        scrollTop: $target.offset().top - 82
      }, scrollSpeed);
      window.history.replaceState(null, "", targetId);
    }
  });

  $(window).on("resize", function () {
    if (window.matchMedia("(min-width: 761px)").matches) {
      $menuToggle.attr("aria-expanded", "false");
      $siteNav.removeAttr("style");
    }
  });
});
