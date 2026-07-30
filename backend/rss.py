import feedparser

from config import RSS_FEEDS


def fetch_news():

    news = []

    for source in RSS_FEEDS:

        feed = feedparser.parse(source["url"])

        for entry in feed.entries:

            news.append({

                "source": source["name"],

                "title": entry.get("title", ""),

                "summary": entry.get("summary", ""),

                "link": entry.get("link", "")

            })

    return news
