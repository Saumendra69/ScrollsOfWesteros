export default function Sidebar({
  characters,
  selectedCharacter,
  setSelectedCharacter,
  saveName,
  setSaveName,
  onSave,
  saves,
  onLoad,
}) {
  return (
    <div className="sidebar">
      <h1 className="app-title">🐉 The Scrolls of Westeros</h1>
      <p className="sidebar-sub">Choose who you wish to speak with.</p>

      <div className="panel">
        <h3>Characters</h3>
        <div className="character-list">
          {Object.keys(characters).map((name) => (
            <button
              key={name}
              className={`character-btn ${selectedCharacter === name ? "active" : ""}`}
              onClick={() => setSelectedCharacter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        <h3>Save Chronicle</h3>
        <input
          value={saveName}
          onChange={(e) => setSaveName(e.target.value)}
          placeholder="Save name"
        />
        <button onClick={onSave}>Save Chat</button>
      </div>

      <div className="panel">
        <h3>Saved Chronicles</h3>
        <div className="save-list">
          {saves.length === 0 ? (
            <p>No saves yet.</p>
          ) : (
            saves.map((save) => (
              <button key={save} className="save-btn" onClick={() => onLoad(save)}>
                {save}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}