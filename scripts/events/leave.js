module.exports = {
  config: {
    name: "leave",
    version: "1.1",
    author: "NISAN EDITZ | InstagramBot",
    eventType: ["member_remove", "participant_left", "action_log"],
    description: "Notify when members leave the thread"
  },

  onEvent: async function ({ message, event, api }) {
    const config = global.KuRuMiV3.config;
    
    if (!config.features?.leaveMessage) {
      return;
    }

    const eventBody = event.body || event.text || '';
    const isRemoveEvent = event.type === 'member_remove' || 
                          event.type === 'participant_left' ||
                          (event.type === 'action_log' && eventBody.includes(' removed '));

    if (!isRemoveEvent) {
      return;
    }

    try {
      const threadData = global.KuRuMiV3.threadData;
      const threadID = event.thread_id || event.threadID;
      
      let username = 'A member';
      let userID = null;
      
      if (event.type === 'action_log' && eventBody.includes(' removed ')) {
        const match = eventBody.match(/removed\s+(.+)$/);
        if (match) {
          username = match[1].trim();
        }
      } else {
        const leftMembers = event.removed_members || event.participants || [];
        if (leftMembers.length > 0) {
          const member = leftMembers[0];
          userID = member.user_id || member.pk || member;
          username = member.username || 'A member';
        }
      }
      
      if (threadData && threadData.removeMember && userID) {
        await threadData.removeMember(threadID, userID);
      }
      
      const leaveMsg = `𝚅𝚊𝚐𝚐 𝚔𝚞𝚝𝚝𝚊𝚛 𝚋𝚊𝚌𝚌𝚊 @${username}!\n` +
                      `𝙻𝚎𝚏𝚝 𝚗𝚒𝚜𝚘𝚜 𝚗𝚊 𝚙𝚘𝚛𝚎 𝚊𝚏𝚜𝚘𝚜 𝚔𝚘𝚛𝚋𝚒 𝚍𝚎𝚔𝚑𝚒𝚜 😡😾`;
      
      await message.reply(leaveMsg);
    } catch (e) {
      console.error('Leave event error:', e.message);
    }
  }
};
