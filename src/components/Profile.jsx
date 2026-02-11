import Avatar from './Avatar';

function Profile({ user }) {
    return (
        <div>
            <h2>Profil</h2>
            <Avatar user={user} />
        </div>
    );
}

export default Profile;