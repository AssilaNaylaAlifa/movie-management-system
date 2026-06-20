import React from "react";
import { useNavigate } from "react-router-dom"; 
import "./Dashboard.css";

function Dashboard() {
    const user = localStorage.getItem("user") || "Admin";
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/"); 
    };

    // MENGGUNAKAN JALUR PUBLIC FOLDER (ANTI-ERROR IMPORT)
    const favoriteMovies = [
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
    ];

    return (
        <div className="dashboard-app">
            {/* Navigasi Atas Modern */}
            <nav className="navbar-top">
                <div className="nav-container">
                    <div className="nav-brand">
                        <span className="brand-icon">🎬</span>
                        <span className="brand-name">Cinevora</span>
                    </div>
                    
                    <div className="nav-right-zone">
                        <div className="nav-links">
                            <a href="/dashboard" className="nav-item active">Dashboard</a>
                            <a href="/film" className="nav-item">Film</a>
                        </div>
                        <button onClick={handleLogout} className="btn-logout-top">
                            Logout
                        </button>
                    </div>
                </div>
            </nav>

            {/* Konten Utama Dashboard */}
            <main className="dashboard-main">

                {/* Grid Kartu Statistik */}
                <section className="stats-container">
                    <div className="card-stat">
                        <div className="card-icon icon-blue">🎬</div>
                        <div className="card-info">
                            <h4>Total Film</h4>
                            <p>12</p>
                        </div>
                    </div>
                    <div className="card-stat">
                        <div className="card-icon icon-purple">🎭</div>
                        <div className="card-info">
                            <h4>Genre</h4>
                            <p>8</p>
                        </div>
                    </div>
                    <div className="card-stat">
                        <div className="card-icon icon-green">👤</div>
                        <div className="card-info">
                            <h4>User Admin</h4>
                            <p>1</p>
                        </div>
                    </div>
                </section>

                {/* Seksi Daftar Film Terfavorit */}
                <section className="favorites-section">
                    <div className="section-header">
                        <h3>⭐ Film Terfavorit</h3>
                        <span className="section-badge">Rating Tertinggi</span>
                    </div>
                    
                    <div className="favorites-grid">
                        {favoriteMovies.map((movie) => (
                            <div key={movie.id} className="movie-fav-card">
                                <div className="movie-poster-wrap">
                                    <img 
                                        src={movie.poster} 
                                        alt={movie.title} 
                                        className="movie-poster-img" 
                                    />
                                </div>
                                <div className="movie-fav-details">
                                    <h4>{movie.title}</h4>
                                    <div className="movie-meta">
                                        <span className="movie-genre">{movie.genre}</span>
                                        <span className="movie-year">{movie.year}</span>
                                    </div>
                                    <div className="movie-rating-badge">
                                        ⭐ <span>{movie.rating}</span> / 10
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Dashboard;