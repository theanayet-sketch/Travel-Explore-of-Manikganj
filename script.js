// ── Smooth scroll ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const el = document.querySelector(a.getAttribute('href'));
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ══════════════════════════════════════════
// LANGUAGE TOGGLE (বাংলা / English)
// ══════════════════════════════════════════

let currentLang = 'bn';

const translations = {
  // NAV
  nav_home:        { bn: 'হোম',            en: 'Home' },
  nav_packages:    { bn: 'প্যাকেজ',        en: 'Packages' },
  nav_services:    { bn: 'সার্ভিস',        en: 'Services' },
  nav_about:       { bn: 'আমাদের সম্পর্কে', en: 'About Us' },
  nav_contact:     { bn: 'যোগাযোগ',        en: 'Contact' },
  nav_book:        { bn: '📞 বুকিং করুন',  en: '📞 Book Now' },

  // HERO
  hero_badge:   { bn: '🌿 মানিকগঞ্জ থেকে বাংলাদেশ ভ্রমণ', en: '🌿 Travel Bangladesh from Manikganj' },
  hero_h1:      { bn: 'আপনার স্বপ্নের <em>ভ্রমণ</em> শুরু হোক আমাদের সাথে', en: 'Begin Your Dream <em>Journey</em> With Us' },
  hero_tagline: { bn: 'আগামী দিনের ভ্রমণ সঙ্গী', en: 'Your Travel Companion of Tomorrow' },
  hero_p:       { bn: 'বাজেটে সেরা সার্ভিস নিয়ে আমরা সবসময় আপনার পাশে। কক্সবাজার, সাজেক, সুন্দরবন, সিলেট — বাংলাদেশের সৌন্দর্য আবিষ্কার করুন আমাদের সাথে।', en: 'We are always by your side with the best service within your budget. Cox\'s Bazar, Sajek, Sundarbans, Sylhet — Discover the beauty of Bangladesh with us.' },
  hero_btn1:    { bn: '🎒 প্যাকেজ দেখুন', en: '🎒 View Packages' },
  hero_btn2:    { bn: '📱 WhatsApp করুন', en: '📱 WhatsApp Us' },
  stat_from:    { bn: 'থেকে শুরু',         en: 'Starting From' },
  stat_dest:    { bn: 'গন্তব্য',           en: 'Destinations' },
  stat_guide:   { bn: 'গাইড সাপোর্ট',     en: 'Guide Support' },

  // ABOUT
  about_badge:  { bn: 'বিশ্বস্ত সেবা',    en: 'Trusted Service' },
  about_tag:    { bn: 'আমাদের সম্পর্কে',  en: 'About Us' },
  about_h2:     { bn: 'কেন আমাদের সাথে ভ্রমণ করবেন?', en: 'Why Travel With Us?' },
  about_p1:     { bn: 'Travel Explore of Manikganj — মানিকগঞ্জ ও আশেপাশের এলাকা থেকে বাংলাদেশের বিভিন্ন দর্শনীয় স্থানে সাশ্রয়ী মূল্যে গ্রুপ ট্যুরের ব্যবস্থা করে থাকে।', en: 'Travel Explore of Manikganj organizes affordable group tours from Manikganj and surrounding areas to various tourist destinations across Bangladesh.' },
  about_p2:     { bn: 'আরিচা, উথুলি, মানিকগঞ্জ, ধামরাই, নবীনগর, সাভার, হেমায়েতপুর, গাবতলি সহ আশেপাশের যেকোনো স্থান থেকে আমাদের বাসে উঠতে পারবেন।', en: 'You can board our bus from Aricha, Uthuli, Manikganj, Dhamrai, Nabinagar, Savar, Hemayetpur, Gabtoli and surrounding areas.' },
  about_f1:     { bn: 'অভিজ্ঞ ও প্রফেশনাল গাইড টিম', en: 'Experienced & Professional Guide Team' },
  about_f2:     { bn: 'মেয়েদের জন্য আলাদা রুম ও মেয়ে গাইড', en: 'Separate Rooms & Female Guide for Women' },
  about_f3:     { bn: 'প্রফেশনাল ফটোগ্রাফি ও ভিডিওগ্রাফি', en: 'Professional Photography & Videography' },
  about_f4:     { bn: '২৪ ঘণ্টা গাইড সাপোর্ট', en: '24-Hour Guide Support' },
  about_f5:     { bn: 'বাজেটে প্রিমিয়াম সার্ভিস', en: 'Premium Service Within Budget' },

  // PACKAGES
  pkg_tag:      { bn: 'ট্যুর প্যাকেজ',    en: 'Tour Packages' },
  pkg_h2:       { bn: 'আমাদের জনপ্রিয় ট্যুর প্যাকেজসমূহ', en: 'Our Popular Tour Packages' },
  pkg_p:        { bn: 'আপনার বাজেট ও পছন্দ অনুযায়ী বেছে নিন আপনার পরবর্তী গন্তব্য', en: 'Choose your next destination according to your budget and preference' },

  // SERVICES
  svc_tag:      { bn: 'আমাদের সার্ভিস',   en: 'Our Services' },
  svc_h2:       { bn: 'আমরা যা দিয়ে থাকি', en: 'What We Offer' },
  svc_p:        { bn: 'প্রতিটি ট্যুরে আমরা নিশ্চিত করি সর্বোচ্চ মান ও আরামদায়ক অভিজ্ঞতা', en: 'We ensure the highest quality and comfortable experience on every tour' },
  svc1_h:       { bn: 'নিরাপদ পরিবহন',   en: 'Safe Transport' },
  svc1_p:       { bn: 'আপ-ডাউন বাস সার্ভিস, একাধিক পিকআপ পয়েন্ট থেকে উঠার সুবিধা', en: 'Round-trip bus service with multiple pickup point options' },
  svc2_h:       { bn: 'মানসম্পন্ন খাবার', en: 'Quality Food' },
  svc2_p:       { bn: 'প্রতিটি প্যাকেজে নির্দিষ্ট মেনু অনুযায়ী সুস্বাদু দেশীয় খাবার', en: 'Delicious local food according to a fixed menu in every package' },
  svc3_h:       { bn: 'অভিজ্ঞ গাইড',     en: 'Expert Guide' },
  svc3_p:       { bn: '২৪ ঘণ্টা প্রফেশনাল গাইড সাপোর্ট, মেয়েদের জন্য মেয়ে গাইড', en: '24-hour professional guide support, female guide for women' },
  svc4_h:       { bn: 'ফটোগ্রাফি',        en: 'Photography' },
  svc4_p:       { bn: 'প্রফেশনাল ফটোগ্রাফি ও ভিডিওগ্রাফি সার্ভিস (নির্দিষ্ট প্যাকেজে)', en: 'Professional photography & videography service (selected packages)' },
  svc5_h:       { bn: 'হোটেল বুকিং',      en: 'Hotel Booking' },
  svc5_p:       { bn: 'মানসম্পন্ন হোটেল ও রিসোর্টে থাকার ব্যবস্থা, মেয়েদের আলাদা রুম', en: 'Quality hotel & resort accommodation, separate rooms for women' },
  svc6_h:       { bn: 'কাস্টম ট্যুর',     en: 'Custom Tour' },
  svc6_p:       { bn: 'আপনার পরিবার বা গ্রুপের জন্য কাস্টম ট্যুর প্যাকেজ তৈরি করে দেওয়া হয়', en: 'Custom tour packages designed for your family or group' },

  // CONTACT
  contact_tag:        { bn: 'যোগাযোগ',           en: 'Contact' },
  contact_h2:         { bn: 'আজই বুকিং দিন',     en: 'Book Today' },
  contact_p:          { bn: 'সিট সীমিত — দেরি না করে এখনই যোগাযোগ করুন', en: 'Seats are limited — contact us now without delay' },
  contact_info_h:     { bn: 'আমাদের সাথে কথা বলুন', en: 'Get In Touch' },
  contact_phone_lbl:  { bn: 'ফোন / WhatsApp',    en: 'Phone / WhatsApp' },
  contact_fb_lbl:     { bn: 'ফেসবুক পেজ',        en: 'Facebook Page' },
  contact_pickup_lbl: { bn: 'পিকআপ পয়েন্ট',     en: 'Pickup Points' },
  contact_pickup_val: { bn: 'আরিচা, উথুলি, মানিকগঞ্জ, ধামরাই, নবীনগর, সাভার, হেমায়েতপুর, গাবতলি', en: 'Aricha, Uthuli, Manikganj, Dhamrai, Nabinagar, Savar, Hemayetpur, Gabtoli' },
  contact_time_lbl:   { bn: 'সার্ভিস সময়',       en: 'Service Hours' },
  contact_time_val:   { bn: 'সকাল ৯টা – রাত ১০টা (প্রতিদিন)', en: '9:00 AM – 10:00 PM (Every day)' },

  // FORM
  form_h:         { bn: 'এখনই বুক করুন!',       en: 'Book Now!' },
  form_p:         { bn: 'তথ্য দিন, WhatsApp-এ সরাসরি বার্তা যাবে।', en: 'Fill in the details, a message will be sent directly on WhatsApp.' },
  form_name_lbl:  { bn: '👤 আপনার নাম',          en: '👤 Your Name' },
  form_pkg_lbl:   { bn: '🎒 ট্যুর প্যাকেজ বেছে নিন', en: '🎒 Select Tour Package' },
  form_pkg_opt0:  { bn: '-- প্যাকেজ সিলেক্ট করুন --', en: '-- Select a Package --' },
  form_phone_lbl: { bn: '📱 ফোন নম্বর',          en: '📱 Phone Number' },
  form_pickup_lbl:{ bn: '📍 পিকআপ পয়েন্ট বেছে নিন', en: '📍 Choose Pickup Point' },
  form_msg_lbl:   { bn: '💬 অতিরিক্ত বার্তা (ঐচ্ছিক)', en: '💬 Additional Message (Optional)' },
  form_send_btn:  { bn: '💬 WhatsApp-এ পাঠান',   en: '💬 Send on WhatsApp' },

  // FOOTER
  footer_tagline: { bn: 'আগামী দিনের ভ্রমণ সঙ্গী', en: 'Your Travel Companion of Tomorrow' },
  footer_copy:    { bn: '© 2025 Travel Explore of Manikganj. সকল অধিকার সংরক্ষিত।<br>Design by <a href="https://www.theanayet.top" target="_blank">The-Anayet</a>', en: '© 2025 Travel Explore of Manikganj. All Rights Reserved.<br>Design by <a href="https://www.theanayet.top" target="_blank">The-Anayet</a>' },
};

function applyLang(lang) {
  currentLang = lang;
  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] && translations[key][lang] !== undefined) {
      el.innerHTML = translations[key][lang];
    }
  });
  // Update nav links with data-bn / data-en (the nav <a> tags)
  document.querySelectorAll('.nav-links a[data-bn]').forEach(el => {
    el.textContent = lang === 'bn' ? el.getAttribute('data-bn') : el.getAttribute('data-en');
  });
  // Update nav-contact button
  const navContact = document.querySelector('.nav-contact[data-bn]');
  if (navContact) navContact.textContent = lang === 'bn' ? navContact.getAttribute('data-bn') : navContact.getAttribute('data-en');
  // Update input placeholders
  document.querySelectorAll('[data-ph-bn]').forEach(el => {
    el.placeholder = lang === 'bn' ? el.getAttribute('data-ph-bn') : el.getAttribute('data-ph-en');
  });
  // Update select first option
  const pkgOpt = document.querySelector('#bf-package option[data-i18n="form_pkg_opt0"]');
  if (pkgOpt && translations['form_pkg_opt0']) pkgOpt.textContent = translations['form_pkg_opt0'][lang];
  // Toggle button label
  const btn = document.getElementById('lang-toggle');
  if (btn) btn.textContent = lang === 'bn' ? 'EN' : 'বাং';
  // Update html lang attribute
  document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';
}

function toggleLang() {
  applyLang(currentLang === 'bn' ? 'en' : 'bn');
}

// ── Scroll reveal ──
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = 1;
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.pkg-card, .svc-card, .contact-item').forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .5s ease, transform .5s ease';
  observer.observe(el);
});

// ══════════════════════════════════════════
// DETAIL PAGE SYSTEM
// ══════════════════════════════════════════

// Slide state per package
const slideState = {};

// Total slides per package
const slideTotals = {
  pkg1: 3, pkg2: 3, pkg3: 3, pkg4: 3,
  pkg5: 3, pkg6: 3, pkg7: 3, sajek: 3
};

// Bengali numerals
const bnNum = n => {
  const bn = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(n).split('').map(d => bn[+d]).join('');
};

function detailGoTo(id, n) {
  slideState[id] = n;
  const total = slideTotals[id];
  document.getElementById('track-' + id).style.transform = `translateX(-${n * 100}%)`;
  document.getElementById('counter-' + id).textContent = `${bnNum(n + 1)} / ${bnNum(total)}`;
  const dots = document.querySelectorAll(`#dots-${id} .slider-dot`);
  dots.forEach((d, i) => d.classList.toggle('active', i === n));
}

function detailSlide(id, dir) {
  const cur = slideState[id] || 0;
  const total = slideTotals[id];
  let next = cur + dir;
  if (next < 0) next = total - 1;
  if (next >= total) next = 0;
  detailGoTo(id, next);
}

let currentDetailId = null;
let autoSlideTimers = {};
let savedScrollY = 0; // ← save scroll position before opening detail page

function openDetailPage(id) {
  savedScrollY = window.scrollY; // save current scroll
  currentDetailId = id;
  slideState[id] = 0;
  detailGoTo(id, 0);
  document.getElementById('detail-' + id).classList.add('active');
  document.body.style.overflow = 'hidden';
  // Scroll detail page to top
  document.getElementById('detail-' + id).scrollTop = 0;
  // Auto-slide
  autoSlideTimers[id] = setInterval(() => detailSlide(id, 1), 3000);
}

function closeDetailPage() {
  if (!currentDetailId) return;
  document.getElementById('detail-' + currentDetailId).classList.remove('active');
  document.body.style.overflow = '';
  clearInterval(autoSlideTimers[currentDetailId]);
  currentDetailId = null;
  // Restore scroll position
  window.scrollTo({ top: savedScrollY, behavior: 'instant' });
}

// Escape key to close
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && currentDetailId) closeDetailPage();
});

// Touch swipe on detail sliders
document.querySelectorAll('.detail-slider').forEach(slider => {
  let touchX = 0;
  const id = slider.id.replace('slider-', '');
  slider.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', e => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) detailSlide(id, diff > 0 ? 1 : -1);
  }, { passive: true });
});

// ── Booking Form WhatsApp Send ──
function sendBookingWhatsApp() {
  const name = document.getElementById('bf-name').value.trim();
  const pkg = document.getElementById('bf-package').value;
  const phone = document.getElementById('bf-phone').value.trim();
  const pickup = document.getElementById('bf-pickup').value;
  const msg = document.getElementById('bf-msg').value.trim();

  if (!name) { alert('অনুগ্রহ করে আপনার নাম লিখুন।'); return; }
  if (!pkg) { alert('অনুগ্রহ করে একটি প্যাকেজ সিলেক্ট করুন।'); return; }
  if (!phone) { alert('অনুগ্রহ করে ফোন নম্বর দিন।'); return; }
  if (!pickup) { alert('অনুগ্রহ করে পিকআপ পয়েন্ট বেছে নিন।'); return; }

  let text = `🎒 ট্যুর বুকিং অনুরোধ\n\n`;
  text += `👤 নাম: ${name}\n`;
  text += `📦 প্যাকেজ: ${pkg}\n`;
  text += `📱 ফোন: ${phone}\n`;
  text += `📍 পিকআপ: ${pickup}\n`;
  if (msg) text += `💬 বার্তা: ${msg}\n`;
  text += `\nধন্যবাদ!`;

  window.open('https://wa.me/8801770953258?text=' + encodeURIComponent(text), '_blank');
}
// ── Pickup Chip Selection ──
function selectPickup(el, value) {
  document.querySelectorAll(".pickup-chip").forEach(c => c.classList.remove("selected"));
  el.classList.add("selected");
  document.getElementById("bf-pickup").value = value;
}
