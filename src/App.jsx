import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import PlayerBar from './components/PlayerBar.jsx';
import Home from './pages/Home.jsx';
import Library from './pages/Library.jsx';
import AddSong from './pages/AddSong.jsx';
import NotFound from './pages/NotFound.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';
import initialSongs from './data/songs.js';

export default function App() {
  const [songs, setSongs] = useLocalStorage('kodigo-songs', initialSongs);
  const [currentId, setCurrentId] = useState(null);
  const current = songs.find((song) => song.id === currentId);

  const addSong = (data) =>
    setSongs((prev) => [{ ...data, id: crypto.randomUUID(), favorite: false }, ...prev]);

  const toggleFavorite = (id) =>
    setSongs((prev) => prev.map((s) => (s.id === id ? { ...s, favorite: !s.favorite } : s)));

  const deleteSong = (id) => setSongs((prev) => prev.filter((s) => s.id !== id));

  const songActions = {
    currentId,
    onPlay: (id) => setCurrentId((prev) => (prev === id ? null : id)),
    onFavorite: toggleFavorite,
  };

  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home songs={songs} actions={songActions} />} />
          <Route
            path="/biblioteca"
            element={<Library songs={songs} actions={{ ...songActions, onDelete: deleteSong }} />}
          />
          <Route path="/agregar" element={<AddSong onAdd={addSong} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <PlayerBar song={current} onStop={() => setCurrentId(null)} />
    </>
  );
}
