type Props = {
  name: string;
  onNameChange: (value: string) => void;
};

const ProfileEditor = ({ name, onNameChange }: Props) => {
    console.log("ProfileParent re-rendered");

  return (
    <div>
      <h3>Edit Profile</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />
    </div>
  );
};

export default ProfileEditor;