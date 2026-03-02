import LevelThree from "./LevelThree";
import type {ProfileData} from "./profile.types";

type Props = {
  profile: ProfileData;
};

const LevelTwo = ({ profile }: Props) => {
  return <LevelThree profile={profile} />;
};

export default LevelTwo;