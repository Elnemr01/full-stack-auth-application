import React from "react";
import { useAuth } from "../contextAPI/UserProvider";




const Home = () => {
    const { user } = useAuth();
    console.log(user)

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white shadow rounded-xl p-10 text-center">
            <h1 className="text-xl font-bold">
            Welcome{" "}
            <span className="text-blue-500">
                {user?.name || "Guest"}
            </span>
            </h1>
        </div>
        </div>
    );
};

export default Home;