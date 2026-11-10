//array of products
const products=[
    {
        id:1, 
        name:"Wireless Bluetooth Headphones",
        Description:"Wireless Bluetooth headphones with noise cancellation and long battery life.",
        Price:199.99,
        Category:"electronics",
        image: "/Naunihal-Singh/activity-7/images/headphones.jpg"
    },
    {
        id:2,
        name:"organic Cotton T-Shirt",
        Description:"Soft and breathable organic cotton t-shirt available in various colors.",
        Price:29.99,
        Category:"clothing",
        image: "/Naunihal-Singh/activity-7/images/tshirt.jpg"
    },
    {
        id:3,
        name:"Stainless Steel Water Bottle",
        Description:"Durable stainless steel water bottle with a leak-proof lid.",
        Price:24.99,
        Category:"home",
        image: "/Naunihal-Singh/activity-7/images/waterbottle.jpg"
    },
    {
        id:4,
        name:"Smart Fitness Tracker",
        Description:"Track your fitness goals with this sleek and feature-packed smart fitness tracker.",
        Price:149.99,
        Category:"electronics",
        image: "/Naunihal-Singh/activity-7/images/tracker.jpg"
    },
    {
        id:5,
        name:"Leather Wallet",
        Description:"Premium leather wallet with multiple card slots and a sleek design.",
        Price:49.99,
        Category:"clothing",
        image: "/Naunihal-Singh/activity-7/images/wallet.jpg"
    }
]

const searchInput = document.getElementById("search-input");
const categoryInput = document.getElementById("categoryFilter");
const clearFilterButton = document.getElementById("clearFiltersBtn");
const productGrid = document.getElementById("product-grid");
const resultsCount = document.getElementById("resultsCount");

// holds current category and filter 
let filters = { search:"", Category:"all"};

//create card for one product per call
function createProductCard({name, Description, Price, Category, image}) 
{
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
        <img src="${image}" alt="${name}" class="product-image">
        <h3 class="product-name">${name}</h3>
        <p class="product-description">${Description}</p>
        <p class="product-price">Price: $${Price.toFixed(2)}</p>
        <p class="product-category">Category: ${Category}</p>
    `;

    return card;
}

function displayProducts(productsToShow)
{
    productGrid.innerHTML ="";

    if (productsToShow.length ===0)
    {
        const message = document.createElement("p");
        message.className="no-results";
        message.textContent="No Products match your search or filter";
        productGrid.appendChild(message);
    }

    productsToShow.forEach((product)=>{
        productGrid.appendChild(createProductCard(product));
    });

    updateResultsCount(productsToShow);
    console.log(`Displayed ${productsToShow.length} of %${products.length} products`);
}

function updateResultsCount(productsToShow)
{
    const count = productsToShow.length;
    const total = productsToShow.reduce((sum, product)=> sum + product.Price, 0);
    const summary = count ===products.length?`all ${count} products`:`${count} of ${products.length} productd`;

    resultsCount.textContent = `Showing ${summary}, Total $${total.toFixed(2)}`;
}


function searchProducts(productList, searchTerm)
{
    const term = searchTerm.trim().toLowerCase();

    if (term ==="")
    {
        return productList;
    }
    return productList.filter(product => 
        product.name.toLowerCase().includes(term) || product.Description.toLowerCase().includes(term),);
}

function filterByCategory(productList, category)
{
    if (category === "all")
    {
        return productList;
    }

    return productList.filter(product => product.Category === category);
}

function applyFilters()
{
    console.log("Applying filters:", filters);

    const matchingSearch = searchProducts(products, filters.search);
    const matching = filterByCategory(matchingSearch, filters.Category);
    displayProducts(matching);
}


function handleSearch()
{
    filters = {...filters, search: searchInput.value};
    applyFilters();
}

function handleCategoryChange()
{
    filters={...filters, Category: categoryInput.value};
    applyFilters();
}

function clearFilters()
{
    filters = {search:"", Category:"all"};
    searchInput.value="";
    categoryInput.value="all";
    applyFilters();
}

// attaching listeners and calling appropriate functions
searchInput.addEventListener("input", handleSearch);
categoryFilter.addEventListener("change", handleCategoryChange);
clearFilterButton.addEventListener("click", clearFilters);

//initial display of products
displayProducts(products);

//confirm application loaded
console.log("Product catalog application loaded successfully");