document.getElementById("best-product-cards");

async function loadProducts() {
    try {
        const response = await fetch('products.json'); // جلب الملف
        const data = await response.json(); // تحويله لكائن جافاسكربت
        
        displayProducts(data.products); // إرسال المنتجات لدالة العرض
    } catch (error) {
        console.error("خطأ في تحميل البيانات:", error);
    }
}

function displayProducts(products) {
    const productsContainer = document.getElementById("best-product-card");
    productsContainer.innerHTML = ""; // مسح المحتوى القديم

    products.forEach(product => {
        const productCard = document.createElement("div");
        productCard.classList.add("best-product-card");

        productCard.innerHTML = `
            <div class="content-of-card">
                <div class="card-image">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <div class="card-text">
                    <h3 class="card-title">${product.title}</h3>
                    <p class="card-description">${product.description}</p>
                    <div class="card-price">
                        <span class="price-before-discount">$${product.priceBeforeDiscount}</span>
                        <span class="price-after-discount">$${product.priceAfterDiscount}</span>
                    </div>
                    <div class="card-rating">
                        <span class="rating-stars">${getStars(product.rating)}</span>
                        <span class="rating-number">${product.rating}</span>
                    </div>
                    <button class="add-to-cart-btn" data-product-id="${product.id}">Add to Cart</button>
                </div>
            </div>
        `;

        productsContainer.appendChild(productCard);
    });
}

function getStars(rating) {
    let stars = "";
    for (let i = 1; i <= 5; i++) {
        // إذا كان رقم النجمة الحالي أقل من أو يساوي التقييم، نضع نجمة ملونة
        if (i <= rating) {
            stars += '<span style="color: gold;">★</span>';
        } else {
            // وإلا نضع نجمة فارغة/رمادية
            stars += '<span style="color: lightgray;">★</span>';
        }
    }
    return stars;
}

// تحميل المنتجات عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", loadProducts);
