---
title: "Chapter 2: क्लाइंट को 'No' बोलना (Polite Pushback & Scope Creep)"
categories: [ Career, Course ]
tags: [ScopeCreep, PolitePushback, Negotiation, ClientManagement, Boundaries]
description: "क्लाइंट को बिना नाराज किए स्कोप क्रीप पर 'No' बोलने और प्रोजेक्ट की समयसीमा व बजट की रक्षा करने की प्रोफेशनल तकनीक।"
date: 2026-11-22T18:50:00+05:30
lastmod: 2026-11-22T18:50:00+05:30
author: ahmad
type: docs
---

## 🎯 मक़सद (Lesson Objectives)
- समझना कि हर रिक्वेस्ट पर "Yes" बोलना आपके काम की क्वालिटी और मेंटल हेल्थ दोनों को बर्बाद करता है।
- **"The Yes, And / The Trade-off Method"** से क्लाइंट को बिना आहत किए 'No' बोलना।
- अनप्लांड फीचर्स (Scope Creep) को अतिरिक्त बजट या अगले स्प्रिंट में शिफ्ट कराने की कला।

---

## 💡 Real-Life Analogy: The Overloaded Cargo Flight

सोचिए आप एक कार्गो हवाई जहाज के पायलट हैं। जहाज का वजन पहले से ही अधिकतम सीमा पर है।  
अब अगर कोई आकर कहे: *"अरे भाई! यह 5 क्विंटल का एक और बक्सा रख लो, बहुत छोटा सा है!"*  
- अगर आप कहें *"हां रख लेते हैं"*, तो टेक-ऑफ के समय जहाज क्रैश हो जाएगा!
- एक अच्छा पायलट कहता है: *"हम यह बक्सा रख सकते हैं, लेकिन फिर हमें 5 क्विंटल का दूसरा सामान उतारना होगा, वरना फ्लाइट उड़ेगी ही नहीं!"*

सॉफ्टवेयर स्प्रिंट भी कार्गो फ्लाइट की तरह फिक्स क्षमता (Capacity) पर काम करता है। नए फीचर को जोड़ने का मतलब है किसी पुराने फीचर को हटाना या डिलीवरी डेट आगे बढ़ाना।

---

## ⚙️ The "Trade-off Triangle" (Time - Scope - Quality)

सॉफ्टवेयर में जब भी स्कोप बढ़ता है, तो सिर्फ 3 रास्ते होते हैं:

```text
       [ Quality (गुणवत्ता) ]
             /        \
            /          \
  [ Time (समय) ] ──── [ Scope (फीचर्स) ]
```

सीनियर डेवलपर क्लाइंट से कहता है: **"हम क्वालिटी खराब नहीं करेंगे। अगर Scope बढ़ेगा, तो या तो Time (तारीख) बढ़ेगी, या फिर कोई दूसरा फीचर हटेगा।"**

---

## 🗣️ Plug-and-Play Scripts: क्लाइंट को स्मार्ट Pushback कैसे दें

### 1. The Priority Swap (अदला-बदली तकनीक)
जब क्लाइंट बीच में नया फीचर घुसाए:
- ❌ *"No, this is out of scope. I will not do it."* (बहुत आक्रामक/रूड).
- ✅ *"That sounds like a valuable feature! Currently, our sprint capacity is fully booked with the checkout flow. If this new requirement is a higher priority, which existing ticket would you like us to swap out to make room for it?"*

### 2. The Phase 2 Parking Lot (अगले वर्जन में डालना)
जब क्लाइंट कोई ऐसा फीचर चाहे जो अभी जरूरी न हो:
- ❌ *"Why are you adding this now? We didn't agree on this."*
- ✅ *"I love the idea! However, introducing this right now might jeopardize our Friday release deadline. How about we park this in the backlog for Phase 2 so we can ship the core release on time and give this feature the dedicated focus it deserves?"*

### 3. अतिरिक्त बजट/घंटे मांगना (फ्रीलांसर्स और एजेंसीज के लिए)
जब क्लाइंट ओरिजिनल कॉन्ट्रैक्ट से बाहर का काम मांगे:
- ❌ *"You have to pay more for this, it's extra work."*
- ✅ *"That looks like a great enhancement, but it sits outside our original agreed scope in the SOW (Statement of Work). I'd be happy to scope out the additional hours and send over a quick change request for your approval."*

---

## 📖 Glossary Table: स्कोप मैनेजमेंट के जरूरी शब्द

| शब्द / फ्रेज | मतलब | कैसे बोलें |
| :--- | :--- | :--- |
| **"Scope creep"** | तय काम के बीच में बिना समय बढ़ाए नए फीचर्स जुड़ना | *"Let's avoid scope creep before the release."* |
| **"Swap out"** | एक चीज़ की जगह दूसरी बदलना | *"Can we swap out the export feature for this?"* |
| **"Jeopardize"** | खतरे में डालना | *"It could jeopardize our launch date."* |
| **"Park it in backlog"** | बाद के लिए संभाल कर रखना | *"Let's park this idea in the backlog."* |
| **"SOW (Statement of Work)"** | प्रोजेक्ट का शुरुआती कॉन्ट्रैक्ट/एग्रीमेंट | *"This was not part of the initial SOW."* |

---

## ⚠️ Common Mistakes & Gotchas
1. **सीधे सपाट "No" बोल देना:** सिर्फ *"No, I can't do this"* कहने से क्लाइंट को लगता है कि आप कामचोर हैं या मुश्किल इंसान हैं। हमेशा अल्टरनेटिव (Alternative) साथ दें: *"We can't do X by Friday, but we can definitely deliver Y."*
2. **डर के मारे चुपचाप रात भर काम करना:** अगर आप बिना बताए रात जागकर काम करते रहेंगे, तो क्लाइंट सोचेगा कि यह तो 5 मिनट का काम था और अगली बार 10 नए फीचर्स लाएगा!

---

## 📝 Practice Exercise (आज का एक्शन टास्क)
कल्पना करें कि रिलीज़ से 2 दिन पहले आपका क्लाइंट कह रहा है: *"Can we also add Google Social Login by tomorrow?"*  
ऊपर दिए गए **Priority Swap** या **Phase 2 Parking Lot** स्क्रिप्ट का उपयोग करके एक 40-सेकंड का ऑडियो रिस्पॉन्स रिकॉर्ड करें।

---

## 📌 Quick Revision Summary (अहम बातें)
- हर चीज पर 'Yes' बोलना प्रोजेक्ट को लेट और कोड को बग्गी बनाता है।
- कभी सीधा 'No' न बोलें; हमेशा ट्रेड-ऑफ (Trade-off) सामने रखें: *"We can do X, but it will push deadline by 3 days."*
- नए फीचर्स को 'Phase 2' या 'Backlog' में डालने की सलाह दें।
- अतिरिक्त काम के लिए फॉर्मल 'Change Request' या टाइम एस्टिमेट ऑफर करें।

---

## 🧭 Navigation
- **⬅️ पिछला Lesson:** [Chapter 1: अधूरी Requirements को Clear करना](/courses/english-speaking-for-developers/module-03-client-and-business-discussions/01-clarifying-unclear-requirements/)
- **अगला Lesson ➡️:** [Chapter 3: Technical Decisions & Trade-offs Non-Tech क्लाइंट को समझाना](/courses/english-speaking-for-developers/module-03-client-and-business-discussions/03-explaining-technical-decisions/)
