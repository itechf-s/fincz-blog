---
title: "Chapter 1: अधूरी Requirements को Clear करना (Right Discovery Questions)"
categories: [ Career, Course ]
tags: [RequirementGathering, DiscoveryQuestions, ClientCommunication, ScopeManagement]
description: "क्लाइंट की अधूरी और अस्पष्ट रिक्वायरमेंट्स से सही सवाल पूछकर सटीक टेक्निकल स्कोप निकालने की गाइड।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि क्लाइंट अक्सर "सॉल्यूशन" नहीं बल्कि अपनी "परेशानी या इच्छा" शेयर करते हैं।
- अस्पष्ट बातों (Vague requirements) को ठोस Acceptance Criteria में बदलने के लिए 5 जरूरी सवाल पूछना।
- बिना अनाड़ी दिखे, एक स्मार्ट कंसल्टेंट की तरह Discovery Call को गाइड करना।

---

## 💡 Real-Life Scenario: The Vague Feature Request

- **क्लाइंट:** *"Hey Ahmad, we need an AI-powered search on the dashboard. Make it fast and smart like Google, okay?"*
- **जूनियर डेवलपर का रिएक्शन:** *"Okay sure, I will start making it."*  
  *(डेवलपर ने 2 हफ़्ते लगाकर भारी Vector Database और LLM जोड़ दिया, जबकि क्लाइंट को सिर्फ बेसिक कीवर्ड और कैटेगरी फिल्टर चाहिए था!)*
- **सीनियर डेवलपर का रिएक्शन:** वो पहले रुककर **Discovery Questions** पूछता है ताकि बिजनेस वैल्यू और एक्चुअल यूज़-केस समझ आ सके।

```text
[ Vague Idea (क्लाइंट की चाहत) ] ──> "Make search smart"
                     ↓ (Discovery Questions)
[ User Persona ]      ──> कौन सर्च करेगा? (Admin vs Free User)
[ Expected Outcome ]  ──> वो क्या ढूंढना चाहते हैं? (Titles vs Full Text)
[ Constraints ]       ──> बजट और लेटेन्सी कितनी स्वीकार्य है?
                     ↓
[ Solid Technical Spec ] ──> Simple Elastic/Postgres Full-Text Search!
```

---

## 🛠️ The 5 Golden Discovery Questions (सीनियर डेवलपर्स के सवाल)

जब भी क्लाइंट कोई नया फीचर मांगे, तो इन 5 वाक्यों में से सवाल पूछें:

### 1. यूज़-केस और यूजर पर्सोना समझना
- *"To help me architect this correctly, who is the primary persona using this feature — internal admins or end consumers?"*
- *(हिंदी मतलब: सही ढांचा बनाने के लिए, इसका मुख्य यूज़र कौन होगा — इंटरनल एडमिन या आम ग्राहक?)*

### 2. सक्सेस और उम्मीदें तय करना (Success Criteria)
- *"From a business perspective, what does success look like for this feature in v1?"*
- *(हिंदी मतलब: बिजनेस के नजरिए से, पहले वर्जन में सफलता का क्या पैमाना होगा?)*

### 3. एज-केसेस और डेटा वॉल्यूम की जांच
- *"What volume of records or concurrent requests are we anticipating initially?"*
- *(हिंदी मतलब: शुरुआत में कितने रिकॉर्ड्स या एक साथ आने वाले यूज़र्स की उम्मीद है?)*

### 4. एरर और एक्सेप्शनल फ्लो (Failure Handling)
- *"What should the fallback experience be if the third-party API is unreachable or times out?"*
- *(हिंदी मतलब: अगर थर्ड-पार्टी सर्विस डाउन हो तो स्क्रीन पर यूजर को क्या दिखना चाहिए?)*

### 5. अलाइनमेंट समरी (Closing Loop)
- *"Let me quickly recap to make sure we're fully aligned: for MVP, we only need fuzzy text search on titles, and we can defer vector embeddings to Phase 2. Does that capture your vision?"*

---

## 📖 Glossary Table: रिक्वायरमेंट डिस्कशन के जरूरी शब्द

| शब्द / फ्रेज | मतलब | कैसे बोलें |
| :--- | :--- | :--- |
| **"Persona"** | किस तरह का यूजर इस्तेमाल करेगा | *"Let's define the primary persona first."* |
| **"Recap"** | संक्षेप में दोहराना | *"Let me quickly recap our discussion."* |
| **"Defer to Phase 2"** | बाद के अगले वर्जन के लिए टालना | *"We can defer complex filters to Phase 2."* |
| **"Acceptance criteria"** | वो शर्तें जिनके पूरा होने पर काम 'Done' माना जाएगा | *"Could we formalize the acceptance criteria?"* |
| **"Fallback"** | प्लान-बी / एरर आने पर बैकअप तरीका | *"What is the fallback UI state?"* |

---

## ⚠️ Common Mistakes & Gotchas
1. **अजम्प्शन (Assumption) बना लेना:** यह सोचना कि *"क्लाइंट ने ऐसा बोला है तो उसका यही मतलब होगा"*. अजम्प्शन सॉफ्टवेयर में सबसे बड़ा बग पैदा करते हैं। हमेशा पूछें: *"Just to clarify, by 'export' do you mean CSV, PDF, or both?"*
2. **क्लाइंट को यह महसूस कराना कि वो कुछ नहीं जानता:** *"Your requirement makes no sense"* कभी न कहें। हमेशा कहें: *"Help me understand the user journey behind this flow."*

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
सोचिए क्लाइंट ने स्लैक पर मैसेज किया: *"We need a notification system"*. इस अस्पष्ट रिक्वेस्ट पर 3 सबसे जरूरी सवाल इंग्लिश में रिकॉर्ड करें जो आप क्लाइंट से पूछेंगे।

---

## 📌 Quick Revision Summary (अहम बातें)
- अस्पष्ट रिक्वायरमेंट्स पर तुरंत कोडिंग शुरू न करें।
- पहले यूजर, बिजनेस मक़सद और डेटा वॉल्यूम पर सवाल पूछें।
- "Recap" तकनीक से क्लाइंट की बात को संक्षेप में दोहराकर सहमति लें।
- हमेशा MVP (Phase 1) और फ्यूचर एन्हांसमेंट्स (Phase 2) को अलग-अलग करें।

---

## 🧭 Navigation
- **⬅️ पिछला Module:** [Module 2: Daily Scrum & Standup Mastery](/courses/english-speaking-for-developers/module-02-scrum-and-standup/)
- **अगला Lesson ➡️:** [Chapter 2: क्लाइंट को 'No' बोलना (Polite Pushback & Scope Creep)](/courses/english-speaking-for-developers/module-03-client-and-business-discussions/02-professional-pushback/)
