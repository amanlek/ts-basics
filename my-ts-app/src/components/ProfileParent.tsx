import { useState } from "react";
import ProfileView from "./ProfileView";
import ProfileEditor from "./ProfileEditor";
import type {ProfileData} from "./profile.types";
import LevelOne from "./LevelOne";



const ProfileParent = () => {
  
    console.log("ProfileParent re-rendered");

  /**
   * State is lifted here because:
   * - ProfileView and ProfileEditor are sibling components
   * - Both need access to the same profile data
   * - This creates a single source of truth
   */
  const [profile, setProfile] = useState<ProfileData>({
    id: 1,
    name: "Aman",
    email: "aman@example.com",
    age: 22,
  });

  const updateName = (name: string) => {
    setProfile(prev => ({ ...prev, name }));
  };

  return (
    <div>
      <h2>Profile Parent</h2>

      {/* Sibling components sharing same state */}
      <ProfileView profile={profile} />
      <ProfileEditor name={profile.name} onNameChange={updateName} />

      {/* Prop drilling example */}
      <LevelOne profile={profile} />
    </div>
  );
};

export default ProfileParent;