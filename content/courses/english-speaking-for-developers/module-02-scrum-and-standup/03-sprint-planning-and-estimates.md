---
title: "Chapter 3: Sprint Planning & Estimates को Defend करना"
categories: [ Career, Course ]
tags: [SprintPlanning, Estimates, StoryPoints, ClientManagement, Negotiation]
description: "स्प्रिंट प्लानिंग में टाइम एस्टिमेट्स और स्टोरी पॉइंट्स को कॉनफिडेंटली डिफेंड करने और क्लाइंट के अनरीयल डेडलाइन्स को नेगोशिएट करने की कला।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि डेवलपर्स एस्टिमेशन देते समय दबाव में आकर गलत वादे क्यों कर बैठते हैं।
- अनरीयल डेडलाइन पर विनम्रता और तथ्यों के साथ **"Pushback"** देना।
- बफर टाइम, एज-केसेस और टेस्टिंग को एस्टिमेट का हिस्सा बताकर सही समय मांगना।

---

## 💡 Real-Life Dilemma: The Pressure Cooker

स्प्रिंट प्लानिंग में अक्सर यह होता है:
> **Product Manager / Client:** *"Can we get this Stripe payment integration and invoice PDF generation done by this Friday?"*  
> **Developer (दबाव में):** *"Uh... yeah, I will try my best."*  
> **हकीकत:** फ्राइडे तक काम नहीं होता, शनिवार-रविवार रात भर जागना पड़ता है, कोड में बग्स आते हैं और क्लाइंट का भरोसा टूट जाता है।

एक सीनियर डेवलपर कभी भी दबाव में *"I will try"* नहीं बोलता। वो काम के रिस्क और छुपे हुए हिस्सों (Hidden Complexities) को सामने रखकर रियलिस्टिक टाइम मांगता है।

---

## ⚙️ How to Defend an Estimate (The ICE Technique)

जब क्लाइंट पूछे कि इस काम में इतना समय क्यों लग रहा है:

```text
[ I - Identify the Hidden Complexity (छुपी हुई जटिलता) ]
"The core logic is straightforward, but..."
                      ↓
[ C - Calculate the Edge Cases & Testing (टेस्टिंग और एज केस) ]
"...handling webhooks, network retries, and unit tests will take time..."
                      ↓
[ E - Estimate Confidently (कॉनफिडेंट समय देना) ]
"...so 4 to 5 days is a realistic buffer to ship production-ready code."
```

---

## 🗣️ Plug-and-Play Scripts: Different Planning Scenarios

### परिदृश्य 1: जब क्लाइंट समय घटाने का दबाव डाले
- ❌ *"No, not possible, it takes 5 days."* (बहुत रूखा लगता है).
- ✅ *"If we only build the happy path, we could probably hack it in 2 days. However, to make it secure, handle failed transactions, and write comprehensive tests, 4 to 5 days is a much safer estimate. We definitely don't want regressions in production."*

### परिदृश्य 2: जब अनिश्चितता (Unknowns) बहुत ज्यादा हों
- ❌ *"I don't know how much time it will take."*
- ✅ *"Since we haven't worked with this third-party SDK before, there are a few unknowns. I suggest we timebox a 1-day spike to research and prototype. After that spike, I can provide a rock-solid estimate."*

### परिदृश्य 3: स्कोप कम करने का सुझाव देना (Trade-off)
- ❌ *"Friday is impossible, you are asking too much."*
- ✅ *"If Friday is a hard deadline for the marketing launch, we can split this into two phases: ship the core payment feature by Friday, and release the automated PDF invoicing in the following sprint. How does that sound?"*

---

## 📖 Glossary Table: स्प्रिंट प्लानिंग के जरूरी शब्द

| शब्द / फ्रेज | मतलब | कैसे बोलें |
| :--- | :--- | :--- |
| **"Happy path"** | जब सब कुछ बिना किसी एरर के सही चले | *"The happy path works, but edge cases remain."* |
| **"Timebox a spike"** | रिसर्च के लिए 1-2 दिन का फिक्स टाइम तय करना | *"Let's timebox a 4-hour spike to investigate."* |
| **"Buffer"** | अप्रत्याशित देरी से बचने के लिए एक्स्ट्रा मार्जिन | *"I've baked in a 1-day buffer for QA feedback."* |
| **"Trade-off"** | एक चीज़ पाने के लिए दूसरी चीज़ छोड़ना | *"It's a trade-off between speed and code quality."* |
| **"Hard deadline"** | वो तारीख जिसे किसी भी हाल में टाला नहीं जा सकता | *"Is Friday a hard deadline or a soft target?"* |

---

## ⚠️ Common Mistakes & Gotchas
1. **"I will try" बोलना बंद करें:** सॉफ्टवेयर डेवलपमेंट में *"I will try"* का मतलब क्लाइंट समझता है *"हो जाएगा"*, जबकि डेवलपर का मतलब होता है *"शायद न हो"*. हमेशा साफ बोलें: *"To be realistic, Friday is tight. Tuesday is a reliable delivery date."*
2. **QA और Code Review का समय भूल जाना:** सिर्फ कोड लिखने (Coding) का टाइम न बताएं; PR रिव्यू, फिक्स और QA टेस्टिंग का टाइम हमेशा शामिल करें।

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
सोचिए आपका क्लाइंट आपसे 1 दिन में एक बड़ा फीचर मांग रहा है जिसे बनाने में कम से कम 3 दिन लगेंगे। ऊपर दिए गए स्क्रिप्ट्स का इस्तेमाल करके 30 सेकंड का ऑडियो रिकॉर्ड करें जिसमें आप इज्जत से 'Pushback' दे रहे हों।

---

## 📌 Quick Revision Summary (अहम बातें)
- दबाव में आकर कभी भी अवास्तविक (Unrealistic) कमिटमेंट न करें।
- क्लाइंट को बताएं कि एक्स्ट्रा समय क्यों चाहिए: एज-केसेस, सिक्योरिटी और टेस्टिंग।
- अगर काम में बहुत अनिश्चितता है, तो पहले 1 दिन का रिसर्च (Spike) मांगें।
- समय कम होने पर स्कोप घटाने (Phase 1 vs Phase 2) का समझदारी भरा सुझाव दें।

---

## 🧭 Navigation
- **⬅️ पिछला Lesson:** [Chapter 2: Blockers और Bugs को बिना घबराए Explain करना](/courses/english-speaking-for-developers/module-02-scrum-and-standup/02-explaining-blockers-and-bugs/)
- **अगला Lesson ➡️:** [Chapter 4: Sprint Retrospectives: Feedback देना और लेना](/courses/english-speaking-for-developers/module-02-scrum-and-standup/04-retrospectives-and-feedback/)
