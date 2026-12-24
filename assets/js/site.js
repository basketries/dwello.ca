// Dwello lead forms — POST to FormSubmit AJAX, email to Charles.
// NOTE: the first submission triggers a FormSubmit activation email to
// theyesrealtor@gmail.com which Charles must confirm once (see README).
(function () {
  // Footer portrait from embedded data URI (see images.js).
  if (window.DWELLO_IMAGES) {
    document.querySelectorAll("img[data-dwello-img]").forEach(function (img) {
      var src = window.DWELLO_IMAGES[img.dataset.dwelloImg];
      if (src) img.src = src;
    });
  }
  var ENDPOINT = "https://formsubmit.co/ajax/theyesrealtor@gmail.com";
  document.querySelectorAll("form[data-lead-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var btn = form.querySelector("button[type=submit]");
      var data = { _subject: form.dataset.subject || "Dwello lead", _template: "table" };
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      btn.disabled = true; btn.textContent = "Sending…";
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error("submit failed");
        status.className = "form-status success";
        status.textContent = form.dataset.success || "Thanks — Charles will be in touch shortly.";
        form.reset();
      }).catch(function () {
        status.className = "form-status error";
        status.innerHTML = "Sorry, that didn't send. Please message Charles on " +
          '<a href="https://wa.me/12369000800?text=' +
          encodeURIComponent("Hi Charles, I tried the Dwello form (" + data._subject + ") and it didn't send.") +
          '">WhatsApp</a> instead.';
      }).finally(function () {
        btn.disabled = false; btn.textContent = btn.dataset.label || "Send";
      });
    });
  });
})();
