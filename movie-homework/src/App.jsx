import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from 'react-router-dom';

// --- MOVIE DATA ---
const myMovies = [
  { 
    id: 1, 
    title: "Kings Bar", 
    img: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=500",
    desc: "A young lion prince flees his kingdom only to learn the true meaning of responsibility and bravery."
  },
  { 
    id: 2, 
    title: "Space Adventure", 
    img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500",
    desc: "A group of astronauts travel to the edge of the universe to find a new home for humanity."
  },
  { 
    id: 3, 
    title: "The Secret Garden", 
    img: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=500",
    desc: "An orphaned girl discovers a magical hidden garden at her uncle's estate."
  }
];

// --- STYLING (The Centering Magic) ---
const pageLayout = {
  margin: 0,
  padding: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',    // Centers left-to-right
  justifyContent: 'center', // Centers top-to-bottom
  minHeight: '100vh',      // Full screen height
  width: '100vw',          // Full screen width
  backgroundColor: gradientBackground = 'linear-gradient(135deg, #cee0faff 0%, #b1dfe2ff 100%)',
  fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
};

const movieCard = {
  backgroundColor: 'white',
  border: '2px solid #ddd',
  borderRadius: '15px',
  padding: '15px',
  width: '200px',
  boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  textAlign: 'center'
};

// 1. HOME PAGE
function Home() {
  return (
    <div style={pageLayout}>
      <h1 style={{ fontSize: '3rem', color: '#1a73e8' }}>🎬 Movie World</h1>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>Click on a movie to see its special ID!</p>
      
      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '30px' }}>
        {myMovies.map((m) => (
          <div key={m.id} style={movieCard}>
            <img src={m.img} alt={m.title} style={{ width: '100%', borderRadius: '10px', height: '150px', objectFit: 'cover' }} />
            <h3>{m.title}</h3>
            <Link to={`/movie/${m.id}`} style={{ color: '#1a73e8', textDecoration: 'none', fontWeight: 'bold' }}>
              View Details
            </Link>
          </div>
        ))}
      </div>
      
      <br /><br />
      <Link to="/search" style={{ backgroundColor: '#34a853', color: 'white', padding: '12px 25px', borderRadius: '30px', textDecoration: 'none', fontSize: '1.1rem' }}>
        Try the Search Filters 🔍
      </Link>
    </div>
  );
}

// 2. MOVIE DETAIL PAGE
function MovieDetail() {
  const { id } = useParams();
  const movie = myMovies.find(m => m.id === parseInt(id));

  return (
    <div style={pageLayout}>
      <div style={{ ...movieCard, width: '400px', padding: '30px' }}>
        <h2 style={{ color: '#666' }}>Details for ID: {id}</h2>
        {movie ? (
          <>
            <h1 style={{ color: '#d93025' }}>{movie.title}</h1>
            <img src={movie.img} alt={movie.title} style={{ width: '100%', borderRadius: '10px' }} />
            <p style={{ margin: '20px 0', fontSize: '1.1rem', lineHeight: '1.5' }}>{movie.desc}</p>
          </>
        ) : <h2>Movie not found!</h2>}
        <Link to="/" style={{ color: '#1a73e8' }}>← Back to Home</Link>
      </div>
    </div>
  );
}

// 3. SEARCH PAGE
function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const genre = searchParams.get('genre');

  return (
    <div style={pageLayout}>
      <div style={{ padding: '50px', backgroundColor: 'white', borderRadius: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }}>
        <h1>Search Movies</h1>
        <p>Press the button to filter the URL</p>
        
        <button 
          onClick={() => setSearchParams({ genre: 'comedy' })}
          style={{ padding: '15px 30px', fontSize: '18px', cursor: 'pointer', backgroundColor: '#fbbc05', border: 'none', borderRadius: '10px', fontWeight: 'bold' }}
        >
          Filter by Comedy
        </button>

        {genre && (
          <div style={{ marginTop: '30px', padding: '15px', border: '2px solid green', borderRadius: '10px' }}>
            <h2 style={{ margin: 0 }}>Current Genre: <span style={{ color: 'green' }}>{genre}</span></h2>
          </div>
        )}
        <br /><br />
        <Link to="/" style={{ color: '#555' }}>Back to Home</Link>
      </div>
    </div>
  );
}

// MAIN ROUTER
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}