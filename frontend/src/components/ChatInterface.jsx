import { useEffect, useState } from "react";
import api from "../services/api";
import MessageBubble from "./MessageBubble";

const suggestions = [
  "Show all users",
  "Find admin@chatdb.com",
  "Add Ali with email ali@example.com",
  "Update ali@example.com city to Karachi",
];

function createInitialMessages(user) {
  return [
    {
      id: crypto.randomUUID(),
      sender: "assistant",
      text: `Welcome back, ${user.name}. What would you like to do with the user database?`,
    },
  ];
}

function loadMessages(user) {
  try {
    const savedMessages = localStorage.getItem("chatdb_messages");

    if (savedMessages) {
      return JSON.parse(savedMessages);
    }
  } catch {
    localStorage.removeItem("chatdb_messages");
  }

  return createInitialMessages(user);
}

function ChatInterface({ user, onLogout }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(() =>
    loadMessages(user)
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "chatdb_messages",
      JSON.stringify(messages)
    );
  }, [messages]);

  const historyItems = messages
    .filter((item) => item.sender === "user")
    .slice(-6)
    .reverse();

  async function sendMessage(command = message) {
    const cleanMessage = command.trim();

    if (!cleanMessage || loading) {
      return;
    }

    const userMessage = {
      id: crypto.randomUUID(),
      sender: "user",
      text: cleanMessage,
    };

    setMessages((current) => [...current, userMessage]);
    setMessage("");
    setLoading(true);

    try {
      const response = await api.post("/chat", {
        message: cleanMessage,
      });

      const result = response.data.result;

      const assistantMessage = {
        id: crypto.randomUUID(),
        sender: "assistant",
        text:
          response.data.message ||
          result?.message ||
          "Command completed successfully.",
        users:
          result?.users ||
          (result?.user ? [result.user] : []),
      };

      setMessages((current) => [
        ...current,
        assistantMessage,
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          sender: "assistant",
          text:
            error.response?.data?.message ||
            "Something went wrong while processing the command.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  function clearHistory() {
    const initialMessages = createInitialMessages(user);

    setMessages(initialMessages);
    localStorage.removeItem("chatdb_messages");
  }

  return (
    <main className="dashboard-page">
      <aside className="sidebar">
        <div>
          <div className="sidebar-brand">
            <div className="brand-mark small-mark">DB</div>

            <div>
              <h2>ChatDB</h2>
              <span>Database Assistant</span>
            </div>
          </div>

          <div className="sidebar-section">
            <p className="sidebar-label">Workspace</p>

            <button className="sidebar-item active">
              <span>✦</span>
              AI Assistant
            </button>

            <button className="sidebar-item" disabled>
              <span>◉</span>
              User Management
            </button>
          </div>

          <div className="sidebar-section history-section">
            <div className="history-heading">
              <p className="sidebar-label">Recent chats</p>

              {historyItems.length > 0 && (
                <button
                  type="button"
                  className="clear-history-button"
                  onClick={clearHistory}
                >
                  Clear
                </button>
              )}
            </div>

            <div className="history-list">
              {historyItems.length === 0 ? (
                <p className="empty-history">
                  No recent commands
                </p>
              ) : (
                historyItems.map((item) => (
                  <button
                    type="button"
                    className="history-item"
                    key={item.id}
                    title={item.text}
                    onClick={() => setMessage(item.text)}
                  >
                    <span className="history-icon">◷</span>
                    <span>{item.text}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div className="profile-copy">
            <strong>{user.name}</strong>
            <span>{user.role}</span>
          </div>

          <button
            className="logout-button"
            onClick={onLogout}
            title="Logout"
          >
            ↗
          </button>
        </div>
      </aside>

      <section className="chat-panel">
        <header className="chat-header">
          <div>
            <span className="status-pill">
              <span className="status-dot" />
              Online
            </span>

            <h1>AI Database Assistant</h1>
            <p>
              Manage users securely through natural-language
              instructions.
            </p>
          </div>

          <div className="header-role">{user.role}</div>
        </header>

        <div className="chat-content">
          <div className="messages-container">
            {messages.map((item) => (
              <MessageBubble
                key={item.id}
                message={item}
              />
            ))}

            {loading && (
              <div className="message-row message-row-assistant">
                <div className="assistant-avatar">AI</div>

                <div className="message-bubble assistant-bubble typing-bubble">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="suggestions">
              <p>Try one of these commands</p>

              <div className="suggestion-grid">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                  >
                    <span>↗</span>
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form className="chat-form" onSubmit={handleSubmit}>
            <div className="chat-input-wrapper">
              <textarea
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
                onKeyDown={(event) => {
                  if (
                    event.key === "Enter" &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Ask ChatDB to create, find, update or delete a user..."
                rows="1"
              />

              <button
                type="submit"
                disabled={!message.trim() || loading}
              >
                <span>Send</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>

            <p>
              Gemini interprets commands. ChatDB validates and
              executes them securely.
            </p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ChatInterface;