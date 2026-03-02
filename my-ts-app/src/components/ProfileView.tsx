import Profile from "./Profile";
import type {ProfileData} from "./profile.types";
type Props = {
  profile: ProfileData;
};

const ProfileView = ({ profile }: Props) => {
    console.log(" ProfileView re-rendered");

  return (
    <div>
      <h3>Profile View</h3>
      <Profile {...profile} />
    </div>
  );
};

export default ProfileView;