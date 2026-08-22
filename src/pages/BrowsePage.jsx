import { useContext, useState } from "react";
import axios from "axios";

import { AuthContext } from "../context/AuthContext";

function BrowsePage() {
  const [search, setSearch] = useState("");
  const [mediaType, setMediaType] = useState("movie");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { user } = useContext(AuthContext);

  const handleSearch = async (event) => {
    event.preventDefault();

    if (!search.trim()) {
      return;
    }

    setIsLoading(true);

    try {
      let url = "";

      if (mediaType === "movie") {
        url = "http://localhost:5005/api/tmdb/movies";
      }

      if (mediaType === "show") {
        url = "http://localhost:5005/api/tmdb/shows";
      }

      const response = await axios.get(url, {
        params: {
          query: search,
        },
      });

      setResults(response.data);
    } catch (error) {
      console.error(error);
      alert("There was an error searching for media.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToLibrary = async (item) => {
    const token = localStorage.getItem("authToken");

    try {
      const mediaResponse = await axios.post(
        "http://localhost:5005/api/media",
        {
          title:
            mediaType === "movie"
              ? item.title
              : item.name,

          description: item.overview,

          imageUrl: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "",

          mediaType: mediaType,

          genres: [],

          releaseYear:
            mediaType === "movie"
              ? item.release_date
                ? Number(item.release_date.substring(0, 4))
                : undefined
              : item.first_air_date
              ? Number(item.first_air_date.substring(0, 4))
              : undefined,

          externalId: String(item.id),

          externalSource: "tmdb",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      await axios.post(
        "http://localhost:5005/api/library",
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
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("There was an error adding this item.");
      }
    }
  };

  return (
    <div className="page-container">
      <h1>Browse Media</h1>

      <form onSubmit={handleSearch}>
        <div>
          <label>Search</label>

          <input
            type="text"
            placeholder="Search for a movie or TV show..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>

        <div>
          <label>Type</label>

          <select
            value={mediaType}
            onChange={(event) =>
              setMediaType(event.target.value)
            }
          >
            <option value="movie">Movies</option>
            <option value="show">TV Shows</option>
          </select>
        </div>

        <button type="submit">
          Search
        </button>
      </form>

      {isLoading && <p>Searching...</p>}

      <div className="media-grid">
        {results.map((item) => (
          <div className="media-card" key={item.id}>
            {item.poster_path && (
              <img
                src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
                alt={
                  mediaType === "movie"
                    ? item.title
                    : item.name
                }
              />
            )}

            <h2>
              {mediaType === "movie"
                ? item.title
                : item.name}
            </h2>

            <p>{item.overview}</p>

            <p>
              Release:{" "}
              {mediaType === "movie"
                ? item.release_date || "Unknown"
                : item.first_air_date || "Unknown"}
            </p>

            {user && (
              <button
                onClick={() =>
                  handleAddToLibrary(item)
                }
              >
                Add to My Library
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default BrowsePage;