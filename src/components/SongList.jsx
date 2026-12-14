import SongCard from './SongCard.jsx';

export default function SongList({ songs, actions, emptyMessage }) {
  if (songs.length === 0) return <p className="empty">{emptyMessage}</p>;

  return (
    <div className="grid">
      {songs.map((song) => (
        <SongCard key={song.id} song={song} {...actions} />
      ))}
    </div>
  );
}
