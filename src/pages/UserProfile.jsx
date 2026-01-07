import React, { useState, useEffect } from "react";
import axios from "axios";

const UserProfile = () => {
  // Save Icon SVG (unchanged)
  const SaveIcon = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
      <polyline points="17 21 17 13 7 13 7 21"></polyline>
      <polyline points="7 3 7 8 15 8"></polyline>
    </svg>
  );

  const initialUser = {
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    contactDetails: "",
    phone: "",
    booksRented: 0,
  };

  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch user profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUser({
          ...initialUser,
          ...res.data,
          booksRented: res.data.booksRented || 0,
        });
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, []);

  // Save profile updates to backend
  const handleSave = async () => {
    setIsLoading(true);
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const res = await axios.put(
        "http://localhost:5000/api/users/me",
        user,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      setUser({
        ...initialUser,
        ...res.data,
        booksRented: res.data.booksRented || 0,
      });

      setIsEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error saving profile:", err);
      alert("Error saving profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { label: "Full Name", type: "text", key: "name", placeholder: "John Doe" },
    { label: "Location", type: "text", key: "place", placeholder: "New York, USA" },
    { label: "Age", type: "number", key: "age", placeholder: "28" },
    { label: "Email", type: "email", key: "email", placeholder: "john@example.com", disabled: true },
    { label: "Education", type: "text", key: "education", placeholder: "Bachelor's Degree" },
    { label: "Contact Details", type: "text", key: "contactDetails", placeholder: "Additional contact info" },
    { label: "Phone Number", type: "tel", key: "phone", placeholder: "+91 9876543210" },
    { label: "Books Rented", type: "number", key: "booksRented", placeholder: "0", disabled: true },
  ];

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex items-center justify-center p-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')",
      }}
    >
      <div className="bg-white/20 p-8 rounded-xl shadow-lg w-full max-w-3xl backdrop-blur-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-white">
          My Profile
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => (
            <div key={field.key} className="flex flex-col">
              <label className="mb-1 font-semibold text-white">{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={user[field.key] || ""}
                onChange={(e) =>
                  setUser({ ...user, [field.key]: e.target.value })
                }
                disabled={field.disabled || !isEditing}
                className={`p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                  !isEditing && "bg-gray-100"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          {isEditing ? (
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="flex items-center gap-2 bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition"
            >
              <SaveIcon />
              {isLoading ? "Saving..." : "Save Profile"}
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-green-500 text-white px-6 py-2 rounded-md hover:bg-green-600 transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
