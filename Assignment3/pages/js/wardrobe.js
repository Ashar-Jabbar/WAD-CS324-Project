import { loadLazyImages } from "./shared.js";

document.addEventListener("DOMContentLoaded", () => {

    const wardrobeItems = [
        {
            id: "w-1",
            name: "Blue Shirt",
            category: "Shirts",
            price: 3200,
            image: "blue-shirt.jpg"
        },
        {
            id: "w-2",
            name: "Grey Hoodie",
            category: "Outerwear",
            price: 4800,
            image: "grey-hoodie.jpg"
        },
        {
            id: "w-3",
            name: "Black Jeans",
            category: "Pants",
            price: 4000,
            image: "black-jeans.jpg"
        },
        {
            id: "w-4",
            name: "Khaki Chinos",
            category: "Pants",
            price: 3800,
            image: "khaki-chinos.jpg"
        },
        {
            id: "w-5",
            name: "Black Boots",
            category: "Footwear",
            price: 7500,
            image: "black-boots.jpg"
        },
        {
            id: "w-6",
            name: "Brown Loafers",
            category: "Footwear",
            price: 6200,
            image: "brown-loafers.jpg"
        }
    ];

    let selectedItems = [];
    let currentCategory = "All";
    let currentSort = "default";

    const wardrobeGrid = document.getElementById("wardrobe-grid");
    const wardrobeSummary = document.getElementById("wardrobe-summary");
    const filterButtons = document.getElementById("filter-buttons");
    const sortOptions = document.getElementById("sort-options");

    function filterWardrobe() {

        if (currentCategory === "All") {
            return wardrobeItems;
        }

        return wardrobeItems.filter(item => {
            return item.category === currentCategory;
        });
    }

    function sortWardrobe(items) {

        let sortedItems = [...items];

        if (currentSort === "az") {

            sortedItems.sort((a, b) => {
                return a.name.localeCompare(b.name);
            });

        } else if (currentSort === "za") {

            sortedItems.sort((a, b) => {
                return b.name.localeCompare(a.name);
            });

        } else if (currentSort === "low-high") {

            sortedItems.sort((a, b) => {
                return a.price - b.price;
            });

        } else if (currentSort === "high-low") {

            sortedItems.sort((a, b) => {
                return b.price - a.price;
            });

        }

        return sortedItems;
    }

    function renderWardrobe(itemsToRender) {

        wardrobeGrid.innerHTML = "";

        if (itemsToRender.length === 0) {
            wardrobeGrid.textContent = "No clothing items found.";
            return;
        }

        itemsToRender.forEach(item => {

            const card = document.createElement("div");
            card.className = "clothing";
            card.dataset.id = item.id;

            const isSelected = selectedItems.some(selected => {
                return selected.id === item.id;
            });

            if (isSelected) {
                card.classList.add("selected");
            }

            const imageBox = document.createElement("div");
            imageBox.className = "image";

            const image = document.createElement("img");
            image.alt = item.name;
            image.dataset.src = `../../assets/images/${item.image}`;
            image.className = "lazy-image";

            image.onerror = function () {
                this.style.display = "none";
                imageBox.textContent = item.name;
            };

            imageBox.appendChild(image);

            const title = document.createElement("h3");
            title.textContent = item.name;

            const category = document.createElement("p");
            category.textContent = `Category: ${item.category}`;

            const price = document.createElement("p");
            price.className = "price";
            price.textContent = `Rs. ${item.price.toLocaleString("en-PK")}`;

            card.append(imageBox, title, category, price);
            wardrobeGrid.appendChild(card);

        });

        loadLazyImages();
    }

    function updateWardrobe() {

        const filteredItems = filterWardrobe();
        const sortedItems = sortWardrobe(filteredItems);

        renderWardrobe(sortedItems);
    }

    function updateWardrobeSummary() {

        const totalValue = selectedItems.reduce((accumulator, item) => {
            return accumulator + item.price;
        }, 0);

        const itemNames = selectedItems.map(item => item.name).join(", ");

        const details = selectedItems.length > 0
            ? ` (${itemNames})`
            : "";

        wardrobeSummary.textContent =
            `Selected Items: ${selectedItems.length}${details} | ` +
            `Total Outfit Value: Rs. ${totalValue.toLocaleString("en-PK")}`;
    }

    filterButtons.addEventListener("click", event => {

        const clickedButton = event.target.closest("button");

        if (!clickedButton) {
            return;
        }

        currentCategory = clickedButton.dataset.category;

        filterButtons.querySelectorAll("button").forEach(button => {
            button.classList.remove("active");
        });

        clickedButton.classList.add("active");

        updateWardrobe();
    });

    sortOptions.addEventListener("change", () => {

        currentSort = sortOptions.value;

        updateWardrobe();
    });

    wardrobeGrid.addEventListener("click", event => {

        const clickedCard = event.target.closest(".clothing");

        if (!clickedCard) {
            return;
        }

        const itemId = clickedCard.dataset.id;

        const matchedItem = wardrobeItems.find(item => {
            return item.id === itemId;
        });

        if (!matchedItem) {
            return;
        }

        const existingIndex = selectedItems.findIndex(item => {
            return item.id === itemId;
        });

        if (existingIndex === -1) {
            selectedItems.push(matchedItem);
        } else {
            selectedItems.splice(existingIndex, 1);
        }

        updateWardrobe();
        updateWardrobeSummary();
    });

    updateWardrobe();
    updateWardrobeSummary();

});
