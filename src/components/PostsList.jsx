import { useEffect, useState } from 'react';

export default function PostsList() {
  const [posts, setPosts] = useState([]);          // Publicaciones
  const [loading, setLoading] = useState(true);    // Cargando
  const [error, setError] = useState(null);        // Error

  useEffect(() => {
    let active = true;

    async function loadPosts() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        const firstTen = Array.isArray(data) ? data.slice(0, 10) : [];
        if (active) setPosts(firstTen);
      } catch (err) {
        if (active) setError('Error al cargar publicaciones');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPosts();
    return () => { active = false; };
  }, []);

  if (loading) return <p>Cargando publicaciones…</p>;
  if (error) return <p role="alert">{error}</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {posts.map((p) => (
        <li key={p.id} style={{ border: '1px solid #ddd', borderRadius: 8, padding: '1rem', marginBottom: '1rem' }}>
          <h3 style={{ margin: '0 0 0.5rem' }}>{p.title}</h3>
          <p style={{ margin: 0, color: '#444' }}>{p.body}</p>
        </li>
      ))}
    </ul>
  );
}
