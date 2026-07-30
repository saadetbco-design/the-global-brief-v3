// ========================================
// THE GLOBAL BRIEF v3
// Data Loader
// ========================================

async function loadDashboard() {

    try {

        const response = await fetch("data/data.json");

        const data = await response.json();

        // Dashboard

        document.getElementById("threatLevel").textContent =
            data.dashboard.threat;

        document.getElementById("brief").textContent =
            data.briefing.summary;

        // News

        const container =
            document.getElementById("news");

        container.innerHTML = "";

        data.news.forEach(article => {

            const card = document.createElement("div");

            card.className = "news-card";

            card.innerHTML = `

                <h3>${article.title}</h3>

                <br>

                <strong>${article.source}</strong>

                <br><br>

                Category :
                ${article.category}

                <br>

                Country :
                ${article.country}

                <br>

                Risk :
                ${article.risk}

            `;

            container.appendChild(card);

        });

        console.log("Dashboard loaded.");

    }

    catch (error) {

        console.error(error);

    }

}

loadDashboard();
