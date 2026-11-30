
//Menu mob and website
const menuButton = document.querySelector(".mob-menu");
const nav = document.querySelector("nav");
function toggleMenu() {
    if (nav.classList.contains("active")) {
        nav.classList.remove("active");
    } else {
        nav.classList.add("active");
    }
}
if (menuButton) {

    menuButton.addEventListener("click", toggleMenu);
}


const inspirations = [];

const inspirationList = document.querySelector(".inspiration-list");

//API
const url = "https://inspirations-api.onrender.com/inspirations";

async function getInspirations() {
    try {
        inspirationList.innerHTML =
            "<p>Loading...</p>";

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to fetch inspirations");
        }

        const data = await response.json();

        data.forEach(function (inspiration) {
            inspirations.push(inspiration);
        });

        displayPageCards();

    } catch (error) {
        inspirationList.innerHTML =
            "<p>Something went wrong. Please try again later.</p>";

        console.log("Error fetching inspirations:", error);


    }
}
if (inspirationList) {
    getInspirations();

}


//ADD POST API
async function postInspiration(newCard) {
    try {
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newCard)
        });

        if (!response.ok) {
            throw new Error("Failed to add post");
        }

        const result = await response.json();

        console.log("Post added successfully:", result);
        document.getElementById('form-message').textContent = "Your inspiration has been added successfully!"
        form.reset();


    } catch (error) {
        console.log("Error adding post:", error);
    }

}


// Display inspiration cards
const customImages = {
    1: "https://images.unsplash.com/photo-1578632292335-df3abbb0d586?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    2: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    3: "https://images.unsplash.com/photo-1749253711140-ed7b1bf90a46?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    4: "https://images.unsplash.com/photo-1556942057-94aaf3ae5d6e?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    5: "https://images.unsplash.com/photo-1467453678174-768ec283a940?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    6: "https://images.unsplash.com/photo-1491438685042-6e6d559f350a?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    7: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&h=670&q=85&utm_source=chatgpt.com",
    8: "https://static.showit.co/800/q0MdjClvRxOBUR0h-zB5JA/61556/dsc_7096.jpg?utm_source=chatgpt.com"
};
function displayCards(cards) {

    inspirationList.innerHTML = '';

    cards.forEach(function (card) {
        const imageUrl = customImages[card.id] || card.image;
        const article = document.createElement("article");
        article.classList.add("inspiration-card");
        article.dataset.id = card.id;

        const cardImg = document.createElement("div");
        cardImg.classList.add("card-img");

        const img = document.createElement("img");
        img.src = imageUrl;
        img.alt = card.title;

        const category = document.createElement("span");
        category.classList.add("card-category");
        category.textContent = card.category;

        const cardContent = document.createElement("div");
        cardContent.classList.add("card-content");

        const title = document.createElement("h3");
        title.textContent = card.title;

        const description = document.createElement("p");
        description.textContent = card.description;

        const cardInfo = document.createElement("div");
        cardInfo.classList.add("card-info");

        const author = document.createElement("span");
        author.textContent = card.author;

        const date = document.createElement("span");
        date.textContent = card.date;

        cardImg.append(img, category);
        cardInfo.append(author, date);
        cardContent.append(title, description, cardInfo);
        article.append(cardImg, cardContent);

        inspirationList.appendChild(article);

    });

}




function displayPageCards() {
    if (window.location.pathname === "/" ||
        window.location.pathname.includes("index.html")) {
        displayCards(inspirations.slice(0, 5));
    } else if (window.location.pathname.includes("explore.html")) {
        displayCards(inspirations);
    }
}
// Search

let searchInput = document.getElementById("search");

function searchInspirations(cards, searchTerm) {

    const searchedcards = cards.filter(function (card) {

        return (
            card.title.toLowerCase().includes(searchTerm) ||
            card.description.toLowerCase().includes(searchTerm) ||
            card.category.toLowerCase().includes(searchTerm) ||
            card.author.toLowerCase().includes(searchTerm)
        );
    });


    if (searchedcards.length === 0) {
        inspirationList.innerHTML = "<p>No results found. Try another keyword.</p>";
        return;
    }
    displayCards(searchedcards);

}


if (searchInput) {
    searchInput.addEventListener("input", function () {
        let searchTerm = searchInput.value.trim().toLowerCase();

        if (document.querySelector('.active-button')) {
            searchInspirations(filteredcards, searchTerm);
        }

        else if (searchTerm === "") {

            displayPageCards();
            return;

        }
        else {
            searchInspirations(inspirations, searchTerm);

        }

    });
}
//ufuzzy will add later



//Category filter

let categoryButtons = document.querySelectorAll('.categories-list button')

categoryButtons.forEach(function (category) {
    category.addEventListener("click", function () {

        if (category.classList.contains("active-button")) {
            displayPageCards();
            category.classList.remove("active-button");

            return;
        }
        categoryButtons.forEach(function (button) {
            button.classList.remove("active-button");
        });
        category.classList.add("active-button");


        filterByCategory(category.textContent);

    });
});

let filteredcards;
function filterByCategory(categoryName) {
    filteredcards = inspirations.filter(function (item) {

        return item.category === categoryName;
    });

    displayCards(filteredcards);
}




//Add post

const form = document.getElementById('add-post-form');
if (form) {
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        const inputTitle = document.getElementById('title').value;
        const inputDescription = document.getElementById('description').value;
        const inputCategory = document.getElementById('category').value;
        const inputImage = document.getElementById('image').value;
        const inputAuthor = document.getElementById('author').value;

        const newCard = createInspiration(inputTitle, inputDescription, inputCategory, inputImage, inputAuthor);
        postInspiration(newCard);

    });
}







function createInspiration(inputTitle, inputDescription, inputCategory, inputImage, inputAuthor) {
    const newCard = new Object();
    newCard.title = inputTitle;
    newCard.description = inputDescription;
    newCard.category = inputCategory;
    newCard.image = inputImage;
    newCard.author = inputAuthor;
    newCard.date = new Date().toLocaleDateString();
    console.log(newCard);
    return newCard;

}


//card modal

const modal = document.querySelector('.modal');

inspirationList.addEventListener("click", function (event) {

    const clickedCard = event.target.closest(".inspiration-card");

    if (!clickedCard) {
        return;
    }

    modal.classList.add("open");

    // Image
    const modalImg = modal.querySelector("img");
    const cardImg = clickedCard.querySelector("img");

    modalImg.src = cardImg.src;
    modalImg.alt = cardImg.alt;

    // Category
    const modalCategory = modal.querySelector(".card-category");
    const cardCategory = clickedCard.querySelector(".card-category");

    modalCategory.textContent = cardCategory.textContent;

    // Title
    const modalH2 = modal.querySelector("h2");
    const cardH3 = clickedCard.querySelector("h3");

    modalH2.textContent = cardH3.textContent;

    // Description
    const modalDescription = modal.querySelector("p");
    const cardDescription = clickedCard.querySelector("p");

    modalDescription.textContent = cardDescription.textContent;

    // Author and Date
    const modalInfo = modal.querySelectorAll(".card-info span");
    const cardInfo = clickedCard.querySelectorAll(".card-info span");

    modalInfo[0].textContent = cardInfo[0].textContent;
    modalInfo[1].textContent = cardInfo[1].textContent;

});

const closeModal = document.querySelector('.close-modal');

closeModal.addEventListener("click", function () {
    modal.classList.remove("open");
});





//to be added later
// const favButtons = document.querySelectorAll(".favorite-btn");
// let favArray = [];
// favButtons.forEach(function (favButton) {
//     favButton.addEventListener('click', function () {
//         if (favButton.classList.contains("fav-active")) {
//             favButton.classList.remove("fav-active")
//             let favCardID = favButton.closest('.inspiration-card').dataset.id;

//             favArray = favArray.filter(function(item){
//                 return  item.id != favCardID;
//             })
//                 if(window.location.pathname.includes("/favorites.html")) {
//             displayCards(favArray);
//         }
//             return;
//         }
//         favButton.classList.add("fav-active")
//          favCardID = favButton.closest('.inspiration-card').dataset.id;
//         let favCard = inspirations.find(function (item) {
//             return item.id == favCardID;
//         });

//         favArray.push(favCard)
//           if(window.location.pathname.includes("/favorites.html")){
//             displayCards(favArray);
//         }
//     }
//     );
// });


