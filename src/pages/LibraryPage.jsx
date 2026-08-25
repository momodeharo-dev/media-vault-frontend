import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function LibraryPage() {
  const [libraryEntries, setLibraryEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const [editingEntryId, setEditingEntryId] = useState(null);
  const [status, setStatus] = useState("");
  const [rating, setRating] = useState("");
  const [notes, setNotes] = useState("");
  const [favorite, setFavorite] = useState(false);

  const getLibrary = async () => {
    const token = localStorage.getItem("authToken");

    try {
      const response = await axios.get(
        "http://localhost:5005/api/library",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLibraryEntries(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getLibrary();
  }, []);

  const startEditing = (entry) => {
    setEditingEntryId(entry._id);
    setStatus(entry.status);
    setRating(entry.rating || "");
    setNotes(entry.notes || "");
    setFavorite(entry.favorite);
  };

  const cancelEditing = () => {
    setEditingEntryId(null);
    setStatus("");
    setRating("");
    setNotes("");
    setFavorite(false);
  };

  const handleUpdate = async (event, entryId) => {
    event.preventDefault();

    const token = localStorage.getItem("authToken");

    try {
      await axios.put(
        `http://localhost:5005/api/library/${entryId}`,
        {
          status,
          rating: rating ? Number(rating) : undefined,
          notes,
          favorite,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Library entry updated!");

      cancelEditing();
      getLibrary();
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("There was an error updating this item.");
      }
    }
  };

  const handleDelete = async (entryId) => {
    const token = localStorage.getItem("authToken");

    try {
      await axios.delete(
        `http://localhost:5005/api/library/${entryId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Removed from your library!");

      getLibrary();
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert("There was an error removing this item.");
      }
    }
  };

  if (isLoading) {
    return (
      <div className="page-container">
        <p>Loading library...</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1>My Library</h1>

      {libraryEntries.length === 0 ? (
        <p>Your library is empty.</p>
      ) : (
        <div className="media-grid">
          {libraryEntries.map((entry) => (
            <div className="media-card" key={entry._id}>
              {entry.mediaItem.imageUrl && (
                <img
                  src={entry.mediaItem.imageUrl}
                  alt={entry.mediaItem.title}
                />
              )}

              <h2>{entry.mediaItem.title}</h2>

              <Link to={`/media/${entry.mediaItem._id}`}>
                View Details
              </Link>

              <p>
                <strong>Type:</strong> {entry.mediaItem.mediaType}
              </p>

              {editingEntryId === entry._id ? (
                <form
                  onSubmit={(event) =>
                    handleUpdate(event, entry._id)
                  }
                >
                  <div>
                    <label>Status</label>

                    <select
                      value={status}
                      onChange={(event) =>
                        setStatus(event.target.value)
                      }
                    >
                      <option value="want-to-try">
                        Want to Try
                      </option>

                      <option value="in-progress">
                        In Progress
                      </option>

                      <option value="completed">
                        Completed
                      </option>

                      <option value="dropped">
                        Dropped
                      </option>
                    </select>
                  </div>

                  <div>
                    <label>Rating</label>

                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={rating}
                      onChange={(event) =>
                        setRating(event.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label>Notes</label>

                    <textarea
                      value={notes}
                      onChange={(event) =>
                        setNotes(event.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label>
                      <input
                        type="checkbox"
                        checked={favorite}
                        onChange={(event) =>
                          setFavorite(event.target.checked)
                        }
                      />
                      Favorite
                    </label>
                  </div>

                  <div className="button-group">
                    <button type="submit">
                      Save Changes
                    </button>

                    <button
                      type="button"
                      onClick={cancelEditing}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <p>
                    <strong>Status:</strong> {entry.status}
                  </p>

                  <p>
                    <strong>Rating:</strong>{" "}
                    {entry.rating
                      ? `${entry.rating}/10`
                      : "Not rated"}
                  </p>

                  <p>
                    <strong>Favorite:</strong>{" "}
                    {entry.favorite ? "Yes" : "No"}
                  </p>

                  {entry.notes && (
                    <p>
                      <strong>Notes:</strong> {entry.notes}
                    </p>
                  )}

                  <div className="button-group">
                    <button
                      onClick={() => startEditing(entry)}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(entry._id)
                      }
                    >
                      Remove
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default LibraryPage;