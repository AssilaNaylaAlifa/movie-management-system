import React from "react";
import { useNavigate } from "react-router-dom";
import "./Film.css";

function Film() {
    const navigate = useNavigate();

    const datasetMovies = [
        { 
            id: 1, 
            title: "Interstellar", 
            genre: "Sci-Fi", 
            rating: "9.0", 
            year: "2014", 
            poster: "/images/interstellar2.jpg" 
        },
        { 
            id: 2, 
            title: "The Dark Knight", 
            genre: "Action", 
            rating: "9.2", 
            year: "2008", 
            poster: "/images/darkknight.jpg" 
        },
        { 
            id: 3, 
            title: "Spirited Away", 
            genre: "Animation", 
            rating: "8.6", 
            year: "2001", 
            poster: "/images/spiritedaway.jpg" 
        },
        { 
            id: 4, 
            title: "Inception", 
            genre: "Sci-Fi", 
            rating: "8.8", 
            year: "2010", 
            poster: "/images/inception.jpeg" 
        },
        { 
            id: 5,
            title: "Coco", 
            genre: "Family", 
            rating: "8.4", 
            year: "2017", 
            poster: "/images/coco.jpg"  
        },
        { 
            id: 6,
            title: "Avatar: The Way of Water", 
            genre: "Adventure", 
            rating: "7.6", 
            year: "2022", 
            poster: "/images/avatar.jpeg" 
        },
        { 
            id: 7, 
            title: "The Conjuring", 
            genre: "Horror", 
            rating: "7.5", 
            year: "2013", 
            poster: "/images/conjuring.jpg" 
        },
        { 
            id: 8, 
            title: "Knives Out", 
            genre: "Mystery", 
            rating: "7.9", 
            year: "2019", 
            poster: "/images/knivesout.jpeg" 
        },
        { 
            id: 9, 
            title: "La La Land", 
            genre: "Romance", 
            rating: "8.0", 
            year: "2016", 
            poster: "/images/lalaland.jpeg" 
        },
        { 
            id: 10, 
            title: "Zootopia", 
            genre: "Animation", 
            rating: "8.0", 
            year: "2019", 
            poster: "/images/zootopia.jpeg" 
        },
        { 
            id: 11, 
            title: "Parasite", 
            genre: "Thriller", 
            rating: "8.5", 
            year: "2019", 
            poster: "/images/parasite.jpeg" 
        },
        { 
            id: 12, 
            title: "Harry Potter and the Prisoner of Azkaban", 
            genre: "Fantasy", 
            rating: "8.0", 
            year: "2004", 
            poster: "/images/harrypotter.jpg" 
        }
    ];

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/"); 
    };

    return (
        <div className="film-app">
            {/* Navigasi Atas */}
            <nav className="navbar-top">
                <div className="nav-container">
                    <div className="nav-brand">
                        <span className="brand-icon">🎬</span>
                        <span className="brand-name">Cinevora</span>
                    </div>
                    
                    <div className="nav-right-zone">
                        <div className="nav-links">
                            <a href="/dashboard" className="nav-item">Dashboard</a>
                            <a href="/film" className="nav-item active">Film</a>
                        </div>
                        <button onClick={handleLogout} className="btn-logout-top">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Konten Utama Katalog Film */}
            <main className="film-main">
                {/* Bagian Header */}
                <div className="film-header-section">
                    <div className="header-text">
                        <h2>Daftar Film</h2>
                        <p>Eksplorasi seluruh koleksi sinema terbaik dari berbagai macam genre.</p>
                    </div>
                </div>

                {/* Grid List Film */}
                <div className="film-grid-container">
                    {datasetMovies.map((movie) => (
                        <div key={movie.id} className="film-display-card">
                            <div className="film-poster-box">
                                <img 
                                    src={movie.poster} 
                                    alt={movie.title} 
                                    className="film-poster-img" 
                                />
                                <div className="film-rating-tag">⭐ {movie.rating}</div>
                            </div>
                            
                            <div className="film-details-box">
                                <span className="film-badge-genre">{movie.genre}</span>
                                <h3>{movie.title}</h3>
                                <p className="film-release-year">Tahun Rilis: {movie.year}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default Film;