export default function HudPanel({ character, characterData, messageCount }) {
  return (
    <div className="hud-panel">
      <div className="panel">
        <h3>Realm HUD</h3>
        <p><strong>Audience:</strong> {character}</p>
        <p><strong>House:</strong> {characterData?.house}</p>
        <p><strong>Location:</strong> {characterData?.location}</p>
        <p><strong>Mood:</strong> {characterData?.mood}</p>
      </div>

      <div className="panel">
        <h3>Chronicle Stats</h3>
        <p><strong>Total Messages:</strong> {messageCount}</p>
      </div>
    </div>
  );
}