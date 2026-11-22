---
title: "Chapter 2: Blockers और Bugs को बिना घबराए Explain करना"
categories: [ Career, Course ]
tags: [Blockers, Debugging, ProblemSolving, StandupSkills, Communication]
description: "कोड में रुकावट या बग आने पर बिना घबराए, प्रोफेशनल और सॉल्यूशन-ओरिएंटेड तरीके से टीम को कम्यूनिकेट करने की तकनीक।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि ब्लॉकर आना आपकी नाकामी नहीं, बल्कि सॉफ्टवेयर डेवलपमेंट का सामान्य हिस्सा है।
- **PAA (Problem - Action - Ask) फ्रेमवर्क** का इस्तेमाल करके किसी भी टेक्निकल बग को समझाना।
- हेल्प मांगते समय लाचार दिखने के बजाय एक प्रोएक्टिव सीनियर इंजीनियर की तरह साउंड करना।

---

## 💡 Real-Life Scenario: The Helpless vs The Solution-Oriented Dev

- **डेवलपर A (घबराया हुआ / Helpless):**  
  *"Sir, that API is giving 500 internal server error. I don't know why it's not working. I am stuck since yesterday afternoon."*  
  *(इम्प्रेशन: यह डेवलपर असहाय है और खुद कुछ सॉल्व नहीं कर सकता).*
- **डेवलपर B (सीनियर / Solution-Oriented):**  
  *"I've hit an unexpected 500 error on the checkout endpoint. I've already checked our payload and it matches the spec, so it appears to be an upstream issue with the third-party gateway. I've reached out to their support, but if anyone here has touched that integration recently, a 10-minute pairing session would be awesome."*  
  *(इम्प्रेशन: इस डेवलपर ने खुद जांच की है, रूट कॉज ढूंढा है और बहुत साफ मदद मांगी है).*

---

## ⚙️ The P-A-A Framework (Problem - Action - Ask)

जब भी आप किसी बग या ब्लॉकर में फंसें, तो इस 3-स्टेप फॉर्मूले का इस्तेमाल करें:

```text
[ Problem (समस्या क्या है) ]
"I'm blocked on..." / "I ran into an issue with..."
             ↓
[ Action (आपने खुद क्या जांच की) ]
"I looked into the server logs and ruled out..."
             ↓
[ Ask (आपको टीम से क्या मदद चाहिए) ]
"Could someone with context on [X] jump on a 5-min huddle?"
```

---

## 🗣️ Common Blocker Scenarios & Plug-and-Play Scripts

### परिदृश्य 1: किसी साथी डेवलपर के कोड या रिव्यू पर अटके होना
- ❌ *"John didn't review my PR so I cannot do anything."*
- ✅ *"I'm waiting on code review for PR #123. John, whenever you have a quick 5-minute window today, I'd love your eyes on that so I can merge and unblock QA."*

### परिदृश्य 2: एनवायरनमेंट या क्रेडेंशियल्स की कमी
- ❌ *"I don't have password so work is stopped."*
- ✅ *"I don't have access credentials for the staging AWS cluster yet. I've already dropped an access request ticket, but until that's provisioned, I'll be working on writing unit tests."*  
*(क्लाइंट खुश होगा क्योंकि आप हाथ पर हाथ रखकर नहीं बैठे, दूसरा काम शुरू कर दिया!)*

### परिदृश्य 3: अजीब और अनसुलझा बग (Bizarre Edge Case)
- ❌ *"Some magic weird bug is coming, nothing is working."*
- ✅ *"I ran into an intermittent race condition where tokens expire prematurely. I've narrowed it down to the Redis cache TTL. I'm actively testing a fix right now."*

---

## 📖 Glossary Table: ब्लॉकर के जरूरी शब्द

| शब्द / फ्रेज | मतलब | वाक्य में प्रयोग |
| :--- | :--- | :--- |
| **"Narrow it down"** | समस्या के दायरे को छोटा/सटीक करना | *"I've narrowed down the bug to the auth middleware."* |
| **"Intermittent"** | जो कभी-कभार आए (हमेशा न दिखे) | *"It's an intermittent issue, only happens on iOS."* |
| **"Upstream vs Downstream"** | बाहरी सर्विस vs अपनी सर्विस | *"It looks like an upstream dependency outage."* |
| **"Workaround"** | परमानेंट फिक्स से पहले का जुगाड़ | *"I've implemented a temporary workaround."* |
| **"Pair up / Huddle"** | स्क्रीन शेयर करके साथ में डीबग करना | *"Can we pair up for 10 minutes after this call?"* |

---

## ⚠️ Common Mistakes & Gotchas
1. **पूरा दिन अटके रहना और शाम को बताना:** अगर आप 2 घंटे से ज्यादा किसी बग में अटके हैं और कोई प्रोग्रेस नहीं हो रही, तो स्टैंडअप का इंतजार न करें; तुरंत स्लैक पर टीम से पूछें: *"Quick question regarding [X]..."*
2. **दूसरों पर उंगली उठाना:** *"DevOps team broke the server"* कहने के बजाय हमेशा न्यूट्रल टोन में कहें: *"The staging deployment seems to have failed, let's sync with DevOps."*

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
सोचिए हाल ही में आपकी ऐप में कोई ऐसा बग आया था जिसने आपका काफी समय लिया। उस बग को ऊपर दिए गए **P-A-A (Problem - Action - Ask)** फॉर्मूले में 3 वाक्यों में बोलकर रिकॉर्ड करें।

---

## 📌 Quick Revision Summary (अहम बातें)
- ब्लॉकर होना सामान्य है; जरूरी यह है कि आप उसे कैसे पेश करते हैं।
- P-A-A फॉर्मूला फॉलो करें: Problem बताएं, अपनी जांच (Action) बताएं, और सीधी मदद (Ask) मांगें।
- जब तक ब्लॉकर सॉल्व न हो, बताएं कि आप खाली बैठने के बजाय क्या दूसरा काम कर रहे हैं।
- साथी डेवलपर्स पर इल्जाम लगाने के बजाय 'We / Us' की टीम टोन में बात करें।

---

## 🧭 Navigation
- **⬅️ पिछला Lesson:** [Chapter 1: 60-Second Perfect Standup Update](/courses/english-speaking-for-developers/module-02-scrum-and-standup/01-perfect-standup-update/)
- **अगला Lesson ➡️:** [Chapter 3: Sprint Planning & Estimates को Defend करना](/courses/english-speaking-for-developers/module-02-scrum-and-standup/03-sprint-planning-and-estimates/)
