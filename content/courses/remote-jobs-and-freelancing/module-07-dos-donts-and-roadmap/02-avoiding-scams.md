---
title: "7.2 Remote Job & Freelancing Scams से बचाव"
categories: [ Career, Course ]
tags: [ScamAlert, FakeJobs, FreelanceSafety, CyberSafety, Malware]
description: "विदेशी रिमोट जॉब्स और फ्रीलांसिंग के नाम पर होने वाले टॉप 7 फ्रॉड (Malicious npm Repo, Fake Deel/Wise Screenshot, Registration Fee आदि) और 5-Step Verification Protocol।"
date: 2026-12-18T18:30:00+05:30
lastmod: 2026-12-23T22:46:00+05:30
author: ahmad
type: docs
weight: 2
---

## 🎯 इस सबक का मक़सद (Learning Objectives)
- रिमोट जॉब और फ्रीलांसिंग के नाम पर होने वाले **7 सबसे आम और नए टेक्निकल स्कैम्स** को तुरंत पहचानना।
- किसी भी अनजान कंपनी या टेक-होम असाइनमेंट को जांचने का **5-Step Verification Protocol** अपनाना।

---

## 💡 रोज़मर्रा की ज़िंदगी की मिसाल: लालच में आकर ताले की चाबी दे देना

आजकल स्कैमर्स सिर्फ़ *"आपकी लॉटरी लगी है"* वाले मैसेज नहीं भेजते — वे **नकली स्टार्टअप फाउंडर बनकर** आपके लैपटॉप से पासवर्ड चुराने या मुफ्त में काम करवाने की कोशिश करते हैं। सतर्क रहना ही सबसे बड़ा बचाव है।

---

## 🚨 टॉप 7 Remote & Freelance Scams (इनसे सावधान रहें!)

1. **Registration Fee / Laptop Security Deposit Scam:**  
   कोई भी असली विदेशी कंपनी नौकरी देने के लिए आपसे **₹1 भी नहीं मांगती**। अगर कोई कहे *"वीज़ा प्रोसेसिंग, बैकग्राउंड चेक या लैपटॉप शिपिंग के लिए $100 जमा करें"*, तो यह **100% स्कैम** है।
2. **Telegram / WhatsApp Text-Only "Interview":**  
   असली टेक कंपनी कभी भी बिना वीडियो कॉल किए सिर्फ़ Telegram/WhatsApp चैट पर $80/hr की नौकरी ऑफर नहीं करती!
3. **Free "Test Project" Exploitation:**  
   अगर कोई क्लाइंट टेस्ट के नाम पर आपसे कहे *"हमारा पूरा लाइव डैशबोर्ड या पेमेंट इंटीग्रेशन बना दो, फिर हायर करेंगे"*, तो यह मुफ्त में काम करवाने का तरीका है। छोटा 2–4 घंटे का टॉय असाइनमेंट ठीक है, पूरा प्रोडक्शन फीचर बिना पेमेंट के कभी न बनाएं।
4. **Overpayment / Fake Check Scam:**  
   क्लाइंट कहे कि *"मैंने गलती से $2,000 की जगह $3,000 भेज दिए, बाकी $1,000 मेरे दूसरे वेंडर को तुरंत वापस भेज दो"* — बाद में उनका शुरुआती चेक/ट्रांसफर बाउंस हो जाता है और आपके $1,000 डूब जाते हैं!
5. **Malicious Repo / `npm install` Malware Scam (⚠️ बहुत नया और खतरनाक!):**  
   कुछ फर्जी इंटरव्यूअर (खासकर Web3/Crypto या LinkedIn DM से आने वाले) आपको एक GitHub/Bitbucket रेपो क्लोन करके `npm install && npm start` चलाने को कहते हैं। इसके `postinstall` या किसी फाइल में **Infostealer Malware** छुपा होता है जो आपके ब्राउज़र के पासवर्ड, कुकीज़ और क्रिप्टो वॉलेट चुरा लेता है!
6. **Fake Payment Screenshot Scam:**  
   कुछ फ्रॉड क्लाइंट Wise/Wire का एडिटेड स्क्रीनशॉट भेजकर कहते हैं *"मैंने पैसे भेज दिए, आज ही सारा सोर्स कोड पुश कर दो"*। जब तक पैसा **आपके बैंक या Skydo/Wise डैशबोर्ड में "Settled/Received"** न दिखे, फाइनल कोड या एडमिन एक्सेस कभी न दें।
7. **"Too Good To Be True" Instant Job:**  
   बिना किसी टेक्निकल राउंड के पहले ही दिन $120,000/yr का ऑफर लेटर आ जाना — 99% मामलों में आगे चलकर बैंक डिटेल या पैसे ठगने का जाल होता है।

---

## 🛡️ 5-Step Company & Repo Verification Protocol

किसी भी नए क्लाइंट या असाइनमेंट पर हाँ बोलने से पहले यह 5 चीज़ें चेक करें:
1. **Company Domain & LinkedIn:** क्या कंपनी का ईमेल उनके असली डोमेन (`@acme.com`) से आया है या `@gmail.com` से? LinkedIn पर उनके बाकी असली कर्मचारी दिखते हैं?
2. **Video Call Proof:** पैसे या कॉन्ट्रैक्ट से पहले कम से कम 1 बार **कैमरा ऑन करके लाइव वीडियो कॉल** ज़रूर करें।
3. **Untrusted Repo = Sandbox Only!** किसी भी अनजान क्लाइंट या इंटरव्यू का रेपो कभी अपने मुख्य लैपटॉप पर सीधे `npm install` न करें! हमेशा **GitHub Codespaces**, **Docker container**, या अलग **VM** में चलाएं और पहले `package.json` के `scripts` (`postinstall`) चेक करें।
4. **Escrow / Advance First:** नए क्लाइंट के लिए Upwork/Contra/Deel या **30–50% Advance** ज़रूरी रखें।
5. **No Sensitive Personal Docs Early:** ऑफर कन्फर्म होने से पहले पासपोर्ट या बैंक पासबुक की कॉपी न भेजें।

---

## 📌 अहम बातें (Quick Revision Summary)
- कोई भी असली नौकरी या प्रोजेक्ट आपसे **एडवांस फीस नहीं मांगता**।
- अनजान इंटरव्यू/क्लाइंट रेपो को हमेशा **GitHub Codespaces / Docker Sandbox** में ही रन करें।
- पेमेंट का फैसला हमेशा **अपने बैंक/Skydo डैशबोर्ड** देखकर करें, क्लाइंट के स्क्रीनशॉट से नहीं।

---
**Navigation:** [⬅️ पिछला Lesson: 7.1](/courses/remote-jobs-and-freelancing/module-07-dos-donts-and-roadmap/01-dos-and-donts-checklist/) | [अगला Lesson: 7.3 Time-Zone Management & Avoiding Burnout ➡️](/courses/remote-jobs-and-freelancing/module-07-dos-donts-and-roadmap/03-timezone-and-burnout/)
