function UserCard({ user }) {
    return (
        <div className="user-card">
            <h3>{user.name}</h3>
            <p>Âge : {user.age} ans</p>
            <p>Pays : {user.country}</p>
        </div>
    );
}

export default UserCard;