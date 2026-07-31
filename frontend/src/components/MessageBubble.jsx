function MessageBubble({ message }) {
  const isUser = message.sender === "user";

  return (
    <div
      className={`message-row ${
        isUser ? "message-row-user" : "message-row-assistant"
      }`}
    >
      {!isUser && <div className="assistant-avatar">AI</div>}

      <div
        className={`message-bubble ${
          isUser ? "user-bubble" : "assistant-bubble"
        }`}
      >
        <p>{message.text}</p>

        {message.users?.length > 0 && (
          <div className="users-grid">
            {message.users.map((user) => (
              <article className="user-card" key={user.id}>
                <div className="user-card-header">
                  <div className="user-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="user-meta">
                  <span>{user.city || "No city"}</span>
                  <span>{user.phone || "No phone"}</span>
                  <span className="role-pill">{user.role}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MessageBubble;