// مصفوفة تحتوي على بيانات العقارات بشكل ديناميكي
const properties = [
    {
        id: 1,
        title: "شقة فاخرة مطلة على الجبل",
        type: "apartment",
        city: "tetouan",
        price: "450,000 درهم",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "فيلا حديثة مع مسبح خاص",
        type: "villa",
        city: "tangier",
        price: "2,300,000 درهم",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "شقة مريحة قريبة من وسط المدينة",
        type: "apartment",
        city: "tetouan",
        price: "350,000 درهم",
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "فيلا راقية تطل على البحر",
        type: "villa",
        city: "tangier",
        price: "3,500,000 درهم",
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80"
    }
];

const container = document.getElementById('properties-container');
const typeFilter = document.getElementById('type-filter');
const cityFilter = document.getElementById('city-filter');
const searchBtn = document.getElementById('search-btn');

// دالة لعرض العقارات في الصفحة
function displayProperties(filteredProperties) {
    container.innerHTML = '';
    
    if(filteredProperties.length === 0) {
        container.innerHTML = '<p style="text-align:center; grid-column: 1/-1; color:#7f8c8d;">عذراً، لا توجد عقارات تطابق بحثك.</p>';
        return;
    }

    filteredProperties.forEach(property => {
        const card = document.createElement('div');
        card.classList.add('property-card');
        
        card.innerHTML = `
            <img src="${property.image}" alt="${property.title}">
            <div class="property-details">
                <div class="property-price">${property.price}</div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">📍 ${property.city === 'tetouan' ? 'تطوان' : 'طنجة'}</div>
            </div>
        `;
        container.appendChild(card);
    });
}

// دالة الفلترة عند الضغط على زر البحث
function filterProperties() {
    const selectedType = typeFilter.value;
    const selectedCity = cityFilter.value;

    const filtered = properties.filter(property => {
        const matchesType = selectedType === 'all' || property.type === selectedType;
        const matchesCity = selectedCity === 'all' || property.city === selectedCity;
        return matchesType && matchesCity;
    });

    displayProperties(filtered);
}

// تشغيل العرض الأولي عند تحميل الصفحة
displayProperties(properties);

// ربط زر البحث بالدالة
searchBtn.addEventListener('click', filterProperties);