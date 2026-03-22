import TelegramBot from 'node-telegram-bot-api';
import { routines, getRoutine, getRoutinesByCategory, formatDuration } from './routines';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const ATXP_KEY = process.env.ATXP_CONNECTION;

if (!BOT_TOKEN) throw new Error('TELEGRAM_BOT_TOKEN is required');

const bot = new TelegramBot(BOT_TOKEN, { polling: true });

// In-memory session state
interface Session {
  routineId: string;
  poseIndex: number;
}
const sessions = new Map<number, Session>();

// ─── Helpers ───────────────────────────────────────────────────────────────

async function generateMusic(chatId: number): Promise<void> {
  if (!ATXP_KEY) return;
  try {
    bot.sendMessage(chatId, '🎵 Generating ambient music for your session...');
    const { execSync } = await import('child_process');
    const result = execSync(
      `npx atxp music "calm flowing ambient music for stretching and mobility, no lyrics, peaceful" --format url`,
      { env: { ...process.env, ATXP_CONNECTION: ATXP_KEY }, timeout: 60000 }
    ).toString().trim();
    const urlMatch = result.match(/https?:\/\/\S+/);
    if (urlMatch) {
      await bot.sendAudio(chatId, urlMatch[0], { caption: '🎵 Your session music' });
    }
  } catch {
    // Music is nice-to-have, don't block on failure
  }
}

function sendPose(chatId: number, session: Session): void {
  const routine = getRoutine(session.routineId);
  if (!routine) return;

  const pose = routine.poses[session.poseIndex];
  const isLast = session.poseIndex === routine.poses.length - 1;
  const poseNum = session.poseIndex + 1;
  const total = routine.poses.length;

  const text =
    `*${pose.emoji} ${pose.name.toUpperCase()}*\n` +
    `_Pose ${poseNum} of ${total} · ${formatDuration(pose.duration)}_\n\n` +
    `${pose.instruction}`;

  const keyboard = {
    inline_keyboard: [
      [
        {
          text: isLast ? '✅ Complete' : '✅ Done, next pose →',
          callback_data: `next:${session.routineId}:${session.poseIndex}`,
        },
        ...(session.poseIndex > 0
          ? [{ text: '⏮ Back', callback_data: `back:${session.routineId}:${session.poseIndex}` }]
          : []),
      ],
      [{ text: '🚪 End session', callback_data: 'end' }],
    ],
  };

  bot.sendMessage(chatId, text, { parse_mode: 'Markdown', reply_markup: keyboard });
}

function sendRoutineList(chatId: number): void {
  const byCategory = getRoutinesByCategory();
  const categories = Object.keys(byCategory);

  let text = '🧘 *FlexFlow* — Choose a routine:\n\n';
  const keyboard: TelegramBot.InlineKeyboardButton[][] = [];

  for (const cat of categories) {
    keyboard.push([{ text: `── ${cat} ──`, callback_data: 'noop' }]);
    for (const r of byCategory[cat]) {
      keyboard.push([
        {
          text: `${r.icon} ${r.title} (${r.duration} min)`,
          callback_data: `start:${r.id}`,
        },
      ]);
    }
  }

  keyboard.push([{ text: '❌ Cancel', callback_data: 'end' }]);

  bot.sendMessage(chatId, text, {
    parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: keyboard },
  });
}

// ─── Commands ──────────────────────────────────────────────────────────────

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  const name = msg.from?.first_name || 'there';
  bot.sendMessage(
    chatId,
    `Hey ${name} 👋 Welcome to *FlexFlow*.\n\nGuided stretching & mobility — right here in Telegram.\n\nUse /flow to start a session, or /help for commands.`,
    { parse_mode: 'Markdown' }
  );
});

bot.onText(/\/flow/, (msg) => {
  sendRoutineList(msg.chat.id);
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    '*FlexFlow Commands*\n\n' +
    '/flow — Start a routine\n' +
    '/stop — End current session\n' +
    '/help — Show this message',
    { parse_mode: 'Markdown' }
  );
});

bot.onText(/\/stop/, (msg) => {
  const chatId = msg.chat.id;
  sessions.delete(chatId);
  bot.sendMessage(chatId, 'Session ended. Rest up. 💆');
});

// ─── Callbacks ─────────────────────────────────────────────────────────────

bot.on('callback_query', async (query) => {
  const chatId = query.message?.chat.id;
  if (!chatId) return;
  bot.answerCallbackQuery(query.id);

  const data = query.data || '';

  if (data === 'noop') return;

  if (data === 'end') {
    sessions.delete(chatId);
    bot.sendMessage(chatId, 'Session ended. See you next time 🙌\n\nUse /flow to start again.');
    return;
  }

  if (data.startsWith('start:')) {
    const routineId = data.replace('start:', '');
    const routine = getRoutine(routineId);
    if (!routine) return;

    const session: Session = { routineId, poseIndex: 0 };
    sessions.set(chatId, session);

    // Overview message
    await bot.sendMessage(
      chatId,
      `${routine.icon} *${routine.title.toUpperCase()}*\n` +
      `_${routine.duration} min · ${routine.poses.length} poses_\n\n` +
      `Take your time with each pose. Tap *Done* when you\'re ready to move on.\n\n` +
      `Starting now...`,
      { parse_mode: 'Markdown' }
    );

    // Generate music async (don't await)
    generateMusic(chatId);

    // Send first pose
    sendPose(chatId, session);
    return;
  }

  if (data.startsWith('next:')) {
    const [, routineId, indexStr] = data.split(':');
    const poseIndex = parseInt(indexStr, 10);
    const routine = getRoutine(routineId);
    if (!routine) return;

    const nextIndex = poseIndex + 1;

    if (nextIndex >= routine.poses.length) {
      // Session complete
      sessions.delete(chatId);
      bot.sendMessage(
        chatId,
        `✅ *${routine.title} complete!*\n\nNice work. ${routine.duration} minutes well spent.\n\nUse /flow to start another session.`,
        { parse_mode: 'Markdown' }
      );
    } else {
      const session: Session = { routineId, poseIndex: nextIndex };
      sessions.set(chatId, session);
      sendPose(chatId, session);
    }
    return;
  }

  if (data.startsWith('back:')) {
    const [, routineId, indexStr] = data.split(':');
    const poseIndex = parseInt(indexStr, 10);
    const prevIndex = Math.max(0, poseIndex - 1);
    const session: Session = { routineId, poseIndex: prevIndex };
    sessions.set(chatId, session);
    sendPose(chatId, session);
    return;
  }
});

console.log('🧘 FlexFlow bot running...');
