import React, { useEffect, useState } from 'react';

function App() {
  const [songs, setSongs] = useState([]);
  const [recent, setRecent] = useState([]);
  const [form, setForm] = useState({ title: '', artist: '' });
  const [search, setSearch] = useState('');

  const fetchSongs = async () => {
    const res = await fetch('http://localhost:5000/api/songs');
    const data = await res.json();
    console.log('Fetched songs:', data); // 🔍 Debugging
    setSongs(data);
  };

  const fetchRecent = async () => {
    const res = await fetch('http://localhost:5000/api/recent');
    const data = await res.json();
    setRecent(data);
  };

  const addSong = async () => {
    await fetch('http://localhost:5000/api/songs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    setForm({ title: '', artist: '' });
    fetchSongs();
  };

  const deleteSong = async (id) => {
    await fetch(`http://localhost:5000/api/songs/${id}`, { method: 'DELETE' });
    fetchSongs();
  };

  const playSong = async (id) => {
    await fetch(`http://localhost:5000/api/play/${id}`, { method: 'POST' });
    fetchSongs();
    fetchRecent();
  };

  useEffect(() => {
    fetchSongs();
    fetchRecent();
  }, []);

  // ✅ Filter songs based on the search term
  const filteredSongs = songs.filter((song) =>
    song.title?.toLowerCase().includes(search.toLowerCase()) ||
    song.artist?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🎵 Music Playlist Manager</h1>

      <div className="form">
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          placeholder="Artist"
          value={form.artist}
          onChange={(e) => setForm({ ...form, artist: e.target.value })}
        />
        <button onClick={addSong}>Add Song</button>
      </div>

      <div className="search">
        <input
          placeholder="🔍 Search by title or artist"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <h2>📃 Playlist</h2>
      <ul>
        {filteredSongs.map((song) => (
          <li key={song.id}>
            {song.title} by {song.artist}
            <button onClick={() => playSong(song.id)}>▶️ Play</button>
            <button onClick={() => deleteSong(song.id)}>❌ Delete</button>
          </li>
        ))}
      </ul>

      <h2>🕒 Recently Played</h2>
      <ul>
        {recent.map((song) => (
          <li key={song.id}>
            {song.title} by {song.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
