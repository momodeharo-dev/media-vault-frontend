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
    setResults([]);

    try {
      let url = "";

      if (mediaType === "movie") {
        url = "http://localhost:5005/api/tmdb/movies";
      }

      if (mediaType === "show") {
        url = "http://localhost:5005/api/tmdb/shows";
      }

      if (mediaType === "book") {
        url = "http://localhost:5005/api/books";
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
      let mediaData;

      if (mediaType === "movie") {
        mediaData = {
          title: item.title,
          description: item.overview || "",
          imageUrl: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "",
          mediaType: "movie",
          genres: [],
          releaseYear: item.release_date
            ? Number(item.release_date.substring(0, 4))
            : undefined,
          externalId: String(item.id),
          externalSource: "tmdb",
        };
      }

      if (mediaType === "show") {
        mediaData = {
          title: item.name,
          description: item.overview || "",
          imageUrl: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "",
          mediaType: "show",
          genres: [],
          releaseYear: item.first_air_date
            ? Number(item.first_air_date.substring(0, 4))
            : undefined,
          externalId: String(item.id),
          externalSource: "tmdb",
        };
      }

      if (mediaType === "book") {
        mediaData = {
          title: item.title,
          description: item.author_name
            ? `By ${item.author_name.join(", ")}`
            : "",
          imageUrl: item.cover_i
            ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`
            : "",
          mediaType: "book",
          genres: [],
          releaseYear: item.first_publish_year || undefined,
          externalId: item.key || "",
          externalSource: "open-library",
        };
      }

      const mediaResponse = await axios.post(
        "http://localhost:5005/api/media",
        mediaData,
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

  const getTitle = (item) => {
    if (mediaType === "movie") {
      return item.title;
    }

    if (mediaType === "show") {
      return item.name;
    }

    if (mediaType === "book") {
      return item.title;
    }
  };

  const getImage = (item) => {
    if (
      (mediaType === "movie" || mediaType === "show") &&
      item.poster_path
    ) {
      return `https://image.tmdb.org/t/p/w500${item.poster_path}`;
    }

    if (mediaType === "book" && item.cover_i) {
      return `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg`;
    }

    return "";
  };

  const getDescription = (item) => {
    if (mediaType === "movie" || mediaType === "show") {
      return item.overview || "No description available.";
    }

    if (mediaType === "book") {
      return item.author_name
        ? `By ${item.author_name.join(", ")}`
        : "Author unknown";
    }
  };

  const getReleaseInfo = (item) => {
    if (mediaType === "movie") {
      return item.release_date || "Unknown";
    }

    if (mediaType === "show") {
      return item.first_air_date || "Unknown";
    }

    if (mediaType === "book") {
      return item.first_publish_year || "Unknown";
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
            placeholder="Search for a movie, TV show, or book..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div>
          <label>Type</label>

          <select
            value={mediaType}
            onChange={(event) => {
              setMediaType(event.target.value);
              setResults([]);
            }}
          >
            <option value="movie">Movies</option>
            <option value="show">TV Shows</option>
            <option value="book">Books</option>
          </select>
        </div>

        <button type="submit">Search</button>
      </form>

      {isLoading && <p>Searching...</p>}

      <div className="media-grid">
        {results.map((item) => {
          const image = getImage(item);

          return (
            <div
              className="media-card"
              key={
                mediaType === "book"
                  ? item.key
                  : item.id
              }
            >
              {image && (
                <img
                  src={image}
                  alt={getTitle(item)}
                />
              )}

              <h2>{getTitle(item)}</h2>

              <p>{getDescription(item)}</p>

              <p>
                {mediaType === "book"
                  ? "First Published"
                  : "Release"}
                : {getReleaseInfo(item)}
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
          );
        })}
      </div>
    </div>
  );
}

export default BrowsePage;