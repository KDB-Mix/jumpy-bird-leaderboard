# jumpy bird leaderboard

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/232d23d9-5c75-4b86-be26-24b23d250182" />

 The slack bot for jumpy bird leaderboard

___
- To run it, clone it with `git clone https://github.com/KDB-Mix/jumpy-bird-leaderboard`, then open your terminal in the new folder
- Make sure you have nodejs installed, then run `npm install` to install dependecies
- Add the required env parameters to a new file called `.env`: `SLACK_BOT_TOKEN`, `SLACK_BOT_SIGNINGSECRET`, `CHANNEL_ID`. `PORT` is optional
- Run `npm dev`
- Run `npm run build`
- Run `npm start` to start the compiled file
- This will start it in the port you put in `PORT` in `.env` file, it defaults to port `3000`
- The link to put in the slack api app is `https://your-host-link/slack/events`
