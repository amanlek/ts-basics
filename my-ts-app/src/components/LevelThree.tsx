import type {ProfileData} from "./profile.types";
type Props = {
  profile: ProfileData;
};

const LevelThree = ({ profile }: Props) => {
  
  return (
    <p>
      Prop Drilled Profile Name: <b>Name: {profile.name}, Age: {profile.age}</b>
    </p>
  );
};

export default LevelThree;