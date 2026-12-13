/* ============================================================
   OwóPay — auth form behaviors (login + signup)
   Client-side validation only. No network calls, no storage.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- password show/hide ---------- */
  document.querySelectorAll("[data-toggle-pw]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var input = btn.parentElement.querySelector("input");
      var showing = input.type === "text";
      input.type = showing ? "password" : "text";
      btn.textContent = showing ? "SHOW" : "HIDE";
    });
  });

  /* ---------- helpers ---------- */
  function setError(fieldId, hasError) {
    var wrap = document.getElementById(fieldId);
    if (wrap) wrap.classList.toggle("error", hasError);
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateEmail(v) { return EMAIL_RE.test(v); }
  function validatePhone(v) { return /^\+?[0-9\s-]{7,}$/.test(v); }
  function validatePass(v) { return v.length >= 8; }

  /* ---------- shared submit helper ---------- */
  function bindForm(formId, fields, onSuccess, redirect) {
    var form = document.getElementById(formId);
    if (!form) return;
    var btn = form.querySelector('button[type="submit"]');
    var success = form.querySelector(".success-box");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;

      fields.forEach(function (f) {
        var input = document.getElementById(f.id);
        var value = input ? input.value.trim() : "";
        var bad = !f.validator(value);
        setError(f.wrap, bad);
        if (bad && !firstBad) firstBad = input;
      });

      if (firstBad) {
        form.classList.remove("shake");
        void form.offsetWidth; // reflow to restart animation
        form.classList.add("shake");
        firstBad.focus();
        return;
      }

      // simulate async submit
      btn.classList.add("btn-loading");
      btn.textContent = "Please wait…";
      setTimeout(function () {
        btn.classList.remove("btn-loading");
        btn.textContent = formId === "loginForm" ? "Log in" : "Create account";
        if (onSuccess) onSuccess();
        if (success) success.classList.add("show");
        if (redirect) setTimeout(function () { window.location.href = redirect; }, 1100);
      }, 700);
    });

    // live re-validate on input
    fields.forEach(function (f) {
      var input = document.getElementById(f.id);
      if (!input) return;
      input.addEventListener("input", function () {
        setError(f.wrap, !f.validator(input.value.trim()));
      });
    });
  }

  /* ---------- login ---------- */
  bindForm("loginForm", [
    { id: "email", wrap: "fEmail", validator: validateEmail },
    { id: "password", wrap: "fPass", validator: validatePass }
  ], null, "product.html");

  /* ---------- signup ---------- */
  bindForm("signupForm", [
    { id: "company", wrap: "fCompany", validator: function (v) { return v.length >= 2; } },
    { id: "phone", wrap: "fPhone", validator: validatePhone },
    { id: "email", wrap: "fEmail", validator: validateEmail },
    { id: "password", wrap: "fPass", validator: validatePass },
    {
      id: "password2", wrap: "fPass2",
      validator: function (v) { return v.length >= 8 && v === document.getElementById("password").value; }
    }
  ], function () {
    var terms = document.getElementById("terms");
    if (terms && !terms.checked) {
      terms.closest(".form-meta").style.color = "#E0706D";
      return;
    }
  }, "get-started.html");
})();
