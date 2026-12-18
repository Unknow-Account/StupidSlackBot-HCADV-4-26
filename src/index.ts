import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

app.event('member_joined_channel', async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
        await say(`hi <@${event.user}>! do NOT get lost in the dark`);
    }
});

app.command('/command', async ({ command, ack, respond }) => {
    await ack();
    await respond(`grrr you know I dont support commands! I dont even have the code! wait how am I responding... (hey ps you ran ${command.text})`);
});

app.message(':static-scream:', async ({ message, say }) => {
    if (
        !('subtype' in message) ||
        message.subtype === undefined ||
        message.subtype === 'bot_message' ||
        message.subtype === 'file_share' ||
        message.subtype === 'thread_broadcast'
    ) {
        await say(`h̸̙͚͍͉̬̘̘͎͔͕͒̑̋̒̓̓̒͌͆͛͒͘͘͜͠ē̸̢͔͚̰̩̙̬͋̆͒̏͘ͅl̴̛̩̙̖̽̈͊̿͛̓̇̄̿̔̄̂͝p̵̢͈͍̞̠̹̩͔̞̒̿͠`);
    }
});

(async () => {
    await app.start(process.env.PORT || 3000);

    app.logger.info('Slack bot is RUNNING');
})();
