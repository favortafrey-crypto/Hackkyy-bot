import {App} from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async() => {
app.event("member_joined_channel", async({ event,say,client }) => {
    if( event.channel === process.env.CHANNEL_ID) {
       const message = await say(`Sup hacker! welcome. <@${event.user}> 🚀`);
   await client.reactions.add({
    channel: event.channel,
    timestamp: message.ts!,
    name: "yayayayayay"
});
    }

});

await app.start(process.env.PORT||3000);

app.logger.info('your slack bot is running!');
})();

app.message(':wave:', async ({ message, say }) => {

  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Hey, what's up?, <@${message.user}>`);
  }
});
app.message(':sob:',':sad-pf:',':blob-sad:', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`it's okay, it'll get better., <@${message.user}>`);
  }
});
app.command('/echo', async ({ command, ack, respond }) => {

    await ack();

    await respond(`${command.text}`);

});
app.command('/hello', async ({ command, ack, respond }) => {

    await ack();

    await respond(` <@${command.user_id}>! Welcome Hack Clubber! 🚀`);

});
