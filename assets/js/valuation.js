// Dwello free business valuation — SDE estimate, not an appraisal.
// Worked example check: 650K − 208K − 195K − 72K − 52K + 20K = 143K SDE;
// 143K × 2.30 = 329K likely; range = SDE × (multiple ± 0.50) = 257K–400K.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) {
    var r = Math.round(n / 1000) * 1000;
    return (r < 0 ? "−$" : "$") + Math.abs(r).toLocaleString("en-CA");
  };
  function amount(id, revenue) {
    var v = parseFloat($(id).value) || 0;
    return $(id + "-unit").value === "%" ? revenue * v / 100 : v;
  }
  function calc() {
    var revenue = parseFloat($("revenue").value) || 0;
    var rows = [
      ["Revenue", revenue],
      ["Cost of goods sold", -amount("cogs", revenue)],
      ["Labour", -amount("labour", revenue)],
      ["Rent", -amount("rent", revenue)],
      ["Other operating costs", -amount("other", revenue)],
      ["Owner add-backs", parseFloat($("addbacks").value) || 0]
    ];
    var sde = rows.reduce(function (s, r) { return s + r[1]; }, 0);
    var multiple = parseFloat($("multiple").value) || 2.3;
    var likely = sde * multiple;
    var low = sde * Math.max(multiple - 0.5, 0);
    var high = sde * (multiple + 0.5);
    $("result").classList.add("show");
    $("likely").textContent = fmt(likely);
    $("range").textContent = "Likely range " + fmt(low) + " – " + fmt(high) +
      "  ·  SDE " + fmt(sde) + " × " + multiple.toFixed(2);
    $("breakdown").innerHTML = rows.map(function (r) {
      return "<tr><td>" + r[0] + "</td><td>" + fmt(r[1]) + "</td></tr>";
    }).join("") + '<tr class="total"><td>Seller\'s discretionary earnings (SDE)</td><td>' + fmt(sde) + "</td></tr>";
    // Prefill the email-report / paid-report forms with the result.
    var summary = "SDE " + fmt(sde) + ", multiple " + multiple.toFixed(2) +
      ", likely " + fmt(likely) + ", range " + fmt(low) + "–" + fmt(high);
    document.querySelectorAll("input[name=valuation_summary]").forEach(function (i) { i.value = summary; });
  }
  $("calc-btn").addEventListener("click", calc);
  $("example-btn").addEventListener("click", function () {
    $("revenue").value = 650000; $("cogs").value = 208000; $("labour").value = 195000;
    $("rent").value = 72000; $("other").value = 52000; $("addbacks").value = 20000;
    $("multiple").value = 2.30;
    ["cogs", "labour", "rent", "other"].forEach(function (id) { $(id + "-unit").value = "$"; });
    calc();
  });
})();
