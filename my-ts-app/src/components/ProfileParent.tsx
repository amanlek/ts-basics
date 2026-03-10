import ProfileView from "./ProfileView";
import ProfileEditor from "./ProfileEditor";
import LevelOne from "./LevelOne";
import { useProfile } from "../hooks/useProfile";
import UsersList from "./userList";


const ProfileParent = () => {
  console.log("ProfileParent re-rendered");

  /**
   * State is lifted here because:
   * - ProfileView and ProfileEditor are sibling components
   * - Both need access to the same profile data
   */
  const { profile, updateName, increaseAge } = useProfile();

  return (
    <div>
      <h2>Profile Parent</h2>

      {/* Sibling components sharing the same state */}
      <ProfileView profile={profile} />
      <ProfileEditor
        name={profile.name}
        age = {profile.age}
        onNameChange={updateName}
        onAgeChange = {increaseAge}
      />

      {/* Prop drilling example (3 levels) */}
      <LevelOne profile={profile} />

      <UsersList />
    </div>
  );
};

export default ProfileParent;