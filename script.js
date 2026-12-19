// Open and close the menu on small screens
const menuButton = document.getElementById("menu-button");
const mobileMenu = document.getElementById("mobile-menu");

menuButton.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// Contact / newsletter form
const form = document.getElementById("signup-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    document.getElementById("form-message").textContent = "شكرًا! انسجّل اشتراكك.";
    form.reset();
  });
}

// Back to top button (appears at the end of the page)
const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function () {
  // Show the button only when the user reaches the bottom of the page
  const atBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight - 50;

  if (atBottom) {
    topButton.classList.remove("hidden");
  } else {
    topButton.classList.add("hidden");
  }
});

topButton.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Dark mode button
const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function () {
  document.documentElement.classList.toggle("dark");

  if (document.documentElement.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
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

// ===================== فورم التواصل (3 خطوات) =====================
const contactForm = document.getElementById("contact-form");

// الكود هاد بشتغل بس بصفحة تواصل معنا
if (contactForm) {
  const steps = document.querySelectorAll("[data-step]");
  const dots = document.querySelectorAll("[data-step-dot]");
  const backButton = document.getElementById("back-button");
  const nextButton = document.getElementById("next-button");
  const sendButton = document.getElementById("send-button");
  let currentStep = 0;

  // بكتب رسالة الخطأ تحت الخانة، وبرجّع true إذا في خطأ
  function showError(id, message) {
    document.getElementById(id + "-error").textContent = message;
    document.getElementById(id).classList.toggle("border-red-500", message !== "");
    return message !== "";
  }

  function validateStep(step) {
    let hasError = false;

    if (step === 0) {
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phonePattern = /^[0-9+]{9,15}$/;

      if (name.length < 3) {
        hasError = showError("name", "اكتب اسمك (3 حروف على الأقل).") || hasError;
      } else {
        showError("name", "");
      }

      if (email === "") {
        hasError = showError("email", "اكتب إيميلك.") || hasError;
      } else if (!emailPattern.test(email)) {
        hasError = showError("email", "الإيميل مش صحيح، لازم يكون زي name@example.com") || hasError;
      } else {
        showError("email", "");
      }

      if (phone !== "" && !phonePattern.test(phone)) {
        hasError = showError("phone", "الرقم لازم يكون أرقام بس (9 لـ 15 رقم).") || hasError;
      } else {
        showError("phone", "");
      }
    }

    if (step === 1) {
      if (document.getElementById("subject").value === "") {
        hasError = showError("subject", "اختار موضوع الرسالة.");
      } else {
        showError("subject", "");
      }
    }

    if (step === 2) {
      if (document.getElementById("message").value.trim().length < 10) {
        hasError = showError("message", "الرسالة لازم تكون 10 حروف على الأقل.");
      } else {
        showError("message", "");
      }
    }

    return !hasError;
  }

  function showStep(step) {
    steps.forEach(function (box, i) {
      box.classList.toggle("hidden", i !== step);
    });

    // الدواير اللي فوق: الخطوات اللي خلصت والحالية بيصيروا أخضر
    dots.forEach(function (dot, i) {
      dot.classList.toggle("bg-green-700", i <= step);
      dot.classList.toggle("text-white", i <= step);
      dot.classList.toggle("bg-gray-200", i > step);
      dot.classList.toggle("dark:bg-gray-700", i > step);
    });

    backButton.classList.toggle("hidden", step === 0);
    nextButton.classList.toggle("hidden", step === steps.length - 1);
    sendButton.classList.toggle("hidden", step !== steps.length - 1);

    // بآخر خطوة بنعرض ملخص للي كتبه
    if (step === steps.length - 1) {
      const diet = document.getElementById("diet").value || "مش محدد";
      document.getElementById("summary").innerHTML =
        "<p><b>الاسم:</b> " + document.getElementById("name").value + "</p>" +
        "<p><b>الإيميل:</b> " + document.getElementById("email").value + "</p>" +
        "<p><b>الموضوع:</b> " + document.getElementById("subject").value + "</p>" +
        "<p><b>النظام:</b> " + diet + "</p>";
    }
  }

  nextButton.addEventListener("click", function () {
    if (validateStep(currentStep)) {
      currentStep++;
      showStep(currentStep);
    }
  });

  backButton.addEventListener("click", function () {
    currentStep--;
    showStep(currentStep);
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // إذا كبس Enter قبل آخر خطوة، بنروح للخطوة الجاية بدل الإرسال
    if (currentStep < steps.length - 1) {
      nextButton.click();
      return;
    }

    if (!validateStep(currentStep)) {
      return;
    }
    const name = document.getElementById("name").value.trim();
    document.getElementById("success-text").textContent =
      "شكرًا يا " + name + "، رح نرد عليك على إيميلك بأقرب وقت.";
    contactForm.classList.add("hidden");
    document.getElementById("contact-success").classList.remove("hidden");
  });
}
