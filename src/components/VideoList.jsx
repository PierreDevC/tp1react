import Video from './Video';

function VideoList() {
    const videos = [
        { id: 1, title: "React intro" },
        { id: 2, title: "Props et State" },
        { id: 3, title: "Hooks avancés" },
        { id: 4, title: "React Router" }
    ];

    return (
        <div>
            <h3>Ma liste de vidéos</h3>
            <ul>
                {videos.map((video) => (
                    <Video key={video.id} title={video.title} />
                ))}
            </ul>
        </div>
    );
}

export default VideoList;