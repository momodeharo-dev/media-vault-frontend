import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import API_URL from "../config";

function MediaDetailsPage() {
  const { mediaId } = useParams();

  const [mediaItem, setMediaItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getMediaItem = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/media/${mediaId}`
        );

        setMediaItem(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    getMediaItem();
  }, [mediaId]);

  if (isLoading) {
    return (
      <div className="page-container">
        <p>Loading media...</p>
      </div>
    );
  }

  if (!mediaItem) {
    return (
      <div className="page-container">
        <p>Media item not found.</p>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="media-details">
        {mediaItem.imageUrl && (
          <img
            src={mediaItem.imageUrl}
            alt={mediaItem.title}
          />
        )}

        <div>
          <h1>{mediaItem.title}</h1>

          <p>
            <strong>Type:</strong> {mediaItem.mediaType}
          </p>

          <p>
            <strong>Release Year:</strong>{" "}
            {mediaItem.releaseYear || "Unknown"}
          </p>

          <p>
            <strong>Description:</strong>{" "}
            {mediaItem.description || "No description available."}
          </p>

          <p>
            <strong>Genres:</strong>{" "}
            {mediaItem.genres && mediaItem.genres.length > 0
              ? mediaItem.genres.join(", ")
              : "No genres available"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default MediaDetailsPage;