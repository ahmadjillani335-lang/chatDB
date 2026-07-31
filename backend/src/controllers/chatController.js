import { understandCommand } from "../services/geminiService.js";
import { executeUserAction } from "../services/userService.js";
import {
  getConversation,
  saveConversation,
  clearConversation,
} from "../services/conversationService.js";

export async function handleChat(req, res) {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    if (!message?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Chat message is required.",
      });
    }

    const conversation = getConversation(userId);

    const decision = await understandCommand(
      message,
      conversation
    );

    if (!decision.shouldExecute) {
      saveConversation(userId, {
        pendingAction: decision.intent,
        collectedData: decision.data || {},
      });

      return res.json({
        success: true,
        needsMoreInformation: true,
        message: decision.reply,
        missingFields: decision.missingFields,
      });
    }

    const action = {
      action: decision.intent,
      data: decision.data || {},
    };

    const result = await executeUserAction(action, req.user);

    clearConversation(userId);

    return res.json({
      success: true,
      needsMoreInformation: false,
      message: result.message,
      result,
    });
  } catch (error) {
    console.error("Chat error:", error);

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}