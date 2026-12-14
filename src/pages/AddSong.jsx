import { useNavigate } from 'react-router-dom';
import SongForm from '../components/SongForm.jsx';

export default function AddSong({ onAdd }) {
  const navigate = useNavigate();

  const handleAdd = (song) => {
    onAdd(song);
    navigate('/biblioteca');
  };

  return (
    <>
      <h1>Agregar canción</h1>
      <SongForm onSubmit={handleAdd} />
    </>
  );
}
