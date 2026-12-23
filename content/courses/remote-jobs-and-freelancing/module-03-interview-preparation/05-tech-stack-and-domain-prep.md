---
title: "3.5 Tech-Stack, Database & Debugging Rounds"
categories: [ Career, Course ]
tags: [Backend, Frontend, SQL, Debugging, CodeReview, InterviewPrep]
description: "Foreign startups के सबसे आम प्रैक्टिकल राउंड्स — Frontend/Backend गहराई, SQL Query Optimization, Live Debugging और Code Review की पूरी तैयारी।"
date: 2026-12-23T21:50:00+05:30
lastmod: 2026-12-23T21:50:00+05:30
author: ahmad
type: docs
weight: 5
---

## 🎯 इस सबक का मक़सद (Learning Objectives)
- समझना कि विदेशी स्टार्टअप्स में LeetCode के अलावा **Domain / Stack Deep-Dive, SQL Optimization और Live Debugging Rounds** में क्या पूछा जाता है।
- अपने रोल (**Frontend, Backend, या Fullstack**) के हिसाब से सबसे ज़रूरी टॉपिक्स की सटीक लिस्ट तैयार करना।
- **Live Debugging & PR Review** राउंड को क्रैक करने का 5-स्टेप तरीका सीखना।

---

## 💡 रोज़मर्रा की ज़िंदगी की मिसाल: थ्योरी ड्राइविंग टेस्ट vs असली ट्रैफिक में गाड़ी चलाना

DSA थ्योरी टेस्ट जैसा है, लेकिन **Tech-Stack, SQL और Debugging राउंड** असली ट्रैफिक में गाड़ी चलाने जैसा है। विदेशी कंपनियां यह देखना चाहती हैं कि जब प्रोडक्शन में कोई API स्लो हो जाए या React ऐप हैंग करने लगे, तो आप उसे कितनी जल्दी और साफ तरीके से ठीक कर सकते हैं।

---

## 🎨 Track A: Frontend / Fullstack (React, Next.js, JS/TS) के Must-Know टॉपिक्स

अगर आप Frontend या Fullstack रोल्स के लिए अप्लाई कर रहे हैं, तो ये टॉपिक्स पक्के कर लें:

1. **JavaScript Core:**
   - **Event Loop:** Call Stack, Microtask Queue (Promises) vs Macrotask Queue (`setTimeout`), और Async/Await।
   - **Closures, `this` binding, Prototypes**, और Shallow vs Deep Copy।
   - **Debounce vs Throttle** (इन दोनों को बिना किसी लाइब्रेरी के खुद से लिखना सीखें — बहुत पूछा जाता है!)।
2. **React & State Management:**
   - Virtual DOM, Reconciliation, `key` prop क्यों ज़रूरी है (index क्यों नहीं यूज़ करना चाहिए)।
   - Hooks की गहराई: `useEffect` cleanup & dependency array traps, `useMemo` vs `useCallback` (कब यूज़ करें और कब नहीं)।
   - Unnecessary re-renders रोकना, Server Components vs Client Components (Next.js)।
3. **Browser & Performance:**
   - **CORS**, Cookies vs LocalStorage vs SessionStorage (XSS और CSRF से बचाव)।
   - Core Web Vitals (**LCP, INP, CLS**), Lazy loading, Code splitting, और Image optimization।
4. **Live Coding Prompts जो बार-बार आते हैं:**
   - Typeahead / Autocomplete Search with Debouncing + AbortController (Race condition रोकना!)।
   - Infinite Scroll / Virtualized List या Nested Comment Tree (Recursive component)।

---

## ⚙️ Track B: Backend (Node.js, Python, Go, Java) के Must-Know टॉपिक्स

1. **Concurrency & Runtime:**
   - **Node.js:** Single-threaded Event Loop, Worker Threads कब यूज़ करें, Streams (बड़ी फाइलें बिना RAM भरे पढ़ना)।
   - **Python / Go / Java:** GIL (Python), Goroutines & Channels (Go), Thread Pools & Connection Pooling।
2. **API Security & Auth:**
   - **JWT vs Session Cookies** (फायदे, नुकसान, Token revocation कैसे होता है?)।
   - **OAuth 2.0 / RBAC**, Webhook Signature Verification (HMAC), Input Validation और SQL Injection / Rate Limiting।
3. **Reliability & Transactions:**
   - **Idempotency** (अगर यूज़र ने Pay बटन दो बार दबा दिया तो क्या होगा?)।
   - Graceful Shutdown (`SIGTERM`), Health Checks, और Structured Logging।

---

## 🗄️ Track C: Database & SQL Mastery (हर Backend/Fullstack इंटरव्यू का किंग!)

ज़्यादातर डेवलपर्स ORM (Prisma/Hibernate/Mongoose) के पीछे छुप जाते हैं और SQL में फंस जाते हैं। ये 6 चीज़ें सीख लें:

| टॉपिक | इंटरव्यू में क्या पूछा जाता है? |
| :--- | :--- |
| **1. Indexing & `EXPLAIN ANALYZE`** | *"यह query 3 सेकंड ले रही है, इसे 30ms में कैसे लाएं?"* — Composite index और Leftmost Prefix Rule (`(user_id, created_at)`)। |
| **2. N+1 Query Problem** | Loop के अंदर DB query चलाना — इसे `JOIN` या `WHERE id IN (...)` (DataLoader) से कैसे ठीक करें। |
| **3. Transactions & Locking** | Two users एक साथ आखिरी सीट या बैलेंस अपडेट करें तो क्या होगा? — **ACID**, `SELECT ... FOR UPDATE` (Pessimistic) vs Version column (Optimistic Locking)। |
| **4. Pagination** | `OFFSET 100000` क्यों स्लो होता है और **Cursor / Keyset Pagination** (`WHERE id > last_id LIMIT 20`) कैसे तेज़ काम करता है। |
| **5. Joins & Aggregations** | `INNER` vs `LEFT JOIN`, `GROUP BY` + `HAVING`, और **Window Functions** (`ROW_NUMBER()`, `RANK()`)। |
| **6. Connection Pooling** | Serverless या high-traffic ऐप में DB connections खत्म क्यों होते हैं और PgBouncer क्यों लगाते हैं। |

---

## 🐛 Live Debugging & Code Review Round कैसे जीतें?

आजकल कई कंपनियां (जैसे Stripe, Shopify और रिमोट स्टार्टअप्स) DSA की जगह **45 मिनट का Live Debugging या PR Review राउंड** लेती हैं: आपको एक छोटा repo या 150 लाइन का buggy PR दिया जाता है।

### 🔍 5-Step Debugging Formula
1. **Reproduce First:** पहले ऐप या टेस्ट चलाकर exact error और stack trace देखें; अंदाज़े से कोड बदलना शुरू न करें।
2. **Read the Logs & Tests:** ध्यान से पढ़ें कि expected output क्या था और actual क्या आ रहा है।
3. **Isolate the Layer:** समस्या Frontend में है, API validation में, Auth में, या Database query में? (Binary search की तरह बीच में log डालकर चेक करें)।
4. **PR Review में क्या ढूंढें?**
   - Security: Missing auth check, exposed secrets, SQL injection।
   - Performance: N+1 query, missing pagination, memory leak, unclosed connections।
   - Edge cases: `null`/`undefined`, timezone bugs (UTC vs IST), floating point errors (पैसे हमेशा **integer cents/paise** में स्टोर करें, `float` में नहीं!)।
5. **Fix + Regression Test:** बग फिक्स करने के बाद एक नया टेस्ट लिखें ताकि यह बग दोबारा न आए।

---

## 🔗 बेस्ट प्रैक्टिस और लर्निंग रिसोर्सेस
- **JavaScript / Frontend:** [javascript.info](https://javascript.info/), [patterns.dev](https://www.patterns.dev/), [GreatFrontEnd](https://www.greatfrontend.com/)
- **SQL & Indexing:** [Use The Index, Luke!](https://use-the-index-luke.com/), [SQLBolt](https://sqlbolt.com/), [PostgreSQL Exercises (pgexercises.com)](https://pgexercises.com/)
- **Roadmap & Gaps Check:** [roadmap.sh](https://roadmap.sh/) (Frontend / Backend / System Design)

---

## ⚠️ आम गलतियां (Don'ts)
- ❌ पैसे (Money/Currency) को `float` या `double` में स्टोर करने का सुझाव देना — हमेशा `integer` (cents/paise) या `DECIMAL` बोलें।
- ❌ Timezones के लिए लोकल टाइम (`IST`) सेव करना — हमेशा **UTC** में स्टोर करें और केवल UI पर यूज़र के लोकल टाइम में दिखाएं।
- ❌ Debugging राउंड में बिना error पढ़े 10 जगह `console.log` या रैंडम बदलाव कर देना।

---

## 📝 प्रैक्टिस एक्सरसाइज (Action Item)
1. [pgexercises.com](https://pgexercises.com/) पर जाकर **Joins और Aggregation** के 5 सवाल हल करें।
2. अपने किसी पुराने प्रोजेक्ट की एक स्लो API देखें और चेक करें कि क्या उसमें **N+1 Query** या **Missing Index** है।

---

## 📌 अहम बातें (Quick Revision Summary)
- Startups में **SQL Optimization, API Security, Concurrency और Debugging** की मांग LeetCode Hard से ज़्यादा होती है।
- Frontend में **Event Loop, React Re-renders, Debounce + AbortController** ज़रूर तैयार करें।
- Debugging में हमेशा **Reproduce → Isolate → Fix → Add Test** का क्रम फॉलो करें।

---
**Navigation:** [⬅️ पिछला Lesson: 3.4](/courses/remote-jobs-and-freelancing/module-03-interview-preparation/04-mock-interviews-and-behavioral/) | [अगला Lesson: 3.6 Complete 60-Day Prep Roadmap & Master Resources ➡️](/courses/remote-jobs-and-freelancing/module-03-interview-preparation/06-60-day-prep-roadmap-and-resources/)
