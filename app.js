const ecomeData = [
    {
        name: "Burger",
        Category: "Fast Food",
        price: 350,
        img: "https://static.vecteezy.com/system/resources/previews/030/683/548/large_2x/burgers-high-quality-4k-hdr-free-photo.jpg"
    },
    {
        name: "Pizza",
        Category: "Fast Food",
        price: 800,
        img: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },
    {
        name: "Sandwich",
        Category: "Snacks",
        price: 250,
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    },
      {
        name: "Sandwich",
        Category: "Snacks",
        price: 250,
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    },
      {
        name: "Sandwich",
        Category: "Snacks",
        price: 250,
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    },
      {
        name: "Sandwich",
        Category: "Snacks",
        price: 250,
        img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af"
    }
];

const ShowContainer = document.getElementById("ShowData");

function ShowEcomeCard() {
    ShowContainer.innerHTML = "";

    ecomeData.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("Card");

        card.innerHTML = `
            <div class="image-wrapper">
                <img src="${item.img}" alt="${item.name}">
            </div>

            <div class="Card-details">
                <span class="Card-Category">${item.Category}</span>
                <h3 class="Card-name">${item.name}</h3>
                <p class="Card-price">Rs. ${item.price}</p>
            </div>
        `;

        ShowContainer.appendChild(card);
    });
}

ShowEcomeCard();