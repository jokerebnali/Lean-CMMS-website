/* Lean CMMS interactive demo. Runs entirely in the browser with sample data. */
(function () {
  "use strict";
  var LANG = document.documentElement.lang === "ar" ? "ar" : "en";
  var STORE_KEY = "lean-cmms-demo-v1";
  var SEP = LANG === "ar" ? "، " : ", ";
  var LOCALE = LANG === "ar" ? "ar-EG-u-nu-latn" : "en-GB";

  /* ------------------------------------------------------------------ text */
  var T = {
    en: {
      nav: { dashboard: "Dashboard", assets: "Assets", workorders: "Work orders", calendar: "PM calendar", tickets: "Breakdown reports", analysis: "Breakdown analysis", parts: "Spare parts", team: "Technicians", perms: "Users and permissions" },
      add: "Add", edit: "Edit", del: "Delete", save: "Save", cancel: "Cancel", close: "Close", view: "View", search: "Search", all: "All",
      actions: "Actions", confirmDel: "Delete this record?", confirmDelBody: "This action removes the record from the demo. You can restore all sample data with Reset demo.",
      saved: "Saved.", added: "Added.", deleted: "Deleted.", required: "This field is required.", fixErrors: "Complete the required fields marked in red.",
      noPerm: "Your current user cannot", viewOnly: "View only for the signed-in user",
      noResults: "No records match the current filter.",
      status: { open: "Open", inprogress: "In progress", done: "Completed", postponed: "Postponed", cancelled: "Cancelled", overdue: "Overdue" },
      cond: { good: "Good", fair: "Fair", poor: "Poor" },
      dept: { mech: "Mechanical maintenance", elec: "Electrical maintenance", inst: "Instrumentation", util: "Utilities", fire: "Fire and safety", ops: "Operations" },
      skill: { mech: "Mechanical", elec: "Electrical", inst: "Instrumentation", hvac: "HVAC" },
      yes: "Yes", no: "No",
      dash: {
        title: "Dashboard", sub: "Today at the sample terminal",
        openWO: "Open work orders", overdue: "Overdue preventive work", safety: "Open reports affecting safety", low: "Parts below minimum",
        attention: "Needs attention", upcoming: "Preventive work due in the next 7 days", byDept: "Breakdown reports by department",
        kpis: "Performance indicators, last 90 days", mtbf: "MTBF (hours)", mttr: "MTTR (hours)", avail: "Availability", pmc: "PM compliance",
        nothing: "Nothing requires attention today.", lowItem: "Stock {s}, minimum {m}", safetyItem: "Safety impact, priority {p}%", overdueItem: "Was due on {d}"
      },
      assets: {
        title: "Assets", sub: "Equipment register with codes, locations and maintenance dates",
        name: "Equipment name", code: "Equipment code", acc: "Accounting code", install: "Installation date", dept: "Department", loc: "Location",
        nextPM: "Next preventive maintenance", lastPM: "Last maintenance", tech: "Responsible technician", cond: "Technical condition", life: "Service life (years)", age: "Age",
        years: "{n} y", lifeUsed: "{p}% of service life", newT: "New asset", editT: "Edit asset", searchPh: "Name, code or location"
      },
      wo: {
        title: "Work orders", sub: "Preventive and corrective work, scheduled and assigned to technicians",
        no: "Number", type: "Type", pm: "Preventive", cm: "Corrective", asset: "Asset", task: "Task", due: "Due date", tech: "Technician", status: "Status",
        newT: "New work order", editT: "Edit work order", allTypes: "All types", allStatus: "All statuses", statusChanged: "Status updated."
      },
      cal: {
        title: "Preventive maintenance calendar", sub: "Planned work for the month. Select a task to open it.",
        prev: "Previous month", next: "Next month", today: "This month", legend: "Legend", none: "No preventive work this month."
      },
      tk: {
        title: "Breakdown reports", sub: "Sudden failures and new project requests, from report to handover",
        no: "Report no.", kind: "Request type", breakdown: "Breakdown report", project: "New project", date: "Date", time: "Time", dept: "Department",
        requester: "Requested by", asset: "Equipment", code: "Equipment code", safety: "Affects industrial safety", priority: "Priority", desc: "Fault description",
        sReport: "Report details", sReceipt: "Receipt of the report", sRepair: "Repair details",
        recvDate: "Date received", recvTime: "Time received", recvBy: "Received by", running: "Equipment condition", runs: "Running", stopped: "Not running",
        work: "Work carried out", doneBy: "Carried out by", hours: "Time taken (hours)", parts: "Spare parts issued", partsCost: "Cost of spare parts", start: "Repair start date", end: "Repair completion date", handed: "Equipment received by",
        status: "Status", newT: "New breakdown report", editT: "Edit breakdown report", response: "Response time", allPr: "All priorities", hoursShort: "{n} h"
      },
      an: {
        title: "Breakdown analysis", sub: "Frequency and distribution of breakdown reports", total: "Total reports",
        byDept: "By department", byStatus: "By status", byPriority: "By priority", byTech: "By technician", repeat: "Assets with repeated failures",
        avgResp: "Average response time", safetyShare: "Reports affecting safety", times: "{n} reports", hrs: "{n} hours"
      },
      parts: {
        title: "Spare parts", sub: "Stock levels, minimum quantities and issues against work orders",
        code: "Part code", name: "Part name", stock: "In stock", min: "Minimum", cost: "Unit cost (EGP)", bin: "Store location", issue: "Issue",
        issueT: "Issue spare part", issueTo: "Work order", qty: "Quantity", issued: "Issued {q} to {wo}.", notEnough: "The quantity exceeds the stock available.",
        newT: "New spare part", editT: "Edit spare part", lowOnly: "Below minimum only", lowBadge: "Below minimum"
      },
      team: { title: "Technicians", sub: "Skills, workload and completed work", name: "Name", skill: "Trade", open: "Open work", done: "Completed", rate: "On-time completion" },
      perm: {
        title: "Users and permissions", sub: "Permissions are set per module and per action, with special grants for named users",
        signed: "Signed in as", users: "Demo users", role: "Role", grants: "Special grants", grantTxt: "Allow {u} to edit breakdown reports",
        grantNote: "Special grant: edit breakdown reports", module: "Module", v: "View", a: "Add", e: "Edit", d: "Delete",
        matrixFor: "Permissions of the role: {r}", tryIt: "Switch the signed-in user from the bar at the top of the page and see how the screens change."
      },
      role: { admin: "Maintenance manager", planner: "Maintenance planner", tech: "Technician", store: "Storekeeper", viewer: "Department requester" },
      mod: { assets: "Assets", workorders: "Work orders", tickets: "Breakdown reports", parts: "Spare parts" },
      verbs: { a: "add records here", e: "edit records here", d: "delete records here" }
    },
    ar: {
      nav: { dashboard: "لوحة المتابعة", assets: "الأصول", workorders: "أوامر العمل", calendar: "روزنامة الصيانة الوقائية", tickets: "بلاغات الأعطال", analysis: "تحليل البلاغات", parts: "قطع الغيار", team: "الفنيون", perms: "المستخدمون والصلاحيات" },
      add: "إضافة", edit: "تعديل", del: "حذف", save: "حفظ", cancel: "إلغاء", close: "إغلاق", view: "عرض", search: "بحث", all: "الكل",
      actions: "الإجراءات", confirmDel: "هل تريد حذف هذا السجل؟", confirmDelBody: "يحذف هذا الإجراء السجل من العرض التجريبي، ويمكنك استعادة جميع البيانات النموذجية بزر «إعادة ضبط العرض».",
      saved: "تم الحفظ.", added: "تمت الإضافة.", deleted: "تم الحذف.", required: "هذا الحقل مطلوب.", fixErrors: "أكمل الحقول المطلوبة المميّزة باللون الأحمر.",
      noPerm: "لا يملك المستخدم الحالي صلاحية", viewOnly: "عرض فقط للمستخدم الحالي",
      noResults: "لا توجد سجلات مطابقة للتصفية الحالية.",
      status: { open: "مفتوح", inprogress: "تحت التنفيذ", done: "منفّذ", postponed: "مؤجل", cancelled: "ملغى", overdue: "متأخر" },
      cond: { good: "جيدة", fair: "متوسطة", poor: "ضعيفة" },
      dept: { mech: "الصيانة الميكانيكية", elec: "الصيانة الكهربائية", inst: "الأجهزة الدقيقة", util: "المرافق", fire: "الإطفاء والسلامة", ops: "التشغيل" },
      skill: { mech: "ميكانيكا", elec: "كهرباء", inst: "أجهزة دقيقة", hvac: "تكييف وتبريد" },
      yes: "نعم", no: "لا",
      dash: {
        title: "لوحة المتابعة", sub: "الوضع اليوم في المحطة النموذجية",
        openWO: "أوامر العمل المفتوحة", overdue: "أعمال وقائية متأخرة", safety: "بلاغات مفتوحة تؤثر على الأمن الصناعي", low: "قطع دون الحد الأدنى",
        attention: "يحتاج إلى متابعة", upcoming: "أعمال وقائية تستحق خلال 7 أيام", byDept: "بلاغات الأعطال حسب القسم",
        kpis: "مؤشرات الأداء، آخر 90 يوماً", mtbf: "متوسط الوقت بين الأعطال (ساعة)", mttr: "متوسط وقت الإصلاح (ساعة)", avail: "الإتاحية", pmc: "الالتزام بالصيانة الوقائية",
        nothing: "لا يوجد ما يحتاج إلى متابعة اليوم.", lowItem: "الرصيد {s}، والحد الأدنى {m}", safetyItem: "يؤثر على الأمن الصناعي، الأولوية {p}%", overdueItem: "كان مستحقاً في {d}"
      },
      assets: {
        title: "الأصول", sub: "سجل المعدات بأكوادها ومواقعها ومواعيد صيانتها",
        name: "اسم المعدة", code: "كود المعدة", acc: "الكود المحاسبي", install: "تاريخ التركيب", dept: "القسم", loc: "الموقع",
        nextPM: "موعد الصيانة الوقائية", lastPM: "تاريخ آخر صيانة", tech: "الفني القائم بالصيانة", cond: "الحالة الفنية", life: "العمر الافتراضي (سنة)", age: "العمر",
        years: "{n} سنة", lifeUsed: "{p}% من العمر الافتراضي", newT: "أصل جديد", editT: "تعديل أصل", searchPh: "الاسم أو الكود أو الموقع"
      },
      wo: {
        title: "أوامر العمل", sub: "أعمال الصيانة الوقائية والتصحيحية، مجدولة وموزعة على الفنيين",
        no: "الرقم", type: "النوع", pm: "وقائية", cm: "تصحيحية", asset: "الأصل", task: "المهمة", due: "تاريخ الاستحقاق", tech: "الفني", status: "الحالة",
        newT: "أمر عمل جديد", editT: "تعديل أمر عمل", allTypes: "جميع الأنواع", allStatus: "جميع الحالات", statusChanged: "تم تحديث الحالة."
      },
      cal: {
        title: "روزنامة الصيانة الوقائية", sub: "الأعمال المخططة خلال الشهر. اختر أي مهمة لفتحها.",
        prev: "الشهر السابق", next: "الشهر التالي", today: "الشهر الحالي", legend: "دليل الألوان", none: "لا توجد أعمال وقائية في هذا الشهر."
      },
      tk: {
        title: "بلاغات الأعطال", sub: "الأعطال المفاجئة وطلبات المشروعات الجديدة، من البلاغ حتى تسليم المعدة",
        no: "رقم البلاغ", kind: "نوع الطلب", breakdown: "بلاغ أعطال", project: "مشروع جديد", date: "التاريخ", time: "التوقيت", dept: "القسم",
        requester: "اسم طالب الخدمة", asset: "المعدة", code: "كود المعدة", safety: "التأثير على الأمن الصناعي", priority: "نسبة الأولوية", desc: "وصف العطل",
        sReport: "بيانات البلاغ", sReceipt: "بيانات استلام البلاغ", sRepair: "بيانات الإصلاح",
        recvDate: "تاريخ تلقي البلاغ", recvTime: "توقيت تلقي البلاغ", recvBy: "اسم المستلم", running: "حالة المعدة", runs: "تعمل", stopped: "لا تعمل",
        work: "وصف ما تم من أعمال", doneBy: "اسم القائم بالأعمال", hours: "الوقت المستغرق (ساعة)", parts: "قطع الغيار المنصرفة", partsCost: "تكلفة قطع الغيار المنصرفة", start: "تاريخ البدء في الإصلاح", end: "تاريخ الانتهاء من الإصلاح", handed: "اسم مستلم المعدة",
        status: "الحالة", newT: "بلاغ عطل جديد", editT: "تعديل بلاغ عطل", response: "زمن الاستجابة", allPr: "جميع الأولويات", hoursShort: "{n} ساعة"
      },
      an: {
        title: "تحليل بلاغات الأعطال", sub: "تكرار البلاغات وتوزيعها", total: "إجمالي البلاغات",
        byDept: "حسب القسم", byStatus: "حسب الحالة", byPriority: "حسب الأولوية", byTech: "حسب الفني القائم بالصيانة", repeat: "معدات تكررت أعطالها",
        avgResp: "متوسط زمن الاستجابة", safetyShare: "بلاغات تؤثر على الأمن الصناعي", times: "{n} بلاغات", hrs: "{n} ساعة"
      },
      parts: {
        title: "قطع الغيار", sub: "أرصدة المخزون والحدود الدنيا والصرف على أوامر العمل",
        code: "كود القطعة", name: "اسم القطعة", stock: "الرصيد", min: "الحد الأدنى", cost: "تكلفة الوحدة (جنيه)", bin: "موقع التخزين", issue: "صرف",
        issueT: "صرف قطعة غيار", issueTo: "أمر العمل", qty: "الكمية", issued: "تم صرف {q} على {wo}.", notEnough: "الكمية أكبر من الرصيد المتاح.",
        newT: "قطعة غيار جديدة", editT: "تعديل قطعة غيار", lowOnly: "دون الحد الأدنى فقط", lowBadge: "دون الحد الأدنى"
      },
      team: { title: "الفنيون", sub: "التخصصات وحجم العمل والأعمال المنفذة", name: "الاسم", skill: "التخصص", open: "أعمال مفتوحة", done: "أعمال منفذة", rate: "الإنجاز في الموعد" },
      perm: {
        title: "المستخدمون والصلاحيات", sub: "تُحدَّد الصلاحيات لكل وحدة ولكل إجراء، مع صلاحيات خاصة لمستخدمين بأسمائهم",
        signed: "المستخدم الحالي", users: "مستخدمو العرض التجريبي", role: "الدور", grants: "الصلاحيات الخاصة", grantTxt: "السماح لـ {u} بتعديل بلاغات الأعطال",
        grantNote: "صلاحية خاصة: تعديل بلاغات الأعطال", module: "الوحدة", v: "عرض", a: "إضافة", e: "تعديل", d: "حذف",
        matrixFor: "صلاحيات الدور: {r}", tryIt: "بدّل المستخدم الحالي من الشريط أعلى الصفحة، ولاحظ كيف تتغير الشاشات."
      },
      role: { admin: "مدير الصيانة", planner: "مخطط الصيانة", tech: "فني", store: "أمين المخزن", viewer: "طالب خدمة في القسم" },
      mod: { assets: "الأصول", workorders: "أوامر العمل", tickets: "بلاغات الأعطال", parts: "قطع الغيار" },
      verbs: { a: "الإضافة هنا", e: "التعديل هنا", d: "الحذف هنا" }
    }
  }[LANG];

  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function L(v) { return v && typeof v === "object" ? (v[LANG] || v.en) : (v == null ? "" : v); }

  /* ----------------------------------------------------------------- dates */
  function iso(d) { var z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function addDays(n) { var d = today(); d.setDate(d.getDate() + n); return iso(d); }
  function parse(s) { var p = String(s).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function daysFromToday(s) { return Math.round((parse(s) - today()) / 86400000); }
  var dfmt = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric" });
  function fd(s) { return s ? dfmt.format(parse(s)) : "—"; }
  function num(n, dec) { return new Intl.NumberFormat(LOCALE, { maximumFractionDigits: dec || 0, minimumFractionDigits: dec || 0 }).format(n); }

  /* ------------------------------------------------------------ seed data */
  var TECHS = [
    { id: "t1", name: { en: "Ahmed Mahmoud", ar: "أحمد محمود" }, skill: "mech" },
    { id: "t2", name: { en: "Mostafa Saeed", ar: "مصطفى سعيد" }, skill: "elec" },
    { id: "t3", name: { en: "Karim Adel", ar: "كريم عادل" }, skill: "inst" },
    { id: "t4", name: { en: "Youssef Nabil", ar: "يوسف نبيل" }, skill: "mech" },
    { id: "t5", name: { en: "Mahmoud Fathy", ar: "محمود فتحي" }, skill: "hvac" }
  ];
  var USERS = [
    { id: "u1", name: { en: "Eng. Hassan Ali", ar: "م. حسن علي" }, role: "admin" },
    { id: "u2", name: { en: "Eng. Sara Kamal", ar: "م. سارة كمال" }, role: "planner" },
    { id: "u3", name: { en: "Ahmed Mahmoud", ar: "أحمد محمود" }, role: "tech", grantable: true },
    { id: "u4", name: { en: "Mostafa Saeed", ar: "مصطفى سعيد" }, role: "tech" },
    { id: "u5", name: { en: "Tarek Hamdy", ar: "طارق حمدي" }, role: "store" },
    { id: "u6", name: { en: "Omar Farouk", ar: "عمر فاروق" }, role: "viewer" }
  ];
  var ROLE_PERMS = {
    admin:   { assets: "vaed", workorders: "vaed", tickets: "vaed", parts: "vaed" },
    planner: { assets: "vae",  workorders: "vae",  tickets: "vae",  parts: "v" },
    tech:    { assets: "v",    workorders: "ve",   tickets: "va",   parts: "v" },
    store:   { assets: "v",    workorders: "v",    tickets: "v",    parts: "vaed" },
    viewer:  { assets: "v",    workorders: "v",    tickets: "va",   parts: "" }
  };

  function seed() {
    var A = [
      ["a1", "P-101A", { en: "Crude oil transfer pump A", ar: "مضخة نقل الزيت الخام (أ)" }, "1205-0141", "mech", { en: "Tank farm, Area 3", ar: "منطقة الخزانات، القطاع 3" }, -2900, -62, 28, "t1", "good", 20],
      ["a2", "P-101B", { en: "Crude oil transfer pump B", ar: "مضخة نقل الزيت الخام (ب)" }, "1205-0142", "mech", { en: "Tank farm, Area 3", ar: "منطقة الخزانات، القطاع 3" }, -2900, -95, -5, "t4", "fair", 20],
      ["a3", "C-201", { en: "Instrument air compressor", ar: "ضاغط هواء الأجهزة" }, "1207-0033", "util", { en: "Utilities building", ar: "مبنى المرافق" }, -3650, -40, 3, "t4", "fair", 15],
      ["a4", "G-301", { en: "Diesel generator 1,000 kVA", ar: "مولد ديزل 1,000 ك.ف.أ" }, "1210-0007", "elec", { en: "Power house", ar: "غرفة التوليد" }, -5100, -25, 6, "t2", "good", 25],
      ["a5", "TR-401", { en: "Transformer 11/0.4 kV", ar: "محول 11/0.4 ك.ف" }, "1210-0019", "elec", { en: "Substation 1", ar: "محطة المحولات 1" }, -6200, -150, 12, "t2", "good", 30],
      ["a6", "FP-501", { en: "Fire water pump", ar: "مضخة مياه الحريق" }, "1215-0002", "fire", { en: "Fire station", ar: "محطة الإطفاء" }, -4400, -8, 22, "t1", "good", 25],
      ["a7", "MOV-610", { en: "Motor-operated valve, loading line", ar: "محبس كهربائي، خط التحميل" }, "1220-0310", "inst", { en: "Loading jetty", ar: "رصيف التحميل" }, -2100, -70, 1, "t3", "poor", 15],
      ["a8", "AC-701", { en: "Control room air conditioning unit", ar: "وحدة تكييف غرفة التحكم" }, "1230-0044", "util", { en: "Control room", ar: "غرفة التحكم" }, -1500, -33, 14, "t5", "fair", 12]
    ].map(function (r) {
      return { id: r[0], code: r[1], name: r[2], acc: r[3], dept: r[4], loc: r[5], install: addDays(r[6]), lastPM: addDays(r[7]), nextPM: addDays(r[8]), tech: r[9], cond: r[10], life: r[11] };
    });
    var W = [
      ["WO-2026-0396", "pm", "a1", { en: "Vibration measurement", ar: "قياس الاهتزازات" }, -20, "t1", "done"],
      ["WO-2026-0397", "pm", "a5", { en: "Thermal imaging of cable terminations", ar: "تصوير حراري لأطراف الكابلات" }, -16, "t2", "done"],
      ["WO-2026-0398", "pm", "a3", { en: "Compressor oil change", ar: "تغيير زيت الضاغط" }, -24, "t4", "done"],
      ["WO-2026-0399", "pm", "a7", { en: "Full stroke test", ar: "اختبار الشوط الكامل" }, -13, "t3", "done"],
      ["WO-2026-0401", "pm", "a2", { en: "Quarterly inspection, mechanical seal and bearings", ar: "فحص ربع سنوي لموانع التسرب والرولمان" }, -5, "t4", "open"],
      ["WO-2026-0402", "pm", "a7", { en: "Actuator torque test and limit switch check", ar: "اختبار عزم المشغّل وفحص مفاتيح النهاية" }, 1, "t3", "open"],
      ["WO-2026-0403", "pm", "a3", { en: "Replace air filter and check drain valve", ar: "تغيير فلتر الهواء وفحص محبس التصريف" }, 3, "t4", "inprogress"],
      ["WO-2026-0404", "pm", "a4", { en: "Monthly load test, 1 hour", ar: "اختبار تحميل شهري لمدة ساعة" }, 6, "t2", "open"],
      ["WO-2026-0405", "pm", "a5", { en: "Oil sample and breathing silica gel", ar: "أخذ عينة زيت وتغيير السيليكا جل" }, 12, "t2", "open"],
      ["WO-2026-0406", "pm", "a8", { en: "Clean condenser coils", ar: "تنظيف ملفات المكثف" }, 14, "t5", "open"],
      ["WO-2026-0407", "pm", "a6", { en: "Weekly run test and pressure record", ar: "تشغيل اختباري أسبوعي وتسجيل الضغط" }, 22, "t1", "open"],
      ["WO-2026-0408", "pm", "a1", { en: "Vibration measurement and alignment check", ar: "قياس الاهتزازات وفحص الاستقامة" }, 28, "t1", "open"],
      ["WO-2026-0409", "pm", "a6", { en: "Weekly run test and pressure record", ar: "تشغيل اختباري أسبوعي وتسجيل الضغط" }, -6, "t1", "done"],
      ["WO-2026-0410", "pm", "a4", { en: "Battery and charger inspection", ar: "فحص البطاريات والشاحن" }, -12, "t2", "done"],
      ["WO-2026-0411", "pm", "a8", { en: "Filter cleaning", ar: "تنظيف الفلاتر" }, -9, "t5", "postponed"],
      ["WO-2026-0412", "cm", "a7", { en: "Valve fails to close fully, investigate actuator", ar: "المحبس لا يغلق كلياً، فحص المشغّل" }, 0, "t3", "inprogress"],
      ["WO-2026-0413", "cm", "a3", { en: "High discharge temperature alarm", ar: "إنذار ارتفاع حرارة الطرد" }, -3, "t4", "done"],
      ["WO-2026-0414", "pm", "a3", { en: "Oil level and belt tension check", ar: "فحص مستوى الزيت وشد السيور" }, 17, "t4", "open"],
      ["WO-2026-0415", "pm", "a2", { en: "Lubrication round", ar: "جولة تزييت" }, 9, "t4", "cancelled"]
    ].map(function (r) { return { id: r[0], type: r[1], asset: r[2], task: r[3], due: addDays(r[4]), tech: r[5], status: r[6] }; });
    var K = [
      ["BR-2026-031", "breakdown", -1, "07:40", "ops", { en: "Shift supervisor, loading", ar: "مشرف وردية التحميل" }, "a7", "yes", 100, { en: "Loading line valve does not close fully during shutdown.", ar: "محبس خط التحميل لا يغلق كلياً أثناء الإيقاف." }, "08:05", "t3", "no", "", 0, "", 0, "inprogress"],
      ["BR-2026-030", "breakdown", -3, "13:15", "util", { en: "Utilities operator", ar: "مشغّل المرافق" }, "a3", "no", 75, { en: "High discharge temperature alarm on compressor.", ar: "إنذار ارتفاع حرارة الطرد في الضاغط." }, "13:50", "t4", "yes", { en: "Cleaned cooler fins, replaced thermostat valve.", ar: "تنظيف زعانف المبرد وتغيير صمام الثرموستات." }, 4, { en: "Thermostat valve TV-20 (1)", ar: "صمام ثرموستات TV-20 (1)" }, 1850, "done"],
      ["BR-2026-029", "breakdown", -6, "22:10", "elec", { en: "Electrical shift engineer", ar: "مهندس الوردية الكهربائية" }, "a4", "yes", 75, { en: "Generator failed to start on weekly test.", ar: "المولد لم يبدأ التشغيل في الاختبار الأسبوعي." }, "22:30", "t2", "no", { en: "Replaced starter relay and charged batteries.", ar: "تغيير ريلاي بدء التشغيل وشحن البطاريات." }, 3, { en: "Starter relay 24 V (1)", ar: "ريلاي بدء تشغيل 24 فولت (1)" }, 950, "done"],
      ["BR-2026-028", "breakdown", -9, "09:00", "mech", { en: "Tank farm operator", ar: "مشغّل منطقة الخزانات" }, "a2", "no", 50, { en: "Seal leak on standby pump.", ar: "تسرب من مانع التسرب في المضخة الاحتياطية." }, "09:40", "t4", "yes", { en: "Replaced mechanical seal.", ar: "تغيير مانع التسرب الميكانيكي." }, 6, { en: "Mechanical seal 45 mm (1)", ar: "مانع تسرب ميكانيكي 45 مم (1)" }, 7400, "done"],
      ["BR-2026-027", "breakdown", -14, "11:25", "ops", { en: "Control room operator", ar: "مشغّل غرفة التحكم" }, "a8", "no", 25, { en: "Air conditioning not cooling enough.", ar: "التكييف لا يبرّد بالقدر الكافي." }, "12:10", "t5", "yes", "", 0, "", 0, "postponed"],
      ["BR-2026-026", "project", -18, "10:00", "fire", { en: "Safety officer", ar: "مسؤول السلامة" }, "a6", "no", 50, { en: "Install pressure transmitter on fire water header.", ar: "تركيب مرسل ضغط على مجمع مياه الحريق." }, "10:30", "t3", "yes", "", 0, "", 0, "open"],
      ["BR-2026-025", "breakdown", -22, "15:45", "mech", { en: "Tank farm operator", ar: "مشغّل منطقة الخزانات" }, "a2", "no", 50, { en: "Abnormal noise from pump bearing.", ar: "صوت غير طبيعي من رولمان المضخة." }, "16:20", "t1", "yes", { en: "Replaced drive end bearing.", ar: "تغيير رولمان جهة الإدارة." }, 5, { en: "Bearing 6309 (1)", ar: "رولمان 6309 (1)" }, 1200, "done"],
      ["BR-2026-024", "breakdown", -40, "06:30", "inst", { en: "Loading supervisor", ar: "مشرف التحميل" }, "a7", "yes", 100, { en: "Valve position feedback lost.", ar: "فقد إشارة موضع المحبس." }, "06:45", "t3", "no", { en: "Replaced position transmitter cable.", ar: "تغيير كابل مرسل الموضع." }, 2, "", 300, "done"]
    ].map(function (r) {
      var done = r[17] === "done";
      return {
        id: r[0], kind: r[1], date: addDays(r[2]), time: r[3], dept: r[4], requester: r[5], asset: r[6], safety: r[7], priority: r[8], desc: r[9],
        recvDate: addDays(r[2]), recvTime: r[10], recvBy: r[11], running: r[12],
        work: r[13], doneBy: r[13] ? r[11] : "", hours: r[14], parts: r[15], partsCost: r[16],
        start: r[13] ? addDays(r[2]) : "", end: done ? addDays(r[2] + 1) : "", handed: done ? r[5] : "", status: r[17]
      };
    });
    var P = [
      ["SP-0101", { en: "Mechanical seal 45 mm", ar: "مانع تسرب ميكانيكي 45 مم" }, 1, 2, 7400, "A-01-03"],
      ["SP-0102", { en: "Bearing 6309", ar: "رولمان 6309" }, 6, 4, 1200, "A-02-01"],
      ["SP-0203", { en: "Compressor air filter", ar: "فلتر هواء الضاغط" }, 3, 2, 640, "B-01-02"],
      ["SP-0204", { en: "Thermostat valve TV-20", ar: "صمام ثرموستات TV-20" }, 0, 1, 1850, "B-01-05"],
      ["SP-0310", { en: "Starter relay 24 V", ar: "ريلاي بدء تشغيل 24 فولت" }, 2, 1, 950, "C-03-02"],
      ["SP-0311", { en: "Battery 12 V 200 Ah", ar: "بطارية 12 فولت 200 أمبير" }, 4, 2, 6200, "C-04-01"],
      ["SP-0420", { en: "Silica gel 1 kg", ar: "سيليكا جل 1 كجم" }, 8, 4, 310, "C-05-03"],
      ["SP-0533", { en: "Limit switch assembly", ar: "مجموعة مفتاح نهاية الشوط" }, 1, 2, 3900, "D-01-04"]
    ].map(function (r) { return { code: r[0], name: r[1], stock: r[2], min: r[3], cost: r[4], bin: r[5] }; });
    return { v: 1, assets: A, wos: W, tickets: K, parts: P, user: "u1", grant: true };
  }

  var S;
  function load() {
    try { var raw = localStorage.getItem(STORE_KEY); if (raw) { var o = JSON.parse(raw); if (o && o.v === 1) return o; } } catch (e) {}
    return seed();
  }
  function persist() { try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) {} }
  S = load();

  /* ----------------------------------------------------------- permissions */
  function me() { return USERS.filter(function (u) { return u.id === S.user; })[0] || USERS[0]; }
  function can(mod, act) {
    var u = me();
    if (mod === "tickets" && act === "e" && u.grantable && S.grant) return true;
    return (ROLE_PERMS[u.role][mod] || "").indexOf(act) >= 0;
  }
  function lockNote(mod) {
    var missing = ["a", "e", "d"].filter(function (a) { return !can(mod, a); });
    if (!missing.length) return "";
    if (missing.length === 3) return '<span class="lock">' + esc(T.viewOnly) + "</span>";
    return '<span class="lock">' + esc(T.noPerm) + " " + missing.map(function (a) { return T.verbs[a]; }).join(LANG === "ar" ? " أو " : " or ") + "</span>";
  }

  /* --------------------------------------------------------------- helpers */
  function assetById(id) { return S.assets.filter(function (a) { return a.id === id; })[0]; }
  function techName(id) { var t = TECHS.filter(function (x) { return x.id === id; })[0]; return t ? L(t.name) : (id || "—"); }
  function woEffective(w) { return (w.status === "open" || w.status === "inprogress") && daysFromToday(w.due) < 0 ? "overdue" : w.status; }
  function pill(st) { return '<span class="pill s-' + st + '">' + esc(T.status[st]) + "</span>"; }
  function nextId(prefix, list) {
    var max = 0;
    list.forEach(function (x) { var m = /(\d+)$/.exec(x.id || x.code); if (m) max = Math.max(max, +m[1]); });
    var n = String(max + 1); while (n.length < (prefix === "SP-" ? 4 : prefix === "BR-2026-" ? 3 : 4)) n = "0" + n;
    return prefix + n;
  }
  function opt(v, label, sel) { return '<option value="' + esc(v) + '"' + (String(v) === String(sel) ? " selected" : "") + ">" + esc(label) + "</option>"; }
  function deptOpts(sel) { return Object.keys(T.dept).map(function (k) { return opt(k, T.dept[k], sel); }).join(""); }
  function techOpts(sel) { return opt("", "—", sel) + TECHS.map(function (t) { return opt(t.id, L(t.name), sel); }).join(""); }
  function assetOpts(sel) { return opt("", "—", sel) + S.assets.map(function (a) { return opt(a.id, a.code + " | " + L(a.name), sel); }).join(""); }
  function statusOpts(sel) { return ["open", "inprogress", "done", "postponed", "cancelled"].map(function (k) { return opt(k, T.status[k], sel); }).join(""); }

  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast");
    el.innerHTML = "<p>" + esc(msg) + "</p>";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.innerHTML = ""; }, 3200);
  }

  /* ---------------------------------------------------------------- views */
  var ICONS = {
    dashboard: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    assets: '<path d="M21 16V8l-9-5-9 5v8l9 5 9-5zM3.3 7 12 12l8.7-5M12 22V12"/>',
    workorders: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    tickets: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
    analysis: '<path d="M3 3v18h18M7 16v-5M12 16V7M17 16v-8"/>',
    parts: '<path d="M12 2 3 7v10l9 5 9-5V7zM12 22V12M3 7l9 5 9-5"/>',
    team: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9"/>',
    perms: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'
  };
  var VIEWS = ["dashboard", "assets", "workorders", "calendar", "tickets", "analysis", "parts", "team", "perms"];
  var state = { view: "dashboard", q: "", woType: "", woStatus: "", tkPr: "", lowOnly: false, calY: today().getFullYear(), calM: today().getMonth() };

  function renderSide() {
    var overdue = S.wos.filter(function (w) { return woEffective(w) === "overdue"; }).length;
    document.getElementById("side-list").innerHTML = VIEWS.map(function (v) {
      var badge = v === "workorders" && overdue ? '<span class="count" aria-label="' + esc(T.status.overdue + ": " + overdue) + '">' + overdue + "</span>" : "";
      return '<li><button type="button" data-view="' + v + '"' + (state.view === v ? ' aria-current="page"' : "") + '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[v] + "</svg>" + esc(T.nav[v]) + badge + "</button></li>";
    }).join("");
  }

  function head(title, sub, tools) {
    return '<div class="view-head"><div><h1 id="view-title" tabindex="-1">' + esc(title) + "</h1><p>" + esc(sub) + '</p></div><div class="tools">' + (tools || "") + "</div></div>";
  }

  function vDashboard() {
    var D = T.dash;
    var openWO = S.wos.filter(function (w) { return w.status === "open" || w.status === "inprogress"; });
    var overdue = S.wos.filter(function (w) { return w.type === "pm" && woEffective(w) === "overdue"; });
    var safety = S.tickets.filter(function (k) { return k.safety === "yes" && k.status !== "done" && k.status !== "cancelled"; });
    var low = S.parts.filter(function (p) { return +p.stock < +p.min; });
    var upcoming = S.wos.filter(function (w) { var d = daysFromToday(w.due); return w.type === "pm" && d >= 0 && d <= 7 && (w.status === "open" || w.status === "inprogress"); })
      .sort(function (a, b) { return a.due < b.due ? -1 : 1; });

    var k = kpis();
    var attn = [];
    safety.forEach(function (t) { var a = assetById(t.asset); attn.push({ c: "bad", t: t.id + SEP + (a ? a.code : "") + ": " + L(t.desc), s: fmt(D.safetyItem, { p: t.priority }), go: "tickets" }); });
    overdue.forEach(function (w) { var a = assetById(w.asset); attn.push({ c: "warn", t: w.id + SEP + (a ? a.code : "") + ": " + L(w.task), s: fmt(D.overdueItem, { d: fd(w.due) }), go: "workorders" }); });
    low.forEach(function (p) { attn.push({ c: "warn", t: p.code + ": " + L(p.name), s: fmt(D.lowItem, { s: p.stock, m: p.min }), go: "parts" }); });

    var deptCounts = countBy(S.tickets, function (t) { return t.dept; });
    var maxD = Math.max.apply(null, [1].concat(Object.values(deptCounts)));

    return head(D.title, D.sub) +
      '<div class="stack">' +
      '<div class="grid-4">' +
        tile(D.openWO, openWO.length, "", "workorders") +
        tile(D.overdue, overdue.length, overdue.length ? "bad" : "ok", "calendar") +
        tile(D.safety, safety.length, safety.length ? "bad" : "ok", "tickets") +
        tile(D.low, low.length, low.length ? "warn" : "ok", "parts") +
      "</div>" +
      '<div class="card"><h2>' + esc(D.kpis) + '</h2><div class="kpi">' +
        "<div><b>" + num(k.mtbf) + "</b><span>" + esc(D.mtbf) + "</span></div>" +
        "<div><b>" + num(k.mttr, 1) + "</b><span>" + esc(D.mttr) + "</span></div>" +
        "<div><b>" + num(k.avail, 1) + "%</b><span>" + esc(D.avail) + "</span></div>" +
        "<div><b>" + num(k.pmc) + "%</b><span>" + esc(D.pmc) + "</span></div>" +
      "</div></div>" +
      '<div class="grid-2">' +
        '<div class="card"><h2>' + esc(D.attention) + "</h2>" + (attn.length ? '<ul class="attn">' + attn.map(function (x) {
          return '<li><span class="dot ' + x.c + '" aria-hidden="true"></span><div><a href="#" data-go="' + x.go + '">' + esc(x.t) + "</a><small>" + esc(x.s) + "</small></div></li>";
        }).join("") + "</ul>" : '<p class="empty">' + esc(D.nothing) + "</p>") + "</div>" +
        '<div class="stack">' +
          '<div class="card"><h2>' + esc(D.upcoming) + "</h2>" + (upcoming.length ? '<ul class="attn">' + upcoming.map(function (w) {
            var a = assetById(w.asset); var d = daysFromToday(w.due);
            return '<li><span class="dot" aria-hidden="true"></span><div><span class="ltr">' + esc(a ? a.code : "") + "</span> " + esc(L(w.task)) + "<small>" + esc(fd(w.due)) + SEP + esc(techName(w.tech)) + (d === 0 ? " (" + (LANG === "ar" ? "اليوم" : "today") + ")" : "") + "</small></div></li>";
          }).join("") + "</ul>" : '<p class="empty">—</p>') + "</div>" +
          '<div class="card"><h2>' + esc(D.byDept) + "</h2>" + bars(deptCounts, maxD, function (k) { return T.dept[k]; }) + "</div>" +
        "</div>" +
      "</div></div>";
  }
  function tile(k, v, cls, go) {
    return '<button type="button" class="tile ' + cls + '" data-go="' + go + '"><span class="k">' + esc(k) + '</span><span class="v" style="display:block">' + num(v) + "</span></button>";
  }
  function countBy(list, fn) { var o = {}; list.forEach(function (x) { var k = fn(x); if (k == null || k === "") return; o[k] = (o[k] || 0) + 1; }); return o; }
  function bars(counts, max, label, cls) {
    var keys = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
    if (!keys.length) return '<p class="empty">—</p>';
    return '<ul class="bars">' + keys.map(function (k) {
      return "<li><span>" + esc(label(k)) + '</span><span class="track" aria-hidden="true"><span class="fill ' + (cls ? cls(k) : "") + '" style="width:' + Math.round(counts[k] / max * 100) + '%;display:block"></span></span><b>' + num(counts[k]) + "</b></li>";
    }).join("") + "</ul>";
  }
  function kpis() {
    var failures = S.tickets.filter(function (t) { return t.kind === "breakdown" && daysFromToday(t.date) >= -90; });
    var repaired = failures.filter(function (t) { return +t.hours > 0; });
    var mttr = repaired.length ? repaired.reduce(function (s, t) { return s + (+t.hours); }, 0) / repaired.length : 0;
    var opHours = S.assets.length * 90 * 24;
    var mtbf = failures.length ? (opHours - mttr * failures.length) / failures.length : opHours;
    var avail = mtbf + mttr > 0 ? mtbf / (mtbf + mttr) * 100 : 100;
    var duePM = S.wos.filter(function (w) { return w.type === "pm" && daysFromToday(w.due) <= 0 && w.status !== "cancelled"; });
    var donePM = duePM.filter(function (w) { return w.status === "done"; });
    var pmc = duePM.length ? donePM.length / duePM.length * 100 : 100;
    return { mtbf: mtbf, mttr: mttr, avail: avail, pmc: pmc };
  }

  function addBtn(mod, label) { return can(mod, "a") ? '<button type="button" class="dbtn" data-act="new-' + mod + '">+ ' + esc(label) + "</button>" : ""; }
  function rowBtns(mod, id) {
    var b = "";
    if (can(mod, "e")) b += '<button type="button" class="ibtn" data-act="edit-' + mod + '" data-id="' + esc(id) + '">' + esc(T.edit) + "</button>";
    else b += '<button type="button" class="ibtn" data-act="show-' + mod + '" data-id="' + esc(id) + '">' + esc(T.view) + "</button>";
    if (can(mod, "d")) b += '<button type="button" class="ibtn danger" data-act="del-' + mod + '" data-id="' + esc(id) + '">' + esc(T.del) + "</button>";
    return '<div class="row-actions">' + b + "</div>";
  }
  function searchBox() { return '<label class="sr-only" for="q">' + esc(T.search) + '</label><input type="search" id="q" value="' + esc(state.q) + '" placeholder="' + esc(T.search + "…") + '">'; }
  function match(fields) { if (!state.q) return true; var q = state.q.toLowerCase(); return fields.some(function (f) { return String(f || "").toLowerCase().indexOf(q) >= 0; }); }

  function vAssets() {
    var A = T.assets;
    var rows = S.assets.filter(function (a) { return match([a.code, L(a.name), a.acc, L(a.loc), T.dept[a.dept]]); });
    var nowY = today().getFullYear();
    return head(A.title, A.sub, lockNote("assets") + searchBox() + addBtn("assets", T.add)) +
      '<div class="tbl-wrap" role="region" aria-labelledby="view-title" tabindex="0"><table class="data"><caption>' + esc(rows.length + " / " + S.assets.length) + "</caption><thead><tr>" +
      ["code", "name", "acc", "install", "dept", "loc", "nextPM", "lastPM", "tech", "cond"].map(function (k) { return '<th scope="col">' + esc(A[k]) + "</th>"; }).join("") + '<th scope="col">' + esc(T.actions) + "</th></tr></thead><tbody>" +
      (rows.length ? rows.map(function (a) {
        var d = daysFromToday(a.nextPM);
        var age = nowY - parse(a.install).getFullYear();
        var lifeP = a.life ? Math.round(age / a.life * 100) : 0;
        return '<tr><td class="ltr"><b>' + esc(a.code) + '</b></td><td class="wrap">' + esc(L(a.name)) + '<br><small style="color:var(--muted)">' + esc(fmt(A.years, { n: age }) + SEP + fmt(A.lifeUsed, { p: lifeP })) + '</small></td><td class="ltr">' + esc(a.acc) + "</td><td>" + esc(fd(a.install)) + "</td><td>" + esc(T.dept[a.dept] || a.dept) + "</td><td>" + esc(L(a.loc)) + "</td><td>" + esc(fd(a.nextPM)) + (d < 0 ? " " + pill("overdue") : "") + "</td><td>" + esc(fd(a.lastPM)) + "</td><td>" + esc(techName(a.tech)) + '</td><td><span class="pill c-' + a.cond + '">' + esc(T.cond[a.cond]) + "</span></td><td>" + rowBtns("assets", a.id) + "</td></tr>";
      }).join("") : '<tr><td colspan="11" class="empty">' + esc(T.noResults) + "</td></tr>") +
      "</tbody></table></div>";
  }

  function vWorkorders() {
    var W = T.wo;
    var rows = S.wos.filter(function (w) {
      var a = assetById(w.asset);
      return (!state.woType || w.type === state.woType) && (!state.woStatus || woEffective(w) === state.woStatus) && match([w.id, L(w.task), a && a.code, a && L(a.name), techName(w.tech)]);
    }).sort(function (a, b) { return a.due < b.due ? -1 : 1; });
    var tools = lockNote("workorders") +
      '<label class="sr-only" for="f-type">' + esc(W.type) + '</label><select id="f-type" data-filter="woType">' + opt("", W.allTypes, state.woType) + opt("pm", W.pm, state.woType) + opt("cm", W.cm, state.woType) + "</select>" +
      '<label class="sr-only" for="f-st">' + esc(W.status) + '</label><select id="f-st" data-filter="woStatus">' + opt("", W.allStatus, state.woStatus) + ["open", "inprogress", "overdue", "done", "postponed", "cancelled"].map(function (k) { return opt(k, T.status[k], state.woStatus); }).join("") + "</select>" +
      searchBox() + addBtn("workorders", T.add);
    return head(W.title, W.sub, tools) +
      '<div class="tbl-wrap" role="region" aria-labelledby="view-title" tabindex="0"><table class="data"><thead><tr>' +
      ["no", "type", "asset", "task", "due", "tech", "status"].map(function (k) { return '<th scope="col">' + esc(W[k]) + "</th>"; }).join("") + '<th scope="col">' + esc(T.actions) + "</th></tr></thead><tbody>" +
      (rows.length ? rows.map(function (w) {
        var a = assetById(w.asset); var eff = woEffective(w);
        var st = can("workorders", "e")
          ? '<label class="sr-only" for="st-' + esc(w.id) + '">' + esc(W.status + " " + w.id) + '</label><select class="status-sel" id="st-' + esc(w.id) + '" data-wo-status="' + esc(w.id) + '">' + statusOpts(w.status) + "</select>" + (eff === "overdue" ? " " + pill("overdue") : "")
          : pill(eff);
        return '<tr><td class="ltr">' + esc(w.id) + "</td><td>" + esc(w.type === "pm" ? W.pm : W.cm) + '</td><td class="ltr">' + esc(a ? a.code : "—") + '</td><td class="wrap">' + esc(L(w.task)) + "</td><td>" + esc(fd(w.due)) + "</td><td>" + esc(techName(w.tech)) + "</td><td>" + st + "</td><td>" + rowBtns("workorders", w.id) + "</td></tr>";
      }).join("") : '<tr><td colspan="8" class="empty">' + esc(T.noResults) + "</td></tr>") +
      "</tbody></table></div>";
  }

  function vCalendar() {
    var C = T.cal;
    var y = state.calY, m = state.calM;
    var first = new Date(y, m, 1);
    var monthName = new Intl.DateTimeFormat(LOCALE, { month: "long", year: "numeric" }).format(first);
    var startDow = 6; // weeks start on Saturday
    var offset = (first.getDay() - startDow + 7) % 7;
    var start = new Date(y, m, 1 - offset);
    var wdf = new Intl.DateTimeFormat(LOCALE, { weekday: "short" });
    var wdl = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
    var pm = S.wos.filter(function (w) { return w.type === "pm"; });
    var byDay = {};
    pm.forEach(function (w) { (byDay[w.due] = byDay[w.due] || []).push(w); });
    var tIso = iso(today());
    function ev(w) {
      var a = assetById(w.asset); var eff = woEffective(w);
      return '<button type="button" class="ev ' + eff + '" data-act="' + (can("workorders", "e") ? "edit" : "show") + '-workorders" data-id="' + esc(w.id) + '" title="' + esc(L(w.task)) + '">' + '<span class="ltr">' + esc(a ? a.code : "") + "</span> " + esc(L(w.task)) + '<span class="sr-only">, ' + esc(T.status[eff]) + "</span></button>";
    }
    var cells = "";
    for (var i = 0; i < 7; i++) { var dd = new Date(start); dd.setDate(start.getDate() + i); cells += '<div class="dow" role="columnheader"><abbr title="' + esc(wdl.format(dd)) + '" style="text-decoration:none">' + esc(wdf.format(dd)) + "</abbr></div>"; }
    var agenda = "";
    for (var j = 0; j < 42; j++) {
      var d = new Date(start); d.setDate(start.getDate() + j);
      if (j >= 35 && d.getMonth() !== m) break;
      var k = iso(d); var evs = byDay[k] || [];
      var out = d.getMonth() !== m;
      cells += '<div class="day' + (out ? " out" : "") + (k === tIso ? " today" : "") + '" role="gridcell"><span class="dn">' + d.getDate() + "</span>" + evs.map(ev).join("") + "</div>";
      if (!out && evs.length) agenda += "<li><h3>" + esc(dfmt.format(d)) + (k === tIso ? " (" + (LANG === "ar" ? "اليوم" : "today") + ")" : "") + "</h3>" + evs.map(ev).join("") + "</li>";
    }
    var nav = '<div class="cal-nav"><button type="button" class="dbtn sec" data-act="cal-prev" aria-label="' + esc(C.prev) + '">' + (LANG === "ar" ? "›" : "‹") + '</button><h2 aria-live="polite">' + esc(monthName) + '</h2><button type="button" class="dbtn sec" data-act="cal-next" aria-label="' + esc(C.next) + '">' + (LANG === "ar" ? "‹" : "›") + '</button><button type="button" class="dbtn sec" data-act="cal-today">' + esc(C.today) + "</button></div>";
    var legend = '<div class="legend" aria-label="' + esc(C.legend) + '">' + ["open", "inprogress", "done", "overdue", "postponed", "cancelled"].map(function (s) { return pill(s); }).join("") + "</div>";
    return head(C.title, C.sub, nav + addBtn("workorders", T.wo.newT)) +
      '<div class="cal" role="grid" aria-label="' + esc(monthName) + '">' + cells + "</div>" +
      '<ul class="agenda">' + (agenda || '<li class="empty">' + esc(C.none) + "</li>") + "</ul>" + legend;
  }

  function vTickets() {
    var K = T.tk;
    var rows = S.tickets.filter(function (t) {
      var a = assetById(t.asset);
      return (!state.tkPr || String(t.priority) === state.tkPr) && match([t.id, L(t.desc), L(t.requester), a && a.code, a && L(a.name), T.dept[t.dept]]);
    }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var tools = lockNote("tickets") + '<label class="sr-only" for="f-pr">' + esc(K.priority) + '</label><select id="f-pr" data-filter="tkPr">' + opt("", K.allPr, state.tkPr) + [100, 75, 50, 25].map(function (p) { return opt(String(p), p + "%", state.tkPr); }).join("") + "</select>" + searchBox() + addBtn("tickets", T.add);
    return head(K.title, K.sub, tools) +
      '<div class="tbl-wrap" role="region" aria-labelledby="view-title" tabindex="0"><table class="data"><thead><tr>' +
      ["no", "kind", "date", "dept", "asset", "safety", "priority", "desc", "response", "status"].map(function (k) { return '<th scope="col">' + esc(K[k]) + "</th>"; }).join("") + '<th scope="col">' + esc(T.actions) + "</th></tr></thead><tbody>" +
      (rows.length ? rows.map(function (t) {
        var a = assetById(t.asset);
        var resp = responseMin(t);
        return '<tr><td class="ltr">' + esc(t.id) + "</td><td>" + esc(t.kind === "project" ? K.project : K.breakdown) + "</td><td>" + esc(fd(t.date)) + ' <span class="ltr">' + esc(t.time) + "</span></td><td>" + esc(T.dept[t.dept] || t.dept) + '</td><td><span class="ltr">' + esc(a ? a.code : "—") + "</span></td><td" + (t.safety === "yes" ? ' class="safety-yes"' : "") + ">" + esc(t.safety === "yes" ? T.yes : T.no) + '</td><td class="pr pr-' + t.priority + '">' + t.priority + '%</td><td class="wrap">' + esc(L(t.desc)) + "</td><td>" + (resp == null ? "—" : num(resp) + (LANG === "ar" ? " دقيقة" : " min")) + "</td><td>" + pill(t.status) + "</td><td>" + rowBtns("tickets", t.id) + "</td></tr>";
      }).join("") : '<tr><td colspan="11" class="empty">' + esc(T.noResults) + "</td></tr>") +
      "</tbody></table></div>";
  }
  function responseMin(t) {
    if (!t.recvDate || !t.recvTime || !t.date || !t.time) return null;
    var a = parse(t.date), b = parse(t.recvDate);
    var tp = t.time.split(":"), rp = t.recvTime.split(":");
    a.setHours(+tp[0], +tp[1]); b.setHours(+rp[0], +rp[1]);
    var m = Math.round((b - a) / 60000);
    return m >= 0 ? m : null;
  }

  function vAnalysis() {
    var N = T.an;
    var ts = S.tickets;
    var resp = ts.map(responseMin).filter(function (x) { return x != null; });
    var avgResp = resp.length ? resp.reduce(function (s, x) { return s + x; }, 0) / resp.length : 0;
    var safetyN = ts.filter(function (t) { return t.safety === "yes"; }).length;
    var byDept = countBy(ts, function (t) { return t.dept; });
    var byStatus = countBy(ts, function (t) { return t.status; });
    var byPr = countBy(ts, function (t) { return t.priority; });
    var byTech = countBy(ts, function (t) { return t.recvBy || t.doneBy; });
    var byAsset = countBy(ts.filter(function (t) { return t.kind === "breakdown"; }), function (t) { return t.asset; });
    var rep = {}; Object.keys(byAsset).forEach(function (k) { if (byAsset[k] > 1) rep[k] = byAsset[k]; });
    var mx = function (o) { return Math.max.apply(null, [1].concat(Object.values(o))); };
    var total = ts.length || 1;
    return head(N.title, N.sub) +
      '<div class="stack"><div class="grid-3">' +
        '<div class="tile"><span class="k">' + esc(N.total) + '</span><span class="v" style="display:block">' + num(ts.length) + "</span></div>" +
        '<div class="tile warn"><span class="k">' + esc(N.avgResp) + '</span><span class="v" style="display:block">' + num(avgResp) + '</span><span class="s">' + (LANG === "ar" ? "دقيقة من البلاغ حتى الاستلام" : "minutes from report to receipt") + "</span></div>" +
        '<div class="tile bad"><span class="k">' + esc(N.safetyShare) + '</span><span class="v" style="display:block">' + num(safetyN / total * 100) + '%</span><span class="s">' + esc(fmt(N.times, { n: safetyN })) + "</span></div>" +
      "</div>" +
      '<div class="grid-2">' +
        '<div class="card"><h2>' + esc(N.byDept) + "</h2>" + bars(byDept, mx(byDept), function (k) { return T.dept[k]; }) + "</div>" +
        '<div class="card"><h2>' + esc(N.byPriority) + "</h2>" + bars(byPr, mx(byPr), function (k) { return k + "%"; }, function (k) { return "p" + k; }) + "</div>" +
        '<div class="card"><h2>' + esc(N.byStatus) + "</h2>" + bars(byStatus, mx(byStatus), function (k) { return T.status[k]; }) + "</div>" +
        '<div class="card"><h2>' + esc(N.byTech) + "</h2>" + bars(byTech, mx(byTech), techName) + "</div>" +
      "</div>" +
      '<div class="card"><h2>' + esc(N.repeat) + "</h2>" + bars(rep, mx(rep), function (k) { var a = assetById(k); return a ? a.code + " " + L(a.name) : k; }) + "</div>" +
      "</div>";
  }

  function vParts() {
    var P = T.parts;
    var rows = S.parts.filter(function (p) { return (!state.lowOnly || +p.stock < +p.min) && match([p.code, L(p.name), p.bin]); });
    var tools = lockNote("parts") + '<label class="switch"><input type="checkbox" data-filter="lowOnly"' + (state.lowOnly ? " checked" : "") + "> " + esc(P.lowOnly) + "</label>" + searchBox() + addBtn("parts", T.add);
    if (!can("parts", "v")) return head(P.title, P.sub) + '<p class="lock">' + esc(T.noPerm + " " + (LANG === "ar" ? "عرض هذه الوحدة." : "view this module.")) + "</p>";
    return head(P.title, P.sub, tools) +
      '<div class="tbl-wrap" role="region" aria-labelledby="view-title" tabindex="0"><table class="data"><thead><tr>' +
      ["code", "name", "stock", "min", "cost", "bin"].map(function (k) { return '<th scope="col">' + esc(P[k]) + "</th>"; }).join("") + '<th scope="col">' + esc(T.actions) + "</th></tr></thead><tbody>" +
      (rows.length ? rows.map(function (p) {
        var lo = +p.stock < +p.min;
        var issue = can("parts", "e") && +p.stock > 0 ? '<button type="button" class="ibtn" data-act="issue-part" data-id="' + esc(p.code) + '">' + esc(P.issue) + "</button>" : "";
        return '<tr><td class="ltr">' + esc(p.code) + '</td><td class="wrap">' + esc(L(p.name)) + "</td><td" + (lo ? ' class="low"' : "") + ">" + num(p.stock) + (lo ? ' <span class="pill s-overdue">' + esc(P.lowBadge) + "</span>" : "") + "</td><td>" + num(p.min) + "</td><td>" + num(p.cost) + '</td><td class="ltr">' + esc(p.bin) + '</td><td><div class="row-actions">' + issue + rowBtns("parts", p.code).replace('<div class="row-actions">', "").replace(/<\/div>$/, "") + "</div></td></tr>";
      }).join("") : '<tr><td colspan="7" class="empty">' + esc(T.noResults) + "</td></tr>") +
      "</tbody></table></div>";
  }

  function vTeam() {
    var M = T.team;
    return head(M.title, M.sub) +
      '<div class="tbl-wrap" role="region" aria-labelledby="view-title" tabindex="0"><table class="data"><thead><tr>' +
      ["name", "skill", "open", "done", "rate"].map(function (k) { return '<th scope="col">' + esc(M[k]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      TECHS.map(function (t) {
        var mine = S.wos.filter(function (w) { return w.tech === t.id; });
        var open = mine.filter(function (w) { return w.status === "open" || w.status === "inprogress"; }).length;
        var done = mine.filter(function (w) { return w.status === "done"; }).length + S.tickets.filter(function (k) { return k.status === "done" && (k.doneBy === t.id); }).length;
        var late = mine.filter(function (w) { return woEffective(w) === "overdue"; }).length;
        var rate = done + late ? Math.round(done / (done + late) * 100) : 100;
        return "<tr><td>" + esc(L(t.name)) + "</td><td>" + esc(T.skill[t.skill]) + "</td><td>" + num(open) + "</td><td>" + num(done) + "</td><td>" + num(rate) + "%</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function vPerms() {
    var R = T.perm; var u = me();
    var mods = ["assets", "workorders", "tickets", "parts"];
    var grantUser = USERS.filter(function (x) { return x.grantable; })[0];
    var matrix = '<div class="tbl-wrap" role="region" aria-labelledby="pm-cap" tabindex="0"><table class="data matrix"><caption id="pm-cap">' + esc(fmt(R.matrixFor, { r: T.role[u.role] }) + " (" + L(u.name) + ")") + '</caption><thead><tr><th scope="col">' + esc(R.module) + "</th>" +
      ["v", "a", "e", "d"].map(function (a) { return '<th scope="col">' + esc(R[a]) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      mods.map(function (m) {
        return '<tr><th scope="row">' + esc(T.mod[m]) + "</th>" + ["v", "a", "e", "d"].map(function (a) {
          var ok = can(m, a);
          var viaGrant = ok && m === "tickets" && a === "e" && (ROLE_PERMS[u.role][m] || "").indexOf("e") < 0;
          return '<td style="text-align:center"><span class="' + (ok ? "y" : "n") + '" role="img" aria-label="' + esc(ok ? (LANG === "ar" ? "مسموح" : "Allowed") : (LANG === "ar" ? "غير مسموح" : "Not allowed")) + '"></span>' + (viaGrant ? '<br><small class="grant-note">' + esc(R.grants) + "</small>" : "") + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
    var list = '<ul class="perm-users">' + USERS.map(function (x) {
      return '<li class="' + (x.id === u.id ? "me" : "") + '"><span><b>' + esc(L(x.name)) + "</b><br><small>" + esc(T.role[x.role]) + "</small>" + (x.grantable && S.grant ? '<br><small class="grant-note">' + esc(R.grantNote) + "</small>" : "") + '</span><button type="button" class="ibtn" data-act="as-user" data-id="' + x.id + '"' + (x.id === u.id ? " disabled" : "") + ">" + esc(R.signed) + "</button></li>";
    }).join("") + "</ul>";
    return head(R.title, R.sub) +
      '<div class="grid-2"><div class="stack">' + matrix + '<p class="note">' + esc(R.tryIt) + "</p></div>" +
      '<div class="stack"><div class="card"><h2>' + esc(R.users) + "</h2>" + list + "</div>" +
      '<div class="card"><h2>' + esc(R.grants) + '</h2><label class="switch"><input type="checkbox" data-act="toggle-grant"' + (S.grant ? " checked" : "") + (me().role === "admin" ? "" : " disabled") + "> " + esc(fmt(R.grantTxt, { u: L(grantUser.name) })) + "</label>" + (me().role === "admin" ? "" : '<p class="lock" style="margin-top:10px">' + esc(T.noPerm + " " + (LANG === "ar" ? "تعديل الصلاحيات." : "change permissions.")) + "</p>") + "</div></div></div>";
  }

  var RENDER = { dashboard: vDashboard, assets: vAssets, workorders: vWorkorders, calendar: vCalendar, tickets: vTickets, analysis: vAnalysis, parts: vParts, team: vTeam, perms: vPerms };

  function render(focusTitle) {
    renderSide();
    var view = document.getElementById("view");
    var active = document.activeElement && document.activeElement.id;
    view.innerHTML = RENDER[state.view]();
    document.title = T.nav[state.view] + " | Lean CMMS";
    if (focusTitle) { var h = document.getElementById("view-title"); if (h) h.focus(); }
    else if (active) { var el = document.getElementById(active); if (el) { el.focus(); if (el.type === "search") { var v = el.value; el.value = ""; el.value = v; } } }
  }
  function go(v) { if (RENDER[v]) { state.view = v; state.q = ""; try { history.replaceState(null, "", "#" + v); } catch (e) {} render(true); } }

  /* --------------------------------------------------------------- dialogs */
  var dlg = document.getElementById("dlg");
  var lastFocus = null;
  function openDialog(title, body, onSave, saveLabel, danger) {
    lastFocus = document.activeElement;
    dlg.innerHTML = '<form method="dialog" novalidate><div class="dlg-head"><h2 id="dlg-title">' + esc(title) + '</h2><button type="button" class="x" data-close aria-label="' + esc(T.close) + '">×</button></div><div class="dlg-body">' + body + '<p id="dlg-err" class="field err" role="alert" style="margin:0"></p></div><div class="dlg-foot">' + (onSave ? '<button type="submit" class="dbtn' + (danger ? " danger" : "") + '">' + esc(saveLabel || T.save) + '</button><button type="button" class="dbtn sec" data-close>' + esc(T.cancel) + "</button>" : '<button type="button" class="dbtn sec" data-close>' + esc(T.close) + "</button>") + "</div></form>";
    dlg.setAttribute("aria-labelledby", "dlg-title");
    var form = dlg.querySelector("form");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!onSave) return closeDialog();
      if (onSave(form) !== false) closeDialog();
    });
    dlg.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", closeDialog); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    var first = form.querySelector(".dlg-body input:not([type=hidden]), .dlg-body select, .dlg-body textarea");
    (first || form.querySelector("[type=submit]") || form.querySelector("[data-close]")).focus();
  }
  function closeDialog() { if (dlg.open) { if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open"); } if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus(); else { var h = document.getElementById("view-title"); if (h) h.focus(); } }
  dlg.addEventListener("close", function () { if (lastFocus && document.body.contains(lastFocus)) lastFocus.focus(); });

  function field(f, val, ro) {
    var id = "f-" + f.k; var full = f.full ? " full" : "";
    var req = f.req ? ' <span class="req" aria-hidden="true">*</span>' : "";
    var a = (f.req ? " required aria-required=\"true\"" : "") + (ro ? " disabled" : "") + ' aria-describedby="' + id + '-e"';
    var ctl;
    if (f.t === "select") ctl = '<select id="' + id + '" name="' + f.k + '"' + a + ">" + f.o(val) + "</select>";
    else if (f.t === "textarea") ctl = '<textarea id="' + id + '" name="' + f.k + '"' + a + ">" + esc(val) + "</textarea>";
    else if (f.t === "radio") {
      return '<div class="field' + full + '"><fieldset class="radios" id="' + id + '"' + (ro ? " disabled" : "") + '><legend style="font-weight:600;font-size:.9rem;padding:0;margin-bottom:4px;width:100%">' + esc(f.l) + req + "</legend>" +
        f.o.map(function (o) { return '<label><input type="radio" name="' + f.k + '" value="' + esc(o[0]) + '"' + (String(val) === String(o[0]) ? " checked" : "") + (f.req ? " required" : "") + "> " + esc(o[1]) + "</label>"; }).join("") +
        '</fieldset><span class="err" id="' + id + '-e"></span></div>';
    }
    else ctl = '<input id="' + id + '" name="' + f.k + '" type="' + (f.t || "text") + '" value="' + esc(val) + '"' + (f.t === "number" ? ' min="0" step="' + (f.step || 1) + '" inputmode="decimal"' : "") + a + ">";
    return '<div class="field' + full + '"><label for="' + id + '">' + esc(f.l) + req + "</label>" + ctl + '<span class="err" id="' + id + '-e"></span></div>';
  }
  function fields(list, rec, ro) { return '<div class="fgrid">' + list.map(function (f) { return field(f, f.v ? f.v(rec) : (rec[f.k] == null ? "" : L(rec[f.k])), ro); }).join("") + "</div>"; }
  function readForm(form, list) {
    var out = {}, bad = [];
    list.forEach(function (f) {
      var v;
      if (f.t === "radio") { var c = form.querySelector('input[name="' + f.k + '"]:checked'); v = c ? c.value : ""; }
      else { var el = form.elements[f.k]; v = el ? el.value.trim() : ""; }
      out[f.k] = v;
      var errEl = form.querySelector("#f-" + f.k + "-e");
      var ctl = form.querySelector("#f-" + f.k);
      if (f.req && !v) { bad.push(f.k); if (errEl) errEl.textContent = T.required; if (ctl) ctl.setAttribute("aria-invalid", "true"); }
      else { if (errEl) errEl.textContent = ""; if (ctl) ctl.removeAttribute("aria-invalid"); }
    });
    if (bad.length) {
      form.querySelector("#dlg-err").textContent = T.fixErrors;
      var first = form.querySelector("#f-" + bad[0]); if (first) { var inp = first.tagName === "FIELDSET" ? first.querySelector("input") : first; inp.focus(); }
      return null;
    }
    return out;
  }
  function keepL(old, v) { // keep the bilingual value when the text was not changed
    if (old && typeof old === "object" && (old.en === v || old.ar === v)) return old;
    return v;
  }

  var F = {
    assets: function () {
      var A = T.assets;
      return [
        { k: "name", l: A.name, req: 1, full: 1 }, { k: "code", l: A.code, req: 1 }, { k: "acc", l: A.acc },
        { k: "install", l: A.install, t: "date" }, { k: "dept", l: A.dept, t: "select", o: deptOpts, req: 1 },
        { k: "loc", l: A.loc, req: 1 }, { k: "nextPM", l: A.nextPM, t: "date" }, { k: "lastPM", l: A.lastPM, t: "date" },
        { k: "tech", l: A.tech, t: "select", o: techOpts }, { k: "cond", l: A.cond, t: "select", o: function (s) { return ["good", "fair", "poor"].map(function (c) { return opt(c, T.cond[c], s); }).join(""); } },
        { k: "life", l: A.life, t: "number" }
      ];
    },
    workorders: function () {
      var W = T.wo;
      return [
        { k: "type", l: W.type, t: "radio", o: [["pm", W.pm], ["cm", W.cm]], req: 1 },
        { k: "asset", l: W.asset, t: "select", o: assetOpts, req: 1 },
        { k: "task", l: W.task, t: "textarea", req: 1, full: 1 },
        { k: "due", l: W.due, t: "date", req: 1 }, { k: "tech", l: W.tech, t: "select", o: techOpts },
        { k: "status", l: W.status, t: "select", o: statusOpts }
      ];
    },
    parts: function () {
      var P = T.parts;
      return [{ k: "code", l: P.code, req: 1 }, { k: "name", l: P.name, req: 1 }, { k: "stock", l: P.stock, t: "number", req: 1 }, { k: "min", l: P.min, t: "number", req: 1 }, { k: "cost", l: P.cost, t: "number", step: "0.01" }, { k: "bin", l: P.bin }];
    }
  };
  function tkGroups() {
    var K = T.tk;
    return [
      [K.sReport, [
        { k: "kind", l: K.kind, t: "radio", o: [["breakdown", K.breakdown], ["project", K.project]], req: 1, full: 1 },
        { k: "date", l: K.date, t: "date", req: 1 }, { k: "time", l: K.time, t: "time", req: 1 },
        { k: "dept", l: K.dept, t: "select", o: deptOpts, req: 1 }, { k: "requester", l: K.requester, req: 1 },
        { k: "asset", l: K.asset, t: "select", o: assetOpts, req: 1 }, { k: "code", l: K.code, v: function (r) { var a = assetById(r.asset); return a ? a.code : ""; } },
        { k: "safety", l: K.safety, t: "radio", o: [["yes", T.yes], ["no", T.no]], req: 1 },
        { k: "priority", l: K.priority, t: "radio", o: [["25", "25%"], ["50", "50%"], ["75", "75%"], ["100", "100%"]], req: 1 },
        { k: "desc", l: K.desc, t: "textarea", req: 1, full: 1 }
      ]],
      [K.sReceipt, [
        { k: "recvDate", l: K.recvDate, t: "date" }, { k: "recvTime", l: K.recvTime, t: "time" },
        { k: "recvBy", l: K.recvBy, t: "select", o: techOpts }, { k: "running", l: K.running, t: "radio", o: [["yes", K.runs], ["no", K.stopped]] }
      ]],
      [K.sRepair, [
        { k: "work", l: K.work, t: "textarea", full: 1 }, { k: "doneBy", l: K.doneBy, t: "select", o: techOpts }, { k: "hours", l: K.hours, t: "number", step: "0.5" },
        { k: "parts", l: K.parts }, { k: "partsCost", l: K.partsCost, t: "number" },
        { k: "start", l: K.start, t: "date" }, { k: "end", l: K.end, t: "date" }, { k: "handed", l: K.handed },
        { k: "status", l: K.status, t: "select", o: statusOpts }
      ]]
    ];
  }

  function editRecord(mod, id, readOnly) {
    var titles = { assets: T.assets, workorders: T.wo, parts: T.parts, tickets: T.tk };
    var list, rec, body, isNew = !id;
    if (mod === "assets") { rec = isNew ? { dept: "mech", cond: "good", install: addDays(0), nextPM: addDays(30) } : assetById(id); }
    if (mod === "workorders") { rec = isNew ? { type: "pm", status: "open", due: addDays(7) } : S.wos.filter(function (w) { return w.id === id; })[0]; }
    if (mod === "parts") { rec = isNew ? { stock: 0, min: 1 } : S.parts.filter(function (p) { return p.code === id; })[0]; }
    if (mod === "tickets") {
      var now = new Date();
      rec = isNew ? { kind: "breakdown", date: addDays(0), time: String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0"), dept: "ops", safety: "no", priority: 50, status: "open" } : S.tickets.filter(function (t) { return t.id === id; })[0];
    }
    if (!rec) return;
    var title = isNew ? titles[mod].newT : (readOnly ? (rec.id || rec.code) : titles[mod].editT + " " + (rec.id || rec.code));
    if (mod === "tickets") {
      var groups = tkGroups(); list = [];
      body = groups.map(function (g) { list = list.concat(g[1]); return "<fieldset><legend>" + esc(g[0]) + "</legend>" + fields(g[1], rec, readOnly) + "</fieldset>"; }).join("");
    } else { list = F[mod](); body = fields(list, rec, readOnly); }
    openDialog(title, body, readOnly ? null : function (form) {
      var v = readForm(form, list); if (!v) return false;
      if (mod === "assets") {
        var a = isNew ? { id: "a" + Date.now() } : rec;
        a.name = keepL(a.name, v.name); a.loc = keepL(a.loc, v.loc);
        ["code", "acc", "install", "dept", "nextPM", "lastPM", "tech", "cond"].forEach(function (k) { a[k] = v[k]; });
        a.life = +v.life || 0;
        if (isNew) S.assets.unshift(a);
      } else if (mod === "workorders") {
        var w = isNew ? { id: nextId("WO-2026-", S.wos) } : rec;
        w.task = keepL(w.task, v.task); ["type", "asset", "due", "tech", "status"].forEach(function (k) { w[k] = v[k]; });
        if (isNew) S.wos.unshift(w);
      } else if (mod === "parts") {
        var p = isNew ? {} : rec;
        p.code = v.code; p.name = keepL(p.name, v.name); p.stock = +v.stock; p.min = +v.min; p.cost = +v.cost || 0; p.bin = v.bin;
        if (isNew) S.parts.unshift(p);
      } else {
        var t = isNew ? { id: nextId("BR-2026-", S.tickets) } : rec;
        list.forEach(function (f) { if (f.k === "code") return; t[f.k] = (["requester", "desc", "work", "parts"].indexOf(f.k) >= 0) ? keepL(t[f.k], v[f.k]) : v[f.k]; });
        t.priority = +t.priority; t.hours = +t.hours || 0; t.partsCost = +t.partsCost || 0;
        if (isNew) S.tickets.unshift(t);
      }
      persist(); render(); toast(isNew ? T.added : T.saved);
    });
    if (mod === "tickets" && !readOnly) {
      var sel = dlg.querySelector("#f-asset"), code = dlg.querySelector("#f-code");
      if (code) code.readOnly = true;
      if (sel && code) sel.addEventListener("change", function () { var a = assetById(sel.value); code.value = a ? a.code : ""; });
    }
  }

  function delRecord(mod, id) {
    openDialog(T.confirmDel, "<p>" + esc(T.confirmDelBody) + "</p>", function () {
      if (mod === "assets") S.assets = S.assets.filter(function (a) { return a.id !== id; });
      if (mod === "workorders") S.wos = S.wos.filter(function (w) { return w.id !== id; });
      if (mod === "parts") S.parts = S.parts.filter(function (p) { return p.code !== id; });
      if (mod === "tickets") S.tickets = S.tickets.filter(function (t) { return t.id !== id; });
      persist(); render(true); toast(T.deleted);
    }, T.del, true);
  }

  function issuePart(code) {
    var P = T.parts; var p = S.parts.filter(function (x) { return x.code === code; })[0]; if (!p) return;
    var openWOs = S.wos.filter(function (w) { return w.status === "open" || w.status === "inprogress"; });
    var list = [
      { k: "wo", l: P.issueTo, t: "select", req: 1, o: function (s) { return opt("", "—", s) + openWOs.map(function (w) { var a = assetById(w.asset); return opt(w.id, w.id + " | " + (a ? a.code : ""), s); }).join(""); } },
      { k: "qty", l: P.qty, t: "number", req: 1 }
    ];
    openDialog(P.issueT + ": " + L(p.name), '<p style="margin-top:0">' + esc(P.stock + ": " + p.stock) + "</p>" + fields(list, { qty: 1 }), function (form) {
      var v = readForm(form, list); if (!v) return false;
      var q = +v.qty;
      if (!(q > 0) || q > +p.stock) { form.querySelector("#f-qty-e").textContent = P.notEnough; form.querySelector("#f-qty").setAttribute("aria-invalid", "true"); form.querySelector("#f-qty").focus(); return false; }
      p.stock = +p.stock - q; persist(); render(); toast(fmt(P.issued, { q: q, wo: v.wo }));
    }, P.issue);
  }

  /* ---------------------------------------------------------------- events */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-view],[data-go],[data-act]");
    if (!t) return;
    if (t.hasAttribute("data-view")) return go(t.getAttribute("data-view"));
    if (t.hasAttribute("data-go")) { e.preventDefault(); return go(t.getAttribute("data-go")); }
    var act = t.getAttribute("data-act"), id = t.getAttribute("data-id");
    var m = /^(new|edit|show|del)-(\w+)$/.exec(act || "");
    if (m) {
      if (m[1] === "new") return editRecord(m[2], null);
      if (m[1] === "edit") return editRecord(m[2], id);
      if (m[1] === "show") return editRecord(m[2], id, true);
      if (m[1] === "del") return delRecord(m[2], id);
    }
    if (act === "issue-part") return issuePart(id);
    if (act === "cal-prev" || act === "cal-next") {
      state.calM += act === "cal-next" ? 1 : -1;
      if (state.calM < 0) { state.calM = 11; state.calY--; } if (state.calM > 11) { state.calM = 0; state.calY++; }
      return render();
    }
    if (act === "cal-today") { state.calY = today().getFullYear(); state.calM = today().getMonth(); return render(); }
    if (act === "as-user") { setUser(id); return; }
    if (act === "reset") {
      openDialog(LANG === "ar" ? "إعادة ضبط العرض التجريبي" : "Reset the demo", "<p>" + esc(LANG === "ar" ? "ستُستعاد جميع البيانات النموذجية، وتُحذف التغييرات التي أجريتها." : "All sample data will be restored and your changes will be removed.") + "</p>", function () {
        S = seed(); persist(); syncUserSelect(); render(true); toast(LANG === "ar" ? "تمت إعادة ضبط العرض." : "The demo has been reset.");
      }, LANG === "ar" ? "إعادة الضبط" : "Reset", true);
    }
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.id === "as-user") return setUser(t.value);
    if (t.hasAttribute("data-wo-status")) {
      var w = S.wos.filter(function (x) { return x.id === t.getAttribute("data-wo-status"); })[0];
      if (w && can("workorders", "e")) { w.status = t.value; persist(); render(); toast(T.wo.statusChanged); }
      return;
    }
    if (t.getAttribute("data-act") === "toggle-grant") { if (me().role === "admin") { S.grant = t.checked; persist(); render(); toast(T.saved); } return; }
    var f = t.getAttribute("data-filter");
    if (f) { state[f] = t.type === "checkbox" ? t.checked : t.value; render(); }
  });
  document.addEventListener("input", function (e) { if (e.target.id === "q") { state.q = e.target.value; render(); } });

  function setUser(id) {
    S.user = id; persist(); syncUserSelect(); render();
    var u = me(); toast((LANG === "ar" ? "المستخدم الحالي: " : "Signed in as ") + L(u.name) + " (" + T.role[u.role] + ")");
  }
  function syncUserSelect() {
    var sel = document.getElementById("as-user");
    sel.innerHTML = USERS.map(function (u) { return opt(u.id, L(u.name) + " | " + T.role[u.role], S.user); }).join("");
  }

  /* ------------------------------------------------------------------ boot */
  syncUserSelect();
  var h = (location.hash || "").slice(1);
  if (RENDER[h]) state.view = h;
  render();
})();
