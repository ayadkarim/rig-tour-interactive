# جولة برج الحفر التفاعلية · Interactive Rig Tour

**[العربية](#العربية) · [English](#english)**

---

## العربية

جولة تفاعلية ثنائية اللغة (عربي/إنكليزي) داخل برج حفر بري، في **ملف HTML واحد** يعمل دون خادم ودون إنترنت — افتحه على آيفون أو أي متصفح وابدأ فوراً.

### الميزات

- **رسم SVG أصيل** لبرج حفر بري بثيم أسود وذهبي مريح للعين، متجاوب دون قص على الهاتف والحاسوب.
- **16 قطعة قابلة للضغط واللمس**: برج الحفر، البكرة التاجية، البكرة المتحركة، التوب درايف/الكيلي، الدرووركس، مضخات الطين، خزانات الطين، الغرابيل الهزازة، مانع الانفجار BOP، مجمع الخانق، أنبوب الحفر، دقاق الحفر، الدوك هاوس، خط الشعلة، الأكيوموليتر، الطاولة الدوارة وأرضية الحفر.
- كل قطعة تظهر **اسمها بالعربي والإنكليزي، وشغلها، وملاحظة سلامة/تشغيل**، مع إبراز القطعة المختارة في الرسم.
- **تبديل لغة كامل** بزر واحد: عربي RTL ⇄ إنكليزي LTR، يشمل الواجهة والمحتوى والاختبار.
- **قائمة قطع مع بحث** بالعربي أو الإنكليزي.
- **جولة موجهة** خطوة بخطوة عبر القطع الست عشرة مع شريط تقدم.
- **اختبار «خمّن القطعة»**: قطعة مضيئة وأربعة خيارات، 10 جولات، نقاط وتقييم نهائي.
- يعمل باللمس ولوحة المفاتيح (Tab + Enter)، ويحترم تقليل الحركة.

### التشغيل

افتح `index.html` مباشرة في المتصفح. لا تثبيت ولا خادم ولا اتصال.

### الاختبارات

```bash
node test.js   # أو: npm test
```

اختبارات Node حقيقية تقرأ البيانات ومنطق الاختبار من داخل `index.html` نفسه: اكتمال كل قطعة باللغتين، فرادة المعرفات، تطابق الرسم مع البيانات، منطق النقاط والخيارات والتقييم.

> رسم توضيحي لأغراض التعلم؛ ليست كل الحفارات متطابقة، واتبع دائماً إجراءات السلامة في موقعك.

---

## English

A bilingual (Arabic/English) interactive tour of a land drilling rig in a **single HTML file** — no server, no internet. Open it on an iPhone or any browser and start immediately.

### Features

- **Original SVG schematic** of a land rig in an eye-comfortable black-and-gold theme, fully responsive with no clipping on phone or desktop.
- **16 tappable/clickable parts**: derrick, crown block, traveling block, top drive/kelly, drawworks, mud pumps, mud tanks/pits, shale shaker, BOP stack, choke manifold, drill pipe, drill bit, doghouse, flare line, accumulator, rotary table & rig floor.
- Each part shows its **name in Arabic and English, what it does, and a safety/operations note**, with the selected part highlighted in the diagram.
- **Full language toggle** in one tap: Arabic RTL ⇄ English LTR, covering UI, content and quiz.
- **Searchable parts list** in Arabic or English.
- **Guided tour** stepping through all 16 parts with a progress bar.
- **“Guess the Part” quiz**: a glowing part, four options, 10 rounds, score and a final grade.
- Touch and keyboard friendly (Tab + Enter), respects reduced-motion settings.

### Run

Open `index.html` directly in a browser. No install, no server, no connection.

### Tests

```bash
node test.js   # or: npm test
```

Real Node tests that load the data and quiz logic from inside `index.html` itself: bilingual completeness of every part, unique ids, diagram/data match, scoring, options and grading logic.

> A schematic for learning; not every rig is identical — always follow your site safety procedures.

## License

[MIT](LICENSE)
