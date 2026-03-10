type Props = {
  name: string;
  age: number;
  onNameChange: (value: string) => void;
  onAgeChange: (value:number)=>void;
};

const ProfileEditor = ({ name, age, onNameChange, onAgeChange}: Props) => {
    console.log("ProfileParent re-rendered");

  return (
    <div>
      <h3>Edit Profile</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
      />
      <input type="text" value={age}  onChange={(e) => onAgeChange(Number(e.target.value))}/>
    </div>
  );
};

export default ProfileEditor;