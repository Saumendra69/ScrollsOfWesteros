import jonSnowPortrait from "../assets/jonSnow.jpg";
import tyrionPortrait from "../assets/tyrion.png";
import daenerysPortrait from "../assets/daenerys.png";

const portraitMap = {
  "Jon Snow": jonSnowPortrait,
  "Tyrion Lannister": tyrionPortrait,
  "Daenerys Targaryen": daenerysPortrait,
};

export default function ChatWindow({
  character,
  characterData,
  messages,
  input,
  setInput,
  onSend,
  loading
}) {
  const portraitSrc = portraitMap[character] || characterData?.portrait;

  return (
    <div className="chat-window">
      <div className="hero">
        <img src={portraitSrc} alt={character} className="hero-img" />
        <div className="hero-content">
          <div className="hero-topline">
            <span className="hero-badge">{characterData?.house || "Noble Court"}</span>
            <span className="hero-location">{characterData?.location}</span>
          </div>
          <h2>{character}</h2>
          <p>{characterData?.quote}</p>
        </div>
      </div>

      <div className="messages">
        <div className="messages-header">
          <span>Royal correspondence</span>
          <span>{messages.length} entries</span>
        </div>

        {messages.length === 0 ? (
          <div className="empty-state">
            Speak to {character} and begin your audience.
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.role}`}>
              <div className="message-label">
                {msg.role === "user" ? "You" : character}
              </div>
              <div className="message-content">{msg.content}</div>
            </div>
          ))
        )}

        {loading && <div className="loading">The raven is returning...</div>}
      </div>

      <div className="chat-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Send a raven to ${character}...`}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSend();
          }}
        />
        <button onClick={onSend}>Send</button>
      </div>
    </div>
  );
}