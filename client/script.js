const API_KEY = "620bd523e9fdecd539d02cc1083e5008";
const URL1 = 'https://gnews.io/api/v4/top-headlines?category=general&lang=en&country=us&max=10&apikey=a3abb2c6b8b93707f59d3f93daa64656';

async function fetchNews() {
  const cardsContainer = document.getElementById("main");
  const cachedData = localStorage.getItem("my-data");
  if (cachedData) {
    console.log(cachedData);
    
    articles = JSON.parse(cachedData).articles;
  } else {
    try {
        console.log(1111,URL1);
        
      const res = await fetch(URL1); 
      const data = await res.json();
      articles = data.articles;
      localStorage.setItem("my-data", JSON.stringify(data));

      renderArticles(data.articles);
    } catch (error) {
      console.error("Error loading data:", error);
      cardsContainer.innerHTML =
        "<h2>Error loading data. Please try again later.</h2>";
      return;
    }
  }

  renderArticles(articles);
}

function renderArticles(articles) {
    console.log("fghjnm");
    
  const main = document.getElementById("main");
  main.innerHTML = "";

  main.style.display = "grid";

  articles.forEach((article, index) => {
    console.log(article.image);
    
    main.innerHTML += `
            <div class="card" onclick="displayPage(${index})">
                <img src="${article.image || "https://via.placeholder.com/400x200"}" alt="news">
                <div class="card-content">
                    <h3 class="news-title">${article.title}</h3>
                    <p class="news-desc">${article.description.substring(0, 100)}...</p>
                </div>
            </div>`;
  });
}

function displayPage(index) {
  const data = JSON.parse(localStorage.getItem("my-data"));
  const article = data.articles[index];
  const main = document.getElementById("main");
  main.style.display = "block";

  main.innerHTML = `
        <div class="expanded-news">
            <button onclick="fetchNews()" style="margin-bottom: 20px;">← A bead for the news</button>
            <img src="${article.image}" style="width: 100%; max-height: 400px; object-fit: cover; border-radius: 8px;">
            <h1>${article.title}</h1>
            <p><strong>from: ${article.author || article.source?.name || "News system"}</strong></p>
            <p>${article.description}</p>
            <hr>
            <div class="full-content">
                ${article.content || "There is no additional content for this article."}
            </div>
        </div>
    `;
}

fetchNews();


function displayCreateStory() {
  const main = document.getElementById("main");
  main.innerHTML = `
        <div class="create-story-container">
            <h2>Create a new article</h2>
            <form id="news-form">
                <input type="text" id="title" placeholder="title" required>
                <textarea id="description" placeholder="Short description"></textarea>
                <label>Upload a photo:</label>
                <input type="file" id="image-file" accept="">
                <button id="or" type="submit">Publish</button>
                </form>
                </div>
                `;

  document
    .getElementById("or")
    .addEventListener("click",
        handleFormSubmit
    );
}

async function handleFormSubmit(e) {
    // console.log(11421,e);
    
  e.preventDefault();
  const fileInput = document.getElementById("image-file");
  const file = fileInput.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      saveNewStory(event.target.result);
    };
    reader.readAsDataURL(file);
  } else {
    saveNewStory("img/or.jpg");
  }
}



function saveNewStory(imageData) {
  const newStory = {
    title: document.getElementById("title").value,
    description: document.getElementById("description").value,
    image: imageData  ||"./img/or.jpg" , 
    publishedAt: new Date().toISOString(),
    id: Date.now().toString(),
  };

  const existingData = JSON.parse(localStorage.getItem("my-data")) || {
    articles: [],
  };
  
  existingData.articles.unshift(newStory);
  localStorage.setItem("my-data", JSON.stringify(existingData));

  alert("The story was successfully published!");
  fetchNews();
}



























