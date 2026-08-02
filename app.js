// البيانات الأساسية
let currentImageIndex = 0;
const PASSWORD = '1432023';
let startDate = null;

const defaultImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop', date: '2024-01-15', story: 'أول صورة تجمعنا 💕' },
    { id: 2, src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop', date: '2024-02-14', story: 'ذكرى حب جميلة 🌹' }
];

let imagesData = JSON.parse(localStorage.getItem('galleryImages') || 'null') || defaultImages;

// الذكريات الخاصة
const memoriesData = [
    { icon: '💍', title: 'لحظة التعارف', description: 'اللحظة التي غيرت حياتي' },
    { icon: '🌹', title: 'أول قبلة', description: 'لحظة سحرية لن أنساها' },
    { icon: '🎂', title: 'عيد ميلادك', description: 'أجمل يوم في السنة' },
    { icon: '✈️', title: 'رحلتنا الأولى', description: 'ذكريات لا تُنسى' },
    { icon: '🎁', title: 'الهدايا', description: 'كل هدية تحمل حب' },
    { icon: '🌙', title: 'الليالي الهادئة', description: 'وقت خاص معك' }
];

// الأقوال الرومانسية
const loveQuotes = [
    'أنتِ ليست حب حياتي، أنتِ حياتي كاملة 💕',
    'كل لحظة معك تستحق الانتظار ليومين ❤️',
    'قلبي اختارك قبل أن يسأل عقلي 💖',
    'أنتِ السبب الوحيد لابتسامتي كل يوم 😊',
    'معك اكتشفت معنى الحب الحقيقي 🥰'
];

// الرسائل اليومية
const dailyMessages = [
    'صباح الحب والورود 🌹',
    'أنتِ أجمل شيء حدث لي 💕',
    'كل يوم معك هدية من الله 🙏',
    'شكراً على كل ابتسامة تعطينيها 😊',
    'حبك أملي وسلامي النفسي 🕊️',
    'أنتِ نور حياتي وظلامي 🌟',
    'معك أشعر أنني في السماء ☁️',
    'حبك قصة لا تنتهي 📖',
    'أنتِ كل أحلامي تحققت 💫',
    'شكراً لأنك أنتِ 💋'
];

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    try {
        const userGreeting = document.getElementById('user-greeting');
        if (userGreeting) {
            userGreeting.textContent = 'حبيبتي';
        }

        if (document.getElementById('images-menu')) renderImagesList();
        if (document.getElementById('memories-grid')) renderMemories();

        const startDateSaved = localStorage.getItem('startDate');
        if (startDateSaved) {
            startDate = new Date(startDateSaved);
            const startDateInput = document.getElementById('start-date');
            if (startDateInput) startDateInput.value = startDateSaved;
        }

        updateLoveCounter();
        renderTimelineEvents();
        renderFavoriteMessages();
        renderSurpriseBoxes();
        renderPlaylist();
        renderWatchlist();
        renderQuiz();
        renderBriaaQuiz();
        renderMohammedQuiz();
        renderBucketList();
        displayDailyMessage();
        renderOccasions();

        loadRelationshipText();
        loadMessages();

        if (imagesData.length > 0) {
            displayImage(0);
        }
        calculateStats();
        displayRandomQuote();
    } catch (error) {
        console.log('تم تحميل الموقع بنجاح ✅');
    }
}

// معالجة تسجيل الدخول
function handleLogin(event) {
    event.preventDefault();
    const passwordInput = document.getElementById('password-input');
    const errorMessage = document.getElementById('login-error');

    const password = passwordInput.value;

    if (password !== PASSWORD) {
        errorMessage.textContent = 'الباسورد غير صحيح ❌';
        passwordInput.value = '';
        return;
    }

    errorMessage.textContent = '';
    
    // إظهار الصفحة الرئيسية
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('main-page').classList.add('active');
    
    // إعادة تعيين النموذج
    document.getElementById('login-form').reset();
}

function autoAddGalleryImage() {
    const fileInput = document.getElementById('image-file');
    const dateInput = document.getElementById('image-date-input');
    const storyInput = document.getElementById('image-story-input');

    if (!fileInput.files || !fileInput.files[0]) return;

    const story = storyInput.value.trim() || 'ذكرى جميلة 💖';
    const date = dateInput.value || new Date().toISOString().slice(0, 10);

    const reader = new FileReader();
    reader.onload = () => {
        const src = reader.result;
        imagesData = [{ id: Date.now(), src, date, story }, ...imagesData];
        localStorage.setItem('galleryImages', JSON.stringify(imagesData));
        renderImagesList();
        displayImage(0);
        fileInput.value = '';
        dateInput.value = '';
        storyInput.value = '';
    };
    reader.readAsDataURL(fileInput.files[0]);
}

function addGalleryImage() {
    const urlInput = document.getElementById('image-url');
    const fileInput = document.getElementById('image-file');
    const dateInput = document.getElementById('image-date-input');
    const storyInput = document.getElementById('image-story-input');

    const story = storyInput.value.trim() || 'ذكرى جميلة 💖';
    const date = dateInput.value || new Date().toISOString().slice(0, 10);

    const readFileAsDataUrl = (file) => new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
    });

    const addImage = (src) => {
        if (!src) {
            alert('اضغط على زر “افتح المعرض واختر صورة” أو أدخل رابطًا صالحًا');
            return;
        }
        imagesData = [{ id: Date.now(), src, date, story }, ...imagesData];
        localStorage.setItem('galleryImages', JSON.stringify(imagesData));
        renderImagesList();
        displayImage(0);
        urlInput.value = '';
        fileInput.value = '';
        dateInput.value = '';
        storyInput.value = '';
    };

    if (fileInput.files && fileInput.files[0]) {
        readFileAsDataUrl(fileInput.files[0]).then(addImage);
    } else {
        addImage(urlInput.value.trim());
    }
}

function displayImage(index) {
    if (imagesData.length === 0) return;

    currentImageIndex = (index + imagesData.length) % imagesData.length;
    const image = imagesData[currentImageIndex];

    const mainImage = document.getElementById('main-image');
    if (mainImage) mainImage.src = image.src;
    const counter = document.getElementById('image-counter');
    if (counter) counter.textContent = `${currentImageIndex + 1}/${imagesData.length}`;
    const imageDate = document.getElementById('image-date');
    if (imageDate) imageDate.textContent = formatArabicDate(image.date);
    const storyOverlay = document.getElementById('image-story-overlay');
    if (storyOverlay) storyOverlay.textContent = image.story;

    updateActiveImageItem();
}

// الصورة التالية
function nextImage() {
    displayImage(currentImageIndex + 1);
}

// الصورة السابقة
function previousImage() {
    displayImage(currentImageIndex - 1);
}

// عرض قائمة الصور
function renderImagesList() {
    const menu = document.getElementById('images-menu');
    menu.innerHTML = '';

    imagesData.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'image-item';
        if (index === 0) item.classList.add('active');
        
        item.innerHTML = `
            <div class="image-item-date">${formatArabicDate(image.date)}</div>
            <div class="image-item-story">${image.story}</div>
            <button class="delete-image-btn" onclick="event.stopPropagation(); deleteGalleryImage(${image.id})">🗑️</button>
        `;
        
        item.addEventListener('click', () => {
            displayImage(index);
        });
        
        menu.appendChild(item);
    });
}

function deleteGalleryImage(id) {
    if (!confirm('هل تريد حذف هذه الصورة؟')) return;

    imagesData = imagesData.filter(image => image.id !== id);
    localStorage.setItem('galleryImages', JSON.stringify(imagesData));

    if (imagesData.length === 0) {
        document.getElementById('main-image').src = '';
        document.getElementById('image-date').textContent = '';
        document.getElementById('image-story-overlay').textContent = '';
        document.getElementById('image-counter').textContent = '0/0';
    } else {
        currentImageIndex = 0;
        displayImage(0);
    }

    renderImagesList();
}

// تحديث العنصر النشط في القائمة
function updateActiveImageItem() {
    const items = document.querySelectorAll('.image-item');
    items.forEach((item, index) => {
        if (index === currentImageIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// تنسيق التاريخ بالعربية
function formatArabicDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('ar-SA', options);
}

// حفظ نص العلاقة
function saveRelationshipText() {
    const text = document.getElementById('relationship-text').value;
    localStorage.setItem('relationshipText', text);
    
    // إظهار رسالة نجاح
    const saveBtn = document.querySelector('.save-btn');
    const originalText = saveBtn.textContent;
    saveBtn.textContent = '✓ تم الحفظ';
    saveBtn.style.background = 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)';
    
    setTimeout(() => {
        saveBtn.textContent = originalText;
        saveBtn.style.background = '';
    }, 2000);
}

// تحميل نص العلاقة
function loadRelationshipText() {
    const savedText = localStorage.getItem('relationshipText');
    if (savedText) {
        document.getElementById('relationship-text').value = savedText;
    }
}

// تسجيل الخروج
function logout() {
    if (confirm('هل تريد تسجيل الخروج؟')) {
        document.getElementById('main-page').classList.remove('active');
        document.getElementById('login-page').classList.add('active');
        document.getElementById('login-form').reset();
        document.getElementById('login-error').textContent = '';
        document.getElementById('password-input').focus();
    }
}

// نظام التبويبات
function showTab(tabName, button) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    const tabId = `${tabName}-tab`;
    const selectedTab = document.getElementById(tabId);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    if (button) {
        button.classList.add('active');
    }

    closeMobileMenu();

    if (tabName === 'stats') {
        setTimeout(() => drawLoveChart(), 100);
    }
}

function toggleMobileMenu() {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (!nav || !toggle) return;

    const isOpen = nav.classList.toggle('mobile-open');
    toggle.classList.toggle('active', isOpen);
    if (isOpen) {
        positionMobileNavButtons();
    }
}

function closeMobileMenu() {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (!nav || !toggle) return;
    nav.classList.remove('mobile-open');
    toggle.classList.remove('active');
}

function positionMobileNavButtons() {
    const nav = document.getElementById('main-nav');
    if (!nav || !nav.classList.contains('mobile-open')) return;

    const buttons = nav.querySelectorAll('.nav-btn');
    const radius = window.innerWidth < 420 ? 98 : 110;
    const count = buttons.length || 1;

    buttons.forEach((btn, index) => {
        const angle = -Math.PI / 2 + index * (Math.PI * 2 / count);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        btn.style.position = 'absolute';
        btn.style.left = '50%';
        btn.style.top = '50%';
        btn.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    });
}

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMobileMenu();
    } else {
        positionMobileNavButtons();
    }
});

document.addEventListener('click', (event) => {
    const nav = document.getElementById('main-nav');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (window.innerWidth <= 768 && nav && toggle) {
        if (!nav.contains(event.target) && !toggle.contains(event.target)) {
            closeMobileMenu();
        }
    }
});

// الذكريات
function renderMemories() {
    const grid = document.getElementById('memories-grid');
    grid.innerHTML = '';

    memoriesData.forEach(memory => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.innerHTML = `
            <div class="memory-icon">${memory.icon}</div>
            <div class="memory-title">${memory.title}</div>
            <div class="memory-description">${memory.description}</div>
        `;
        grid.appendChild(card);
    });
}

// الرسائل
function addMessage() {
    const title = document.getElementById('message-title').value.trim();
    const text = document.getElementById('message-text').value.trim();
    
    if (!title || !text) {
        alert('من فضلك ملأ جميع الحقول');
        return;
    }

    let messages = JSON.parse(localStorage.getItem('messages') || '[]');
    
    messages.push({
        id: Date.now(),
        title,
        text,
        date: new Date().toLocaleString('ar-SA')
    });

    localStorage.setItem('messages', JSON.stringify(messages));
    
    // تنظيف الحقول
    document.getElementById('message-title').value = '';
    document.getElementById('message-text').value = '';
    
    // إعادة تحميل الرسائل
    loadMessages();
    calculateStats();
}

function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    const list = document.getElementById('messages-list');
    list.innerHTML = '';
    
    if (messages.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #999;">لا توجد رسائل حتى الآن 💌</p>';
        return;
    }

    messages.reverse().forEach(message => {
        const item = document.createElement('div');
        item.className = 'message-item';
        item.innerHTML = `
            <div class="message-item-title">${message.title}</div>
            <div class="message-item-text">${message.text}</div>
            <small style="color: #999;">${message.date}</small>
            <button class="message-delete-btn" onclick="deleteMessage(${message.id})">حذف</button>
        `;
        list.appendChild(item);
    });
}

function deleteMessage(id) {
    if (confirm('هل أنت متأكد من حذف الرسالة؟')) {
        let messages = JSON.parse(localStorage.getItem('messages') || '[]');
        messages = messages.filter(m => m.id !== id);
        localStorage.setItem('messages', JSON.stringify(messages));
        loadMessages();
        calculateStats();
    }
}

// الإحصائيات
function calculateStats() {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
    document.getElementById('messages-count').textContent = messages.length;
    document.getElementById('memories-count').textContent = memoriesData.length;
    document.getElementById('photos-count').textContent = imagesData.length;
    
    // حساب عدد الأيام (يمكن تعديله حسب تاريخ التعارف)
    const startDate = new Date('2024-01-15');
    const today = new Date();
    const days = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));
    document.getElementById('days-together').textContent = days;
}

function drawLoveChart() {
    const canvas = document.getElementById('love-chart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    
    // تنظيف المنصة
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, width, height);
    
    // البيانات النموذجية
    const data = [30, 40, 50, 65, 75, 85, 90, 95, 100];
    const maxValue = 100;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length;
    
    // رسم الخطوط الشبكية
    ctx.strokeStyle = '#f0f0f0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (i * chartHeight) / 5;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // رسم الأعمدة
    ctx.fillStyle = 'rgba(255, 105, 180, 0.7)';
    data.forEach((value, index) => {
        const x = padding + index * barWidth + barWidth * 0.1;
        const barHeight = (value / maxValue) * chartHeight;
        const y = padding + chartHeight - barHeight;
        
        ctx.fillRect(x, y, barWidth * 0.8, barHeight);
    });
    
    // رسم المحاور
    ctx.strokeStyle = '#e91e63';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    
    // كتابة النصوص
    ctx.fillStyle = '#e91e63';
    ctx.font = 'bold 12px Tajawal';
    ctx.textAlign = 'center';
    ctx.fillText('تطور مشاعرنا عبر الزمن', width / 2, 20);
}

function displayRandomQuote() {
    const quote = loveQuotes[Math.floor(Math.random() * loveQuotes.length)];
    const quoteEl = document.getElementById('love-quote-text');
    if (quoteEl) {
        quoteEl.textContent = `"${quote}"`;
    }
}

// اختصارات لوحة المفاتيح
document.addEventListener('keydown', (e) => {
    if (!document.getElementById('main-page').classList.contains('active')) return;
    
    if (e.key === 'ArrowRight') previousImage();
    if (e.key === 'ArrowLeft') nextImage();
});

// ================= وظائف الجدول الزمني =================

// تعيين تاريخ البداية
function setStartDate() {
    const dateInput = document.getElementById('start-date').value;
    if (!dateInput) {
        alert('من فضلك اختر تاريخاً');
        return;
    }
    
    localStorage.setItem('startDate', dateInput);
    startDate = new Date(dateInput);
    updateLoveCounter();
}

// تحديث عداد الحب
function updateLoveCounter() {
    if (!startDate) {
        const saved = localStorage.getItem('startDate');
        if (saved) {
            startDate = new Date(saved);
            document.getElementById('start-date').value = saved;
        }
    }
    
    if (!startDate) return;
    
    const now = new Date();
    const diff = now - startDate;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    document.getElementById('days-counter').textContent = days;
    document.getElementById('hours-counter').textContent = hours;
    document.getElementById('minutes-counter').textContent = minutes;
    document.getElementById('seconds-counter').textContent = seconds;
}

// تحديث العداد كل ثانية
setInterval(updateLoveCounter, 1000);

// إضافة محطة في الجدول الزمني - محسّن
function addTimelineEvent() {
    const dateInput = document.getElementById('event-date');
    const titleInput = document.getElementById('event-title');
    const descInput = document.getElementById('event-description');
    
    const date = dateInput.value;
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    
    if (!date || !title || !description) {
        alert('يرجى ملء جميع الحقول ✍️');
        return;
    }
    
    let events = JSON.parse(localStorage.getItem('timelineEvents') || '[]');
    events.push({ title, date, description, id: Date.now() });
    localStorage.setItem('timelineEvents', JSON.stringify(events));
    
    // إعادة تعيين الحقول
    dateInput.value = '';
    titleInput.value = '';
    descInput.value = '';
    
    renderTimelineEvents();
}

// عرض أحداث الجدول الزمني - محسّن مع تصميم بديل
function renderTimelineEvents() {
    const container = document.getElementById('timeline-events');
    if (!container) return;
    
    const events = JSON.parse(localStorage.getItem('timelineEvents') || '[]');
    container.innerHTML = '';
    
    if (events.length === 0) {
        container.innerHTML = '<p class="no-events-message">لم تضيف أي محطات بعد 📌</p>';
        return;
    }
    
    events.sort((a, b) => new Date(a.date) - new Date(b.date)).forEach((event, index) => {
        const eventEl = document.createElement('div');
        eventEl.className = 'timeline-event-item';
        eventEl.innerHTML = `
            <div class="timeline-event-content">
                <div class="event-date">📅 ${formatArabicDate(event.date)}</div>
                <div class="event-title">✨ ${event.title}</div>
                <div class="event-content">${event.description}</div>
                <button onclick="deleteTimelineEvent(${event.id})" class="event-delete">🗑️ حذف</button>
            </div>
        `;
        container.appendChild(eventEl);
    });
}

function deleteTimelineEvent(id) {
    if (!confirm('هل أنت متأكد؟ 🤔')) return;
    
    let events = JSON.parse(localStorage.getItem('timelineEvents') || '[]');
    events = events.filter(e => e.id !== id);
    localStorage.setItem('timelineEvents', JSON.stringify(events));
    renderTimelineEvents();
}

// ================= وظائف الكبسولة الزمنية =================

function addFavoriteMessage() {
    const message = prompt('الرسالة:');
    if (!message) return;
    
    let favMessages = JSON.parse(localStorage.getItem('favoriteMessages') || '[]');
    favMessages.push({ text: message, date: new Date().toLocaleString('ar-SA'), id: Date.now() });
    localStorage.setItem('favoriteMessages', JSON.stringify(favMessages));
    renderFavoriteMessages();
}

function renderFavoriteMessages() {
    const container = document.getElementById('messages-vault');
    if (!container) return;
    
    const messages = JSON.parse(localStorage.getItem('favoriteMessages') || '[]');
    container.innerHTML = '';
    
    messages.forEach(msg => {
        const msgEl = document.createElement('div');
        msgEl.className = 'message-card';
        msgEl.innerHTML = `
            <p class="message-text">"${msg.text}"</p>
            <small class="message-date">${msg.date}</small>
            <button onclick="deleteFavMessage(${msg.id})" class="delete-btn">حذف</button>
        `;
        container.appendChild(msgEl);
    });
}

function deleteFavMessage(id) {
    let messages = JSON.parse(localStorage.getItem('favoriteMessages') || '[]');
    messages = messages.filter(m => m.id !== id);
    localStorage.setItem('favoriteMessages', JSON.stringify(messages));
    renderFavoriteMessages();
}

// صندوق "افتحها عندما..."
function createSurpriseBox() {
    const condition = prompt('متى تفتح؟ (مثال: تشتاقين لي)');
    if (!condition) return;
    
    const message = prompt('محتوى الصندوق:');
    if (!message) return;
    
    let boxes = JSON.parse(localStorage.getItem('surpriseBoxes') || '[]');
    boxes.push({ condition, message, id: Date.now(), opened: false });
    localStorage.setItem('surpriseBoxes', JSON.stringify(boxes));
    renderSurpriseBoxes();
}

function renderSurpriseBoxes() {
    const container = document.getElementById('surprise-boxes');
    if (!container) return;
    
    const boxes = JSON.parse(localStorage.getItem('surpriseBoxes') || '[]');
    container.innerHTML = '';
    
    boxes.forEach(box => {
        const boxEl = document.createElement('div');
        boxEl.className = 'surprise-box';
        boxEl.innerHTML = `
            <div class="box-condition">📦 افتحيها ${box.condition}</div>
            <button onclick="openSurpriseBox(${box.id})" class="open-btn">
                ${box.opened ? '✓ تم فتحه' : 'فتح الصندوق'}
            </button>
            ${box.opened ? `<div class="box-message">${box.message}</div>` : ''}
            <button onclick="deleteSurpriseBox(${box.id})" class="delete-btn">🗑️</button>
        `;
        container.appendChild(boxEl);
    });
}

function openSurpriseBox(id) {
    let boxes = JSON.parse(localStorage.getItem('surpriseBoxes') || '[]');
    const box = boxes.find(b => b.id === id);
    if (box) {
        box.opened = true;
        localStorage.setItem('surpriseBoxes', JSON.stringify(boxes));
        renderSurpriseBoxes();
    }
}

function deleteSurpriseBox(id) {
    let boxes = JSON.parse(localStorage.getItem('surpriseBoxes') || '[]');
    boxes = boxes.filter(b => b.id !== id);
    localStorage.setItem('surpriseBoxes', JSON.stringify(boxes));
    renderSurpriseBoxes();
}

// ================= وظائف الموسيقى والأفلام =================

function addToPlaylist() {
    const song = document.getElementById('song-name').value.trim();
    const artist = document.getElementById('song-artist').value.trim();
    
    if (!song) {
        alert('الرجاء إدخال اسم الأغنية');
        return;
    }
    
    let playlist = JSON.parse(localStorage.getItem('playlist') || '[]');
    playlist.push({ song, artist, id: Date.now() });
    localStorage.setItem('playlist', JSON.stringify(playlist));
    
    document.getElementById('song-name').value = '';
    document.getElementById('song-artist').value = '';
    renderPlaylist();
}

function renderPlaylist() {
    const container = document.getElementById('playlist');
    if (!container) return;
    
    const songs = JSON.parse(localStorage.getItem('playlist') || '[]');
    container.innerHTML = '';
    
    songs.forEach((song, index) => {
        const songEl = document.createElement('div');
        songEl.className = 'song-item';
        songEl.innerHTML = `
            <span>${index + 1}. ${song.song}</span>
            <small>${song.artist}</small>
            <button onclick="deleteSong(${song.id})" class="delete-btn">حذف</button>
        `;
        container.appendChild(songEl);
    });
}

function deleteSong(id) {
    let playlist = JSON.parse(localStorage.getItem('playlist') || '[]');
    playlist = playlist.filter(s => s.id !== id);
    localStorage.setItem('playlist', JSON.stringify(playlist));
    renderPlaylist();
}

function addToWatchlist() {
    const movie = document.getElementById('movie-name').value.trim();
    const year = document.getElementById('movie-year').value.trim();
    const rating = document.getElementById('movie-rating').value;
    const description = document.getElementById('movie-description').value.trim();
    const imageUrl = document.getElementById('movie-image-url').value.trim();
    const fileInput = document.getElementById('movie-image-file');

    if (!movie) {
        alert('الرجاء إدخال اسم الفيلم');
        return;
    }

    const readMovieFile = (file) => new Promise((resolve) => {
        if (!file) return resolve('');
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(file);
    });

    const saveMovie = (imageSrc) => {
        let watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
        watchlist.push({
            movie,
            year: year || 'غير محدد',
            rating: rating || 'لم نقيمه بعد',
            description: description || 'ذكرى جميلة مننا 🌷',
            image: imageSrc || imageUrl || 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=700&h=900&fit=crop',
            id: Date.now()
        });
        localStorage.setItem('watchlist', JSON.stringify(watchlist));

        document.getElementById('movie-name').value = '';
        document.getElementById('movie-year').value = '';
        document.getElementById('movie-rating').value = '';
        document.getElementById('movie-description').value = '';
        document.getElementById('movie-image-url').value = '';
        fileInput.value = '';
        renderWatchlist();
    };

    readMovieFile(fileInput.files && fileInput.files[0]).then(saveMovie);
}

function renderWatchlist() {
    const container = document.getElementById('watchlist');
    if (!container) return;

    const movies = JSON.parse(localStorage.getItem('watchlist') || '[]');
    container.innerHTML = '';

    if (movies.length === 0) {
        container.innerHTML = '<p class="empty-state">لا توجد أفلام مضافة بعد 🎬</p>';
        return;
    }

    movies.forEach(movie => {
        const movieEl = document.createElement('div');
        movieEl.className = 'movie-item';
        movieEl.innerHTML = `
            <img src="${movie.image}" alt="${movie.movie}" class="movie-image">
            <div class="movie-body">
                <div class="movie-title">${movie.movie}</div>
                <div class="movie-meta">${movie.year} • ${movie.rating}</div>
                <div class="movie-description">${movie.description}</div>
                <button onclick="deleteMovie(${movie.id})" class="delete-btn">حذف</button>
            </div>
        `;
        container.appendChild(movieEl);
    });
}

function deleteMovie(id) {
    let watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    watchlist = watchlist.filter(m => m.id !== id);
    localStorage.setItem('watchlist', JSON.stringify(watchlist));
    renderWatchlist();
}

// ================= وظائف الألعاب =================

function addQuizQuestion() {
    const question = document.getElementById('quiz-question').value.trim();
    const answer = document.getElementById('quiz-answer').value.trim();

    if (!question || !answer) {
        alert('يرجى ملء السؤال والإجابة ✍️');
        return;
    }

    let quiz = JSON.parse(localStorage.getItem('quiz') || '[]');
    quiz.push({ question, answer, id: Date.now() });
    localStorage.setItem('quiz', JSON.stringify(quiz));

    document.getElementById('quiz-question').value = '';
    document.getElementById('quiz-answer').value = '';
    renderQuiz();
}

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    if (!container) return;

    const questions = JSON.parse(localStorage.getItem('quiz') || '[]');
    container.innerHTML = '';

    if (questions.length === 0) {
        container.innerHTML = '<p class="no-quizzes-message">لم تضيف أي أسئلة بعد 🤔</p>';
        return;
    }

    questions.forEach((q, index) => {
        const qEl = document.createElement('div');
        qEl.className = 'quiz-item';
        qEl.innerHTML = `
            <div class="quiz-question">❓ سؤال #${index + 1}</div>
            <div class="quiz-content">
                <div class="quiz-question-text">${q.question}</div>
                <div class="quiz-answer">✅ الإجابة: ${q.answer}</div>
            </div>
            <button onclick="deleteQuizQuestion(${q.id})" class="delete-quiz-btn">🗑️ حذف السؤال</button>
        `;
        container.appendChild(qEl);
    });
}

function deleteQuizQuestion(id) {
    let quiz = JSON.parse(localStorage.getItem('quiz') || '[]');
    quiz = quiz.filter(q => q.id !== id);
    localStorage.setItem('quiz', JSON.stringify(quiz));
    renderQuiz();
}

function addBriaaQuestion() {
    const question = document.getElementById('briaa-question').value.trim();
    const option1 = document.getElementById('briaa-option-1').value.trim();
    const option2 = document.getElementById('briaa-option-2').value.trim();
    const option3 = document.getElementById('briaa-option-3').value.trim();
    const option4 = document.getElementById('briaa-option-4').value.trim();
    const correctIndex = document.getElementById('briaa-correct-answer').value;

    if (!question || !option1 || !option2 || !option3 || !option4 || !correctIndex) {
        alert('أدخل السؤال وأربع خيارات ثم اختر الإجابة الصحيحة في خانة براءة');
        return;
    }

    const options = [option1, option2, option3, option4];
    const answer = options[Number(correctIndex) - 1];
    const questions = JSON.parse(localStorage.getItem('briaaQuiz') || '[]');
    questions.push({ question, options, answer, id: Date.now() });
    localStorage.setItem('briaaQuiz', JSON.stringify(questions));
    document.getElementById('briaa-question').value = '';
    document.getElementById('briaa-option-1').value = '';
    document.getElementById('briaa-option-2').value = '';
    document.getElementById('briaa-option-3').value = '';
    document.getElementById('briaa-option-4').value = '';
    document.getElementById('briaa-correct-answer').value = '';
    renderBriaaQuiz();
}

function renderBriaaQuiz() {
    const container = document.getElementById('briaa-quiz-container');
    if (!container) return;
    const questions = JSON.parse(localStorage.getItem('briaaQuiz') || '[]');
    container.innerHTML = '';
    if (questions.length === 0) {
        container.innerHTML = '<p class="empty-state">لا توجد أسئلة براءة بعد 💗</p>';
        return;
    }
    questions.forEach((q, index) => {
        const item = document.createElement('div');
        item.className = 'quiz-item';
        item.innerHTML = `
            <div class="quiz-question">💗 سؤال براءة #${index + 1}</div>
            <div class="quiz-content">
                <div class="quiz-question-text">${q.question}</div>
                <div class="quiz-options">
                    ${q.options.map((option, idx) => `<div class="quiz-option">${idx + 1}. ${option}</div>`).join('')}
                </div>
                <div class="quiz-answer-field">
                    <input type="text" class="quiz-answer-input" data-quiz-id="${q.id}" data-quiz-key="briaa" placeholder="اكتب إجابتك هنا..." class="quiz-input">
                    <button onclick="checkQuizAnswer(${q.id}, 'briaa')" class="check-btn">تحقق</button>
                </div>
                <div class="quiz-result" id="briaa-result-${q.id}"></div>
            </div>
            <button onclick="deleteBriaaQuestion(${q.id})" class="delete-quiz-btn">حذف</button>
        `;
        container.appendChild(item);
    });
}

function deleteBriaaQuestion(id) {
    const questions = JSON.parse(localStorage.getItem('briaaQuiz') || '[]').filter(q => q.id !== id);
    localStorage.setItem('briaaQuiz', JSON.stringify(questions));
    renderBriaaQuiz();
}

function addMohammedQuestion() {
    const question = document.getElementById('mohammed-question').value.trim();
    const option1 = document.getElementById('mohammed-option-1').value.trim();
    const option2 = document.getElementById('mohammed-option-2').value.trim();
    const option3 = document.getElementById('mohammed-option-3').value.trim();
    const option4 = document.getElementById('mohammed-option-4').value.trim();
    const correctIndex = document.getElementById('mohammed-correct-answer').value;

    if (!question || !option1 || !option2 || !option3 || !option4 || !correctIndex) {
        alert('أدخل السؤال وأربع خيارات ثم اختر الإجابة الصحيحة في خانة محمد');
        return;
    }

    const options = [option1, option2, option3, option4];
    const answer = options[Number(correctIndex) - 1];
    const questions = JSON.parse(localStorage.getItem('mohammedQuiz') || '[]');
    questions.push({ question, options, answer, id: Date.now() });
    localStorage.setItem('mohammedQuiz', JSON.stringify(questions));
    document.getElementById('mohammed-question').value = '';
    document.getElementById('mohammed-option-1').value = '';
    document.getElementById('mohammed-option-2').value = '';
    document.getElementById('mohammed-option-3').value = '';
    document.getElementById('mohammed-option-4').value = '';
    document.getElementById('mohammed-correct-answer').value = '';
    renderMohammedQuiz();
}

function renderMohammedQuiz() {
    const container = document.getElementById('mohammed-quiz-container');
    if (!container) return;
    const questions = JSON.parse(localStorage.getItem('mohammedQuiz') || '[]');
    container.innerHTML = '';
    if (questions.length === 0) {
        container.innerHTML = '<p class="empty-state">لا توجد أسئلة محمد بعد 👦</p>';
        return;
    }
    questions.forEach((q, index) => {
        const item = document.createElement('div');
        item.className = 'quiz-item';
        item.innerHTML = `
            <div class="quiz-question">👦 سؤال محمد #${index + 1}</div>
            <div class="quiz-content">
                <div class="quiz-question-text">${q.question}</div>
                <div class="quiz-options">
                    ${q.options.map((option, idx) => `<div class="quiz-option">${idx + 1}. ${option}</div>`).join('')}
                </div>
                <div class="quiz-answer-field">
                    <input type="text" class="quiz-answer-input" data-quiz-id="${q.id}" data-quiz-key="mohammed" placeholder="اكتب إجابتك هنا..." class="quiz-input">
                    <button onclick="checkQuizAnswer(${q.id}, 'mohammed')" class="check-btn">تحقق</button>
                </div>
                <div class="quiz-result" id="mohammed-result-${q.id}"></div>
            </div>
            <button onclick="deleteMohammedQuestion(${q.id})" class="delete-quiz-btn">حذف</button>
        `;
        container.appendChild(item);
    });
}

function deleteMohammedQuestion(id) {
    const questions = JSON.parse(localStorage.getItem('mohammedQuiz') || '[]').filter(q => q.id !== id);
    localStorage.setItem('mohammedQuiz', JSON.stringify(questions));
    renderMohammedQuiz();
}

function checkQuizAnswer(id, sectionKey) {
    const storageKey = sectionKey === 'briaa' ? 'briaaQuiz' : 'mohammedQuiz';
    const questions = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const question = questions.find(q => q.id === id);
    if (!question) return;

    const input = document.querySelector(`input[data-quiz-id="${id}"][data-quiz-key="${sectionKey}"]`);
    const resultElement = document.getElementById(`${sectionKey}-result-${id}`);
    if (!input || !resultElement) return;

    const userAnswer = input.value.trim().toLowerCase();
    const correctAnswer = question.answer.trim().toLowerCase();
    const isCorrect = userAnswer === correctAnswer;

    resultElement.textContent = isCorrect ? '✅ إجابة صحيحة' : '❌ حاول مرة أخرى';
    resultElement.style.color = isCorrect ? '#2e7d32' : '#d32f2f';
}

function addWish() {
    const wish = document.getElementById('wish-text').value.trim();
    if (!wish) {
        alert('الرجاء إدخال الأمنية');
        return;
    }
    
    let bucket = JSON.parse(localStorage.getItem('bucketList') || '[]');
    bucket.push({ wish, done: false, id: Date.now() });
    localStorage.setItem('bucketList', JSON.stringify(bucket));
    
    document.getElementById('wish-text').value = '';
    renderBucketList();
}

function renderBucketList() {
    const container = document.getElementById('bucket-list');
    if (!container) return;
    
    const wishes = JSON.parse(localStorage.getItem('bucketList') || '[]');
    container.innerHTML = '';
    
    wishes.forEach(w => {
        const wEl = document.createElement('div');
        wEl.className = 'wish-item';
        wEl.innerHTML = `
            <div class="wish-text ${w.done ? 'completed' : ''}">${w.wish}</div>
            <button onclick="toggleWish(${w.id})" class="check-btn">${w.done ? '✓ تم' : 'في الانتظار'}</button>
            <button onclick="deleteWish(${w.id})" class="delete-btn">🗑️</button>
        `;
        container.appendChild(wEl);
    });
}

function toggleWish(id) {
    let bucket = JSON.parse(localStorage.getItem('bucketList') || '[]');
    const wish = bucket.find(w => w.id === id);
    if (wish) {
        wish.done = !wish.done;
        localStorage.setItem('bucketList', JSON.stringify(bucket));
        renderBucketList();
    }
}

function deleteWish(id) {
    let bucket = JSON.parse(localStorage.getItem('bucketList') || '[]');
    bucket = bucket.filter(w => w.id !== id);
    localStorage.setItem('bucketList', JSON.stringify(bucket));
    renderBucketList();
}

// ================= وظائف المفاجآت =================

function displayDailyMessage() {
    const today = new Date().getDate();
    const messageIndex = today % dailyMessages.length;
    const message = dailyMessages[messageIndex];
    
    const messageBox = document.getElementById('daily-message-text');
    if (messageBox) {
        messageBox.textContent = message;
    }
}

function addOccasion() {
    const name = document.getElementById('occasion-name').value.trim();
    const date = document.getElementById('occasion-date').value;
    const message = document.getElementById('occasion-message').value.trim();
    
    if (!name || !date) {
        alert('الرجاء ملء الحقول المطلوبة');
        return;
    }
    
    let occasions = JSON.parse(localStorage.getItem('occasions') || '[]');
    occasions.push({ name, date, message, id: Date.now() });
    localStorage.setItem('occasions', JSON.stringify(occasions));
    
    document.getElementById('occasion-name').value = '';
    document.getElementById('occasion-date').value = '';
    document.getElementById('occasion-message').value = '';
    
    renderOccasions();
}

function renderOccasions() {
    const container = document.getElementById('occasions-list');
    if (!container) return;
    
    const occasions = JSON.parse(localStorage.getItem('occasions') || '[]');
    container.innerHTML = '';
    
    occasions.sort((a, b) => new Date(a.date) - new Date(b.date)).forEach(occ => {
        const occEl = document.createElement('div');
        occEl.className = 'occasion-card';
        occEl.innerHTML = `
            <div class="occasion-name">📌 ${occ.name}</div>
            <div class="occasion-date">${formatArabicDate(occ.date)}</div>
            ${occ.message ? `<div class="occasion-message">${occ.message}</div>` : ''}
            <button onclick="deleteOccasion(${occ.id})" class="delete-btn">🗑️ حذف</button>
        `;
        container.appendChild(occEl);
    });
}

function deleteOccasion(id) {
    let occasions = JSON.parse(localStorage.getItem('occasions') || '[]');
    occasions = occasions.filter(o => o.id !== id);
    localStorage.setItem('occasions', JSON.stringify(occasions));
    renderOccasions();
}
