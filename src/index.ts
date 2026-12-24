import { App } from "@slack/bolt";
import { config } from "dotenv";

config()

const app = new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_BOT_SIGNINGSECRET,
});

(async() => {
    app.command("/jumpy-bird-scores", async ({command, ack, say}) => {
        await ack();
        let message = `Leaderboard:\n`
        fetch('https://jumpy-bird-e5683-default-rtdb.firebaseio.com/scores.json')
        .then((response) => response.json())
        .then((data) => {
            for(const key of Object.keys(data)){
                message += `• ${data[key].name}: ${data[key].message}\n`
            }
            say(message)
        })
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info("Slack bot running");
})();
