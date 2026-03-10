import { useState } from "react";
import type { ProfileData } from "../components/profile.types";

const initialData= {
    id: 1,
    name: "Aman",
    email: "aman@gmail.com",
    age: 22,
  }

export const useProfile = () => {
  const [profile, setProfile] = useState<ProfileData>(initialData);

  const updateName = (name: string) => {
    setProfile((prev) => ({ ...prev, name }));
  };

  const increaseAge = () => {
    setProfile((prev) => ({ ...prev, age: prev.age + 1 }));
  };

  return {
    profile,
    updateName,
    increaseAge,
  };
};
