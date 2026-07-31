import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function understandCommand(message, conversation) {
  const prompt = `
You are a conversational user-management assistant.

Current conversation state:
${JSON.stringify(conversation)}

New user message:
${message}

Supported intents:
- list_users
- find_user
- create_user
- update_user
- delete_user
- unknown

Required fields:

create_user:
- name
- email

find_user:
- email

update_user:
- email
- at least one update field: name, phone, city, role

delete_user:
- email

Rules:
1. Combine information from the current conversation state and the new message.
2. Never invent missing information.
3. If required information is missing, set shouldExecute to false.
4. Ask a short natural follow-up question in reply.
5. If all required information exists, set shouldExecute to true.
6. Return JSON only.
7. For update_user, place changed values inside data.updates.
8. Optional create fields are phone, city and role.
9. Default create role to readonly.

Return exactly this structure:

{
  "intent": "create_user",
  "shouldExecute": false,
  "data": {},
  "missingFields": [],
  "reply": ""
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  if (!response.text) {
    throw new Error("Gemini returned an empty response.");
  }

  return JSON.parse(response.text);
}