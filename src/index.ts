import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

const lookup: Record<string, string> = {
    'brb': 'be right back',
    'gtg': 'got to go',
    'idk': 'I don\'t know',
    'imo': 'in my opinion',
    'lmk': 'let me know',
    'np': 'no problem',
    'omg': 'oh my god',
    'tbh': 'to be honest',
    'ttyl': 'talk to you later',
    'wtf': 'what the f--k',
    'tysm': 'thank you so much',
    'fyi': 'for your information',
    'tmr': 'tomorrow',
    'afk': 'away from keyboard',
    'lgtm': 'looks good to me',
    'sm': 'so much',
    'lol': 'laugh(ing) out loud',
    'tf': 'the f--k',

    'f': 'F = ma',
    'v': 'v = u + at',
    'w': 'W = Fs',
    'p': 'P = Fv',

    'ss': 'Space Shuttle/Starship',
    'f9': 'Falcon 9',
    'fh': 'Falcon Heavy',
    'iss': 'International Space Station',
    'rtls': 'return to launch site',
    'ksc': 'Kennedy Space Center',
    'spacex': 'Space Exploration Technologies Corp.',
    'nasa': 'National Aeronautics and Space Administration',
    'esa': 'European Space Agency',
    'roscosmos': 'Russian Federal Space Agency',
    'isro': 'Indian Space Research Organisation',
    'csa': 'Canadian Space Agency',
    'jaxa': 'Japan Aerospace Exploration Agency',
    'cnsa': 'China National Space Administration',
    'dlr': 'German Aerospace Center',
};

(async () => {
    // Join
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`hello <@${event.user}>! welcome to the Kennedy (or Kerbal) Space Center`);
        }
    });

    // Hello
    app.message(/\b(hi|hello|hey)\b/i, async ({ say }) => {
        await say(`hello everyone`);
    });

    // lmao
    app.message(/\b(67|69|420)\b/i, async ({ context, say }) => {
        await say(`${context.matches[0]}? lmao`);
    });

    // Calculus
    app.message(/\b(calculus)\b/i, async ({ context, say }) => {
        await say("NO, I INVENTED CALCULUS! NOT LEIBNIZ!!!");
    });

    // Hate
    app.message(/\b(hate)\b/i, async ({ context, say }) => {
        await say("hate is a strong word... let's say 'dislike'...");
    });

    // Vulcan salute
    app.message(/\b(vulcan|spock|trek|live long|prosper|\b:spock-hand:)/i, async ({ message, client }) => {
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

    // orz
    app.message('orz', async ({ message, client }) => {
        if (message.subtype !== undefined) return;

        await client.reactions.add({
            name: 'skulk',
            channel: message.channel,
            timestamp: message.ts
        });
    });

    // Lookup
    app.message(
        new RegExp(`\\b(${Object.keys(lookup).join('|')})\\b`, 'i'),
        async ({ message, context, say }) => {
            if (message.subtype !== undefined) return;

            const word = context.matches[0].toLowerCase();
            const definition = lookup[word];
        
            await say(`${word} -> ${definition}`);
    });
            

    // Whisper
    app.command('/whisper', async ({ ack, respond }) => {
        await ack();
        await respond("whispers back divine wisdom...");
    });


    await app.start(process.env.PORT || 3000);

    app.logger.info('ISAAC NEWTON RUNNING');
    
})()