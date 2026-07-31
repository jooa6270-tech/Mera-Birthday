const app = document.getElementById("app");
const bgMusic = document.getElementById("myAudio");

// 🖼️ تقدر تعدل الكلام اللي على الصور من هنا براحتك في ثواني!
const imagesData = [
    { src: "https://i.ibb.co/dsLCBRJg/img1.jpg", caption: "انا مش عارف جيت هنا ازاى 😂😂😂" },
    { src: "https://i.ibb.co/rK4dKryJ/img2.jpg", caption: "من ونتى صغيره قمر يلهوى 😂❤" },
    { src: "https://i.ibb.co/yBRTFbp4/img3.jpg", caption: "الشياكه ليها ناسها ع طول 😉🤍" },
    { src: "https://i.ibb.co/gM60rLds/img4.jpg", caption: "يارب ديما تكونى مبسوطه ع طول و مفيش حاجه تزعلك 🫵🏻🤍" },
    { src: "https://i.ibb.co/3mhpm5Jg/img5.jpg", caption: "الحرف ده اجمد حرف كدا كدا علشان اسمي طبعا 😂❤" },
    { src: "https://i.ibb.co/2YLWH0PN/img6.jpg", caption: "حتى القمر غيران منك جي معاكى 😂❤" },
    { src: "https://i.ibb.co/YBpcpv9D/img7.jpg", caption: "ديما رايقه و اميره ف كل حلاتك 🫵🏻😉" },
    { src: "https://i.ibb.co/SwQvnbTY/img8.jpg", caption: "معلش جبتهم بلغاط ❤😂" },
    { src: "https://i.ibb.co/39rNQctf/img9.jpg", caption: "الطقم ده عجبني ف جبتها بس جمده 😂❤" },
    { src: "https://i.ibb.co/4nmvS157/img10.jpg", caption: "بتمنالك طول حياتك تكونى مبسوطه و ديما فرحانه و مفيش حاجه تزعلك ابدا كل سنه ونتى اجمل اميره ف الدنيا كلها 🤍❤✨🌚" }
];

// تأثير القلوب المتطائرة
function createFloatingIcons() {
    const container = document.getElementById("heartsContainer");
    if(!container) return;
    const icons = ['✨', '🎉', '🌸', '🎁', '⭐', '💫', '🌙', '🎈', '❤️'];
    
    setInterval(() => {
        const icon = document.createElement("div");
        icon.classList.add("heart-float");
        icon.innerText = icons[Math.floor(Math.random() * icons.length)];
        icon.style.left = Math.random() * 95 + "vw";
        icon.style.fontSize = (Math.random() * 15 + 18) + "px";
        icon.style.animationDuration = (Math.random() * 3 + 3) + "s";
        container.appendChild(icon);

        setTimeout(() => icon.remove(), 6000);
    }, 400);
}

window.onload = function() {
    createFloatingIcons();
    renderWelcome();
};

function playAudioSafe() {
    if (bgMusic) {
        bgMusic.play().catch(err => console.log("Audio play allowed"));
    }
}

// 1️⃣ شاشة البداية
function renderWelcome() {
    app.innerHTML = `
    <div class="page">
        <h1>🎉✨</h1>
        <h2>Happy Birthday Mera</h2>
        <p>جاهزة للمفاجأة؟ يلا بينا! 😉</p>
        <button id="startBtn">ابدأ المفاجأة 🎁</button>
    </div>
    `;

    document.getElementById("startBtn").onclick = function () {
        playAudioSafe();
        renderPasswordScreen();
    };
}

// 2️⃣ شاشة الباسورد (باسوردها + باسوردك الخاص للطوارئ)
function renderPasswordScreen() {
    app.innerHTML = `
    <div class="page">
        <h2>🔒 كلمة السر السرية</h2>
        <p>اكتبي الباسورد الخاص عشان ندخل على المفاجأة ✨</p>
        <input type="text" id="passInput" placeholder="اكتبي الباسورد هنا...">
        <button id="passBtn">دخول 🚀</button>
        <p id="errorMsg" style="color:#ff4d88; margin-top:15px; display:none; font-weight:bold;">الباسورد مش صح، جربي تاني! 😅</p>
    </div>
    `;

    document.getElementById("passBtn").onclick = function () {
        const input = document.getElementById("passInput").value.trim();
        
        // 🔑 باسورد المطور الخاص بك (يفتح في أي وقت للتعديل)
        const myAdminPassword = "AdminPassword123"; 

        // 🔑 باسورد عيد الميلاد الخاص بها (يفتح يوم 2/8/2026 الساعة 12 بليل)
        const meraBirthdayPassword = "FirstMeet472026"; 

        if (input === myAdminPassword) {
            playAudioSafe();
            renderLoadingScreen();
        } 
        else if (input.toLowerCase() === meraBirthdayPassword.toLowerCase()) {
            const now = new Date();
            const targetDate = new Date("2026-08-02T00:00:00"); // 2 أغسطس 2026 - الساعة 12 منتصف الليل

            if (now >= targetDate) {
                playAudioSafe();
                renderLoadingScreen();
            } else {
                renderWaitingScreen();
            }
        } 
        else {
            document.getElementById("errorMsg").style.display = "block";
        }
    };
}

// ⏳ شاشة الانتظار
function renderWaitingScreen() {
    app.innerHTML = `
    <div class="page">
        <h2>⏳ المفاجأة قيد التحضير</h2>
        <p>المفاجأة دي مش هتفتح غير يوم السبت 2/8/2026 الساعة 12 بالليل بظبط! استني الميعاد يا أميرة 😉✨</p>
    </div>
    `;
}

// 3️⃣ شاشة التحميل الـ Loading
function renderLoadingScreen() {
    app.innerHTML = `
    <div class="page">
        <h2>جاري تحضير المفاجأة... 🎶✨</h2>
        <div class="loader">
            <div class="bar" id="progressBar"></div>
        </div>
        <p style="margin-top: 15px; font-size: 14px; color: #ff99cc;" id="loadText">بيتم فتح المفاجأة...</p>
    </div>
    `;

    let progress = 0;
    const interval = setInterval(() => {
        progress += 5;
        const bar = document.getElementById("progressBar");
        const loadText = document.getElementById("loadText");
        if (bar) bar.style.width = progress + "%";

        if(progress === 30) loadText.innerText = "بنجهز ألبوم الصور والتمنيات...";
        if(progress === 70) loadText.innerText = "المفاجأة خلاص بتفتح... 🎶✨";
        
        if (progress >= 100) {
            clearInterval(interval);
            renderMainExperience();
        }
    }, 70);
}

// 4️⃣ الشاشة الرئيسية (بها الصور والأزرار والرسائل الثلاثة)
let currentScrollIndex = 0;
function renderMainExperience() {
    app.innerHTML = `
    <div class="page" style="justify-content: flex-start; padding-top: 15px; overflow-y: auto;">
        
        <div style="display: flex; gap: 10px; margin-bottom: 15px;">
            <button id="musicToggleBtn" style="padding: 8px 18px; font-size: 14px; background: #38bdf8;">🔊 تشغيل / إيقاف الأغنية 🎵</button>
        </div>

        <div class="scroll-container">
            <div class="scroll-track" id="scrollTrack">
                ${imagesData.map(img => `
                    <div class="slide-card">
                        <img src="${img.src}" alt="Mera">
                        <div class="caption">${img.caption}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="display: flex; gap: 10px; margin-top: 15px; flex-wrap: wrap; justify-content: center;">
            <button onclick="scrollNext()" style="padding: 10px 20px; font-size: 15px; background: #10b981;">الصورة اللي بعدها 📸</button>
            <button onclick="alert('يارب اكون رسمت ع وشك الابتسامه المطلوبه و متختفيش ابدا 🌚❤')" style="padding: 10px 20px; font-size: 15px; background: #8b5cf6;">رسالة معايدة 💌</button>
        </div>

        <!-- أزرار المفاجآت والرسائل الإضافية -->
        <button id="surpriseBtn" style="margin-top: 10px; width: 90%; max-width: 380px; background: linear-gradient(45deg, #ff4d88, #ff758c);">اضغط هنا للمفاجأة 🎁✨</button>

        <div id="extraMsg" style="display:none; background: rgba(255,255,255,0.1); padding: 15px; border-radius: 12px; margin-top: 15px; width: 90%; max-width: 380px; border: 1px dashed #ff4d88;">
            <p style="font-size: 16px; color: #ffccff; font-weight: bold;">كل سنة وأنتي طيبة يا أميرة، وعقبال سنين كتير في خير ونجاح وتوفيق دايماً ✨🎉</p>
        </div>

        <!-- الرسالة الثالثة الجديدة -->
        <button id="thirdMsgBtn" style="margin-top: 10px; width: 90%; max-width: 380px; background: linear-gradient(45deg, #ec4899, #8b5cf6);">رسالة خاصة جداً 💌✨</button>

        <div id="thirdMsgBox" style="display:none; background: rgba(255,255,255,0.1); padding: 15px; border-radius: 12px; margin-top: 15px; margin-bottom: 25px; width: 90%; max-width: 380px; border: 1px dashed #ec4899;">
            <p style="font-size: 15px; color: #fbcfe8; font-weight: bold; line-height: 1.6;">انا عارف ان دى مش مقامك ولا دى الهديه المطلوبه بس حاولت افرحك و ابسطك ب اقل حاجه يارب تعجبك ي احلى اميره ف الدنيا ❤💓</p>
        </div>

    </div>
    `;

    const musicBtn = document.getElementById("musicToggleBtn");
    musicBtn.onclick = function() {
        if(bgMusic && !bgMusic.paused) {
            bgMusic.pause();
            musicBtn.style.background = "#ef4444";
            musicBtn.innerText = "🔇 الأغنية متوقفة";
        } else if(bgMusic) {
            bgMusic.play();
            musicBtn.style.background = "#38bdf8";
            musicBtn.innerText = "🔊 تشغيل / إيقاف الأغنية 🎵";
        }
    };

    // زر المفاجأة الأولى
    document.getElementById("surpriseBtn").onclick = function() {
        this.style.display = "none";
        document.getElementById("extraMsg").style.display = "block";
    };

    // زر الرسالة الثالثة الجديدة
    document.getElementById("thirdMsgBtn").onclick = function() {
        this.style.display = "none";
        document.getElementById("thirdMsgBox").style.display = "block";
    };
}

function scrollNext() {
    currentScrollIndex = (currentScrollIndex + 1) % imagesData.length;
    const track = document.getElementById("scrollTrack");
    if(track) {
        track.style.transform = `translateY(-${currentScrollIndex * 380}px)`;
    }
}
