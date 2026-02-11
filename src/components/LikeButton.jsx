function LikeButton({ liked, onLike }) {
    return (
        <button onClick={onLike}>
            {liked ? "❤️ Aimé" : "🤍 Aimer"}
        </button>
    );
}

export default LikeButton;