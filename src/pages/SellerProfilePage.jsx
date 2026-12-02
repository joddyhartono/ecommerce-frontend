import { getInitials, toImageSrc } from "@/lib/utils";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useEffect, useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import useSellerProfile from "@/hooks/useSellerProfile";

const SellerProfilePage = () => {
  const { profile, updateProfile } = useSellerProfile();

  const [form, setForm] = useState({
    name: "",
    description: "",
    image: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        description: profile.description || "",
        image: profile.image || "",
      });
    }
  }, [profile]);

  const [error, setError] = useState(null);

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result.split(",")[1];
        setForm((prev) => ({ ...prev, [e.target.name]: base64 }));
      };
    } else {
      setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
      if (e.target.name === "name") {
        setError(e.target.value === "" ? "The name field is required" : "");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      form.name === profile.name &&
      form.description === profile.description &&
      form.image === profile.image
    ) {
      return;
    }

    if (form.name === "") {
      setError("The name field is required");
      return;
    }

    try {
      const data = await updateProfile(form);
      if (data) {
        toast.success("Profile successfully updated!");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        className="flex flex-col items-center gap-6 w-full max-w-md p-6 border rounded-lg shadow-sm"
        onSubmit={handleSubmit}
      >
        <div className="text-center mb-2">
          <h1 className="text-xl font-semibold">Edit Seller Profile</h1>
          <p className="text-sm text-muted-foreground">
            Update your photo, display name, and description
          </p>
        </div>
        <Avatar
          className="w-32 h-32 cursor-pointer"
          onClick={() => fileInputRef.current.click()}
        >
          <AvatarImage src={toImageSrc(form.image)} alt={profile.name} />
          <AvatarFallback>{getInitials(profile.name)}</AvatarFallback>
        </Avatar>
        <input
          type="file"
          name="image"
          accept="image/*"
          className="hidden"
          ref={fileInputRef}
          onChange={handleChange}
        />
        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            value={form.name}
            placeholder="John Doe"
            onChange={handleChange}
            className={error ? "border-red-500 text-red-500" : ""}
          />
          {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
        </div>
        <div className="flex flex-col gap-2 w-full">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
          />
        </div>
        <Button className="w-full cursor-pointer">Save Changes</Button>
      </form>
    </div>
  );
};

export default SellerProfilePage;
