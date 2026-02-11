import VideoCard from './VideoCard';

function VideoListComplete() {
    const videos = [
        {
            id: 1,
            title: "Introduction à React",
            desc: "Découvrez les bases de React.js",
            thumb: "📺",
            likes: 42
        },
        {
            id: 2,
            title: "Les Props en React",
            desc: "Comment passer des données entre composants",
            thumb: "🎬",
            likes: 38
        },
        {
            id: 3,
            title: "useState et Hooks",
            desc: "Gérer l'état local dans vos composants",
            thumb: "🎥",
            likes: 55
        },
        {
            id: 4,
            title: "React Router",
            desc: "Navigation dans une application React",
            thumb: "🎞️",
            likes: 29
        }
    ];

    return (
        <div className="video-list-complete">
            <h3>🎬 Bibliothèque Vidéo Complète</h3>
            <div className="video-grid">
                {videos.map((video) => (
                    <VideoCard key={video.id} video={video} />
                ))}
            </div>
        </div>
    );
}

export default VideoListComplete;