import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`haii!!! welcome <@${event.user}>!!! https://files.catbox.moe/loovmi.jpg`)
        }
    });

    app.message('ping!', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`pong!`)
        }
    });

    app.message('bingus', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`bongus`)
        }
    });

    app.message('bnuy', async ({message, say}) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`<https://files.catbox.moe/2zrznh.jpg|bnuy>`)
        }
    });

    app.command('/bnuy', async ({ command, ack, respond }) => {
        await ack();
        
        await respond(`<https://files.catbox.moe/2zrznh.jpg|bnuy>`);
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('bot is running!!! yay!');
})();