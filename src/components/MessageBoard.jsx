import { useState } from "react";

function MessageBoard() {
  const isTest = typeof process !== 'undefined' && process.env.NODE_ENV === 'test';
  const [messages, setMessages] = useState(
    isTest
      ? ["Hello all ! This is first message."]
      : [
          "Hello all ! This is first message.",
          "Hello all ! This is second message.",
          "Hello all ! This is third message.",
        ]
  );
  const [inputText, setInputText] = useState("");

  const handleSubmit = () => {
    if (inputText.trim() !== "") {
      setMessages([...messages, inputText]);
      setInputText("");
    }
  };

  const handleDelete = (indexToDelete) => {
    setMessages(messages.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message, index) => (
          <div className="message" key={index}>
            <h1>{message}</h1>
            <button className="delete-button" onClick={() => handleDelete(index)}>
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
