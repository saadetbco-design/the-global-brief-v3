import json

from rss import fetch_news

news = fetch_news()

data = {

    "updated_at": "",

    "dashboard": {

        "threat": 0,

        "countries": 0,

        "articles": len(news),

        "markets": "LIVE"

    },

    "briefing": {

        "title": "Waiting",

        "summary": "AI briefing will appear here."

    },

    "news": news

}

with open("../data/data.json","w",encoding="utf-8") as f:

    json.dump(

        data,

        f,

        ensure_ascii=False,

        indent=4

    )

print("Finished.")
