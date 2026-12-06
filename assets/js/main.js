/* নুসরা ও টিপু — শুভ বিবাহ (zero external dependencies) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EVENT = new Date('2026-12-25T12:30:00+06:00');
  const ADDRESS = 'পার্ক ভিউ কনভেনশন হল (পার্কভিউ কমিউনিটি সেন্টার), ট্যাংকের পশ্চিমপাড়, ব্রাহ্মণবাড়িয়া';
  const MAP_LINK = 'https://www.google.com/maps/place/%E0%A6%AA%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%95%E0%A6%AD%E0%A6%BF%E0%A6%89+%E0%A6%95%E0%A6%AE%E0%A6%BF%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%9F%E0%A6%BF+%E0%A6%B8%E0%A7%87%E0%A6%A8%E0%A7%8D%E0%A6%9F%E0%A6%BE%E0%A6%B0/@23.9790259,91.1081674,18z/data=!4m6!3m5!1s0x375405bc9956352d:0xe68b83ea2b80c344!8m2!3d23.9790259!4d91.1081674!16s%2Fg%2F11c58mstsk?hl=bn';
  const BN = '০১২৩৪৫৬৭৮৯';
  const bn = (v) => String(v).replace(/\d/g, (d) => BN[d]);

  let currentLang = 'bn';
  let guestNameParam = '';

  root.classList.add('js');

  /* ---------- bilingual dictionary ---------- */
  const I18N = {
    bn: {
      gateDate: '২৫ · ১২ · ২০২৬ · ব্রাহ্মণবাড়িয়া',
      gateEnter: 'দরজা খুলতে ট্যাপ করুন',
      navInvite: 'দাওয়াত',
      navCouple: 'পরিচিতি',
      navDate: 'সূচি',
      navVenue: 'স্থান',
      navContact: 'যোগাযোগ',
      heroEyebrow: 'শুভ বিবাহ',
      heroNames: 'নুসরা <span class="o">ও</span> টিপু',
      heroDate: 'শুক্রবার <i>·</i> ২৫ ডিসেম্বর ২০২৬ <i>·</i> দুপুর ১২:৩০টা',
      heroPlace: 'পার্ক ভিউ কনভেনশন হল, ট্যাংকের পশ্চিমপাড়, ব্রাহ্মণবাড়িয়া',
      cdDay: 'দিন',
      cdHour: 'ঘণ্টা',
      cdMin: 'মিনিট',
      cdSec: 'সেকেন্ড',
      cdWaiting: 'শুভক্ষণের অপেক্ষায়',
      cdStarted: 'আলহামদুলিল্লাহ, শুভ অনুষ্ঠান শুরু হয়েছে!',
      btnReadInvite: 'দাওয়াতপত্র পড়ুন',
      btnViewVenue: 'স্থান ও ম্যাপ',
      bismTr: '“পরম করুণাময়, অসীম দয়ালু আল্লাহর নামে”',
      inviteKicker: 'আমন্ত্রণ',
      inviteTitle: 'সাদর আমন্ত্রণ',
      letterSal: 'জনাব,',
      letterSalam: 'আস্‌সালামু আলাইকুম।',
      letterBody: 'পরম করুণাময় মহান আল্লাহ্‌ তা’য়ালার অশেষ রহমতে আগামী <strong>২৫ ডিসেম্বর ২০২৬ খ্রিস্টাব্দ রোজ শুক্রবার</strong> আমাদের কনিষ্ঠ কন্যা <strong class="nw">উম্মুল খায়ের নুসরা</strong> এর সাথে জনাব মোহাম্মদ খুরশেদ আলম ভূঁইয়া সাহেবের কনিষ্ঠ পুত্র <strong class="nw">আকিল মাহমুদ টিপু</strong> এর শুভ বিবাহের অনুষ্ঠানের দিন ধার্য করা হয়েছে। উক্ত বিবাহ অনুষ্ঠানে আপনি/আপনাদের শুভাগমন ও দোয়া আন্তরিকভাবে কামনা করছি।',
      letterNote: 'পত্র দ্বারা নিমন্ত্রণ জনিত ত্রুটি মার্জনীয়।',
      hostsLabel: 'শুভেচ্ছান্তে',
      hostsNames: 'মোঃ আবদুল লতিফ ও নার্গিস আক্তার চৌধুরী',
      coupleKicker: 'পরিচিতি',
      coupleTitle: 'কনে ও বর',
      brideRel: 'কনে',
      brideShort: 'নুসরা',
      brideFull: 'উম্মুল খায়ের নুসরা',
      brideOrder: 'কনিষ্ঠ কন্যা',
      brideFather: 'মোঃ আবদুল লতিফ',
      brideMother: 'নার্গিস আক্তার চৌধুরী',
      brideAddr: 'হালদার পাড়া, ব্রাহ্মণবাড়িয়া সদর, ব্রাহ্মণবাড়িয়া।',
      groomRel: 'বর',
      groomShort: 'টিপু',
      groomFull: 'আকিল মাহমুদ টিপু',
      groomOrder: 'কনিষ্ঠ পুত্র',
      groomFather: 'মোহাম্মদ খুরশেদ আলম ভূঁইয়া',
      groomMother: 'মোছাঃ শেফালী বেগম',
      groomAddr: 'সাদেকপুর, ব্রাহ্মণবাড়িয়া সদর, ব্রাহ্মণবাড়িয়া।',
      fatherLbl: 'পিতা',
      motherLbl: 'মাতা',
      addrLbl: 'ঠিকানা',
      unionBadge: 'শুভ পরিণয়',
      insha: 'ইনশাআল্লাহ',
      bigDate: 'শুক্রবার, ২৫ ডিসেম্বর ২০২৬',
      bigSub: '১০ পৌষ ১৪৩৩ বঙ্গাব্দ · পার্ক ভিউ কনভেনশন হল, ব্রাহ্মণবাড়িয়া',
      closingLine: 'আপনার উপস্থিতি ও দোয়া নবদম্পতির নতুন জীবনের পথচলাকে আরও সুন্দর ও বরকতময় করে তুলবে।',
      calMonth: 'ডিসেম্বর ২০২৬',
      calBnMonth: '১০ পৌষ ১৪৩৩ বঙ্গাব্দ',
      sun: 'রবি', mon: 'সোম', tue: 'মঙ্গল', wed: 'বুধ', thu: 'বৃহঃ', fri: 'শুক্র', sat: 'শনি',
      schedKicker: 'অনুষ্ঠান সূচি',
      schedTitle: 'শুভ বিবাহ সূচি',
      arrivalTime: 'দুপুর ১২:৩০ ঘটিকা',
      arrivalTitle: 'বর আগমন',
      arrivalSub: 'কনভেনশন হলে বর ও বরযাত্রীদের সাদর অভ্যর্থনা',
      feastTime: 'দুপুর ১:৪৫ ঘটিকা',
      feastTitle: 'প্রীতিভোজ',
      feastSub: 'জুমার নামাজের পর মধ্যাহ্ন প্রীতিভোজ ও মিলনমেলা',
      dayLbl: 'রোজ',
      dayVal: 'শুক্রবার',
      dateLbl: 'তারিখ',
      dateVal: '২৫ ডিসেম্বর ২০২৬ খ্রি.<small>১০ পৌষ ১৪৩৩ বঙ্গাব্দ</small>',
      ceremonyLbl: 'অনুষ্ঠান',
      ceremonyVal: 'শুভ বিবাহ ও প্রীতিভোজ',
      btnGcal: 'ক্যালেন্ডারে যোগ করুন',
      btnIcs: 'অন্যান্য ক্যালেন্ডার (.ics)',
      venueKicker: 'স্থান',
      venueTitle: 'যেখানে দেখা হবে',
      venueName: 'পার্ক ভিউ কনভেনশন হল',
      venueArea: 'ট্যাংকের পশ্চিমপাড়, ব্রাহ্মণবাড়িয়া',
      venueWhen: 'শুক্রবার, ২৫ ডিসেম্বর ২০২৬ · বর আগমন ১২:৩০ · প্রীতিভোজ ১:৪৫',
      btnMap: 'ম্যাপে পথ দেখুন',
      btnCopyAddr: 'ঠিকানা কপি করুন',
      contactKicker: 'প্রয়োজনে',
      contactLede: 'অনুষ্ঠান সংক্রান্ত যেকোনো তথ্যের জন্য সরাসরি যোগাযোগ করুন।',
      hostsKicker: 'শুভেচ্ছান্তে',
      recvKicker: 'অভ্যর্থনায়',
      shareSummary: 'পারিবারিক আমন্ত্রণ লিংক প্যানেল',
      familyLockHint: 'অতিথির নামে ব্যক্তিগত লিংক তৈরি করতে পারিবারিক পাসকোড দিন।',
      btnUnlock: 'আনলক করুন',
      shareHint: 'কোনো অতিথির নাম লিখলে স্বাক্ষরসহ নিরাপদ আমন্ত্রণ লিংক তৈরি হবে।',
      btnCopyLink: 'লিংক কপি',
      btnWaShare: 'হোয়াটসঅ্যাপ',
      duaTr: '“আল্লাহ তোমাদের বরকত দান করুন, তোমাদের উপর বরকত নাযিল করুন এবং কল্যাণের সাথে তোমাদের একত্রিত রাখুন।”',
      footNames: 'নুসরা <span class="o">ও</span> টিপু',
      footDate: '২৫ · ১২ · ২০২৬ · ব্রাহ্মণবাড়িয়া',
    },
    en: {
      gateDate: '25 · 12 · 2026 · Brahmanbaria',
      gateEnter: 'Tap to Open Invitation',
      navInvite: 'Invite',
      navCouple: 'Couple',
      navDate: 'Schedule',
      navVenue: 'Venue',
      navContact: 'Contact',
      heroEyebrow: 'Wedding Ceremony',
      heroNames: 'Nosra <span class="o">&amp;</span> Tipu',
      heroDate: 'Friday <i>·</i> 25 December 2026 <i>·</i> 12:30 PM',
      heroPlace: 'Park View Convention Hall, Tanker Paschim Par, Brahmanbaria',
      cdDay: 'Days',
      cdHour: 'Hours',
      cdMin: 'Mins',
      cdSec: 'Secs',
      cdWaiting: 'Counting down to the blessed day',
      cdStarted: 'Alhamdulillah, the ceremony has begun!',
      btnReadInvite: 'Read Invitation',
      btnViewVenue: 'Venue & Map',
      bismTr: '“In the name of Allah, the Most Gracious, the Most Merciful”',
      inviteKicker: 'Invitation',
      inviteTitle: 'Cordial Invitation',
      letterSal: 'Dear Guest,',
      letterSalam: 'Assalamu Alaikum.',
      letterBody: 'By the infinite grace of Almighty Allah, the wedding ceremony of our youngest daughter <strong class="nw">Ummul Khayer Nosra</strong> with <strong class="nw">Akil Mahmud Tipu</strong>, youngest son of Mr. Mohammad Khurshed Alam Bhuiyan, has been fixed for <strong>Friday, 25 December 2026</strong>. We warmly request the honour of your presence and prayers on this auspicious occasion.',
      letterNote: 'Please excuse any shortcomings in this letter of invitation.',
      hostsLabel: 'With Best Regards',
      hostsNames: 'Md. Abdul Latif & Nargis Akter Chowdhury',
      coupleKicker: 'Introduction',
      coupleTitle: 'Bride & Groom',
      brideRel: 'Bride',
      brideShort: 'Nosra',
      brideFull: 'Ummul Khayer Nosra',
      brideOrder: 'Youngest Daughter',
      brideFather: 'Md. Abdul Latif',
      brideMother: 'Nargis Akter Chowdhury',
      brideAddr: 'Haldar Para, Brahmanbaria Sadar, Brahmanbaria',
      groomRel: 'Groom',
      groomShort: 'Tipu',
      groomFull: 'Akil Mahmud Tipu',
      groomOrder: 'Youngest Son',
      groomFather: 'Mohammad Khurshed Alam Bhuiyan',
      groomMother: 'Mst. Shefali Begum',
      groomAddr: 'Sadekpur, Brahmanbaria Sadar, Brahmanbaria',
      fatherLbl: 'Father',
      motherLbl: 'Mother',
      addrLbl: 'Address',
      unionBadge: 'Sacred Union',
      insha: 'Insha’Allah',
      bigDate: 'Friday, 25 December 2026',
      bigSub: '10 Poush 1433 Bangabda · Park View Convention Hall, Brahmanbaria',
      closingLine: 'Your gracious presence and heartfelt prayers will make the couple’s new journey truly blessed.',
      calMonth: 'December 2026',
      calBnMonth: '10 Poush 1433 Bangabda',
      sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat',
      schedKicker: 'Schedule',
      schedTitle: 'Wedding Programme',
      arrivalTime: '12:30 PM',
      arrivalTitle: 'Groom’s Arrival',
      arrivalSub: 'Warm welcome of the groom & wedding procession at the hall',
      feastTime: '1:45 PM',
      feastTitle: 'Wedding Feast',
      feastSub: 'Celebratory luncheon & gathering after Jumu’ah prayer',
      dayLbl: 'Day',
      dayVal: 'Friday',
      dateLbl: 'Date',
      dateVal: '25 December 2026<small>10 Poush 1433 Bangabda</small>',
      ceremonyLbl: 'Occasion',
      ceremonyVal: 'Wedding Ceremony & Feast',
      btnGcal: 'Add to Google Calendar',
      btnIcs: 'Other Calendars (.ics)',
      venueKicker: 'Venue',
      venueTitle: 'Where We Meet',
      venueName: 'Park View Convention Hall',
      venueArea: 'Tanker Paschim Par, Brahmanbaria',
      venueWhen: 'Friday, 25 Dec 2026 · Arrival 12:30 PM · Feast 1:45 PM',
      btnMap: 'Open in Maps',
      btnCopyAddr: 'Copy Address',
      contactKicker: 'Contact',
      contactLede: 'Feel free to call directly for any information regarding the ceremony.',
      hostsKicker: 'With Best Regards',
      recvKicker: 'In Reception',
      shareSummary: 'Family Invite Link Panel',
      familyLockHint: 'Enter the family passcode to generate signed guest links.',
      btnUnlock: 'Unlock',
      shareHint: 'Enter a guest’s name to generate a cryptographically signed link.',
      btnCopyLink: 'Copy Link',
      btnWaShare: 'WhatsApp',
      duaTr: '“May Allah bless you both, shower His blessings upon you, and unite you together in goodness.”',
      footNames: 'Nosra <span class="o">&amp;</span> Tipu',
      footDate: '25 · 12 · 2026 · Brahmanbaria',
    },
  };
  Object.freeze(I18N.bn);
  Object.freeze(I18N.en);
  Object.freeze(I18N);

  /* ---------- anti-scraper runtime tel: hydration ---------- */
  const CALL_CODES = [
    [56, 56, 48, 49, 56, 49, 57, 52, 56, 54, 51, 48, 50],
    [56, 56, 48, 49, 55, 52, 52, 53, 50, 49, 55, 55, 49],
  ];
  $$('[data-call]').forEach((a) => {
    const codes = CALL_CODES[Number(a.dataset.call)];
    if (codes) a.setAttribute('href', `tel:+${String.fromCharCode(...codes)}`);
  });

  const formatNum = (v) => (currentLang === 'bn' ? bn(v) : String(v));

  function updateGuestDisplay() {
    const gg = $('#gateGuest');
    const hg = $('#heroGuest');
    const ls = $('#letterSalutation');
    if (guestNameParam) {
      gg.hidden = false;
      hg.hidden = false;
      gg.textContent = currentLang === 'bn' ? `বিশেষ আমন্ত্রণ: ${guestNameParam}` : `Invited Guest: ${guestNameParam}`;
      hg.textContent = currentLang === 'bn' ? `প্রিয় শুভাকাঙ্ক্ষী, ${guestNameParam} — সাদর আমন্ত্রণ` : `Dear ${guestNameParam} — Cordially Invited`;
      ls.textContent = currentLang === 'bn' ? `প্রিয় শুভাকাঙ্ক্ষী ${guestNameParam},` : `Dear ${guestNameParam},`;
    } else {
      gg.hidden = true;
      hg.hidden = true;
      ls.textContent = I18N[currentLang].letterSal;
    }
  }

  /* ---------- Public ECDSA P-256 Verification Key & 600k-iter Wrapped Scalar ---------- */
  const VERIFY_PUB_JWK = Object.freeze({
    kty: 'EC',
    crv: 'P-256',
    x: 'RfVBiXFru2YLwXaoTXAOmLf6UZmQ2ycc-m6QMFXhzj8',
    y: 'lG-R_30gwG4Li3KnmMG2Wx62PGLmIG_RRt5GJJDFeVc',
  });
  const WRAP_META = Object.freeze({
    s: 'trMoJgmWoEWf8st8-KoOtA',
    v: 'Q9VR5aJZyZCMVtld',
    w: '7aI8kHiLy2eWVnOB4HNUY_JIR2-AmapJzyKxUfmYtK3XkxeIaF_bHjzhqmNrCEJf',
  });
  const b64uEnc = (buf) => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const b64uDec = (str) => {
    const s = str.replace(/-/g, '+').replace(/_/g, '/');
    const pad = s + '='.repeat((4 - (s.length % 4)) % 4);
    return Uint8Array.from(atob(pad), (c) => c.charCodeAt(0));
  };
  const concatBytes = (...arrs) => {
    const out = new Uint8Array(arrs.reduce((n, a) => n + a.length, 0));
    let off = 0;
    arrs.forEach((a) => { out.set(a, off); off += a.length; });
    return out;
  };
  async function xorStream(keyBytes, inputBytes) {
    const out = new Uint8Array(inputBytes.length);
    for (let off = 0, blk = 0; off < inputBytes.length; off += 32, blk += 1) {
      const pad = new Uint8Array(await window.crypto.subtle.digest('SHA-256', concatBytes(keyBytes, Uint8Array.of(blk))));
      const end = Math.min(32, inputBytes.length - off);
      for (let j = 0; j < end; j += 1) out[off + j] = inputBytes[off + j] ^ pad[j];
    }
    return out;
  }

  /* ---------- Compact NIST P-256 Schnorr & 1-Byte Bangla Packing (128-bit security) ---------- */
  const P256_P = 0xffffffff00000001000000000000000000000000ffffffffffffffffffffffffn;
  const P256_N = 0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551n;
  const P256_GX = 0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296n;
  const P256_GY = 0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5n;
  const modP = (a, m = P256_P) => { const r = a % m; return r >= 0n ? r : r + m; };
  const modInv = (a, m = P256_P) => {
    let [t, nt, r, nr] = [0n, 1n, m, modP(a, m)];
    while (nr !== 0n) { const q = r / nr; [t, nt] = [nt, t - q * nt]; [r, nr] = [nr, r - q * nr]; }
    return modP(t, m);
  };
  const toAff = (J) => {
    if (!J || J[2] === 0n) return null;
    const zi = modInv(J[2]), zi2 = modP(zi * zi);
    return [modP(J[0] * zi2), modP(J[1] * zi2 * zi)];
  };
  const ptDouble = ([X1, Y1, Z1]) => {
    if (Z1 === 0n || Y1 === 0n) return [0n, 1n, 0n];
    const Z2 = modP(Z1 * Z1), M = modP(3n * modP(X1 - Z2) * modP(X1 + Z2));
    const Y2 = modP(Y1 * Y1), S = modP(4n * X1 * Y2);
    const X3 = modP(M * M - 2n * S);
    return [X3, modP(M * modP(S - X3) - 8n * modP(Y2 * Y2)), modP(2n * Y1 * Z1)];
  };
  const ptAdd = (P1, P2) => {
    const [X1, Y1, Z1] = P1, [X2, Y2, Z2] = P2;
    if (Z1 === 0n) return P2;
    if (Z2 === 0n) return P1;
    const Z1Z1 = modP(Z1 * Z1), Z2Z2 = modP(Z2 * Z2);
    const U1 = modP(X1 * Z2Z2), U2 = modP(X2 * Z1Z1);
    const S1 = modP(Y1 * Z2 * Z2Z2), S2 = modP(Y2 * Z1 * Z1Z1);
    if (U1 === U2) return S1 === S2 ? ptDouble(P1) : [0n, 1n, 0n];
    const H = modP(U2 - U1), R = modP(S2 - S1);
    const HH = modP(H * H), HHH = modP(H * HH), V = modP(U1 * HH);
    const X3 = modP(R * R - HHH - 2n * V);
    return [X3, modP(R * modP(V - X3) - S1 * HHH), modP(Z1 * Z2 * H)];
  };
  const ptMulJ = (k, [x, y]) => {
    let R = [0n, 1n, 0n], Q = [x, y, 1n], n = k;
    while (n > 0n) { if (n & 1n) R = ptAdd(R, Q); Q = ptDouble(Q); n >>= 1n; }
    return R;
  };
  const bytesToBig = (b) => {
    let hex = '0x';
    for (let i = 0; i < b.length; i += 1) hex += b[i].toString(16).padStart(2, '0');
    return BigInt(hex);
  };
  const bigToBytes32 = (n) => {
    const hex = n.toString(16).padStart(64, '0');
    const out = new Uint8Array(32);
    for (let i = 0; i < 32; i += 1) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
    return out;
  };
  const packName = (str) => {
    const out = [];
    for (let i = 0; i < str.length; i += 1) {
      const code = str.charCodeAt(i);
      if (code >= 0x20 && code <= 0x7f) out.push(code);
      else if (code >= 0x0980 && code <= 0x09ff) out.push(0x80 + (code - 0x0980));
      else out.push(1, (code >> 8) & 0xff, code & 0xff);
    }
    return new Uint8Array(out);
  };
  const unpackName = (bytes) => {
    let s = '';
    for (let i = 0; i < bytes.length; i += 1) {
      const b = bytes[i];
      if (b === 1) {
        if (i + 2 >= bytes.length) throw new Error('Bad escape');
        s += String.fromCharCode((bytes[i + 1] << 8) | bytes[i + 2]);
        i += 2;
      } else if (b >= 0x20 && b <= 0x7f) s += String.fromCharCode(b);
      else if (b >= 0x80) s += String.fromCharCode(0x0980 + (b - 0x80));
      else throw new Error('Control char');
    }
    return s;
  };

  /* ---------- personalize via compact ?<token> (or legacy ?i= fallback, XSS-safe) ---------- */
  (async function initGuestParam() {
    if (!window.crypto || !window.crypto.subtle) return;
    const rawSearch = window.location.search.slice(1);
    const firstSeg = rawSearch.split('&')[0].trim();
    if (firstSeg && !firstSeg.includes('=') && firstSeg !== 'family' && firstSeg !== 'admin') {
      try {
        const bytes = b64uDec(firstSeg);
        if (bytes.length >= 49 && bytes.length <= 290) {
          const sig48 = bytes.slice(0, 48);
          const eV = bytes.slice(0, 16);
          const sV = bytesToBig(bytes.slice(16, 48));
          const mV = bytes.slice(48);
          if (sV > 0n && sV < P256_N) {
            const packed = await xorStream(sig48, mV);
            const candidate = unpackName(packed)
              .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
              .trim()
              .slice(0, 80);
            const pubX = b64uDec(VERIFY_PUB_JWK.x);
            const pubPt = [bytesToBig(pubX), bytesToBig(b64uDec(VERIFY_PUB_JWK.y))];
            const Rprime = toAff(ptAdd(ptMulJ(sV, [P256_GX, P256_GY]), ptMulJ(bytesToBig(eV), pubPt)));
            if (candidate && Rprime) {
              const eCheck = new Uint8Array(await window.crypto.subtle.digest(
                'SHA-256',
                concatBytes(new TextEncoder().encode('nt4:'), bigToBytes32(Rprime[0]), Uint8Array.of(Number(Rprime[1] & 1n)), pubX, packed)
              )).slice(0, 16);
              let diff = 0;
              for (let j = 0; j < 16; j += 1) diff |= eV[j] ^ eCheck[j];
              if (diff === 0) {
                guestNameParam = candidate;
                updateGuestDisplay();
                return;
              }
            }
          }
        }
      } catch {
        // Invalid or tampered compact token — silently show generic invitation
      }
    }

    const tok = (new URLSearchParams(window.location.search).get('i') || '').trim();
    if (!tok) return;
    try {
      const bytes = b64uDec(tok);
      if (bytes.length <= 72 || bytes.length > 360) return;
      const nonce8 = bytes.slice(0, 8);
      const masked = bytes.slice(8, bytes.length - 64);
      const sig = bytes.slice(bytes.length - 64);
      const nameBytes = await xorStream(nonce8, masked);
      const candidate = new TextDecoder('utf-8', { fatal: true })
        .decode(nameBytes)
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, '')
        .trim()
        .slice(0, 80);
      if (!candidate) return;
      const pubKey = await window.crypto.subtle.importKey(
        'jwk',
        VERIFY_PUB_JWK,
        { name: 'ECDSA', namedCurve: 'P-256' },
        false,
        ['verify']
      );
      const ok = await window.crypto.subtle.verify(
        { name: 'ECDSA', hash: 'SHA-256' },
        pubKey,
        sig,
        concatBytes(new TextEncoder().encode('nt2026-v3:'), nonce8, nameBytes)
      );
      if (!ok) return;
      guestNameParam = candidate;
      updateGuestDisplay();
    } catch {
      // Invalid or tampered token — silently show generic invitation
    }
  })();

  /* ---------- opening cover ---------- */
  const cover = $('#cover');
  let opened = false;
  function openCover() {
    if (opened) return;
    opened = true;
    playSong();
    cover.classList.add('opening');
    const zoomAt = RM ? 0 : 1700;
    setTimeout(() => {
      cover.classList.add('zoom');
      root.classList.remove('is-locked');
      root.classList.add('is-ready');
      petals(28);
    }, zoomAt);
    setTimeout(() => {
      cover.classList.add('gone');
      const id = decodeURIComponent(location.hash.slice(1));
      const t = id && document.getElementById(id);
      if (t) t.scrollIntoView();
    }, zoomAt + (RM ? 300 : 1500));
  }
  cover.addEventListener('click', openCover);
  cover.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCover(); } });
  cover.addEventListener('wheel', openCover, { passive: true });
  let ty = null;
  cover.addEventListener('touchstart', (e) => { ty = e.touches[0].clientY; }, { passive: true });
  cover.addEventListener('touchmove', (e) => { if (ty !== null && Math.abs(e.touches[0].clientY - ty) > 30) openCover(); }, { passive: true });
  cover.focus({ preventScroll: true });

  function petals(n) {
    if (RM) return;
    const box = document.createElement('div');
    box.className = 'petals';
    document.body.appendChild(box);
    const colors = ['#d9b8c1', '#aa7b87', '#eadbd5', '#d5b36d', '#b9c2b4'];
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i');
      p.className = 'petal';
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', `${Math.round(Math.random() * 200 - 100)}px`);
      p.style.setProperty('--rot', `${Math.round(240 + Math.random() * 480)}deg`);
      p.style.animationDuration = `${(5 + Math.random() * 4).toFixed(2)}s`;
      p.style.animationDelay = `${(0.6 + Math.random() * 2.2).toFixed(2)}s`;
      box.appendChild(p);
    }
    setTimeout(() => box.remove(), 12000);
  }

  /* ---------- reveal on scroll & active nav ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' })
    : null;
  $$('[data-r]').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

  if ('IntersectionObserver' in window) {
    const navLinks = $$('.nav a[data-nav]');
    const navIo = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        const id = e.target.id;
        navLinks.forEach((a) => a.classList.toggle('active', a.dataset.nav === id));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ['invitation', 'couple', 'date', 'venue', 'contact'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) navIo.observe(sec);
    });
  }

  /* ---------- countdown ---------- */
  const u = { d: $('[data-u="d"]'), h: $('[data-u="h"]'), m: $('[data-u="m"]'), s: $('[data-u="s"]') };
  let cdTimer = 0;
  function tickCountdown() {
    const diff = EVENT - Date.now();
    let s = Math.max(0, Math.floor(diff / 1000));
    const pad = (n) => formatNum(String(n).padStart(2, '0'));
    u.d.textContent = pad(Math.floor(s / 86400)); s %= 86400;
    u.h.textContent = pad(Math.floor(s / 3600)); s %= 3600;
    u.m.textContent = pad(Math.floor(s / 60));
    u.s.textContent = pad(s % 60);
    if (diff <= 0) {
      $('#cdNote').textContent = I18N[currentLang].cdStarted;
      clearInterval(cdTimer);
    }
  }
  tickCountdown();
  cdTimer = setInterval(tickCountdown, 1000);

  /* ---------- calendar: December 2026 (Dec 1 = Tuesday, Dec 25 = Friday) ---------- */
  function renderCalendar() {
    const first = new Date(2026, 11, 1).getDay();
    let html = '<tr>', col = 0;
    for (let i = 0; i < first; i++) { html += '<td></td>'; col++; }
    for (let d = 1; d <= 31; d++) {
      html += d === 25 ? `<td class="day"><span>${formatNum(d)}</span></td>` : `<td>${formatNum(d)}</td>`;
      if (++col % 7 === 0 && d < 31) html += '</tr><tr>';
    }
    while (col % 7) { html += '<td></td>'; col++; }
    $('#calbody').innerHTML = `${html}</tr>`;
  }
  renderCalendar();

  /* ---------- language switcher ---------- */
  const GREETERS = {
    bn: ['ইশতিয়াক', 'সাকিব', 'সামিন', 'সাইম', 'নিশাদ', 'ছাবিরা', 'মারজিয়া', 'মুনজিরিন', 'তাসফিয়া'],
    en: ['Ishtiak', 'Sakib', 'Samin', 'Saim', 'Nishad', 'Sabira', 'Marjia', 'Munjirin', 'Tasfia'],
  };
  function applyLang(lang) {
    currentLang = lang;
    root.lang = lang;
    const dict = I18N[lang];
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });
    $('#shareGuestInput').placeholder = lang === 'bn' ? 'অতিথির নাম লিখুন…' : 'Enter guest name…';
    const fp = $('#familyPass');
    if (fp) fp.placeholder = lang === 'bn' ? 'পারিবারিক পাসকোড লিখুন…' : 'Enter family passcode…';
    $('#langToggle').textContent = lang === 'bn' ? 'EN' : 'বাংলা';
    const gl = $('#greetersList');
    if (gl) {
      gl.innerHTML = '';
      GREETERS[lang].forEach((n) => {
        const sp = document.createElement('span');
        sp.textContent = n;
        gl.appendChild(sp);
      });
    }
    updateGuestDisplay();
    tickCountdown();
    renderCalendar();
  }
  $('#langToggle').addEventListener('click', () => applyLang(currentLang === 'bn' ? 'en' : 'bn'));

  /* ---------- calendar buttons ---------- */
  const TITLE = 'নুসরা ও টিপু · শুভ বিবাহ';
  const DETAILS = `ইনশাআল্লাহ, উম্মুল খায়ের নুসরা ও আকিল মাহমুদ টিপুর শুভ বিবাহ। বর আগমন: দুপুর ১২:৩০, প্রীতিভোজ: দুপুর ১:৪৫। ম্যাপ: ${MAP_LINK}`;
  const LOCATION = 'Park View Convention Hall, Tanker Paschim Par, Brahmanbaria';
  $('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + `&text=${encodeURIComponent(TITLE)}&dates=20261225T063000Z/20261225T103000Z`
    + `&location=${encodeURIComponent(LOCATION)}&details=${encodeURIComponent(DETAILS)}`;
  $('#ics').addEventListener('click', () => {
    const esc = (t) => t.replace(/([,;\\])/g, '\\$1');
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NosraTipu//Wedding//BN', 'BEGIN:VEVENT',
      'UID:nosra-tipu-20261225@wedding', 'DTSTAMP:20261206T000000Z',
      'DTSTART:20261225T063000Z', 'DTEND:20261225T103000Z',
      `SUMMARY:${esc(TITLE)}`, `LOCATION:${esc(LOCATION)}`, `DESCRIPTION:${esc(DETAILS)}`,
      'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', `DESCRIPTION:${esc(TITLE)}`, 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
    a.download = 'nosra-tipu-wedding.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  });

  /* ---------- toast / copy ---------- */
  let toastT = 0;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
  }
  const copy = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch { return false; } };
  $('#copyAddr').addEventListener('click', async () => {
    const ok = await copy(ADDRESS);
    toast(ok ? (currentLang === 'bn' ? 'ঠিকানা কপি হয়েছে ✓' : 'Address copied ✓') : ADDRESS);
  });

  /* ---------- Family-Only Signed Share Link Generator ---------- */
  (function shareBuilder() {
    const portal = $('#familyPortal');
    const lockForm = $('#familyLock');
    const passEl = $('#familyPass');
    const builder = $('#familyBuilder');
    const inp = $('#shareGuestInput');
    const prev = $('#sharePreview');
    if (!portal || !lockForm || !builder) return;

    let signingKey = null;
    let signingScalar = 0n;
    let buildSeq = 0;
    let cachedEntry = { name: '', url: '' };
    let failCount = 0;
    let lockUntil = 0;

    function revealPortal(scrollToIt) {
      portal.hidden = false;
      if (scrollToIt) {
        portal.scrollIntoView({ block: 'center', behavior: RM ? 'auto' : 'smooth' });
        if (!signingKey && passEl) passEl.focus({ preventScroll: true });
      }
    }

    async function unlockWithSecret(secretStr, silentError) {
      const secret = (secretStr || '').trim();
      if (!secret || !window.crypto || !window.crypto.subtle) return false;
      if (Date.now() < lockUntil) {
        if (!silentError) toast(currentLang === 'bn' ? 'অনুগ্রহ করে কিছুক্ষণ অপেক্ষা করে চেষ্টা করুন' : 'Please wait a few seconds before trying again');
        return false;
      }
      try {
        let dScalar = '';
        try {
          const passKey = await window.crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(secret),
            'PBKDF2',
            false,
            ['deriveKey']
          );
          const aesKey = await window.crypto.subtle.deriveKey(
            { name: 'PBKDF2', salt: b64uDec(WRAP_META.s), iterations: 600000, hash: 'SHA-512' },
            passKey,
            { name: 'AES-GCM', length: 256 },
            false,
            ['decrypt']
          );
          const decD = await window.crypto.subtle.decrypt(
            { name: 'AES-GCM', iv: b64uDec(WRAP_META.v) },
            aesKey,
            b64uDec(WRAP_META.w)
          );
          dScalar = b64uEnc(decD);
        } catch {
          if (/^[A-Za-z0-9_-]{42,44}$/.test(secret)) dScalar = secret;
          else throw new Error('Invalid passcode');
        }
        const candidateKey = await window.crypto.subtle.importKey(
          'jwk',
          { kty: 'EC', crv: 'P-256', x: VERIFY_PUB_JWK.x, y: VERIFY_PUB_JWK.y, d: dScalar },
          { name: 'ECDSA', namedCurve: 'P-256' },
          false,
          ['sign']
        );
        const pubKey = await window.crypto.subtle.importKey(
          'jwk',
          VERIFY_PUB_JWK,
          { name: 'ECDSA', namedCurve: 'P-256' },
          false,
          ['verify']
        );
        const probe = new TextEncoder().encode('nt2026-probe');
        const sig = await window.crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, candidateKey, probe);
        const ok = await window.crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pubKey, sig, probe);
        if (!ok) throw new Error('Key mismatch');
        signingKey = candidateKey;
        signingScalar = bytesToBig(b64uDec(dScalar));
        failCount = 0;
        lockUntil = 0;
        passEl.value = '';
        lockForm.hidden = true;
        builder.hidden = false;
        toast(currentLang === 'bn' ? 'আনলক হয়েছে ✓' : 'Unlocked ✓');
        updatePreview();
        return true;
      } catch {
        failCount += 1;
        if (failCount >= 3) lockUntil = Date.now() + Math.min(30000, (failCount - 2) * 3000);
        passEl.value = '';
        if (!silentError) {
          passEl.focus();
          toast(currentLang === 'bn' ? 'ভুল পাসকোড — শুধুমাত্র পরিবারের সদস্যদের জন্য' : 'Invalid family passcode');
        }
        return false;
      }
    }

    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash || '';
    if (hash.startsWith('#key=')) {
      const hashKey = decodeURIComponent(hash.slice(5));
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
      revealPortal(false);
      unlockWithSecret(hashKey, true);
    } else if (params.has('family') || params.has('admin') || hash === '#family') {
      revealPortal(false);
    }

    const footTrigger = $('footer .foot-names');
    if (footTrigger) {
      let taps = 0;
      let tapTimer = 0;
      footTrigger.addEventListener('click', () => {
        taps += 1;
        clearTimeout(tapTimer);
        if (taps >= 3) {
          taps = 0;
          revealPortal(true);
        } else {
          tapTimer = setTimeout(() => { taps = 0; }, 1500);
        }
      });
    }

    lockForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      await unlockWithSecret(passEl.value, false);
    });

    async function buildUrl() {
      const base = `${window.location.origin}${window.location.pathname}`;
      const g = inp.value.trim().slice(0, 80);
      if (!g || !signingScalar) return base;
      if (cachedEntry.name === g && cachedEntry.url) return cachedEntry.url;
      const packed = packName(g);
      const pubX = b64uDec(VERIFY_PUB_JWK.x);
      const nt4 = new TextEncoder().encode('nt4:');
      let token = '';
      for (let attempt = 0; attempt < 24; attempt += 1) {
        const k = (bytesToBig(window.crypto.getRandomValues(new Uint8Array(32))) % (P256_N - 1n)) + 1n;
        const R = toAff(ptMulJ(k, [P256_GX, P256_GY]));
        if (!R) continue;
        const e = new Uint8Array(await window.crypto.subtle.digest(
          'SHA-256',
          concatBytes(nt4, bigToBytes32(R[0]), Uint8Array.of(Number(R[1] & 1n)), pubX, packed)
        )).slice(0, 16);
        const s = modP(k - modP(bytesToBig(e) * signingScalar, P256_N), P256_N);
        if (s === 0n) continue;
        const sig48 = concatBytes(e, bigToBytes32(s));
        const masked = await xorStream(sig48, packed);
        token = b64uEnc(concatBytes(sig48, masked));
        if (/[A-Za-z0-9]$/.test(token)) break;
      }
      const url = `${base}?${token}`;
      if (inp.value.trim().slice(0, 80) === g) cachedEntry = { name: g, url };
      return url;
    }

    async function updatePreview() {
      const seq = ++buildSeq;
      const url = await buildUrl();
      if (seq === buildSeq) prev.textContent = url;
    }

    inp.addEventListener('input', updatePreview);

    $('#copyShareLink').addEventListener('click', async () => {
      const url = await buildUrl();
      const ok = await copy(url);
      toast(ok ? (currentLang === 'bn' ? 'স্বাক্ষরিত লিংক কপি হয়েছে ✓' : 'Signed invitation link copied ✓') : url);
    });

    $('#waShareLink').addEventListener('click', async () => {
      const url = await buildUrl();
      const g = inp.value.trim().slice(0, 80);
      const msg = g
        ? `আসসালামু আলাইকুম ${g},\nনুসরা ও টিপুর শুভ বিবাহ অনুষ্ঠানে (শুক্রবার, ২৫ ডিসেম্বর ২০২৬ · পার্ক ভিউ কনভেনশন হল, ব্রাহ্মণবাড়িয়া) আপনাকে সাদর আমন্ত্রণ:\n${url}`
        : `আসসালামু আলাইকুম!\nনুসরা ও টিপুর শুভ বিবাহ অনুষ্ঠানে আপনাকে সাদর আমন্ত্রণ:\n${url}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  })();

  /* ---------- optional music (assets/audio/song.mp3) ---------- */
  const song = $('#song'), musicBtn = $('#music');
  let audioOk = false;
  let fadeTimer = 0;
  song.addEventListener('canplay', () => {
    audioOk = true;
    musicBtn.hidden = false;
    if (opened && song.paused) playSong();
  }, { once: true });
  song.load();
  function playSong() {
    if (!audioOk) return;
    clearInterval(fadeTimer);
    song.volume = 0.08;
    song.play().then(() => {
      musicBtn.classList.add('playing');
      let step = 0;
      fadeTimer = setInterval(() => {
        step += 1;
        song.volume = Math.min(0.6, 0.08 + (0.52 * step) / 10);
        if (step >= 10) clearInterval(fadeTimer);
      }, 60);
    }).catch(() => {});
  }
  musicBtn.addEventListener('click', () => {
    if (song.paused) playSong();
    else { clearInterval(fadeTimer); song.pause(); musicBtn.classList.remove('playing'); }
  });
})();
