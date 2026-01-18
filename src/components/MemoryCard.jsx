import React, { useState } from 'react';

const MemoryCard = ({ memory }) => {
    const [imgSrc, setImgSrc] = useState(`/memories/${memory.id}.jpg`);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        // If jpg fails, try png, otherwise show placeholder
        if (!hasError && imgSrc.endsWith('.jpg')) {
            setImgSrc(`/memories/${memory.id}.jpeg`);
            setHasError(true); // preventing infinite loop if jpeg also fails effectively, though simple logic here
        } else if (imgSrc.endsWith('.jpeg')) {
            setImgSrc(`/memories/${memory.id}.png`);
        } else {
            // Final fallback or keep broken to show user they need to add image
        }
    };

    return (
        <div className="memory-card">
            <div className="card-inner">
                <div className="image-container">
                    <img
                        src={imgSrc}
                        alt={`Memory ${memory.id}`}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/600x400/pink/white?text=Foto+" + memory.id;
                        }}
                    />
                    <div className="heart-overlay">❤️</div>
                </div>
                <div className="text-container">
                    <div className="ornament">❧</div>
                    <p>{memory.text}</p>
                </div>
            </div>
        </div>
    );
};

export default MemoryCard;
