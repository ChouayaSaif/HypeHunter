from kafka import KafkaProducer
import json
import time
from reddit import RedditFetcher  
from steam import SteamPlayerCount  
from x import TwitterPostsFetcher  
from langchain_google_genai import GoogleGenerativeAI
from langchain_core.messages import HumanMessage,SystemMessage,AIMessage
from twitch import TwitchFetcher
from prompts import DeveloperToolsPrompts

producer = KafkaProducer(
    bootstrap_servers='localhost:9092',
    value_serializer=lambda v: json.dumps(v).encode('utf-8')
)
prompts=DeveloperToolsPrompts()
# ----------------------------
# Initialize your fetchers
# ----------------------------
reddit_fetcher = RedditFetcher()       
steam_fetcher = SteamPlayerCount()    
twitter_fetcher = TwitterPostsFetcher() 
llm=GoogleGenerativeAI(model="gemini-2.0-flash",temperature=0.4)
# ----------------------------
# Main loop to fetch and send data
# ----------------------------
def run_pipeline(poll_interval=60):
    """
    Runs all fetchers periodically and sends data to Kafka.
    poll_interval: seconds between fetches
    """
    while True:
        try:
            data=[]
            # --- Reddit ---
            subreddits = ['Games', 'IndieGames','esports','GamerPals']
            for subreddit in subreddits:
                posts = reddit_fetcher.get_trending_posts_with_comments(
                subreddit=subreddit,
                time_filter='day',
                post_limit=5,
                comment_limit=10
            )
                data.append(posts)
            for sub in data:
                producer.send("reddit-posts", sub)
           
            messages = [
            SystemMessage(content=prompts.parse_reddit),
            HumanMessage(content=prompts.parse_reddit_prompt(data)),
            ]

            response = llm.invoke(messages)
            if response.strip().startswith("```json"):
                response = response.strip().split('\n', 1)[1]
            print(response)

            # --- Steam ---
            player_counts={}
            for game in response:
                id_game = steam_fetcher.quick_app_id_search(game)
                player_counts[game]=steam_fetcher.get_current_player_count(id_game)
                tweets = twitter_fetcher.fetch_tweets(game)
                for tweet in tweets:
                    producer.send("twitter-posts", tweet)
                print(f"✅ Sent {len(tweets)} Twitter posts to Kafka")
                twitch=TwitchFetcher.get_streams(game)
                producer.send("twitch-top-streamers",twitch)

            producer.send("steam-player-counts", player_counts)
            print(f"✅ Sent {len(player_counts)} Steam counts to Kafka")



            # Flush messages to ensure all are sent
            producer.flush()

            # Wait before next fetch
            print(f"⏱ Sleeping for {poll_interval} seconds...\n")
            time.sleep(poll_interval)

        except Exception as e:
            print("❌ Error in pipeline:", e)
            time.sleep(poll_interval)  # wait before retrying


if __name__ == "__main__":
    run_pipeline(poll_interval=60)  # fetch every 60 seconds
