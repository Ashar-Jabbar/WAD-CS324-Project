import { loadLazyImages } from "./shared.js";

document.addEventListener("DOMContentLoaded", () => {
    const wardrobeItems = [
        {
            id: "w-1",
            name: "Blue Shirt",
            category: "Shirts",
            price: 3200
        },
        {
            id: "w-2",
            name: "Grey Hoodie",
            category: "Outerwear",
            price: 4800
        },
        {
            id: "w-3",
            name: "Black Jeans",
            category: "Pants",
            price: 4000
        },
        {
            id: "w-4",
            name: "Khaki Chinos",
            category: "Pants",
            price: 3800
        },
        {
            id: "w-5",
            name: "Black Boots",
            category: "Footwear",
            price: 7500
        },
        {
            id: "w-6",
            name: "Brown Loafers",
            category: "Footwear",
            price: 6200
        }
    ];

    let selectedItems = [];

    const wardrobeGrid = document.getElementById("wardrobe-grid");
    const wardrobeSummary = document.getElementById("wardrobe-summary");

    // Reusable render function (teammates can pass filtered/sorted arrays into this)
    function renderWardrobe(itemsToRender) {
        wardrobeGrid.innerHTML = "";

        itemsToRender.forEach(item => {
            const card = document.createElement("div");
            card.className = "clothing";
            card.dataset.id = item.id;

            // Keep visual selection state intact if re-rendered after filter/sort
            const isSelected = selectedItems.some(selected => selected.id === item.id);
            if (isSelected) {
                card.classList.add("selected");
            }

            const imageBox = document.createElement("div");
            imageBox.className = "image";
            imageBox.textContent = item.name;

            const title = document.createElement("h3");
            title.textContent = item.name;

            const category = document.createElement("p");
            category.textContent = `Category: ${item.category}`;

            const price = document.createElement("p");
            price.className = "price";
            price.textContent = `Rs. ${item.price}`;

            card.append(imageBox, title, category, price);
            wardrobeGrid.appendChild(card);
        });
    }

    // Live summary calculation using .reduce()
    function updateWardrobeSummary() {
        const totalValue = selectedItems.reduce((accumulator, item) => {
            return accumulator + item.price;
        }, 0);

        const itemNames = selectedItems.map(item => item.name).join(", ");
        const details = selectedItems.length > 0 ? ` (${itemNames})` : "";

        wardrobeSummary.textContent = `Selected: ${selectedItems.length} item(s)${details} | Total Outfit Value: Rs. ${totalValue}`;
    }

    // Event Delegation: single listener on parent container (#wardrobe-grid)
    wardrobeGrid.addEventListener("click", (e) => {
        const clickedCard = e.target.closest(".clothing");
        if (!clickedCard) {
            return;
        }

        const itemId = clickedCard.dataset.id;

        // Use .find() to look up the clicked item object by dataset.id
        const matchedItem = wardrobeItems.find(item => item.id === itemId);
        if (!matchedItem) {
            return;
        }

        // Toggle item in selectedItems
        const existingIndex = selectedItems.findIndex(item => item.id === itemId);
        if (existingIndex === -1) {
            selectedItems.push(matchedItem);
            clickedCard.classList.add("selected");
        } else {
            selectedItems.splice(existingIndex, 1);
            clickedCard.classList.remove("selected");
        }

        updateWardrobeSummary();
    });

    // Initial render
    renderWardrobe(wardrobeItems);
    loadLazyImages();
});