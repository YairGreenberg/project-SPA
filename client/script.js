const { json } = require("express");

const API_KEY = "&apikey=b37b7c215eb8c10e2542bdeb45c50d16"
const url = "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=";
const URL1 = "https://gnews.io/api/v4/top-headlines?category=general&lang=he&country=il&max=4&apikey=620bd523e9fdecd539d02cc1083e5008"

// window.addEventListener("load", () => fetchNews("cricket"));



async function fetchNews() {
    // const res = await fetch(`${url}${query}&apiKey=${API_KEY}`);
    const res = await fetch(URL1);
    const data = await res.json();
    // bindData(data.articles);
    const cardsContainer = document.getElementById('main');
    localStorage.setItem("my-data",JSON.stringify(data))
    cardsContainer.innerHTML = "";
    data.articles.forEach(element => {
        cardsContainer.innerHTML +=`
            <div id="template-news-card">
            <div class="card" onclick="displayPage('${element.id}')">
                <div class="card-header">
                    <img src="${element.image}" alt="" id="news-img">
                </div>
                <div class="card-content">
                    <h3 id="news-title">${element.title}</h3>
                    <h6 class="news-source" id="news-source">${element.publishedAt}</h6>
                    <p class="news-desc" id="news-desc">${element.description}</p>
                </div>
            </div>
        </div>
        `
    });    
}

async function displayPage(item){
    let getLocalStoreg = JSON.parse(localStorage.getItem('my-data'))

    getLocalStoreg.articles.forEach(element => {
        if(element.id === item.id){
            main.style.display = "none"
            main.innerHTML = element.j
        }

        
    });



}



fetchNews();














































    // data.articles.forEach((article) => { 
    //     cardsContainer.innerHTML +=
    //     `
    //       <div id="template-news-card">
    //         <div class="card">
    //             <div class="card-header">
    //                 <img src="https://via.placeholder.com/400x200" alt="" id="news-img">
    //             </div>
    //             <div class="card-content">
    //                 <h3 id="news-title">This is the Title</h3>
    //                 <h6 class="news-source" id="news-source">constGenius 02/02/2024</h6>
    //                 <p class="news-desc" id="news-desc">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem
    //                     incidunt ratione, dolore beatae quaerat voluptatum autem fugit voluptas minima eligendi facere
    //                     tenetur cumque. Dolorem porro, fugiat distinctio a accusamus cum!</p>
    //             </div>
    //         </div>
    //     </div>
    //     `

    // })





// function bindData(articles){
//     const cardsContainer = document.getElementById('cardscontainer');
//     const newsCardTemplate = document.getElementById('template-news-card');

//      cardsContainer.innerHTML = "";

//     articles.forEach((article) => {
//         if (!article.urlToImage) return;
//                 const cardClone = newsCardTemplate.content.cloneNode(true);
//         fillDataInCard(cardClone, article);
//         cardsContainer.appendChild(cardClone);
//     })
// }


// function fillDataInCard(cardClone, article) {
//     const newsImg = cardClone.querySelector("#news-img");
//     const newsTitle = cardClone.querySelector("#news-title");
//     const newsSource = cardClone.querySelector("#news-source");
//     const newsDesc = cardClone.querySelector("#news-desc");

//     newsImg.src = article.urlToImage;
//     newsTitle.innerHTML = `${article.title.slice(0, 60)}...`;
//     newsDesc.innerHTML = `${article.description.slice(0, 150)}...`;

//     const date = new Date(article.publishedAt).toLocaleString("en-US", { timeZone: "Asia/Jakarta" })

//     newsSource.innerHTML = `${article.source.name} · ${date}`;

//     cardClone.firstElementChild.addEventListener("click", () => {
//         window.open(article.url, "_blank");
//     })
// }
// let curSelectedNav = null;
// function onNavItemClick(id) {
//     fetchNews(id);
//     const navItem = document.getElementById(id);
//     curSelectedNav?.classList.remove("active");
//     curSelectedNav = navItem;
//     curSelectedNav.classList.add("active");
// }
// const searchButton = document.getElementById("search-button");
// const searchText = document.getElementById("search-text");

// searchButton.addEventListener("click", () => {
//     const query = searchText.value;
//     if (!query) return;
//     fetchNews(query);
//     curSelectedNav?.classList.remove("active");
//     curSelectedNav = null;
// })