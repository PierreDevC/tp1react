import { useState } from 'react';
import Thumbnail from './Thumbnail';
import LikeButton from './LikeButton';

function VideoCard({ video }) {
    const [likes, setLikes] = useState(video.likes);
    const [liked, setLiked] = useState(false);

    const handleLike = () => {
        if (!liked) {
            setLikes(likes + 1);
            setLiked(true);
        } else {
            setLikes(likes - 1);
            setLiked(false);
        }
    };

    return (
        <div className="video-card">
            <Thumbnail thumb={video.thumb} />
            <h3>{video.title}</h3>
            <p>{video.desc}</p>
            <div className="likes-section">
                <span>{likes} likes</span>
                <LikeButton liked={liked} onLike={handleLike} />
            </div>
        </div>
    );
}

export default VideoCard;