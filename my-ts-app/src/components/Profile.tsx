type ProfileProps = {
  id: number;
  name: string;
  email: string;
  age?: number; // optional prop
};

const Profile = ({ id, name, email, age }: ProfileProps) => {
  return (
    <div>
      <h2>
        Id:{id} Name: {name} Email: {email}
      </h2>
      <p>Age: {age ?? "Not provided"}</p>
    </div>
  );
};

export default Profile;
