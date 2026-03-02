import LevelTwo from "./LevelTwo";
import type {ProfileData} from "./profile.types";

type Props = {
  profile: ProfileData;
};

const LevelOne = ({ profile }: Props) => {
  
  return <LevelTwo profile={profile} />;
};

export default LevelOne;