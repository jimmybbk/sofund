/* Zap Funds: form submit feedback - shows a Sending state while the backend processes */
(function () {
  "use strict";
  var form = document.getElementById("applyForm");
  if (!form) { return; }
  var btn = form.querySelector('button[type="submit"]');
  if (!btn) { return; }
  var original = btn.textContent;

  form.addEventListener("submit", function () {
    if (form.checkValidity()) {
      btn.disabled = true;
      btn.textContent = "Sending...";
    }
  });

  /* restore the button if the visitor comes back (bfcache or back navigation) */
  window.addEventListener("pageshow", function () {
    btn.disabled = false;
    btn.textContent = original;
  });
})();
