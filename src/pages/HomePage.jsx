import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import { AuthContext } from "../context/AuthContext";
import API_URL from "../config";


function HomePage() {
  const { user } = useContext(AuthContext);

  const [libraryEntries, setLibraryEntries] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [popularShows, setPopularShows] = useState([]);
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getHomeData = async () => {
      try {
        const moviesResponse = await axios.get(
          `${API_URL}/api/tmdb/popular/movies`
        );

        const showsResponse = await axios.get(
          `${API_URL}/api/tmdb/popular/shows`
        );

        const booksResponse = await axios.get(
          `${API_URL}/api/books/trending`
        );

        setPopularMovies(moviesResponse.data.slice(0, 10));
        setPopularShows(showsResponse.data.slice(0, 10));
        setTrendingBooks(booksResponse.data.slice(0, 10));

        if (user) {
          const token = localStorage.getItem("authToken");

          const libraryResponse = await axios.get(
            `${API_URL}/api/library`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          setLibraryEntries(libraryResponse.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    getHomeData();
  }, [user]);

  const getLibrary = async () => {
    if (!user) {
      return;
    }

    const token = localStorage.getItem("authToken");

    try {
      const response = await axios.get(
        `${API_URL}/api/library`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLibraryEntries(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addMediaToLibrary = async (mediaData) => {
    const token = localStorage.getItem("authToken");

    try {
      const mediaResponse = await axios.post(
        `${API_URL}/api/media`,
        mediaData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await axios.post(
        `${API_URL}/api/library`,
        {
          mediaItem: mediaResponse.data._id,
          status: "want-to-try",
          favorite: false,
          notes: "",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Added to your library!");

      getLibrary();
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("There was an error adding this item.");
      }
    }
  };

  const handleAddMovie = (movie) => {
    const mediaData = {
      title: movie.title,
      description: movie.overview || "",
      imageUrl: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : "",
      mediaType: "movie",
      genres: [],
      releaseYear: movie.release_date
        ? Number(movie.release_date.substring(0, 4))
        : undefined,
      externalId: String(movie.id),
      externalSource: "tmdb",
    };

    addMediaToLibrary(mediaData);
  };

  const handleAddShow = (show) => {
    const mediaData = {
      title: show.name,
      description: show.overview || "",
      imageUrl: show.poster_path
        ? `https://image.tmdb.org/t/p/w500${show.poster_path}`
        : "",
      mediaType: "show",
      genres: [],
      releaseYear: show.first_air_date
        ? Number(show.first_air_date.substring(0, 4))
        : undefined,
      externalId: String(show.id),
      externalSource: "tmdb",
    };

    addMediaToLibrary(mediaData);
  };

  const handleAddBook = (book) => {
    const mediaData = {
      title: book.title,
      description: book.author_name
        ? `By ${book.author_name.join(", ")}`
        : "",
      imageUrl: book.cover_i
        ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
        : "",
      mediaType: "book",
      genres: [],
      releaseYear: book.first_publish_year || undefined,
      externalId: book.key || "",
      externalSource: "open-library",
    };

    addMediaToLibrary(mediaData);
  };

  const inProgress = libraryEntries.filter(
    (entry) => entry.status === "in-progress"
  );

  const favorites = libraryEntries.filter(
    (entry) => entry.favorite
  );

  return (
    <div className="page-container">
      <section className="hero">
        <p className="hero-label">
          YOUR PERSONAL MEDIA COLLECTION
        </p>

        <h1>Media Vault</h1>

        <p>
          Keep track of the movies, TV shows, and books you love,
          discover new favorites, and build your personal media
          library.
        </p>

        <div className="hero-buttons">
          <Link to="/browse" className="primary-link">
            Browse Media
          </Link>

          {user && (
            <Link to="/library" className="secondary-link">
              My Library
            </Link>
          )}
        </div>
      </section>

      {isLoading ? (
        <p className="home-loading">Loading media...</p>
      ) : (
        <>
          {user && inProgress.length > 0 && (
            <section className="home-section">
              <div className="section-heading">
                <div>
                  <p className="section-label">
                    PICK UP WHERE YOU LEFT OFF
                  </p>

                  <h2>Continue</h2>
                </div>

                <Link to="/library">View Library</Link>
              </div>

              <div className="horizontal-media-row">
                {inProgress.map((entry) => (
                  <Link
                    to={`/media/${entry.mediaItem._id}`}
                    className="home-media-item"
                    key={entry._id}
                  >
                    {entry.mediaItem.imageUrl ? (
                      <img
                        src={entry.mediaItem.imageUrl}
                        alt={entry.mediaItem.title}
                      />
                    ) : (
                      <div className="poster-placeholder">
                        No Image
                      </div>
                    )}

                    <h3>{entry.mediaItem.title}</h3>

                    <p>
                      {entry.mediaItem.mediaType === "book"
                        ? "Currently Reading"
                        : "In Progress"}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {user && favorites.length > 0 && (
            <section className="home-section">
              <div className="section-heading">
                <div>
                  <p className="section-label">
                    YOUR COLLECTION
                  </p>

                  <h2>Favorites</h2>
                </div>

                <Link to="/library">View Library</Link>
              </div>

              <div className="horizontal-media-row">
                {favorites.map((entry) => (
                  <Link
                    to={`/media/${entry.mediaItem._id}`}
                    className="home-media-item"
                    key={entry._id}
                  >
                    {entry.mediaItem.imageUrl ? (
                      <img
                        src={entry.mediaItem.imageUrl}
                        alt={entry.mediaItem.title}
                      />
                    ) : (
                      <div className="poster-placeholder">
                        No Image
                      </div>
                    )}

                    <h3>{entry.mediaItem.title}</h3>

                    <p>{entry.mediaItem.mediaType}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="home-section">
            <div className="section-heading">
              <div>
                <p className="section-label">
                  TRENDING NOW
                </p>

                <h2>Popular Movies</h2>
              </div>

              <Link to="/browse">Browse More</Link>
            </div>

            <div className="horizontal-media-row">
              {popularMovies.map((movie) => (
                <div
                  className="home-media-item"
                  key={movie.id}
                >
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                      alt={movie.title}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      No Image
                    </div>
                  )}

                  <h3>{movie.title}</h3>

                  <p>
                    {movie.release_date
                      ? movie.release_date.substring(0, 4)
                      : "Unknown"}
                  </p>

                  {user && (
                    <button
                      className="home-add-button"
                      onClick={() => handleAddMovie(movie)}
                    >
                      Add to Library
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="home-section">
            <div className="section-heading">
              <div>
                <p className="section-label">
                  WHAT PEOPLE ARE WATCHING
                </p>

                <h2>Popular TV Shows</h2>
              </div>

              <Link to="/browse">Browse More</Link>
            </div>

            <div className="horizontal-media-row">
              {popularShows.map((show) => (
                <div
                  className="home-media-item"
                  key={show.id}
                >
                  {show.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
                      alt={show.name}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      No Image
                    </div>
                  )}

                  <h3>{show.name}</h3>

                  <p>
                    {show.first_air_date
                      ? show.first_air_date.substring(0, 4)
                      : "Unknown"}
                  </p>

                  {user && (
                    <button
                      className="home-add-button"
                      onClick={() => handleAddShow(show)}
                    >
                      Add to Library
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="home-section">
            <div className="section-heading">
              <div>
                <p className="section-label">
                  WHAT PEOPLE ARE READING
                </p>

                <h2>Trending Books</h2>
              </div>

              <Link to="/browse">Browse More</Link>
            </div>

            <div className="horizontal-media-row">
              {trendingBooks.map((book) => (
                <div
                  className="home-media-item"
                  key={book.key}
                >
                  {book.cover_i ? (
                    <img
                      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
                      alt={book.title}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      No Image
                    </div>
                  )}

                  <h3>{book.title}</h3>

                  <p>
                    {book.author_name
                      ? book.author_name[0]
                      : "Unknown author"}
                  </p>

                  {user && (
                    <button
                      className="home-add-button"
                      onClick={() => handleAddBook(book)}
                    >
                      Add to Library
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default HomePage;