import { App } from "@slack/bolt"
import { config } from "dotenv"

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hi <@${event.user}> :smile-3d: :smile-3d: :smile-3d: :smile-3d: :smile-3d: :smile-3d: :smile-3d: \nstay smiley!!!!`)
            app.logger.info("hi")
        }
    })
    await app.start(process.env.PORT || 3000)

    app.logger.info("running!")
})()