// ===== تنظیم ربات تلگرام =====
// یوزرنیم رباتی که سفارش‌ها به آن می‌رسند را این‌جا بگذار (بدون @).
// پیام‌های آن ربات را site_relay.py (در پروژهٔ Telegram Agent) به تو فوروارد می‌کند.
window.NK_BOT = "";
// ==============================

window.faDigits = function (n) { return String(n).replace(/\d/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'[d]; }); };
window.nkMoney = function (n) { return window.faDigits(n.toLocaleString('en-US')) + ' تومان'; };
window.faToNumber = function (s) {
  s = String(s).replace(/[۰-۹]/g, function (d) { return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d); });
  return Number(String(s).replace(/[،,\s]|تومان/g, '')) || 0;
};

window.nkCart = {
  KEY: 'nk_cart',
  get: function () { try { return JSON.parse(localStorage.getItem(this.KEY) || '[]'); } catch (e) { return []; } },
  set: function (items) { try { localStorage.setItem(this.KEY, JSON.stringify(items)); } catch (e) {} this.updateBadge(); },
  add: function (name, price, qty) {
    var items = this.get();
    for (var i = 0; i < items.length; i++) { if (items[i].name === name) { items[i].qty += qty; this.set(items); return; } }
    items.push({ name: name, price: price, qty: qty });
    this.set(items);
  },
  remove: function (name) { this.set(this.get().filter(function (it) { return it.name !== name; })); },
  updateQty: function (name, qty) {
    var items = this.get();
    for (var i = 0; i < items.length; i++) {
      if (items[i].name === name) { if (qty < 1) items.splice(i, 1); else items[i].qty = qty; this.set(items); return; }
    }
  },
  total: function () { return this.get().reduce(function (s, it) { return s + it.price * it.qty; }, 0); },
  count: function () { return this.get().reduce(function (s, it) { return s + it.qty; }, 0); },
  updateBadge: function () {
    if (document.getElementById('cart-items-list')) return; // صفحه سبد خودش حساب می‌کند
    var el = document.getElementById('cart-count');
    if (el) el.textContent = window.faDigits(this.count());
  }
};

window.tgSend = function (text) {
  if (!window.NK_BOT) { alert('اتصال تلگرام هنوز تنظیم نشده: یوزرنیم ربات را در tg.js بگذار.'); return false; }
  window.open('https://t.me/' + window.NK_BOT + '?text=' + encodeURIComponent(text), '_blank');
  return true;
};

document.addEventListener('DOMContentLoaded', function () { window.nkCart.updateBadge(); });
