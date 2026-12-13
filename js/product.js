/* ============================================================
   OwóPay — product page interactions
   Code tabs, copy button, sample key generator. Vanilla.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- code tabs ---------- */
  var SNIPPETS = {
    curl: 'curl -X POST https://api.owopay.example/v1/payments \\\n  -H "Authorization: Bearer sk_live_…" \\\n  -H "Content-Type: application/json" \\\n  -d \'{\n    "amount": 184500,\n    "currency": "NGN",\n    "rail": "card",\n    "reference": "pl_7f3k9d2",\n    "customer": { "email": "ada@balogunfoods.example" }\n  }\'',
    node: 'import OwoPay from "@owopay/sdk"; // (fictional)\n\nconst owopay = new OwoPay({ key: "sk_live_…" });\n\nconst payment = await owopay.payments.create({\n  amount: 184500,\n  currency: "NGN",\n  rail: "card",\n  reference: "pl_7f3k9d2",\n  customer: { email: "ada@balogunfoods.example" },\n});\n\nconsole.log(payment.status); // "processing" → webhooks push updates',
    python: 'import owopay  # (fictional client)\n\nclient = owopay.Client(api_key="sk_live_…")\n\npayment = client.payments.create(\n    amount=184500,\n    currency="NGN",\n    rail="card",\n    reference="pl_7f3k9d2",\n    customer={"email": "ada@balogunfoods.example"},\n)\n\nprint(payment.status)  # "processing" → webhooks push updates'
  };

  var tabs = document.querySelectorAll(".code-tab");
  var codeEl = document.getElementById("codeContent");
  var copyBtn = document.getElementById("copyCode");

  if (tabs.length && codeEl) {
    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
        codeEl.textContent = SNIPPETS[tab.dataset.lang] || "";
        if (copyBtn) copyBtn.textContent = "Copy";
      });
    });
  }

  /* ---------- copy button ---------- */
  if (copyBtn && codeEl) {
    copyBtn.addEventListener("click", function () {
      var text = codeEl.textContent;
      function done() {
        copyBtn.textContent = "Copied";
        copyBtn.classList.add("copied");
        setTimeout(function () {
          copyBtn.textContent = "Copy";
          copyBtn.classList.remove("copied");
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
      } else {
        fallbackCopy(text, done);
      }
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* noop */ }
    document.body.removeChild(ta);
    done();
  }

  /* ---------- sample key generator ---------- */
  var genBtn = document.getElementById("genKey");
  var keyEl = document.getElementById("keyValue");
  var keyNote = document.getElementById("keyNote");
  if (genBtn && keyEl) {
    genBtn.addEventListener("click", function () {
      var chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
      var key = "sk_live_";
      for (var i = 0; i < 32; i++) {
        key += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      keyEl.textContent = key;
      if (keyNote) keyNote.textContent = "Sample key generated locally — fake, never usable, sent nowhere.";
    });
  }
})();
