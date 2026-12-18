import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    // Join
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hello <@${event.user}>! welcome to the Kennedy Space Center`);
        }
    });

    // Hello
    app.message(/\b^(hi|hello|hey)\b/i, async ({ context, say }) => {
        say(`hello everyone`);
    });

    // Vulcan salute
    app.message(/\b(vulcan|spock|trek|live long|prosper|:spock-hand:)\b/i, async ({ message, client }) => {
        if (message.subtype !== undefined) return;

        await client.reactions.add({
            name: 'spock-hand',
            channel: message.channel,
            timestamp: message.ts
        });
    });

    // Poll
    app.message('??', async ({ message, client }) => {
        if (message.subtype !== undefined) return;

        await client.reactions.add({
            name: 'upvote',
            channel: message.channel,
            timestamp: message.ts
        });
        await client.reactions.add({
            name: 'downvote',
            channel: message.channel,
            timestamp: message.ts
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('ISAAC NEWTON RUNNING');
})()