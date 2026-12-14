import { useState } from 'react';
import FormField from './FormField.jsx';
import { GENRES } from '../data/songs.js';

const EMPTY = { title: '', artist: '', genre: '', duration: '' };

function validate({ title, artist, genre, duration }) {
  const errors = {};
  if (title.trim().length < 2) errors.title = 'Escribe un título de al menos 2 caracteres.';
  if (artist.trim().length < 2) errors.artist = 'Escribe un artista de al menos 2 caracteres.';
  if (!genre) errors.genre = 'Elige un género.';
  if (!/^\d{1,2}:[0-5]\d$/.test(duration.trim()) || /^0{1,2}:00$/.test(duration.trim()))
    errors.duration = 'Usa el formato minutos:segundos, por ejemplo 3:45.';
  return errors;
}

export default function SongForm({ onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const handleChange = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    onSubmit({
      title: form.title.trim(),
      artist: form.artist.trim(),
      genre: form.genre,
      duration: form.duration.trim(),
    });
    setForm(EMPTY);
  };

  const bind = (name) => ({ name, value: form[name], error: errors[name], onChange: handleChange });

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <FormField label="Título" maxLength={60} {...bind('title')} />
      <FormField label="Artista" maxLength={60} {...bind('artist')} />
      <FormField label="Género" options={GENRES} {...bind('genre')} />
      <FormField label="Duración" placeholder="3:45" {...bind('duration')} />
      <button className="primary" type="submit">Guardar canción</button>
    </form>
  );
}
