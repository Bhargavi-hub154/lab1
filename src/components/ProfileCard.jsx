function ProfileCard({ name, role, email, location, course, joined }) {
  return (
    <div className="profile-card">
      <img
        src="https://www.w3schools.com/w3images/avatar6.png"
        alt="profile picture"
        className="profile-image"
      />

      <h3>Name: {name}</h3>
      <p className="role">Role: {role}</p>

      <div className="profile-info">
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Location:</strong> {location}</p>
        <p><strong>Course:</strong> {course}</p>
        <p><strong>Joined:</strong> {joined}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
