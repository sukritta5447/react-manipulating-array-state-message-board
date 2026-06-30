import { useState } from "react";

function MessageBoard() {
  const [messageText, setMessageText] = useState("");
  const [nextMessageId, setNextMessageId] = useState(2);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello all ! This is first message.",
    },
  ]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage = messageText.trim();

    if (trimmedMessage === "") {
      return;
    }

    setMessages([
      ...messages,
      {
        id: nextMessageId,
        text: trimmedMessage,
      },
    ]);
    setNextMessageId(nextMessageId + 1);
    setMessageText("");
  };

  const handleDeleteMessage = (messageId) => {
    setMessages(messages.filter((message) => message.id !== messageId));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <form className="message-input-container" onSubmit={handleSubmit}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
          />
        </label>
        <button className="submit-message-button" type="submit">
          Submit
        </button>
      </form>
      <div className="board">
        {messages.map((message) => (
          <div className="message" key={message.id}>
            <h1>{message.text}</h1>
            <button
              className="delete-button"
              type="button"
              onClick={() => handleDeleteMessage(message.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
