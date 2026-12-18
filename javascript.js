
const API_KEY = "YOUR_API_KEY_HERE";

const container = document.getElementById("news-container");
const status = document.getElementById("status");
const sectionTitle = document.getElementById("section-title");


// FETCH NEWS
async function fetchNews(category = "india") {

    container.innerHTML = "";
    status.textContent = "Loading news...";

    let url;

    if (category === "india") {
        url = `https://gnews.io/api/v4/top-headlines?country=in&lang=en&max=10&apikey=${API_KEY}`;
        sectionTitle.textContent = "National News";
    }
    else if (category === "world") {
        url = `https://gnews.io/api/v4/top-headlines?category=world&lang=en&max=10&apikey=${API_KEY}`;
        sectionTitle.textContent = "International News";
    }
    else {
        url = `https://gnews.io/api/v4/top-headlines?category=${category}&country=in&lang=en&max=10&apikey=${API_KEY}`;
        sectionTitle.textContent = category.toUpperCase() + " News";
    }

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("API Response:", data);

        displayNews(data.articles);

        status.textContent = `${data.articles.length} articles fetched`;

    }
    catch (error) {

        console.error("Error:", error);

        status.textContent = "Unable to fetch news. Check your API key and connection.";

    }
}


// DISPLAY NEWS
function displayNews(articles) {

    container.innerHTML = "";

    if (!articles || articles.length === 0) {
        status.textContent = "No articles found.";
        return;
    }

    // SORT: Newest news first
    const sortedArticles = [...articles].sort((a, b) => {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
    });

    // FOREACH: Display every article
    sortedArticles.forEach(article => {

        const card = document.createElement("div");
        card.className = "news-card";

        // IMAGE
        const image = document.createElement("img");
        image.src = article.image || "https://placehold.co/600x400?text=No+Image";
        image.alt = article.title || "News image";
        image.loading = "lazy";

        image.onerror = () => {
            image.src = "https://placehold.co/600x400?text=No+Image";
        };

        // CONTENT
        const content = document.createElement("div");
        content.className = "news-content";

        // TITLE
        const title = document.createElement("h3");
        title.textContent = article.title;

        // DESCRIPTION
        const description = document.createElement("p");
        description.textContent = article.description || "No description available.";

        // SOURCE
        const source = document.createElement("div");
        source.className = "news-source";
        source.textContent = article.source?.name || "Unknown source";

        // DATE
        const date = document.createElement("div");
        date.className = "news-date";

        date.textContent = article.publishedAt
            ? new Date(article.publishedAt).toLocaleString()
            : "Date unavailable";

        // LINK
        const link = document.createElement("a");
        link.href = article.url;
        link.textContent = "Read Full Article →";
        link.className = "read-more";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        content.append(
            title,
            description,
            source,
            date,
            link
        );

        card.append(image, content);

        container.appendChild(card);

    });

}


// SEARCH NEWS
async function searchNews() {

    const query = document.getElementById("searchInput").value.trim();

    if (!query) {
        status.textContent = "Please enter a search keyword.";
        return;
    }

    container.innerHTML = "";
    status.textContent = "Searching news...";

    sectionTitle.textContent = `Search Results: ${query}`;

    const url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&lang=en&max=10&apikey=${API_KEY}`;

    try {

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        console.log("Search Results:", data);

        displayNews(data.articles);

        status.textContent = `${data.articles.length} search results found`;

    }
    catch (error) {

        console.error("Search Error:", error);

        status.textContent = "Search failed. Please try again.";

    }
}


// INITIAL NEWS
fetchNews("india");


// SEARCH ON ENTER
document.getElementById("searchInput").addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchNews();
    }

});
