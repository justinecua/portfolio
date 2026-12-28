import profile from "../../assets/profile.jpeg";

function AuthorPhoto() {
  return (
    <span className="author-photo">
      <img src={profile} alt="" />
    </span>
  );
}

export default AuthorPhoto;
