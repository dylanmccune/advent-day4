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
        }
    })
    app.message(/i['’]?m sad/i, async ({ say }) => {
        await say(`don't be sad, be smiley!!!! :smile-3d:`);
    });

    app.message(/i['’]?m happy/i, async ({ say }) => {
        await say(`yayayayay!!! :yayayayayay: :smile-3d: so happy`);
    });

    app.message(/i['’]?m smiley/i, async ({ say }) => {
        await say(`:smile-3d: :smile-3d: :smile-3d: :smile-3d: :yayayayayay: \n:smile-3d: so smiley`);
    });

    app.message(/i['’]?m tired/i, async ({ say }) => {
        await say(`awwww be smiley! :smile-3d:`);
    });

    app.command('/smile', async ({ command, ack, respond }) => {
        await ack();
        console.log("Command text:", command.text);

        const userId = command.text.match(/<@([A-Z0-9]+)>/)?.[1];

        if (userId) {
            await respond({
                text: `<@${userId}> STAY SMILEY!!!! :smile-3d: :smile-3d:`,
                response_type: "in_channel"
            });
        } else {
            await respond("Usage: `/smile @someone` :smile-3d:");
        }
    });
    await app.start(process.env.PORT || 3000)

    app.logger.info("running!")
})()