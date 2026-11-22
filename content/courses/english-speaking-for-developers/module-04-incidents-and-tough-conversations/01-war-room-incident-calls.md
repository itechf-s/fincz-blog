---
title: "Chapter 1: Production Incident (P0/P1 War Room) में शांत और असरदार बातचीत"
categories: [ Career, Course ]
tags: [WarRoom, IncidentResponse, P0Incident, CrisisCommunication, DevOps]
description: "प्रोडक्शन डाउन (P0/P1) वॉर रूम में बिना पैनिक किए शांत, स्पष्ट और सॉल्यूशन-ओरिएंटेड कम्यूनिकेशन की गाइड।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि प्रोडक्शन क्राइसिस के दौरान पैनिक करने से टीम का भरोसा कैसे टूटता है।
- **"Triage & Status"** फ्रेमवर्क: बिना टाइम वेस्ट किए लीडरशिप को सही जानकारी देना।
- वॉर रूम कॉल में शोर और बैकग्राउंड डिस्टर्बेंस से बचकर कंट्रोल में रहना।

---

## 💡 Real-Life Scenario: The Live Outage War Room

शनिवार की रात 11 बजे ई-कॉमर्स साइट का पेमेंट गेटवे क्रैश हो गया। कंपनी को हर मिनट लाखों का नुकसान हो रहा है। Zoom वॉर रूम में VP of Engineering, CTO, और प्रोडक्ट मैनेजर्स जुड़े हुए हैं:

- **पैनिक डेवलपर:**  
  *"Oh my god, everything is red! I don't know what happened, I just pushed a small CSS change and now payments are failing, maybe AWS is hacked, please wait, let me restart everything!"*  
  *(नतीजा: पूरी मैनेजमेंट में दहशत फैल जाती है और डेवलपर पर से भरोसा उठ जाता है).*
- **सीनियर डेवलपर (Calm & Composed):**  
  *"Team, acknowledging the P0 incident. The checkout service is returning 502 Bad Gateway. We have rolled back the latest deployment as an immediate mitigation step. Currently inspecting the pod logs to verify traffic recovery. I will provide the next update in 5 minutes."*  
  *(नतीजा: मैनेजमेंट को तुरंत राहत मिलती है कि एक परिपक्व इंजीनियर स्थिति को संभाल रहा है).*

```text
[ War Room Golden Rule ]
1. Acknowledge (घटना को स्वीकार करें) ──> "Acknowledging the incident on checkout service."
2. Mitigate (आग बुझाना / Rollback)    ──> "We are rolling back to commit #abc."
3. Inspect (जांच पड़ताल)              ──> "Inspecting database latency and connection pool."
4. Update Cadence (समयसीमा तय करना)  ──> "Next status update in 10 minutes on Slack."
```

---

## 🗣️ War Room Plug-and-Play Scripts

### 1. कॉल जॉइन करते समय और पहली स्थिति रिपोर्ट
- ❌ *"What is happening? Who broke what?"*
- ✅ *"Ahmad here. I'm actively monitoring the error logs. Let me quickly summarize the current state: our database CPU spiked to 100%, causing timeout cascading across the API. We are right now killing runaway queries."*

### 2. जब मैनेजमेंट बार-बार पूछे: *"When will it be fixed?"*
- ❌ *"I don't know, maybe 1 hour or tomorrow."*
- ✅ *"We are actively executing the recovery plan. Our first priority is restoring core service availability via rollback. Once that stabilizes in about 5 to 7 minutes, we will run sanity tests. I will give you a confirmed ETA immediately after."*

### 3. रोलबैक या इमरजेंसी फिक्स का सुझाव देना
- ❌ *"Should we cancel everything?"*
- ✅ *"I strongly recommend an immediate rollback to the previous stable release. That eliminates user-facing downtime while giving us space to safely debug the root cause in our isolated staging environment."*

---

## 📖 Glossary Table: इंसीडेंट और वॉर रूम के जरूरी शब्द

| शब्द / फ्रेज | मतलब | कैसे बोलें |
| :--- | :--- | :--- |
| **"Mitigate"** | नुकसान या असर को कम करना | *"Rollback is our immediate mitigation."* |
| **"Cascading failure"** | एक सर्विस फेल होने से बाकी का भी गिर जाना | *"It caused a cascading failure in auth."* |
| **"Runaway query"** | ऐसी क्वेरी जो अटक कर पूरा CPU खा जाए | *"We killed the runaway database query."* |
| **"ETA (Estimated Time of Arrival)"** | काम कब तक ठीक हो जाएगा | *"I'll share an ETA in 10 minutes."* |
| **"Sanity check"** | बेसिक चेक कि सब चालू है या नहीं | *"Let me do a quick sanity check."* |

---

## ⚠️ Common Mistakes & Gotchas
1. **लाइव वॉर रूम में लंबी थ्योरी देना:** वॉर रूम में यह मत समझाइए कि कोड में जावास्क्रिप्ट का कौन सा सिंटैक्स था। सिर्फ इतना बताएं: *समस्या क्या है, क्या कदम उठाया गया है, और सिस्टम कब तक सांस लेगा।*
2. **बिना जाने पक्का समय बोल देना:** *"Will fix in 2 minutes"* कभी न कहें। अगर 2 मिनट में नहीं हुआ तो क्लाइंट सोचेगा कि आप झूठ बोल रहे हैं। हमेशा कहें: *"We are testing the patch, will confirm within 10 minutes."*

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
अपने कमरे में अकेले खड़े हों। कल्पना करें कि आपकी साइट डाउन है और 10 लोग वॉर रूम में आपकी तरफ देख रहे हैं। ऊपर दिए गए स्क्रिप्ट को देखकर 45 सेकंड में एक शांत और सधा हुआ स्टेटस अपडेट बोलें।

---

## 📌 Quick Revision Summary (अहम बातें)
- वॉर रूम में पैनिक सबसे बड़ा दुश्मन है; अपनी आवाज की गति को धीमा और गहरा रखें।
- पहले आग बुझाएं (Mitigate/Rollback), जांच बाद में करें।
- बार-बार समय पूछने वाली मैनेजमेंट को बताएं: *"Actively mitigating, next update in 5 minutes."*
- तकनीकी बारीकियों के बजाय 'सिस्टम रिकवरी' पर फोकस करें।

---

## 🧭 Navigation
- **⬅️ पिछला Module:** [Module 3: 1-on-1 Client & Business Discussions](/courses/english-speaking-for-developers/module-03-client-and-business-discussions/)
- **अगला Lesson ➡️:** [Chapter 2: गलतियां कबूल करना और Blame-Free Post-Mortem डिस्कस करना](/courses/english-speaking-for-developers/module-04-incidents-and-tough-conversations/02-owning-mistakes-and-postmortems/)
