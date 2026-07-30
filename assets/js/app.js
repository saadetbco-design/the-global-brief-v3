// ==============================
// THE GLOBAL BRIEF v3
// Main App
// ==============================

const demoData = {

    threat: 78,

    countries: 18,

    articles: 56,

    brief:
        "Global tensions remain elevated. The Indo-Pacific and Eastern Europe continue to dominate today's geopolitical landscape. Defense procurement, maritime security and AI competition are the primary strategic drivers.",

    news: [

        {
            source: "Reuters",
            title: "China increases naval patrols near Taiwan Strait."
        },

        {
            source: "Defense News",
            title: "NATO discusses new air-defense procurement."
        },

        {
            source: "BBC",
            title: "European leaders meet over energy security."
        },

        {
            source: "AP",
            title: "Oil markets react to Middle East developments."
        }

    ]

};

// Threat

document.getElementById("threatLevel").textContent = demoData.threat;

// Brief

document.getElementById("brief").textContent = demoData.brief;

// News

const newsContainer = document.getElementById("news");

newsContainer.innerHTML = "";

demoData.news.forEach(item => {

    const div = document.createElement("div");

    div.style.padding = "16px";

    div.style.borderRadius = "10px";

    div.style.background = "#111827";

    div.style.marginBottom = "12px";

    div.innerHTML = `
        <strong>${item.source}</strong>
        <br><br>
        ${item.title}
    `;

    newsContainer.appendChild(div);

});

console.log("The Global Brief v3 Loaded.");
