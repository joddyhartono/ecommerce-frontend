import { editProfile, getProfile } from "@/services/sellerService";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const useSellerProfile = () => {
  const [profile, setProfile] = useState({
    name: "",
    description: "",
    image: "",
  });

  const updateProfile = async (form) => {
    try {
      const data = await editProfile(form);
      if (data) {
        setProfile(data);
      }
      return data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data);
      } else {
        toast.error("Something went wrong");
      }
      return null;
    }
  };

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getProfile();
        if (data) {
          setProfile(data);
        }
      } catch (error) {
        if (axios.isAxiosError(error)) {
          toast.error(error.response?.data);
        } else {
          toast.error("Something went wrong");
        }
      }
    };
    fetchProfile();
  }, []);

  return {
    profile,
    updateProfile,
  };
};

export default useSellerProfile;
