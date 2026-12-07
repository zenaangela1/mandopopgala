(() => {
  const prices = { "Green":1050000, "Bronze":1250000, "Silver":1650000, "Gold":2100000, "Platinum":2450000, "Diamond VIP":2950000, "Super VVIP":4000000 };
  const money = n => "Rp" + new Intl.NumberFormat("id-ID").format(n);
  const $ = id => document.getElementById(id);
  let order = null;

  const selectedCategory = () => document.querySelector('input[name="category"]:checked');
  function calculate() {
    const chosen = selectedCategory();
    const qty = Math.max(1, Math.min(8, Number($("ticketQty").value) || 1));
    $("ticketQty").value = qty;
    $("qtyLabel").textContent = qty;
    if (!chosen) {
      $("basePrice").textContent = "Belum dipilih";
      $("grandTotal").textContent = "-";
      return;
    }
    const subtotal = prices[chosen.value] * qty;
    $("basePrice").textContent = money(subtotal);
    $("grandTotal").textContent = money(subtotal);
  }
  document.querySelectorAll('input[name="category"]').forEach(el => el.addEventListener("change", calculate));
  $("ticketQty").addEventListener("input", calculate);
  calculate();

  function setStep(step) {
    $("orderStep").hidden = step !== 1;
    $("queueStep").hidden = step !== 2;
    $("paymentStep").hidden = step !== 3;
    $("pendingStep").hidden = step !== 4;
    [1,2,3,4].forEach(n => {
      $("stepDot" + n).classList.toggle("active", n <= step);
      $("stepDot" + n).classList.toggle("current", n === step);
    });
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function summaryMarkup(o) {
    return `<div><span>Nama pemesan</span><strong>${escapeHtml(o.name)}</strong></div>${o.email ? `<div><span>Email</span><strong>${escapeHtml(o.email)}</strong></div>` : ""}
      <div><span>Kategori</span><strong>${escapeHtml(o.category)}</strong></div>
      <div><span>Jumlah tiket</span><strong>${o.quantity} tiket</strong></div>
      <div><span>Total harga tiket</span><strong>${money(o.subtotal)}</strong></div>
      <div class="summary-total"><span>Total pembayaran</span><strong>${money(o.total)}</strong></div>`;
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }

  $("continuePayment").addEventListener("click", () => {
    const chosen = selectedCategory();
    const name = $("buyerName").value.trim();
    const phone = $("buyerPhone").value.trim();
  const email = $("buyerEmail") ? $("buyerEmail").value.trim() : "";
    const quantity = Math.max(1, Math.min(8, Number($("ticketQty").value) || 1));
    if (!chosen || !name || !phone) {
      $("orderError").textContent = "Lengkapi nama, nomor WhatsApp, pilih kategori tiket, dan jumlah tiket terlebih dahulu.";
      return;
    }
    $("orderError").textContent = "";
    const subtotal = prices[chosen.value] * quantity;
    order = {
      code: "AGM-" + Date.now().toString().slice(-8),
      name, phone, email, category: chosen.value, quantity, subtotal, total: subtotal
    };
    $("queueNumber").textContent = order.code;
    $("queueOrderInfo").textContent = order.category + " · " + order.quantity + " tiket";
    $("queueSummary").innerHTML = summaryMarkup(order);
    $("paymentSummary").innerHTML = summaryMarkup(order);
    $("payableAmount").textContent = money(order.total);
    setStep(2);
  });

  $("enterPayment").addEventListener("click", () => setStep(3));
  $("queueBack").addEventListener("click", () => setStep(1));
  $("backToOrder").addEventListener("click", () => setStep(1));

  $("paidButton").addEventListener("click", () => {
    if (!order) return;
    $("orderCode").textContent = order.code;
    $("pendingSummary").innerHTML = summaryMarkup(order);
    setStep(4);
  });

  $("sendConfirmation").addEventListener("click", () => {
    if (!order) return;
    const msg = [
      "KONFIRMASI PEMESANAN TIKET - A GALA MANDOPOP EVENING",
      "Kode pesanan: " + order.code,
      "Nama: " + order.name,
      "WhatsApp: " + order.phone,
      "Kategori: " + order.category,
      "Jumlah: " + order.quantity,
      "Total harga tiket: " + money(order.total),
      "Saya sudah melakukan pembayaran QRIS. Mohon verifikasi pembayaran ini.",
      "Status saat ini: MENUNGGU VERIFIKASI."
    ].join("\n");
    window.open("https://wa.me/6281511873767?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
})();