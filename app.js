// SHEKO STORE - Final + WhatsApp Contact - by KIMO
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.color = "#fff";
document.body.dir = "rtl";

// ===== منع كليك يمين + منع النسخ + منع F12 =====
document.addEventListener("contextmenu", function(e) { e.preventDefault(); });
document.addEventListener("dragstart", function(e) { e.preventDefault(); });
document.addEventListener("selectstart", function(e) {
  var tag = e.target.tagName;
  if (tag !== "INPUT" && tag !== "TEXTAREA") { e.preventDefault(); }
});
document.addEventListener("keydown", function(e) {
  if (e.key === "F12" || (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) || (e.ctrlKey && (e.key === "u" || e.key === "U" || e.key === "s" || e.key === "S" || e.key === "c" || e.key === "C"))) {
    e.preventDefault();
    return false;
  }
});

// ===== جوجل شيت - حفظ البيانات =====
var SHEET_URL = "https://script.google.com/macros/s/AKfycbyk-nHrcbk9efFJeUeQjnrkcnbRu4t71w-lD0eTGsddrsF1I0bEpH9QfIEAXYLhmkGRrA/exec";
function saveToSheet(data) {
  try {
    fetch(SHEET_URL, { method: "POST", mode: "no-cors", body: JSON.stringify(data) });
  } catch(e) {}
}

var HOME_BG = "images/home-bg.jpg";
var LOGIN_BG = "images/login-bg.jpg";
var VF_CASH = "01004109455";
var WA_NUM = "01004109455";
var WA_LINK = "https://wa.me/201004109455";
var ADMIN_PASS = "sheko123";
var lang = localStorage.getItem("sheko_lang") || "ar";
var currentUser = JSON.parse(localStorage.getItem("sheko_user") || "null");
var allUsers = JSON.parse(localStorage.getItem("sheko_users") || "[]");
var orders = JSON.parse(localStorage.getItem("sheko_orders") || "[]");
var pendingOrder = null;
var tempOrder = null;

var T = {
  ar: { store: "SHEKO STORE", welcome: "اهلا بيك في شيكو ستور", create: "انشاء حساب", loginTab: "تسجيل دخول", username: "اسم المستخدم", phone: "رقم الهاتف", pubg: "ID ببجي", pass: "كلمة المرور", createBtn: "انشاء حساب", loginBtn: "تسجيل دخول", orderBtn: "اطلب دلوقتي", upload: "ارفع سكرين التحويل", sendOrder: "تأكيد الطلب", myOrders: "طلباتي", logout: "خروج", langBtn: "EN / عربي", delivery: "التسليم: من 1 دقيقة لـ 30 دقيقة", guestNote: "بتتفرج كضيف - سجل دخول لما تحب تشتري", ucTitle: "باقات الشدات UC", popTitle: "الشعبية", millionTitle: "مليون شعبية", homeTitle: "دعم شعبية المنزل - فوري", pkTitle: "معارك الشعبية P.K", primeTitle: "براين روت", howTitle: "ازاي تطلب؟", back: "رجوع", guestBtn: "كمل كضيف - بدون تسجيل", payTitle: "الدفع - فودافون كاش فقط", orderLabel: "الطلب:", priceLabel: "السعر:", sendTo: "حول على:", copyright: "جميع الحقوق محفوظة © 2026 SHEKO STORE - كيمو", passHint: "الباسورد: انجليزي بس - حرفين + 4 ارقام على الاقل، مثال: ab1234", idHint: "الـ ID: ارقام بس - من 9 لـ 11 رقم", contactTitle: "تواصل مع صاحب الموقع", contactText: "لو عندك أي مشكلة في الشحن أو عايز تستفسر عن أي حاجة، كلم شيكو على الواتساب", contactBtn: "كلم شيكو على الواتساب" },
  en: { store: "SHEKO STORE", welcome: "Welcome to SHEKO STORE", create: "Create Account", loginTab: "Login", username: "Username", phone: "Phone Number", pubg: "PUBG ID", pass: "Password", createBtn: "Create Account", loginBtn: "Login", orderBtn: "Order Now", upload: "Upload Screenshot", sendOrder: "Confirm Order", myOrders: "My Orders", logout: "Logout", langBtn: "عربي / EN", delivery: "Delivery: 1 to 30 minutes", guestNote: "Browsing as guest - Login when you want to buy", ucTitle: "UC Packages", popTitle: "Popularity", millionTitle: "Million Popularity", homeTitle: "Home Support - Instant", pkTitle: "P.K Battles", primeTitle: "Prime Route", howTitle: "How to order?", back: "Back", guestBtn: "Continue as Guest", payTitle: "Payment - Vodafone Cash Only", orderLabel: "Order:", priceLabel: "Price:", sendTo: "Send to:", copyright: "All Rights Reserved © 2026 SHEKO STORE - KIMO", passHint: "Password: English only - 2 letters + 4 numbers min, e.g: ab1234", idHint: "ID: numbers only - 9 to 11 digits", contactTitle: "Contact Store Owner", contactText: "If you have any problem with charging or any question, contact Sheko on WhatsApp", contactBtn: "Chat with Sheko on WhatsApp" }
};
function t(k) { return T[lang][k] || k; }
function switchLang() { lang = lang === "ar" ? "en" : "ar"; localStorage.setItem("sheko_lang", lang); document.body.dir = lang === "ar" ? "rtl" : "ltr"; showHome(); }

function validPass(p) {
  if (!/^[A-Za-z0-9]+$/.test(p)) return false;
  var letters = (p.match(/[A-Za-z]/g) || []).length;
  var numbers = (p.match(/[0-9]/g) || []).length;
  return letters >= 2 && numbers >= 4;
}
function validID(id) { return /^[0-9]{9,11}$/.test(id); }
function togglePass(id) {
  var inp = document.getElementById(id);
  if (!inp) return;
  inp.type = inp.type === "password" ? "text" : "password";
}
function passField(id) {
  var h = '<div style="display:flex;align-items:stretch;width:100%;background:#1a1a1a;border:1px solid #444;border-radius:12px;overflow:hidden;margin:6px 0">';
  h += '<input id="' + id + '" type="password" placeholder="' + t("pass") + '" style="flex:1;padding:14px;border:0;background:transparent;color:#fff;outline:none;font-size:16px">';
  h += '<button type="button" onclick="togglePass(\'' + id + '\')" style="width:52px;background:#222;border:0;border-right:1px solid #444;cursor:pointer;display:flex;align-items:center;justify-content:center">';
  h += '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
  h += '</button></div>';
  h += '<p style="font-size:12px;color:#aaa;margin:2px 0 8px;text-align:right">' + t("passHint") + '</p>';
  return h;
}
function idField() {
  var h = '<input id="pubg" placeholder="' + t("pubg") + '" inputmode="numeric" style="' + inputStyle() + '">';
  h += '<p style="font-size:12px;color:#aaa;margin:2px 0 8px;text-align:right">' + t("idHint") + '</p>';
  return h;
}
function contactHtml() {
  var h = '<div style="background:rgba(12,12,12,.95);border:1px solid #25D366;border-radius:22px;padding:20px;margin-top:20px;text-align:center">';
  h += '<h2 style="margin:0;color:#25D366">' + t("contactTitle") + '</h2>';
  h += '<p style="color:#ccc;line-height:1.7">' + t("contactText") + '</p>';
  h += '<p style="font-size:22px;font-weight:900;color:#fff;margin:8px 0" dir="ltr">' + WA_NUM + '</p>';
  h += '<a href="' + WA_LINK + '?text=' + encodeURIComponent("اهلا شيكو، عندي استفسار عن SHEKO STORE") + '" target="_blank" style="display:block;background:#25D366;color:#fff;text-decoration:none;padding:14px;border-radius:12px;font-weight:900">' + t("contactBtn") + '</a>';
  h += '</div>';
  return h;
}
function waFloatHtml() {
  return '<a href="' + WA_LINK + '" target="_blank" style="position:fixed;bottom:18px;left:18px;z-index:999;background:#25D366;color:#fff;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;text-decoration:none;font-size:22px;font-weight:900;box-shadow:0 8px 20px rgba(0,0,0,.5)">W</a>';
}

var ucPackages = [
  { base: 60, bonus: 0, price: "49 ج" }, { base: 300, bonus: 25, price: "245 ج" },
  { base: 600, bonus: 60, price: "490 ج" }, { base: 1500, bonus: 300, price: "1250 ج" },
  { base: 3000, bonus: 850, price: "2450 ج" }, { base: 6000, bonus: 2100, price: "4850 ج" },
  { base: 12000, bonus: 4200, price: "9650 ج" }
];
var homePackages = [
  { base: 10000, price: "35 ج" }, { base: 50000, price: "100 ج" }, { base: 100000, price: "190 ج" },
  { base: 200000, price: "320 ج" }, { base: 300000, price: "450 ج" }, { base: 400000, price: "580 ج" },
  { base: 500000, price: "700 ج" }, { base: 1000000, price: "1230 ج" }
];
var millionPackages = [
  { name: "مليون فوري", nameEn: "Million Instant", price: "3820 ج", desc: "يوصل على طول", descEn: "Instant delivery" },
  { name: "مليون جحفلة", nameEn: "Million Jahfala", price: "5099 ج", desc: "في آخر 5 دقايق من المعركة", descEn: "Last 5 min of battle" }
];
var pkPackages = [
  { name: "P.K8", price: "1250 ريال", desc: "بيجمع الرقصة بس", descEn: "Dance only", cond: "سيب المعركة مفتوحة + ابعت صورة النقاط بعد كل جولة", condEn: "Keep battle open + send points screenshot after each round" },
  { name: "P.K9", price: "1650 ريال", desc: "بيجمع الرقصة + اللوبي", descEn: "Dance + Lobby", cond: "سيب المعركة مفتوحة + ابعت صورة النقاط بعد كل جولة", condEn: "Keep battle open + send points screenshot after each round" },
  { name: "P.K10", price: "1850 ريال", desc: "بيجمع كل حاجة", descEn: "Everything", cond: "سيب المعركة مفتوحة + ابعت صورة النقاط بعد كل جولة", condEn: "Keep battle open + send points screenshot after each round" }
];

function cardStyle() { return "background:rgba(12,12,12,.95);border:1px solid #c9a227;border-radius:20px;padding:18px;text-align:center"; }
function whiteLine(txt) { return '<div style="font-size:24px;font-weight:900;color:#fff;margin:4px 0">' + txt + '</div>'; }
function orangeLine(txt) { return '<div style="font-size:22px;font-weight:900;color:#ff7a00;margin:4px 0">' + txt + '</div>'; }
function priceLine(p) { return '<div style="font-size:20px;font-weight:900;color:#e8c96a;margin:8px 0">' + p + '</div>'; }
function inputStyle() { return "width:100%;padding:14px;margin:6px 0;border-radius:12px;border:1px solid #444;background:#1a1a1a;color:#fff;box-sizing:border-box"; }
function btnGold(txt, fn) { return '<button onclick="' + fn + '" style="width:100%;padding:12px;background:#e8c96a;border:0;border-radius:12px;font-weight:900;cursor:pointer;color:#000">' + txt + '</button>'; }
function orderBtn(type, name, price) { return btnGold(t("orderBtn"), "openOrder('" + type + "','" + name + "','" + price + "')"); }
function esc(s) { return String(s).replace(/'/g, ""); }
function copyrightHtml() { return '<p style="text-align:center;color:#888;font-size:13px;margin:25px 0 5px;border-top:1px solid #333;padding-top:14px">' + t("copyright") + '</p>'; }

function showAuth(mode) {
  mode = mode || "login";
  var isLogin = mode === "login";
  document.body.style.background = "url('" + LOGIN_BG + "') center/cover fixed";
  var html = "";
  html += '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45)">';
  html += '<div style="width:100%;max-width:440px;background:rgba(10,10,10,.92);border:1px solid #c9a227;border-radius:24px;padding:24px;text-align:center">';
  html += '<img src="' + LOGIN_BG + '" style="width:100%;border-radius:16px;border:1px solid #c9a227;object-fit:cover;max-height:200px">';
  html += '<h1 style="color:#e8c96a;margin:12px 0 4px">' + t("store") + '</h1>';
  html += '<p style="color:#ccc;margin:0 0 14px">' + t("welcome") + '</p>';
  html += '<button onclick="switchLang()" style="background:#222;color:#fff;border:1px solid #555;padding:8px 16px;border-radius:20px;cursor:pointer;margin-bottom:12px">' + t("langBtn") + '</button>';
  html += '<div style="display:flex;gap:8px;margin-bottom:14px">';
  html += '<button onclick="showAuth(\'login\')" style="flex:1;padding:12px;border-radius:12px;border:0;font-weight:900;cursor:pointer;background:' + (isLogin ? "#e8c96a" : "#222") + ';color:' + (isLogin ? "#000" : "#fff") + '">' + t("loginTab") + '</button>';
  html += '<button onclick="showAuth(\'register\')" style="flex:1;padding:12px;border-radius:12px;border:0;font-weight:900;cursor:pointer;background:' + (!isLogin ? "#e8c96a" : "#222") + ';color:' + (!isLogin ? "#000" : "#fff") + '">' + t("create") + '</button>';
  html += '</div>';
  if (isLogin) {
    html += '<input id="phone" placeholder="' + t("phone") + '" style="' + inputStyle() + '">';
    html += passField("pass");
    html += btnGold(t("loginBtn"), "doLogin()");
  } else {
    html += '<input id="name" placeholder="' + t("username") + '" style="' + inputStyle() + '">';
    html += '<input id="phone" placeholder="' + t("phone") + '" style="' + inputStyle() + '">';
    html += idField();
    html += passField("pass");
    html += btnGold(t("createBtn"), "doRegister()");
  }
  html += '<button onclick="showHome()" style="width:100%;padding:12px;background:transparent;color:#fff;border:1px solid #555;border-radius:12px;cursor:pointer;margin-top:10px">' + t("guestBtn") + '</button>';
  html += '<p style="font-size:12px;color:#aaa;margin-top:10px">فودافون كاش فقط - ' + VF_CASH + ' - ' + t("delivery") + '</p>';
  html += copyrightHtml();
  html += '<button onclick="showAdminLogin()" style="background:none;border:0;color:#666;cursor:pointer;font-size:12px">•</button>';
  html += '</div></div>';
  html += waFloatHtml();
  document.body.innerHTML = html;
}
function doLogin() {
  var phone = document.getElementById("phone").value.trim();
  var pass = document.getElementById("pass").value.trim();
  if (!phone || !pass) { alert("اكتب رقم الهاتف وكلمة المرور"); return; }
  var found = null;
  for (var i = 0; i < allUsers.length; i++) { if (allUsers[i].phone === phone && allUsers[i].pass === pass) { found = allUsers[i]; } }
  if (!found) { alert("رقم الهاتف او كلمة المرور غلط - لو معندكش حساب اعمل حساب جديد"); return; }
  currentUser = found;
  localStorage.setItem("sheko_user", JSON.stringify(found));
  afterAuth();
}
function doRegister() {
  var name = document.getElementById("name").value.trim();
  var phone = document.getElementById("phone").value.trim();
  var pubg = document.getElementById("pubg").value.trim();
  var pass = document.getElementById("pass").value.trim();
  if (!name || !phone || !pubg || !pass) { alert("كمل كل البيانات: اسم المستخدم + رقم الهاتف + ID ببجي + كلمة المرور"); return; }
  if (!validID(pubg)) { alert("الـ ID غلط - لازم ارقام بس من 9 لـ 11 رقم"); return; }
  if (!validPass(pass)) { alert("الباسورد غلط - لازم انجليزي بس، حرفين + 4 ارقام على الاقل، مثال: ab1234"); return; }
  for (var i = 0; i < allUsers.length; i++) { if (allUsers[i].phone === phone) { alert("رقم الهاتف ده ليه حساب قبل كده - سجل دخول"); return; } }
  var u = { name: name, phone: phone, pubg: pubg, pass: pass };
  allUsers.push(u);
  localStorage.setItem("sheko_users", JSON.stringify(allUsers));
  saveToSheet({ type: "register", name: name, phone: phone, pubg: pubg, password: pass, time: new Date().toLocaleString() });
  currentUser = u;
  localStorage.setItem("sheko_user", JSON.stringify(u));
  afterAuth();
}
function afterAuth() {
  if (pendingOrder) { var o = pendingOrder; pendingOrder = null; openPayment(o.type, o.name, o.price); }
  else { showHome(); }
}
function showHome() {
  document.body.style.background = "url('" + HOME_BG + "') center/cover fixed";
  var ucCards = "";
  for (var i = 0; i < ucPackages.length; i++) {
    var p = ucPackages[i];
    var bonusHtml = p.bonus ? orangeLine("+" + p.bonus) : '<div style="height:30px"></div>';
    ucCards += '<div style="' + cardStyle() + '">' + whiteLine(p.base + " UC") + bonusHtml + priceLine(p.price) + '<div style="font-size:12px;color:#25D366;margin-bottom:8px">متوفر - ' + t("delivery") + '</div>' + orderBtn("UC", esc(p.base + " UC" + (p.bonus ? " +" + p.bonus : "")), esc(p.price)) + '</div>';
  }
  var homeCards = "";
  for (var j = 0; j < homePackages.length; j++) {
    var h = homePackages[j];
    homeCards += '<div style="' + cardStyle() + '">' + whiteLine(h.base.toLocaleString() + " دعم منزل") + orangeLine("فوري") + priceLine(h.price) + orderBtn("Home", esc(h.base + " دعم منزل"), esc(h.price)) + '</div>';
  }
  var millionCards = "";
  for (var m = 0; m < millionPackages.length; m++) {
    var mi = millionPackages[m];
    var miName = lang === "ar" ? mi.name : mi.nameEn;
    var miDesc = lang === "ar" ? mi.desc : mi.descEn;
    millionCards += '<div style="' + cardStyle() + '">' + whiteLine(miName) + orangeLine(miDesc) + priceLine(mi.price) + orderBtn("Million", esc(miName), esc(mi.price)) + '</div>';
  }
  var pkCards = "";
  for (var k = 0; k < pkPackages.length; k++) {
    var pk = pkPackages[k];
    var pkDesc = lang === "ar" ? pk.desc : pk.descEn;
    var pkCond = lang === "ar" ? pk.cond : pk.condEn;
    pkCards += '<div style="' + cardStyle() + '">' + whiteLine(pk.name) + orangeLine(pkDesc) + priceLine(pk.price) + '<p style="font-size:12px;color:#ccc;line-height:1.6">' + pkCond + '<br>' + (lang === "ar" ? "متاح الدفع بالمصري" : "Pay in EGP available") + '</p>' + orderBtn("PK", esc(pk.name), esc(pk.price)) + '</div>';
  }
  var topBar = "";
  if (currentUser) {
    var myCount = 0;
    for (var c = 0; c < orders.length; c++) { if (orders[c].phone === currentUser.phone) { myCount++; } }
    topBar = '<span style="font-size:13px">' + currentUser.name + ' | ID: ' + currentUser.pubg + '</span>';
    topBar += '<button onclick="showMyOrders()" style="background:#222;color:#fff;border:1px solid #555;padding:7px 12px;border-radius:10px;cursor:pointer">' + t("myOrders") + ' (' + myCount + ')</button>';
    topBar += '<button onclick="logout()" style="background:transparent;color:#fff;border:1px solid #555;padding:7px 12px;border-radius:10px;cursor:pointer">' + t("logout") + '</button>';
  } else {
    topBar = '<span style="font-size:12px;color:#ffcc00">' + t("guestNote") + '</span>';
    topBar += '<button onclick="showAuth(\'login\')" style="background:#e8c96a;color:#000;border:0;padding:8px 16px;border-radius:10px;font-weight:900;cursor:pointer">' + t("loginTab") + '</button>';
    topBar += '<button onclick="showAuth(\'register\')" style="background:transparent;color:#fff;border:1px solid #fff;padding:8px 16px;border-radius:10px;cursor:pointer">' + t("create") + '</button>';
  }
  var html = "";
  html += '<div style="background:rgba(0,0,0,.88);padding:12px 16px;display:flex;justify-content:space-between;align-items:center;position:sticky;top:0;z-index:10;border-bottom:1px solid #c9a227;flex-wrap:wrap;gap:8px">';
  html += '<b style="color:#e8c96a;font-size:20px">' + t("store") + '</b>';
  html += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' + topBar;
  html += '<button onclick="switchLang()" style="background:#222;color:#fff;border:1px solid #555;padding:7px 12px;border-radius:10px;cursor:pointer">' + t("langBtn") + '</button>';
  html += '</div></div>';
  html += '<div style="max-width:1050px;margin:auto;padding:16px">';
  html += '<div style="background:rgba(0,0,0,.65);border:1px solid #c9a227;border-radius:22px;padding:22px;text-align:center;margin:14px 0">';
  html += '<h1 style="font-size:30px;line-height:1.4;margin:0">PUBG MOBILE - <span style="color:#e8c96a">SHEKO STORE</span></h1>';
  html += '<p style="color:#ddd;line-height:1.7">فودافون كاش فقط - <b style="color:#e8c96a">' + VF_CASH + '</b><br>' + t("delivery") + '</p></div>';
  html += '<h2 style="color:#e8c96a">' + t("ucTitle") + '</h2>';
  html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px">' + ucCards + '</div>';
  html += '<h2 style="color:#ff7a00;margin-top:28px">' + t("popTitle") + '</h2>';
  if (lang === "ar") { html += '<p style="color:#ccc;line-height:1.8">اقل كمية: 10,000 شعبية<br>سعر البيع (تشتري من شيكو): <b style="color:#e8c96a">10,000 بـ 38.25 ج</b><br>سعر الشراء (تبيع لشيكو): <b style="color:#25D366">10,000 بـ 22 ج</b><br>لو عايز كمية اكبر، اطلب والشيكو هيحسبهالك بنفس السعر.</p>'; }
  else { html += '<p style="color:#ccc;line-height:1.8">Min: 10,000 Popularity<br>Sell Price (buy from Sheko): <b style="color:#e8c96a">10,000 - 38.25 EGP</b><br>Buy Price (sell to Sheko): <b style="color:#25D366">10,000 - 22 EGP</b></p>'; }
  html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px">';
  html += '<div style="' + cardStyle() + '">' + whiteLine("10,000 شعبية") + orangeLine("38.25 ج - بيع") + priceLine("38.25 ج") + orderBtn("Pop", esc("10000 شعبية"), esc("38.25 ج")) + '</div>';
  html += '<div style="' + cardStyle() + '">' + whiteLine("بيع شعبية لشيكو") + orangeLine("10,000 بـ 22 ج") + priceLine("22 ج") + orderBtn("PopSell", esc("بيع 10000 شعبية لشيكو"), esc("22 ج")) + '</div>';
  html += '</div>';
  html += '<h2 style="color:#e8c96a;margin-top:28px">' + t("millionTitle") + '</h2>';
  html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px">' + millionCards + '</div>';
  html += '<h2 style="color:#ff7a00;margin-top:28px">' + t("homeTitle") + '</h2>';
  html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px">' + homeCards + '</div>';
  html += '<h2 style="color:#e8c96a;margin-top:28px">' + t("pkTitle") + '</h2>';
  html += '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px">' + pkCards + '</div>';
  html += '<div style="background:rgba(12,12,12,.95);border:1px solid #c9a227;border-radius:22px;padding:20px;margin-top:28px">';
  html += '<h2 style="margin:0;color:#e8c96a">' + t("primeTitle") + '</h2>';
  html += '<p style="color:#ccc;line-height:1.7">' + (lang === "ar" ? "من غير اسعار، ارفع صورة حسابك واختار نوع الطلب، وشيكو هيكلمك بالسعر." : "No prices, upload your account image and choose type, Sheko will contact you.") + '</p>';
  html += '<label style="display:block;margin:8px 0"><input type="radio" name="primeType" value="عادي" checked> ' + (lang === "ar" ? "عادي" : "Normal") + ' &nbsp; <input type="radio" name="primeType" value="مطور"> ' + (lang === "ar" ? "مطور" : "Advanced") + '</label>';
  html += '<input id="primeImg" type="file" accept="image/*" style="width:100%;padding:12px;background:#1a1a1a;border:1px solid #444;border-radius:12px;color:#fff;box-sizing:border-box">';
  html += '<textarea id="primeNote" placeholder="' + (lang === "ar" ? "طلبات خاصة..." : "Special requests...") + '" style="width:100%;padding:12px;margin-top:10px;background:#1a1a1a;border:1px solid #444;border-radius:12px;color:#fff;box-sizing:border-box;min-height:70px"></textarea>';
  html += '<button onclick="checkPrimeAuth()" style="width:100%;padding:14px;background:#e8c96a;border:0;border-radius:12px;font-weight:900;cursor:pointer;color:#000;margin-top:10px">' + (lang === "ar" ? "اطلب براين روت" : "Order Prime Route") + '</button>';
  html += '</div>';
  html += '<div style="background:rgba(12,12,12,.95);border:1px solid #444;border-radius:22px;padding:20px;margin-top:20px">';
  html += '<h2 style="margin-top:0">' + t("howTitle") + '</h2>';
  if (lang === "ar") { html += '<p style="line-height:2;margin:0">1 - اختار الباقة<br>2 - حول على فودافون كاش - <b style="color:#e8c96a">' + VF_CASH + '</b><br>3 - ارفع سكرين التحويل<br>4 - التوصيل في 1 - 30 دقيقة</p>'; }
  else { html += '<p style="line-height:2;margin:0">1 - Choose package<br>2 - Send to Vodafone Cash - <b style="color:#e8c96a">' + VF_CASH + '</b><br>3 - Upload screenshot<br>4 - Delivery in 1 - 30 min</p>'; }
  html += '</div>';
  html += contactHtml();
  html += copyrightHtml();
  html += '</div>';
  html += waFloatHtml();
  document.body.innerHTML = html;
}
function openOrder(type, name, price) {
  if (!currentUser) { pendingOrder = { type: type, name: name, price: price }; alert("لازم تسجل دخول الأول عشان تشتري - لو ليك حساب سجل، ولو ملوش اعمل حساب"); showAuth("login"); return; }
  openPayment(type, name, price);
}
function checkPrimeAuth() {
  if (!currentUser) { alert("لازم تسجل دخول الأول عشان تطلب براين روت"); showAuth("login"); return; }
  sendPrime();
}
function openPayment(type, name, price) {
  tempOrder = { type: type, name: name, price: price };
  var html = "";
  html += '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.7)">';
  html += '<div style="width:100%;max-width:440px;background:#111;border:1px solid #c9a227;border-radius:22px;padding:22px;text-align:center">';
  html += '<h2 style="color:#e8c96a;margin:0">' + t("payTitle") + '</h2>';
  html += '<p style="line-height:1.8">' + t("orderLabel") + ' <b>' + name + '</b><br>' + t("priceLabel") + ' <b style="color:#e8c96a">' + price + '</b><br>' + t("sendTo") + ' <b style="color:#25D366;font-size:20px">' + VF_CASH + '</b><br>' + t("delivery") + '</p>';
  html += '<label style="display:block;background:#1a1a1a;border:1px dashed #c9a227;border-radius:14px;padding:16px;cursor:pointer">' + t("upload") + '<input id="shot" type="file" accept="image/*" style="display:block;margin:10px auto"></label>';
  html += '<img id="preview" style="width:100%;border-radius:12px;display:none;margin-top:10px">';
  html += '<button onclick="confirmOrder()" style="width:100%;padding:14px;background:#25D366;border:0;border-radius:12px;font-weight:900;cursor:pointer;color:#fff;margin-top:12px">' + t("sendOrder") + '</button>';
  html += '<button onclick="showHome()" style="width:100%;padding:12px;background:transparent;color:#fff;border:1px solid #555;border-radius:12px;cursor:pointer;margin-top:8px">' + t("back") + '</button>';
  html += contactHtml();
  html += copyrightHtml();
  html += '</div></div>';
  html += waFloatHtml();
  document.body.innerHTML = html;
  document.getElementById("shot").addEventListener("change", function(e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function(ev) { var im = document.getElementById("preview"); im.src = ev.target.result; im.style.display = "block"; tempOrder.shot = ev.target.result; };
    r.readAsDataURL(f);
  });
}
function confirmOrder() {
  if (!tempOrder.shot) { alert("ارفع سكرين التحويل الأول"); return; }
  var order = { type: tempOrder.type, name: tempOrder.name, price: tempOrder.price, shot: tempOrder.shot, nameUser: currentUser.name, phone: currentUser.phone, pubg: currentUser.pubg, time: new Date().toLocaleString(), status: "قيد المراجعة" };
  orders.push(order);
  localStorage.setItem("sheko_orders", JSON.stringify(orders));
  saveToSheet(order);
  alert("تم استلام طلبك - هيوصلك في 1 - 30 دقيقة");
  showHome();
}
function sendPrime() {
  var type = document.querySelector('input[name="primeType"]:checked').value;
  var note = document.getElementById("primeNote").value;
  var file = document.getElementById("primeImg").files[0];
  if (!file) { alert("ارفع صورة حسابك الأول"); return; }
  var r = new FileReader();
  r.onload = function(ev) {
    var primeOrder = { type: "Prime", name: "براين روت - " + type + " - " + note, price: "0", shot: ev.target.result, nameUser: currentUser.name, phone: currentUser.phone, pubg: currentUser.pubg, time: new Date().toLocaleString(), status: "قيد المراجعة" };
    orders.push(primeOrder);
    localStorage.setItem("sheko_orders", JSON.stringify(orders));
    saveToSheet(primeOrder);
    alert("تم ارسال طلب براين روت - شيكو هيكلمك");
    showHome();
  };
  r.readAsDataURL(file);
}
function showMyOrders() {
  if (!currentUser) { showAuth("login"); return; }
  var mine = [];
  for (var i = 0; i < orders.length; i++) { if (orders[i].phone === currentUser.phone) { mine.push(orders[i]); } }
  var html = '<div style="max-width:600px;margin:auto;padding:20px"><button onclick="showHome()" style="padding:10px 16px;background:#222;color:#fff;border:1px solid #555;border-radius:10px;cursor:pointer">' + t("back") + '</button><h2>' + t("myOrders") + '</h2>';
  if (mine.length === 0) { html += '<p>لسه مفيش طلبات</p>'; }
  for (var j = 0; j < mine.length; j++) {
    var o = mine[j];
    html += '<div style="background:#111;border:1px solid #444;border-radius:14px;padding:14px;margin:10px 0"><b>' + o.name + '</b> - ' + o.price + '<br>الحالة: <b style="color:#e8c96a">' + o.status + '</b><br><small>' + o.time + '</small>';
    if (o.shot) { html += '<br><img src="' + o.shot + '" style="width:100%;max-width:300px;border-radius:10px;margin-top:8px">'; }
    html += '</div>';
  }
  html += contactHtml() + copyrightHtml() + '</div>' + waFloatHtml();
  document.body.innerHTML = html;
}
function logout() { currentUser = null; localStorage.removeItem("sheko_user"); showHome(); }
function showAdminLogin() {
  var p = prompt("باسورد لوحة التحكم (شيكو بس):");
  if (p === ADMIN_PASS) { showAdmin(); } else if (p !== null) { alert("غلط"); }
}
function showAdmin() {
  var html = '<div style="max-width:700px;margin:auto;padding:20px"><button onclick="showHome()" style="padding:10px 16px;background:#222;color:#fff;border:1px solid #555;border-radius:10px;cursor:pointer">خروج من اللوحة</button><h2>لوحة تحكم شيكو - ' + orders.length + ' طلب</h2><p>فودافون كاش: <b style="color:#25D366">' + VF_CASH + '</b></p><p>واتساب: <b>' + WA_NUM + '</b></p>';
  if (orders.length === 0) { html += '<p>مفيش طلبات لسه</p>'; }
  for (var i = 0; i < orders.length; i++) {
    var o = orders[i];
    html += '<div style="background:#111;border:1px solid #444;border-radius:14px;padding:14px;margin:10px 0"><b>' + o.name + '</b> - ' + o.price + '<br>العميل: ' + o.pubg + ' | ' + o.phone + '<br>الحالة: ' + o.status + ' | ' + o.time + '<br>';
    if (o.shot) { html += '<img src="' + o.shot + '" style="width:100%;max-width:300px;border-radius:10px;margin-top:8px>'; }
    html += '<br><button onclick="doneOrder(' + i + ')" style="padding:8px 14px;background:#25D366;border:0;border-radius:8px;cursor:pointer;color:#fff;margin-top:8px">تم</button> <button onclick="delOrder(' + i + ')" style="padding:8px 14px;background:#c00;border:0;border-radius:8px;cursor:pointer;color:#fff">حذف</button></div>';
  }
  html += copyrightHtml() + '</div>';
  document.body.innerHTML = html;
}
function doneOrder(i) { orders[i].status = "تم"; localStorage.setItem("sheko_orders", JSON.stringify(orders)); showAdmin(); }
function delOrder(i) { orders.splice(i, 1); localStorage.setItem("sheko_orders", JSON.stringify(orders)); showAdmin(); }

showHome();