export default function PlayerBar({ song, onStop }) {
  if (!song) return null;

  return (
    <aside className="player">
      <div className="vinyl" aria-hidden="true" />
      <div>
        <strong>{song.title}</strong>
        <small>{song.artist} (reproducción simulada)</small>
      </div>
      <button onClick={onStop}>Detener</button>
    </aside>
  );
}
