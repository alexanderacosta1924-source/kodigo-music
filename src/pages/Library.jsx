import { useState } from 'react';
import SongList from '../components/SongList.jsx';
import { GENRES } from '../data/songs.js';

export default function Library({ songs, actions }) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const term = query.trim().toLowerCase();

  const filtered = songs.filter(
    (s) =>
      (!genre || s.genre === genre) &&
      `${s.title} ${s.artist}`.toLowerCase().includes(term)
  );

  return (
    <>
      <h1>Biblioteca</h1>
      <div className="filters">
        <input
          type="search"
          placeholder="Buscar por título o artista"
          aria-label="Buscar canciones"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select aria-label="Filtrar por género" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">Todos los géneros</option>
          {GENRES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      <SongList songs={filtered} actions={actions} emptyMessage="No hay canciones que mostrar." />
    </>
  );
}
