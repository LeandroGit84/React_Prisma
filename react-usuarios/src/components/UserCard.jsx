import "./UserCard.css"

function UserCard({ user }) {
    return (
        <div className="user-card">
            <img className="user-card-avatar" src={`https://robohash.org/${user._id}`} alt="" />
            <div className="user-card-info">
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                <p>Age: {user.age}</p>
            </div>
        </div>
    )
}






export default UserCard;