---
title: "Chapter 4: Sprint Retrospectives: Feedback देना और लेना"
categories: [ Career, Course ]
tags: [Retrospective, Agile, Feedback, TeamCommunication, SoftSkills]
description: "स्प्रिंट रेट्रोस्पेक्टिव मीटिंग्स में बिना किसी को नाराज किए कंस्ट्रक्टिव फीडबैक देना और क्रिटिसिज्म को मैच्योरली हैंडल करने की गाइड।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि **Sprint Retrospective** में क्या बोलना चाहिए और किन बातों से बचना चाहिए।
- लोगों पर दोष मढ़ने (Blaming individuals) के बजाय प्रोसेस और सिस्टम पर बात करना।
- जब आपके कोड या काम पर फीडबैक मिले, तो डिफेंसिव (Defensive) हुए बिना मैच्योरिटी से जवाब देना।

---

## 💡 Real-Life Scenario: The Blame Game vs System Improvement

- **खराब रेट्रो (Blame game):**  
  *"In this sprint, QA took 3 days to test my ticket so release was delayed."*  
  *(नतीजा: QA टीम नाराज हो गई, टीम में कड़वाहट आ गई).*
- **शानदार रेट्रो (Process improvement):**  
  *"One area we could streamline is the handoff between development and QA. Sometimes tickets pile up on the last two days of the sprint, which puts undue pressure on testing. Moving forward, could we test features incrementally as soon as PRs merge?"*  
  *(नतीजा: किसी व्यक्ति पर उंगली नहीं उठी, बल्कि पूरी टीम के वर्कफ़्लो को बेहतर करने का ठोस सुझाव सामने आया).*

```text
[ Bad Feedback ]     ──> व्यक्ती पर उंगली उठाना ("You broke it", "He delayed it")
[ Senior Feedback ]  ──> प्रोसेस और सिस्टम पर बात ("The process created a bottleneck")
```

---

## 🛠️ The 3 Retrospective Pillars (Framework)

### 1. What Went Well (सराहना और जीत)
- *"Shoutout to David for setting up the automated CI/CD pipeline — it cut our deployment time by half!"*
- *"I really appreciated how quickly the design team clarified the mobile specs during the sprint."*

### 2. What Could Be Improved (सुधार के बिंदु)
- *"One pain point this sprint was requirement changes midway through development. It led to some rework on the frontend. In the next sprint, it would be great if acceptance criteria are frozen before we start."*
- *"We had multiple merge conflicts on the shared database schema. Maybe we can adopt feature flags or sync branches more frequently."*

### 3. Action Items (ठोस कदम)
- *"As an actionable takeaway, let's document the local Docker setup so new teammates don't spend hours troubleshooting environment issues."*

---

## 🛡️ Receiving Feedback: जब कोई आपके काम में कमी निकाले

अगर कोई कहे: *"Your PR had too many formatting issues and missing test coverage"*, तो पैनिक या गुस्सा न हों:

| ❌ डिफेंसिव रिएक्शन (Unprofessional) | ✅ मैच्योर और सीनियर रिएक्शन (High EQ) |
| :--- | :--- |
| *"You didn't write tests either, why only blaming me?"* | *"That's totally fair feedback. I was rushing to meet the staging cutoff, but you're right — test coverage shouldn't be compromised. I'll make sure to add integration tests before the next release."* |
| *"It worked fine on my local machine."* | *"Good catch. Let me pull those logs and figure out why it behaved differently in staging."* |

---

## 📖 Glossary Table: रेट्रोस्पेक्टिव के जरूरी शब्द

| शब्द / फ्रेज | मतलब | कैसे बोलें |
| :--- | :--- | :--- |
| **"Bottleneck"** | वो जगह जहां काम अटक कर धीमा हो जाए | *"Code review became a bottleneck this week."* |
| **"Midway"** | काम के बीच में | *"Requirements changed midway through the sprint."* |
| **"Constructive"** | ऐसा सुझाव जिससे कुछ सुधरे | *"Thanks for the constructive feedback."* |
| **"Moving forward"** | आगे से / भविष्य में | *"Moving forward, let's write smaller PRs."* |
| **"Pain point"** | वो दिक्कत जो सबको परेशान कर रही है | *"The biggest pain point was flaky unit tests."* |

---

## ⚠️ Common Mistakes & Gotchas
1. **मीटिंग में पूरी तरह खामोश रहना:** रेट्रो में कुछ न बोलना दिखाता है कि आपको टीम और प्रोजेक्ट की परवाह नहीं है। कम से कम एक 'Went Well' और एक 'Improvement' पॉइंट जरूर शेयर करें।
2. **पर्सनल अटैक्स करना:** *"Rahul wrote bad code"* कभी न कहें। हमेशा कहें: *"We need clearer linting and formatting rules across the codebase."*

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
अपनी पिछली स्प्रिंट या किसी हालिया प्रोजेक्ट के बारे में सोचें। एक चीज़ जो अच्छी रही (Went Well) और एक चीज़ जो बेहतर हो सकती थी (Could be improved), उसे ऊपर दिए गए वाक्यों में बोलकर 1 मिनट का ऑडियो अभ्यास करें।

---

## 📌 Quick Revision Summary (अहम बातें)
- रेट्रोस्पेक्टिव मीटिंग व्यक्तियों पर नहीं, बल्कि प्रोसेस और वर्कफ़्लो पर होती है।
- साथियों के अच्छे काम की खुलकर तारीफ करें (*"Shoutout to..."*).
- कमियां बताते समय 'I / We' का इस्तेमाल करें, न कि 'You / They'.
- फीडबैक मिलने पर डिफेंड करने के बजाय उसे स्वीकार करें (*"That's fair feedback, thanks for pointing it out"*).

---

## 🧭 Navigation
- **⬅️ पिछला Lesson:** [Chapter 3: Sprint Planning & Estimates को Defend करना](/courses/english-speaking-for-developers/module-02-scrum-and-standup/03-sprint-planning-and-estimates/)
- **अगला Module ➡️:** [Module 3: 1-on-1 Client & Business Discussions](/courses/english-speaking-for-developers/module-03-client-and-business-discussions/)
