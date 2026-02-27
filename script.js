const products = [
    { id: 1, name: "أسمنت أسمر العسكري", price: 3900, img: "1772101763493.png", unit: "طن", type: "main", desc: "أقوى أنواع الأسمنت للخرسانة والأساسات الصعبة." },
    { id: 2, name: "أسمنت أبيض سوبر سيناء", price: 6600, img: "1772108604470.png", unit: "طن", type: "main", desc: "بياض ناصع وقوة تحمل للواجهات والديكورات." },
    { id: 3, name: "جبس نجمة سيناء", price: 3000, img: "1772102309114.png", unit: "طن", type: "main", desc: "جبس سريع التصلب وممتاز لأعمال المحارة." },
    { id: 4, name: "جبس المعمار", price: 2500, img: "1772103413723.png", unit: "طن", type: "main", desc: "جبس اقتصادي عالي الجودة لجميع الأغراض." },
    { id: 5, name: "جير مطفي طرة", price: 2250, img: "1772104038503.png", unit: "طن", type: "main", desc: "جير مطفي ممتاز لأعمال البناء التقليدية." },
    { id: 6, name: "حديد تسليح", price: 36000, img: "1772098405611.png", unit: "طن", type: "main", desc: "حديد تسليح مطابق للمواصفات الهندسية لجميع المنشآت." },
    { id: 7, name: "حديد سلاسل", price: 40000, img: "1772094259154.png", unit: "طن", type: "main", desc: "حديد سلاسل شديد المتانة للشدادات والمقاولات." },
    { id: 8, name: "طوب أبيض (أجري)", price: 2300, img: "1772096544841.png", unit: "1000 طوبة", type: "main", desc: "طوب خفيف الوزن وعازل ممتاز للحرارة والصوت." },
    { id: 9, name: "طوب أحمر", price: 1600, img: "1772096797178.png", unit: "1000 طوبة", type: "main", desc: "الطوب الأحمر الكلاسيكي للبناء المتين." },
    { id: 10, name: "زلط ثن", price: 400, img: "1772110754920.png", unit: "متر", type: "main", desc: "زلط نظيف للخلطات الخرسانية." },
    { id: 11, name: "شكارة أسمنت أسمر", price: 195, img: "1772101763493.png", unit: "شكارة", type: "retail", desc: "شكارة أسمنت العسكري (تجزئة)." },
    { id: 12, name: "شكارة أسمنت أبيض", price: 265, img: "1772108604470.png", unit: "شكارة", type: "retail", desc: "شكارة أسمنت أبيض سيناء (تجزئة)." },
    { id: 13, name: "شكارة جبس نجمة", price: 90, img: "1772102309114.png", unit: "شكارة", type: "retail", desc: "شكارة جبس نجمة سيناء (تجزئة)." },
    { id: 14, name: "شكارة جبس معمار", price: 75, img: "1772103413723.png", unit: "شكارة", type: "retail", desc: "شكارة جبس المعمار (تجزئة)." },
    { id: 15, name: "شكارة جير", price: 45, img: "1772104038503.png", unit: "شكارة", type: "retail", desc: "شكارة جير طرة مطفي (تجزئة)." },
    { id: 16, name: "عتب (120سم)", price: 120, img: "1772113643987.png", unit: "قطعة", type: "retail", desc: "عتب خرساني جاهز ومتين للأبواب والشبابيك." }
];

let cartList = [];
const msg1 = "أهلاً وسهلاً.. محلات الحاج سلمي لمواد البناء .يومكو سعيد";
const msg2 = "شد السلك بسرعة خلينا نفتح المحل!";
let charIdx = 0;

function typeWriter(text, callback) {
    if (charIdx < text.length) {
        document.getElementById("robot-message").innerHTML += text.charAt(charIdx);
        charIdx++; setTimeout(() => typeWriter(text, callback), 45);
    } else if (callback) { setTimeout(callback, 800); }
}

window.onload = () => {
    typeWriter(msg1, () => {
        document.getElementById("robot-message").innerHTML = ""; charIdx = 0;
        typeWriter(msg2, () => {
            document.getElementById("lamp-container").classList.remove("hidden");
        });
    });
    renderPage();
};

const cord = document.getElementById("main-cord");
cord.addEventListener("mouseup", () => {
    document.getElementById("bulb-element").classList.add("on");
    const tl = gsap.timeline();
    tl.to("#intro-overlay", { duration: 0.5, opacity: 0, display: "none" })
      .set("#main-content", { display: "block" })
      .to("#main-content", { duration: 0.5, opacity: 1 });
});

function renderPage() {
    document.getElementById("main-grid").innerHTML = "";
    document.getElementById("retail-grid").innerHTML = "";
    products.forEach(p => {
        const cardHTML = `
            <div class="item-card" onclick="openFolder(${p.id})">
                <img src="${p.img}" alt="${p.name}">
                <h3>${p.name}</h3>
                <p style="color:#e91e63; font-weight:bold; font-size:18px;">السعر: <b>${p.price}</b> ج.م</p>
                
                <div class="qty-box" onclick="event.stopPropagation()">
                    <button class="qty-btn" onclick="changeQty(${p.id}, -1)">-</button>
                    <span id="qty-${p.id}" class="qty-val">1</span>
                    <button class="qty-btn" onclick="changeQty(${p.id}, 1)">+</button>
                </div>

                <button class="buy-btn" onclick="event.stopPropagation(); addToCart(${p.id})">أضف للسلة 🛒</button>
            </div>`;
        const target = p.type === "main" ? "main-grid" : "retail-grid";
        document.getElementById(target).innerHTML += cardHTML;
    });
}

function changeQty(id, delta) {
    const el = document.getElementById(`qty-${id}`);
    let val = parseInt(el.innerText) + delta;
    if (val < 1) val = 1;
    el.innerText = val;
}

function openFolder(id) {
    const p = products.find(i => i.id === id);
    document.getElementById("product-folder-content").innerHTML = `
        <img src="${p.img}" style="width:100%; height:180px; object-fit:contain; border-radius:10px; margin-bottom:10px;">
        <h2 style="color:#4e54c8; margin-bottom:10px;">${p.name}</h2>
        <p style="color:#555; font-size:16px; margin-bottom:15px;">${p.desc}</p>
        <p style="font-size:22px; color:#e91e63; font-weight:bold; margin-bottom:15px;">السعر: <b>${p.price} ج.م</b> / ${p.unit}</p>
        <button class="buy-btn" style="padding:15px; font-size:18px;" onclick="addToCart(${p.id}, true); closeDetails();">أضف للطلبية الآن</button>
    `;
    document.getElementById("details-modal").classList.remove("hidden");
    gsap.from(".details-view", { duration: 0.3, scale: 0.8, opacity: 0, ease: "back" });
}

function closeDetails() {
    document.getElementById("details-modal").classList.add("hidden");
}
document.getElementById("close-details-btn").onclick = closeDetails;

function addToCart(pid, fromModal = false) {
    const p = products.find(i => i.id === pid);
    const qtyElement = document.getElementById(`qty-${pid}`);
    const qtyToAdd = (fromModal || !qtyElement) ? 1 : parseInt(qtyElement.innerText);

    const existingItem = cartList.find(item => item.id === pid);
    if (existingItem) {
        existingItem.qty += qtyToAdd;
    } else {
        cartList.push({ ...p, qty: qtyToAdd });
    }

    updateCartCounter();
    showSuccessModal(p, qtyToAdd);
}

function showSuccessModal(product, qty) {
    const container = document.getElementById("success-product-details");
    const total = product.price * qty;
    
    container.innerHTML = `
        <img src="${product.img}" style="width: 80px; height: 80px; object-fit: contain; border-radius: 8px; border: 1px solid #ccc;">
        <div style="text-align: right; flex-grow: 1; margin-right: 15px;">
            <strong style="color: #333; font-size: 16px;">${product.name}</strong><br>
            <span style="color: #666; font-size: 15px;">الكمية المضافة: ${qty} ${product.unit}</span><br>
            <strong style="color: #e91e63; font-size: 16px;">الإجمالي: ${total} ج.م</strong>
        </div>
    `;
    document.getElementById("success-modal").classList.remove("hidden");
}

function closeSuccessModal() {
    document.getElementById("success-modal").classList.add("hidden");
}

function updateCartCounter() {
    document.getElementById("cart-counter").innerText = cartList.reduce((sum, item) => sum + item.qty, 0);
}

function openCart() {
    const list = document.getElementById("items-in-cart");
    list.innerHTML = "";
    let sum = 0;
    
    if (cartList.length === 0) {
        list.innerHTML = "<p style='color:#888; font-size:18px;'>السلة فاضية حالياً</p>";
    } else {
        cartList.forEach((it, idx) => {
            const itemTotal = it.price * it.qty;
            sum += itemTotal;
            list.innerHTML += `
            <div class="cart-row">
                <img src="${it.img}">
                <div style="flex-grow:1; text-align:right; padding-right:10px;">
                    <strong style="font-size:16px;">${it.name}</strong><br>
                    <span style="font-size:14px; color:#666;">الكمية: ${it.qty}</span>
                </div>
                <div style="text-align:left;">
                    <strong style="color:#4e54c8;">${itemTotal} ج.م</strong><br>
                    <button onclick="del(${idx})" style="color:red; background:none; border:none; cursor:pointer; font-size:14px; margin-top:5px;">🗑️ مسح</button>
                </div>
            </div>`;
        });
    }
    document.getElementById("total-val").innerText = sum;
    document.getElementById("cart-window").classList.remove("hidden");
}

function closeCart() { document.getElementById("cart-window").classList.add("hidden"); }
document.getElementById("close-cart-btn").onclick = closeCart;

function del(i) { 
    cartList.splice(i, 1); 
    updateCartCounter();
    openCart(); 
}

// 🌟 زرار إرسال الطلب مربوط بالواتساب دلوقتي 🌟
document.getElementById("order-submit").onclick = () => {
    const phone = document.getElementById("client-tel").value;
    if (phone.length < 11) { alert("❌ اكتب رقم الموبايل (11 رقم) عشان نعرف نتواصل معاك!"); return; }
    if (cartList.length === 0) { alert("❌ السلة فاضية يا هندسة!"); return; }

    let orderDetails = "";
    cartList.forEach(item => {
        orderDetails += `\n🔸 ${item.name} (الكمية: ${item.qty} ${item.unit})`;
    });

    const total = document.getElementById("total-val").innerText;

    const whatsappMessage = `*طلب جديد من موقع الحاج سلمي 🏗️*\n\n*📞 رقم العميل للتواصل:* ${phone}\n\n*🛒 الطلبات:*${orderDetails}\n\n*💰 الإجمالي:* ${total} ج.م\n\n-------------------\nشكراً لثقتكم بنا!`;

    const myWhatsappNumber = "201016833267"; 
    const whatsappURL = `https://wa.me/${myWhatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // يفتح الواتساب في صفحة جديدة
    window.open(whatsappURL, "_blank");

    // يصفر السلة بعد ما يبعت
    cartList = []; 
    updateCartCounter();
    closeCart();
};