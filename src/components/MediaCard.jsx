import { Link } from "react-router-dom";

function MediaCard({ item, user, onAddToLibrary }) {
  return (
    <div className="media-card">
      {item.imageUrl && (
        <img
          src={item.imageUrl}
          alt={item.title}
        />
      )}

      <h2>{item.title}</h2>

      <p>Type: {item.mediaType}</p>

      <p>Release Year: {item.releaseYear}</p>

      <p>{item.description}</p>

      <p>
        Genres:{" "}
        {item.genres && item.genres.length > 0
          ? item.genres.join(", ")
          : "No genres"}
      </p>

      <Link to={`/media/${item._id}`}>
        View Details
      </Link>

      {user && (
        <button onClick={() => onAddToLibrary(item._id)}>
          Add to My Library
        </button>
      )}
    </div>
  );
}

export default MediaCard;