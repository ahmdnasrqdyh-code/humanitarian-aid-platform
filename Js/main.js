// الصفحة الرئيسية الاسئلة

var faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(function (question) {
    question.onclick = function () {
        var answer = question.nextElementSibling;

        if (answer.style.display === 'block') {
            answer.style.display = 'none';
        } else {
            answer.style.display = 'block';
        }
    };
});





// 1) أنواع المساعدات
// =====================================

// مصفوفة فيها بيانات أنواع المساعدات الأربعة

// كل عنصر بالمصفوفة هو نوع مساعدة واحد ببياناته


var services = [
    {
        icon: "🍞",
        title: "مساعدات غذائية",
        description: "سلال غذائية تحتوي على المواد الأساسية للأسرة.",
        status: "متاح",
        statusClass: "available"
    },
    {
        icon: "💊",
        title: "مساعدات طبية",
        description: "أدوية ومستلزمات طبية أساسية للحالات المحتاجة.",
        status: "متاح",
        statusClass: "available"
    },
    {
        icon: "💧",
        title: "مياه صالحة للشرب",
        description: "توزيع مياه صالحة للشرب على الأسر في المناطق المتضررة.",
        status: "متاح",
        statusClass: "available"
    },
    {
        icon: "⛺",
        title: "مواد إيواء",
        description: "خيام وبطانيات ومواد إيواء أساسية للأسر النازحة.",
        status: "ممتلئ",
        statusClass: "full"
    }
];

// جلب مكان البطاقات من صفحة أنواع المساعدات
var servicesList = document.getElementById("servicesList");

// التأكد إنو المكان موجود، لأنو هاد الملف مربوط بكل الصفحات
// وباقي الصفحات ما فيها مكان بطاقات
if (servicesList) {

    // حلقة بتلف على أنواع المساعدات وحدة وحدة
    for (var i = 0; i < services.length; i++) {

        // بناء بطاقة لكل نوع مساعدة وإضافتها للصفحة
        servicesList.innerHTML +=
            '<div class="card">' +
            '<div class="card-icon">' + services[i].icon + '</div>' +
            '<h3>' + services[i].title + '</h3>' +
            '<p>' + services[i].description + '</p>' +
            '<span class="status ' + services[i].statusClass + '">' + services[i].status + '</span>' +
            '</div>';
    }
}

// =====================================
// 2) زر القائمة
// =====================================

// جلب زر القائمة وروابط القائمة من الصفحة
var menuButton = document.getElementById("menuButton");
var navLinks = document.getElementById("navLinks");

// التأكد إنو الزر موجود بالصفحة
if (menuButton) {

    // عند الضغط على الزر
    menuButton.onclick = function () {

        // إضافة كلاس show للقائمة إذا مش موجود، وإزالته إذا موجود
        // وهيك القائمة بتفتح وبتسكر بنفس الزر
        navLinks.classList.toggle("show");
    };
}


// 3) نموذج طلب مساعدة

// الجزء الخاص بالفورم 
// جلب نموذج الطلب من صفحة طلب مساعدة
var requestForm = document.getElementById('requestForm');

// // التأكد إنو النموذج موجود، لأنو موجود بصفحة الطلب بس
if (requestForm) {
    requestForm.onsubmit = function (event) {
        //   // منع الصفحة من التحديث عند الإرسال
        event.preventDefault();                             //        لارسال البيانات في شريط العنوان تظهر او لا


        //         // قراءة القيم اللي كتبها المستخدم بالحقول
        var fullName = document.getElementById('fullName').value;
        var phone = document.getElementById('phone').value;
        var familySize = document.getElementById('familySize').value;
        var aidType = document.getElementById('aidType').value;
        var formMessage = document.getElementById('formMessage');

        if (fullName == '') {
            formMessage.innerHTML = 'من فضلك اكتب الاسم الكامل';
            formMessage.style.color = 'red';
            return false;
        }

        if (phone.length != 10 || isNaN(phone)) {
            formMessage.innerHTML = 'رقم الجوال غير صحيح، لازم يكون 10 أرقام';
            formMessage.style.color = 'red';
            return false;
        }

        if (phone.substring(0, 3) != '059' && phone.substring(0, 3) != '056') {
            formMessage.innerHTML = 'رقم الجوال لازم يبدأ بـ 059 أو 056';
            formMessage.style.color = 'red';
            return false;
        }

        if (familySize == '' || familySize <= 0) {
            formMessage.innerHTML = 'اكتب عدد أفراد الأسرة بشكل صحيح';
            formMessage.style.color = 'red';
            return false;
        }

        if (aidType == '') {
            formMessage.innerHTML = 'اختر نوع المساعدة أولًا';
            formMessage.style.color = 'red';
            return false;
        }
        //  واذا الاثنين ممتلاءات زي هيك بحط aidType == 'إيواء||aidType == 'مياهء'
        if (aidType == 'إيواء') {
            formMessage.innerHTML = 'عذرًا، مخزون مواد الإيواء ممتلئ حاليًا، جرّب نوع مساعدة آخر أو حاول لاحقًا';
            formMessage.style.color = 'red';
            return false;
        }

        formMessage.innerHTML = 'تم استلام طلبك بنجاح يا ' + fullName + '، سيتم التواصل معك على رقم ' + phone;
        formMessage.style.color = 'green';
        return false;
        // تفريغ الحقول بعد الإرسال
        requestform.reset();
        return true;
    };
}



