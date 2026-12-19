// Open and close the menu on small screens
const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// Dark mode (زر الهيدر وزر القائمة العائمة بيعملوا نفس الشي)
function toggleTheme() {
  document.documentElement.classList.toggle("dark");

  // try عشان بعض المتصفحات بتمنع localStorage
  try {
    localStorage.setItem("theme", document.documentElement.classList.contains("dark") ? "dark" : "light");
  } catch (e) {}
}

document.getElementById("theme-button").addEventListener("click", toggleTheme);

// ===================== القائمة العائمة (أكورديون الأيقونات) =====================
const fab = document.getElementById("fab");
const fabToggle = document.getElementById("fab-toggle");

function setFabOpen(open) {
  fab.dataset.open = open;
  fabToggle.setAttribute("aria-expanded", open);
  fabToggle.setAttribute("aria-label", open ? "سكّر القائمة السريعة" : "فتح القائمة السريعة");
}

fabToggle.addEventListener("click", function () {
  setFabOpen(fab.dataset.open !== "true");
});

// ارجع لفوق
document.getElementById("top-button").addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
  setFabOpen(false);
});

// الوضع الليلي من القائمة (القائمة بتضل مفتوحة عشان تشوف التغيير)
document.getElementById("fab-theme").addEventListener("click", toggleTheme);

// بتتسكّر إذا كبست برّاها أو كبست Esc
document.addEventListener("click", function (event) {
  if (!fab.contains(event.target)) {
    setFabOpen(false);
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setFabOpen(false);
  }
});

// ===================== خطة الوجبات حسب النظام =====================
// كل نظام إله: اسم، وصف، أسماء الوجبات، و7 أيام (كل يوم فيه 3 وجبات)
const plans = {
  mediterranean: {
    name: "البحر المتوسط",
    desc: "خضرا وبقوليات وزيت زيتون وسمك، واللي بضل من العشا بصير غدا تاني يوم.",
    meals: ["الفطور", "الغدا", "العشا"],
    days: [
      ["شوفان بالتفاح والقرفة", "حمص وجزر وخبز عربي", "شوربة فاصوليا بالبندورة"],
      ["لبن بالتوت", "باقي الشوربة", "عدس أحمر بالرز والسبانخ"],
      ["توست بزبدة الفول السوداني", "باقي العدس مع بيضة", "معكرونة بالسردين والليمون"],
      ["شوفان بالموز", "سلطة حمص بجبنة فيتا", "صينية جاج بالخضرا في الفرن"],
      ["لبن بالعسل والجوز", "باقي الجاج بساندويشة", "خبز وجبنة وزيتون وسلطة"],
      ["شكشوكة", "شوربة خضرا", "سمك بالفرن مع برغل وكوسا"],
      ["شوفان بالحليب والتمر", "سلطة برغل (تبولة)", "عجة بالخضرا وسلطة خضرا"]
    ]
  },
  dash: {
    name: "داش (DASH)",
    desc: "ملح قليل، وفواكه وخضرا كتير، وألبان قليلة الدسم. مفيد لضغط الدم.",
    meals: ["الفطور", "الغدا", "العشا"],
    days: [
      ["شوفان بحليب قليل الدسم وموز", "سلطة تونة بالخضرا", "جاج مشوي مع رز بني وبروكلي"],
      ["لبن قليل الدسم بالفواكه", "باقي الجاج بخبز أسمر", "سمك بالفرن مع بطاطا مسلوقة"],
      ["توست أسمر مع لبنة وخيار", "شوربة عدس بملح قليل", "مجدرة مع سلطة خضرا"],
      ["شوفان بالتفاح والقرفة", "سلطة فاصوليا بيضا", "صدر جاج مع خضرا سوتيه"],
      ["بيض مسلوق وخبز أسمر", "سلطة خضرا مع حمص", "معكرونة سمرا بصلصة البندورة"],
      ["لبن بالتوت والشوفان", "شوربة خضرا", "سلمون مع كينوا وخضرا"],
      ["فول بزيت الزيتون والليمون", "فتوش بدون خبز مقلي", "كفتة مشوية مع سلطة"]
    ]
  },
  flexitarian: {
    name: "النظام المرن",
    desc: "أغلب الأيام نباتي، ولحمة أو جاج أو سمك مرتين بالأسبوع بس.",
    meals: ["الفطور", "الغدا", "العشا"],
    days: [
      ["شوفان بالموز", "فلافل بالفرن مع سلطة", "مقلوبة خضرا"],
      ["لبنة وزعتر وخيار", "باقي المقلوبة", "شوربة عدس مع خبز"],
      ["شكشوكة", "سلطة حمص", "جاج بالفرن مع بطاطا"],
      ["لبن بالعسل", "باقي الجاج بساندويشة", "معكرونة بالخضرا"],
      ["فول مدمس", "تبولة", "مجدرة مع لبن"],
      ["توست بالأفوكادو", "شوربة خضرا", "سمك بالفرن مع رز"],
      ["فطاير سبانخ", "فتوش", "كوسا محشي رز وخضرا"]
    ]
  },
  vegan: {
    name: "النباتي",
    desc: "أكل من النباتات بس: بدون لحمة أو بيض أو ألبان. البروتين من البقوليات والتوفو.",
    meals: ["الفطور", "الغدا", "العشا"],
    days: [
      ["شوفان بحليب اللوز والموز", "حمص وخضرا وخبز", "عدس أحمر بالرز"],
      ["توست بزبدة الفول السوداني", "باقي العدس", "فلافل بالفرن مع طحينة وسلطة"],
      ["سموذي سبانخ وموز", "سلطة فاصوليا", "معكرونة بصلصة البندورة والخضرا"],
      ["فول بزيت الزيتون", "ساندويشة فلافل", "مجدرة مع سلطة"],
      ["شوفان بالتمر والجوز", "تبولة مع حمص", "كاري حمص بالرز"],
      ["توست بالأفوكادو", "شوربة خضرا", "توفو مع خضرا سوتيه"],
      ["زعتر وزيت مع خبز وخيار", "باقي التوفو", "مقلوبة خضرا"]
    ]
  },
  fasting: {
    name: "الصيام المتقطع (16:8)",
    desc: "بتوكل بس من 12 الضهر لـ 8 المسا، وباقي الوقت مي أو شاي أو قهوة بدون سكر.",
    meals: ["أول وجبة (12 الضهر)", "سناك (4 العصر)", "آخر وجبة (8 المسا)"],
    days: [
      ["بيض وخبز أسمر وسلطة", "لبن ومكسرات", "جاج مشوي مع رز وسلطة"],
      ["شوفان بالموز والجوز", "تفاحة وزبدة فول سوداني", "عدس بالرز والسبانخ"],
      ["شكشوكة مع خبز", "لبن بالتوت", "سمك بالفرن مع خضرا"],
      ["فول بزيت الزيتون", "حفنة لوز وتمرتين", "معكرونة بالجاج والخضرا"],
      ["توست بالأفوكادو والبيض", "خيار وجزر مع حمص", "مجدرة مع لبن"],
      ["لبنة وزعتر وخضرا", "موزة ولبن", "كفتة بالفرن مع بطاطا"],
      ["حمص وفول وبيض", "فواكه", "شوربة خضرا وساندويشة جاج"]
    ]
  },
  keto: {
    name: "الكيتو",
    desc: "نشويات قليلة كتير ودهون أكتر: بدون خبز ورز ومعكرونة وسكر. استشير الدكتور قبل ما تبلّش.",
    meals: ["الفطور", "الغدا", "العشا"],
    days: [
      ["بيض بالجبنة والسبانخ", "سلطة تونة بزيت الزيتون", "جاج بالفرن مع بروكلي"],
      ["لبن كامل الدسم بالجوز", "باقي الجاج مع خس", "سلمون مع كوسا"],
      ["عجة بالفطر", "سلطة أفوكادو وبيض", "لحمة مشوية مع سلطة خضرا"],
      ["جبنة وزيتون وخيار", "شوربة قرنبيط", "جاج بالكاري وحليب جوز الهند"],
      ["بيض بالزبدة", "سلطة جرجير وحلوم", "كفتة مع باذنجان مشوي"],
      ["أفوكادو وبيض مسلوق", "باقي الكفتة مع خضرا", "سمك بالزبدة والليمون مع سبانخ"],
      ["شكشوكة بدون خبز", "سلطة سيزر بدون خبز محمص", "لحمة بالفرن مع فاصوليا خضرا"]
    ]
  }
};

// ===================== تقسيم الصحن وقائمة الأغراض حسب النظام =====================
// plate: 4 نصايح (عنوان + شرح). shopping: 4 مجموعات (عنوان + أغراض)
const extras = {
  mediterranean: {
    plate: [
      ["نص الصحن:", "خضرا أو سلطة."],
      ["ربع الصحن:", "نشويات زي الرز أو المعكرونة أو الخبز."],
      ["ربع الصحن:", "بروتين زي السمك أو الجاج أو البيض أو البقوليات."],
      ["اشرب مي", "مع الأكل بدل المشروبات المسكّرة."]
    ],
    shopping: [
      ["خضرا وفواكه", ["سبانخ", "بندورة", "جزر", "فلفل", "تفاح", "موز"]],
      ["المونة", ["شوفان", "عدس أحمر", "حمص", "رز", "معكرونة", "زيت زيتون"]],
      ["التلاجة", ["لبن", "بيض", "جبنة فيتا", "جاج"]],
      ["إشيا تانية", ["سردين (علبة)", "سمك فيليه", "جوز", "خبز"]]
    ]
  },
  dash: {
    plate: [
      ["نص الصحن:", "خضرا وفواكه، وكل ما زادت أحسن."],
      ["ربع الصحن:", "حبوب كاملة زي الرز البني أو الخبز الأسمر أو الشوفان."],
      ["ربع الصحن:", "بروتين قليل الدهن زي الجاج أو السمك أو البقوليات."],
      ["خفف الملح:", "استعمل ليمون وبهارات بداله، واشرب مي."]
    ],
    shopping: [
      ["خضرا وفواكه", ["بروكلي", "خيار", "سبانخ", "موز", "تفاح", "توت"]],
      ["المونة", ["شوفان", "رز بني", "خبز أسمر", "عدس", "فاصوليا بيضا", "كينوا"]],
      ["التلاجة", ["حليب قليل الدسم", "لبن قليل الدسم", "لبنة", "صدر جاج"]],
      ["إشيا تانية", ["تونة (علبة بالمي)", "سلمون", "لوز", "بهارات بدون ملح"]]
    ]
  },
  flexitarian: {
    plate: [
      ["نص الصحن:", "خضرا أو سلطة."],
      ["ربع الصحن:", "نشويات زي الرز أو البرغل أو الخبز."],
      ["ربع الصحن:", "بروتين نباتي أغلب الأيام (عدس، حمص، فول)، ولحمة أو جاج أو سمك مرتين بالأسبوع."],
      ["اشرب مي", "مع الأكل بدل المشروبات المسكّرة."]
    ],
    shopping: [
      ["خضرا وفواكه", ["كوسا", "باذنجان", "بندورة", "خيار", "بقدونس", "أفوكادو"]],
      ["المونة", ["عدس", "حمص", "فول", "برغل", "رز", "طحينة"]],
      ["التلاجة", ["لبن", "لبنة", "بيض", "جاج (مرة بالأسبوع)"]],
      ["إشيا تانية", ["سمك فيليه", "خبز عربي", "زعتر", "زيت زيتون"]]
    ]
  },
  vegan: {
    plate: [
      ["نص الصحن:", "خضرا وفواكه."],
      ["ربع الصحن:", "حبوب زي الرز أو الشوفان أو الخبز."],
      ["ربع الصحن:", "بروتين نباتي زي العدس أو الحمص أو التوفو."],
      ["فيتامين B12:", "ما بتلاقيه بالنباتات، فاسأل الدكتور عن مكمّل."]
    ],
    shopping: [
      ["خضرا وفواكه", ["سبانخ", "بندورة", "أفوكادو", "موز", "تمر", "ليمون"]],
      ["المونة", ["عدس أحمر", "حمص", "فول", "رز", "شوفان", "معكرونة"]],
      ["التلاجة", ["حليب لوز أو صويا", "توفو", "طحينة", "خبز"]],
      ["إشيا تانية", ["زبدة فول سوداني", "جوز", "بذور كتان", "زيت زيتون"]]
    ]
  },
  fasting: {
    plate: [
      ["بساعات الأكل:", "نص الصحن خضرا أو سلطة."],
      ["ربع الصحن:", "نشويات كاملة عشان تضل شبعان لآخر الوقت."],
      ["ربع الصحن:", "بروتين بكل وجبة زي البيض أو الجاج أو العدس."],
      ["بساعات الصيام:", "مي أو شاي أو قهوة بدون سكر بس."]
    ],
    shopping: [
      ["خضرا وفواكه", ["خيار", "جزر", "سبانخ", "تفاح", "موز", "توت"]],
      ["المونة", ["شوفان", "رز", "عدس", "فول", "معكرونة", "خبز أسمر"]],
      ["التلاجة", ["بيض", "لبن", "لبنة", "جاج"]],
      ["إشيا تانية", ["لوز", "جوز", "تمر", "شاي وقهوة"]]
    ]
  },
  keto: {
    plate: [
      ["أكتر من نص الصحن:", "خضرا ورقية وخضرا قليلة النشويات."],
      ["ربع الصحن:", "بروتين زي اللحمة أو الجاج أو السمك أو البيض."],
      ["الباقي:", "دهون صحية زي الأفوكادو وزيت الزيتون والجبنة."],
      ["بدون نشويات:", "لا خبز ولا رز ولا معكرونة ولا سكر، واشرب مي كتير."]
    ],
    shopping: [
      ["خضرا", ["سبانخ", "بروكلي", "قرنبيط", "كوسا", "خس", "أفوكادو"]],
      ["المونة", ["زيت زيتون", "حليب جوز الهند", "لوز", "جوز", "بذور شيا", "بهارات"]],
      ["التلاجة", ["بيض", "جبنة حلوم", "زبدة", "لبن كامل الدسم"]],
      ["لحوم وسمك", ["جاج", "لحمة", "سلمون", "تونة (علبة)"]]
    ]
  }
};

// ألوان دواير الأرقام بتضل نفسها لكل الأنظمة
const plateColors = [
  "bg-green-600 text-white",
  "bg-amber-400",
  "bg-orange-500 text-white",
  "bg-blue-500 text-white"
];

function showExtras(dietKey) {
  const plateList = document.getElementById("plate-list");
  const shoppingList = document.getElementById("shopping-list");
  const extra = extras[dietKey];
  if (!plateList || !shoppingList || !extra) return;

  document.getElementById("plate-title").textContent = plans[dietKey].name;
  document.getElementById("shopping-title").textContent = plans[dietKey].name;

  // تقسيم الصحن
  plateList.innerHTML = "";
  extra.plate.forEach(function (tip, i) {
    plateList.innerHTML +=
      '<li class="flex gap-4 items-start">' +
        '<span class="w-8 h-8 shrink-0 rounded-full ' + plateColors[i] + ' flex items-center justify-center font-semibold">' + (i + 1) + "</span>" +
        '<p><span class="font-semibold">' + tip[0] + "</span> " + tip[1] + "</p>" +
      "</li>";
  });

  // قائمة الأغراض
  shoppingList.innerHTML = "";
  extra.shopping.forEach(function (group) {
    let items = "";
    group[1].forEach(function (item) {
      items += "<li>" + item + "</li>";
    });
    shoppingList.innerHTML +=
      "<div>" +
        '<h3 class="font-semibold text-green-700 dark:text-green-400 mb-2">' + group[0] + "</h3>" +
        '<ul class="list-disc list-inside text-gray-600 dark:text-gray-300 space-y-1">' + items + "</ul>" +
      "</div>";
  });
}

const dayNames = ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"];
const planBody = document.getElementById("plan-body");

// الكود هاد بشتغل بس بصفحة خطة الوجبات
if (planBody) {
  const planTitle = document.getElementById("plan-title");
  const planDesc = document.getElementById("plan-desc");
  const planHead = document.getElementById("plan-head");
  const dietButtons = document.querySelectorAll(".diet-button");

  function showPlan(dietKey) {
    const plan = plans[dietKey];

    planTitle.textContent = "منيو الأسبوع: " + plan.name;
    planDesc.textContent = plan.desc;

    // عناوين الجدول
    planHead.innerHTML = '<th class="p-4">اليوم</th>';
    plan.meals.forEach(function (meal) {
      planHead.innerHTML += '<th class="p-4">' + meal + "</th>";
    });

    // صفوف الأيام
    planBody.innerHTML = "";
    plan.days.forEach(function (day, i) {
      const row = document.createElement("tr");
      if (i % 2 === 1) {
        row.className = "bg-gray-50 dark:bg-gray-900";
      }
      row.innerHTML = '<td class="p-4 font-semibold text-green-700 dark:text-green-400">' + dayNames[i] + "</td>";
      day.forEach(function (meal) {
        row.innerHTML += '<td class="p-4">' + meal + "</td>";
      });
      planBody.appendChild(row);
    });

    // تقسيم الصحن وقائمة الأغراض كمان بيتغيروا
    showExtras(dietKey);

    // الزر المختار بصير أخضر
    dietButtons.forEach(function (button) {
      if (button.dataset.diet === dietKey) {
        button.classList.add("bg-green-700", "text-white");
      } else {
        button.classList.remove("bg-green-700", "text-white");
      }
    });
  }

  dietButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      showPlan(button.dataset.diet);
    });
  });

  // إذا جاي من صفحة الأنظمة (مثلًا meal-plan.html?diet=keto) بنعرض نفس النظام
  const dietFromLink = new URLSearchParams(window.location.search).get("diet");
  if (plans[dietFromLink]) {
    showPlan(dietFromLink);
  } else {
    showPlan("mediterranean");
  }
}

// ===================== صحن الصفحة الرئيسية حسب النظام =====================
// كل نظام إله أقسام: [الاسم، النسبة %، لون القسم، لون الكتابة]
const heroPlates = {
  mediterranean: {
    caption: "نص الصحن خضرا، وربع نشويات، وربع بروتين.",
    parts: [["خضرا", 50, "#4ade80", "#ffffff"], ["بروتين", 25, "#fb923c", "#ffffff"], ["نشويات", 25, "#fcd34d", "#1f2937"]]
  },
  dash: {
    caption: "خضرا وفواكه كتير، وحبوب كاملة، وألبان قليلة الدسم، وملح قليل.",
    parts: [["خضرا", 35, "#4ade80", "#ffffff"], ["فواكه", 15, "#f472b6", "#ffffff"], ["بروتين", 15, "#fb923c", "#ffffff"], ["ألبان", 10, "#93c5fd", "#1f2937"], ["حبوب", 25, "#fcd34d", "#1f2937"]]
  },
  flexitarian: {
    caption: "أغلب البروتين من البقوليات، ولحمة أو سمك مرتين بالأسبوع بس.",
    parts: [["خضرا", 50, "#4ade80", "#ffffff"], ["لحمة", 7, "#f87171", "#ffffff"], ["بقوليات", 18, "#a3825c", "#ffffff"], ["نشويات", 25, "#fcd34d", "#1f2937"]]
  },
  vegan: {
    caption: "كله من النباتات: البروتين من العدس والحمص والتوفو.",
    parts: [["خضرا", 40, "#4ade80", "#ffffff"], ["فواكه", 10, "#f472b6", "#ffffff"], ["بقوليات", 25, "#a3825c", "#ffffff"], ["حبوب", 25, "#fcd34d", "#1f2937"]]
  },
  fasting: {
    // الصيام مش عن شو بتوكل، عن إمتى: فالدويرة هون ساعة 24 ساعة
    caption: "مش شو بتوكل، إمتى: 16 ساعة صيام و8 ساعات أكل (من 12 الضهر لـ 8 المسا).",
    parts: [["أكل · 8 ساعات", 33.3, "#4ade80", "#ffffff"], ["صيام · 16 ساعة", 66.7, "#475569", "#ffffff"]]
  },
  keto: {
    // هون النسب من السعرات، مش من حجم الصحن
    caption: "تقريبًا من السعرات: دهون كتير، بروتين معتدل، ونشويات قليلة كتير.",
    parts: [["دهون", 70, "#facc15", "#1f2937"], ["بروتين", 25, "#fb923c", "#ffffff"], ["نشويات", 5, "#e5e7eb", "#1f2937"]]
  }
};

const heroPlate = document.getElementById("hero-plate");

// الكود هاد بشتغل بس بالصفحة الرئيسية
if (heroPlate) {
  const caption = document.getElementById("hero-plate-caption");
  const legend = document.getElementById("hero-plate-legend");
  const link = document.getElementById("hero-plate-link");
  const heroButtons = document.querySelectorAll(".hero-diet");
  const cx = 150, cy = 150, r = 134;

  // نقطة على الدايرة: الزاوية 0 فوق، وبنلف مع عقارب الساعة
  function point(angle, radius) {
    const rad = (angle - 90) * Math.PI / 180;
    return [cx + radius * Math.cos(rad), cy + radius * Math.sin(rad)];
  }

  function drawPlate(key) {
    const plate = heroPlates[key];
    let svg = "";
    let start = 0;

    plate.parts.forEach(function (part) {
      const size = part[1] * 3.6; // من نسبة لزاوية
      const end = start + size;
      const a = point(start, r);
      const b = point(end, r);
      const big = size > 180 ? 1 : 0;
      svg += '<path d="M' + cx + " " + cy + " L" + a[0] + " " + a[1] +
             " A" + r + " " + r + " 0 " + big + " 1 " + b[0] + " " + b[1] + ' Z" fill="' + part[2] + '" stroke="#ffffff" stroke-width="1.5" />';

      // الاسم بنكتبه جوا القسم بس إذا القسم كبير كفاية
      if (part[1] >= 15) {
        const t = point(start + size / 2, part[1] >= 50 ? 70 : 84);
        const name = part[0].split(" · ")[0];
        svg += '<text x="' + t[0] + '" y="' + (t[1] + 6) + '" text-anchor="middle" font-size="16" font-weight="600" fill="' + part[3] + '">' + name + "</text>";
      }
      start = end;
    });

    // اختفاء بسيط وبعدين الرسمة الجديدة
    heroPlate.style.opacity = 0;
    setTimeout(function () {
      heroPlate.innerHTML = svg;
      heroPlate.style.opacity = 1;
    }, 200);

    caption.textContent = plate.caption;
    legend.innerHTML = "";
    plate.parts.forEach(function (part) {
      legend.innerHTML += '<li class="flex items-center gap-1.5"><span class="w-2.5 h-2.5 rounded-full inline-block" style="background:' + part[2] + '"></span>' +
        part[0] + (key === "fasting" ? "" : " " + Math.round(part[1]) + "%") + "</li>";
    });
    link.href = "meal-plan.html?diet=" + key;
    heroPlate.closest("svg").setAttribute("aria-label", "صحن " + plans[key].name + ": " + plate.caption);

    heroButtons.forEach(function (button) {
      const active = button.dataset.heroDiet === key;
      button.classList.toggle("bg-green-600", active);
      button.classList.toggle("border-green-600", active);
      button.classList.toggle("border-white/40", !active);
    });
  }

  // بيلف لحاله على الأنظمة كل 4 ثواني، وبيوقف أول ما المستخدم يكبس على زر
  const keys = Object.keys(heroPlates);
  let current = 0;
  let timer = null;
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    timer = setInterval(function () {
      current = (current + 1) % keys.length;
      drawPlate(keys[current]);
    }, 4000);
  }

  heroButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      clearInterval(timer);
      drawPlate(button.dataset.heroDiet);
    });
  });

  drawPlate("mediterranean");
}

// ===================== فورم التواصل: 3 خطوات مع تحقق =====================
const contactForm = document.getElementById("contact-form");

// الكود هاد بشتغل بس بصفحة تواصل معنا
if (contactForm) {
  const steps = contactForm.querySelectorAll(".form-step");
  const stepDots = document.querySelectorAll("#stepper .step-dot");
  const progress = document.getElementById("step-progress");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  const submitBtn = document.getElementById("submit-btn");
  const dietWrap = document.getElementById("diet-wrap");
  const message = document.getElementById("f-message");
  const msgCount = document.getElementById("msg-count");
  let currentStep = 1;

  const value = function (id) { return document.getElementById(id).value.trim(); };
  const checkedType = function () {
    const picked = contactForm.querySelector('input[name="type"]:checked');
    return picked ? picked.value : "";
  };

  // قواعد كل خطوة: كل قاعدة بترجع رسالة الغلط، أو "" إذا تمام
  const rules = {
    1: {
      "f-name": function () {
        const v = value("f-name");
        if (!v) return "اكتب اسمك.";
        if (v.length < 3) return "الاسم لازم يكون 3 حروف على الأقل.";
        if (/[0-9]/.test(v)) return "الاسم ما بصير يكون فيه أرقام.";
        return "";
      },
      "f-email": function () {
        const v = value("f-email");
        if (!v) return "اكتب إيميلك عشان نرد عليك.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "الإيميل مش مكتوب صح، مثلًا name@example.com";
        return "";
      },
      "f-phone": function () {
        const v = value("f-phone").replace(/[\s-]/g, "");
        if (!v) return ""; // اختياري
        if (!/^\+?[0-9]{7,15}$/.test(v)) return "الرقم لازم يكون من 7 لـ 15 رقم، وممكن يبلّش بـ +";
        return "";
      }
    },
    2: {
      "f-type": function () {
        return checkedType() ? "" : "اختار نوع الرسالة.";
      },
      "f-diet": function () {
        if (checkedType() !== "سؤال عن نظام غذائي") return "";
        return value("f-diet") ? "" : "اختار النظام اللي بدك تسأل عنه.";
      },
      "f-subject": function () {
        const v = value("f-subject");
        if (!v) return "اكتب عنوان للرسالة.";
        if (v.length < 5) return "العنوان قصير كتير، زيد عليه شوي.";
        return "";
      }
    },
    3: {
      "f-message": function () {
        const v = value("f-message");
        if (!v) return "اكتب رسالتك.";
        if (v.length < 20) return "الرسالة لازم تكون 20 حرف على الأقل (هلأ " + v.length + ").";
        return "";
      },
      "f-agree": function () {
        return document.getElementById("f-agree").checked ? "" : "لازم توافق قبل ما تبعت.";
      }
    }
  };

  function showError(id, text) {
    const error = contactForm.querySelector('.error[data-for="' + id + '"]');
    const field = document.getElementById(id);
    error.textContent = text;
    error.classList.toggle("hidden", !text);
    field.setAttribute("aria-invalid", text ? "true" : "false");
    if (field.classList.contains("field")) {
      field.classList.toggle("border-red-500", !!text);
      field.classList.toggle("border-gray-300", !text);
    }
  }

  // بيفحص خطوة كاملة، وبيرجع true إذا كلها تمام
  function validateStep(step) {
    let firstBad = null;
    Object.keys(rules[step]).forEach(function (id) {
      const text = rules[step][id]();
      showError(id, text);
      if (text && !firstBad) firstBad = id;
    });
    if (firstBad) {
      const el = document.getElementById(firstBad);
      (el.querySelector ? el.querySelector("input") || el : el).focus();
    }
    return !firstBad;
  }

  // بعد أول غلط، بنعيد الفحص وهو بيكتب عشان الغلط يختفي لما يصلّحه
  Object.keys(rules).forEach(function (step) {
    Object.keys(rules[step]).forEach(function (id) {
      const el = document.getElementById(id);
      ["input", "change"].forEach(function (evt) {
        el.addEventListener(evt, function () {
          const error = contactForm.querySelector('.error[data-for="' + id + '"]');
          if (!error.classList.contains("hidden")) showError(id, rules[step][id]());
        });
      });
    });
  });

  function showStep(step) {
    currentStep = step;
    steps.forEach(function (s) {
      s.classList.toggle("hidden", Number(s.dataset.step) !== step);
    });

    stepDots.forEach(function (li) {
      const n = Number(li.dataset.step);
      const dot = li.querySelector(".dot");
      const label = li.querySelector(".label");
      const reached = n <= step;
      dot.classList.toggle("bg-green-600", reached);
      dot.classList.toggle("border-green-600", reached);
      dot.classList.toggle("bg-white", !reached);
      dot.classList.toggle("dark:bg-gray-800", !reached);
      dot.classList.toggle("border-gray-300", !reached);
      dot.classList.toggle("dark:border-gray-600", !reached);
      dot.classList.toggle("ring-4", n === step);
      dot.classList.toggle("ring-green-600/20", n === step);
      label.classList.toggle("text-green-700", reached);
      label.classList.toggle("dark:text-green-400", reached);
      label.classList.toggle("text-gray-400", !reached);
      if (n === step) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    });
    // الخط الأخضر بيمشي من اليمين لحد النقطة الحالية
    progress.style.width = "calc((100% - 1rem) * " + (step - 1) / 2 + ")";

    prevBtn.classList.toggle("hidden", step === 1);
    nextBtn.classList.toggle("hidden", step === 3);
    submitBtn.classList.toggle("hidden", step !== 3);

    if (step === 3) fillSummary();
  }

  function fillSummary() {
    const rows = [
      ["الاسم", value("f-name")],
      ["الإيميل", value("f-email")],
      ["الموبايل", value("f-phone") || "—"],
      ["النوع", checkedType() + (value("f-diet") && checkedType() === "سؤال عن نظام غذائي" ? " (" + value("f-diet") + ")" : "")],
      ["العنوان", value("f-subject")]
    ];
    const summary = document.getElementById("summary");
    summary.innerHTML = "";
    rows.forEach(function (row) {
      const dt = document.createElement("dt");
      dt.className = "font-medium text-gray-800 dark:text-gray-100";
      dt.textContent = row[0];
      const dd = document.createElement("dd");
      dd.className = "break-all";
      dd.textContent = row[1]; // textContent عشان ما ينحط HTML من اللي كتبه المستخدم
      summary.appendChild(dt);
      summary.appendChild(dd);
    });
  }

  nextBtn.addEventListener("click", function () {
    if (validateStep(currentStep)) showStep(currentStep + 1);
  });
  prevBtn.addEventListener("click", function () {
    showStep(currentStep - 1);
  });

  // خانة "أي نظام" بتبين بس مع "سؤال عن نظام"
  contactForm.querySelectorAll('input[name="type"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      const show = checkedType() === "سؤال عن نظام غذائي";
      dietWrap.classList.toggle("hidden", !show);
      if (!show) showError("f-diet", "");
    });
  });

  // عداد الحروف
  message.addEventListener("input", function () {
    msgCount.textContent = message.value.length + " / 500";
  });

  // الإرسال: ما في سيرفر، فبنجهّز الإيميل ببرنامج الإيميل عند المستخدم
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!validateStep(3)) return;

    const body =
      "الاسم: " + value("f-name") + "\n" +
      "الإيميل: " + value("f-email") + "\n" +
      "الموبايل: " + (value("f-phone") || "—") + "\n" +
      "النوع: " + checkedType() + (value("f-diet") ? " - " + value("f-diet") : "") + "\n\n" +
      value("f-message");
    document.getElementById("mail-link").href =
      "mailto:rashad.e.elreefi@gmail.com?subject=" + encodeURIComponent("[GreenBite] " + value("f-subject")) +
      "&body=" + encodeURIComponent(body);
    document.getElementById("done-name").textContent = value("f-name").split(" ")[0];

    contactForm.classList.add("hidden");
    document.getElementById("stepper").classList.add("hidden");
    document.getElementById("form-done").classList.remove("hidden");
  });

  document.getElementById("new-msg").addEventListener("click", function () {
    contactForm.reset();
    msgCount.textContent = "0 / 500";
    dietWrap.classList.add("hidden");
    document.getElementById("form-done").classList.add("hidden");
    contactForm.classList.remove("hidden");
    document.getElementById("stepper").classList.remove("hidden");
    showStep(1);
  });

  showStep(1);
}
