export const GENRES = ['Pop', 'Rock', 'Electrónica', 'Reggaetón', 'Indie', 'Jazz'];

const songs = [
  ['Luces de la ciudad', 'Marea Norte', 'Pop', '3:24'],
  ['Volcán dormido', 'Los Izalcos', 'Rock', '4:02'],
  ['Pulso digital', 'Nova Byte', 'Electrónica', '3:47'],
  ['Calle 503', 'DJ Torogoz', 'Reggaetón', '2:58'],
  ['Domingo lento', 'Clara Vidal', 'Indie', '3:15'],
  ['Azul de medianoche', 'Trío Coatepeque', 'Jazz', '5:10'],
].map(([title, artist, genre, duration], i) => ({
  id: String(i + 1),
  title,
  artist,
  genre,
  duration,
  favorite: i < 2,
}));

export default songs;
