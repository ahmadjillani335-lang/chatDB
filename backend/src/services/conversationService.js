const conversations = new Map();

export function getConversation(userId) {
  return conversations.get(userId) || {
    pendingAction: null,
    collectedData: {},
  };
}

export function saveConversation(userId, conversation) {
  conversations.set(userId, conversation);
}

export function clearConversation(userId) {
  conversations.delete(userId);
}