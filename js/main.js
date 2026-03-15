/* عرض المحلات */
const storesContainer = document.getElementById("storesContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const mainSearch = document.getElementById("mainSearch");
const searchBtn = document.getElementById("searchBtn");

function displayStores(list){
  if(!storesContainer) return;
  storesContainer.innerHTML = "";
  list.forEach(s=>{
    storesContainer.innerHTML += `
      <div class="card" onclick="openStore(${s.id})">
        <img src="${s.logo}">
        <h3>${s.name}</h3>
      </div>
    `;
  });
}

/* عرض المحلات عند فتح الصفحة */
if(storesContainer){
  // تحقق لو فيه بحث من الصفحة الرئيسية
  const searchQuery = localStorage.getItem("searchQuery");
  let initialList = stores;

  if(searchQuery){
    initialList = stores.filter(s =>
      s.name.toLowerCase().includes(searchQuery) ||
      s.category.toLowerCase().includes(searchQuery)
    );
    localStorage.removeItem("searchQuery");
  }

  displayStores(initialList);
}


/* البحث والفلترة داخل صفحة المحلات */
if(searchInput){
  searchInput.addEventListener("input", ()=>{
    const query = searchInput.value.toLowerCase();
    const catValue = categoryFilter.value;
    let filtered = stores.filter(s => s.name.toLowerCase().includes(query));

    if(catValue !== "all"){
      filtered = filtered.filter(s => s.category === catValue);
    }

    displayStores(filtered);
  });
}

if(categoryFilter){
  categoryFilter.addEventListener("change", ()=>{
    const catValue = categoryFilter.value;
    const query = searchInput.value.toLowerCase();
    let filtered = stores;

    if(catValue !== "all"){
      filtered = filtered.filter(s => s.category === catValue);
    }

    if(query){
      filtered = filtered.filter(s => s.name.toLowerCase().includes(query));
    }

    displayStores(filtered);
  });
}

/* البحث من الصفحة الرئيسية */
if(searchBtn){
  searchBtn.addEventListener("click", ()=>{
    const query = mainSearch.value.toLowerCase();
    if(!query) return;

    localStorage.setItem("searchQuery", query);
    window.location.href = "pages/stores.html";
  });
}

/* البحث بالإنتر */
if(mainSearch){
  mainSearch.addEventListener("keydown", (e)=>{
    if(e.key === "Enter"){
      const query = mainSearch.value.toLowerCase();
      if(!query) return;

      localStorage.setItem("searchQuery", query);
      window.location.href = "pages/stores.html";
    }
  });
}


/* فتح صفحة المحل */
function openStore(id){
  localStorage.setItem("storeId", id);
  window.location.href = "store.html";
}

/* عرض المنتجات داخل كل محل */
const productsContainer = document.getElementById("productsContainer");
if(productsContainer){
  const id = localStorage.getItem("storeId");
  const store = stores.find(s => s.id == id);

  document.getElementById("storeName").innerText = store.name;
  document.getElementById("storeLogo").src = store.logo;

  store.products.forEach(p=>{
    productsContainer.innerHTML += `
      <div class="card">
        <h4>${p.name}</h4>
        <p>${p.price} جنيه</p>
        <button onclick="addToCart('${p.name}',${p.price})">إضافة</button>
      </div>
    `;
  });
}

/* السلة */
function addToCart(name,price){
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({name,price});
  localStorage.setItem("cart", JSON.stringify(cart));
}

/* عرض محتويات السلة */
const cartDiv = document.getElementById("cartItems");
if(cartDiv){
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.forEach(i=>{
    cartDiv.innerHTML += `<div class="card">${i.name} - ${i.price} جنيه</div>`;
  });
}
