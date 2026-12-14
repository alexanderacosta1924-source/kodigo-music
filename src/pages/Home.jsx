import { Link } from 'react-router-dom';
import SongList from '../components/SongList.jsx';

export default function Home({ songs, actions }) {
  return (
    <>
      <section className="hero">
        <div>
          <h1>Tu música, a tu ritmo</h1>
          <p>Guarda tus canciones, marca tus favoritas y arma tu biblioteca.</p>
          <Link className="primary" to="/biblioteca">Ver biblioteca</Link>
        </div>
        <div className="vinyl big" aria-hidden="true" />
      </section>
      <h2>Tus favoritas</h2>
      <SongList
        songs={songs.filter((s) => s.favorite)}
        actions={actions}
        emptyMessage="Aún no tienes favoritas. Márcalas desde la biblioteca."
      />
    </>
  );
}
