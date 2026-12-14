export default function SongCard({ song, currentId, onPlay, onFavorite, onDelete }) {
  const playing = currentId === song.id;

  return (
    <article className={playing ? 'card playing' : 'card'}>
      <button
        className={`cover genre-${song.genre.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()}`}
        onClick={() => onPlay(song.id)}
        aria-label={`${playing ? 'Pausar' : 'Reproducir'} ${song.title}`}
      >
        <span>{playing ? '❚❚' : '▶'}</span>
      </button>
      <h3>{song.title}</h3>
      <p>{song.artist}</p>
      <p className="meta">{song.genre}, {song.duration}</p>
      <div className="actions">
        <button onClick={() => onFavorite(song.id)} aria-pressed={song.favorite}>
          {song.favorite ? '♥ Favorita' : '♡ Favorita'}
        </button>
        {onDelete && <button onClick={() => onDelete(song.id)}>Eliminar</button>}
      </div>
    </article>
  );
}
