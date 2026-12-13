import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { getMe } from "../../../services/auth.api";
import AdminRoute from "../../../routes/AdminRoute";
import AdminSidebar from "./AdminSidebar";

export default function AdminDashboard() {
    const [me, setMe] = useState(null);

    useEffect(() => {
        const loadMe = async () => {
            try {
                const res = await getMe();
                setMe(res.data);
            } catch (err) {
                console.error("Failed to load user:", err);
                setMe(false);
            }
        };
        loadMe();
    }, []);

    return (
        <AdminRoute me={me}>
            {/* full width override */}
            <div className="w-full max-w-none flex flex-col lg:flex-row min-h-[80vh]">

                {/* sidebar (desktop) + menu button/drawer (mobile) */}
                <div className="shrink-0">
                    <AdminSidebar />
                </div>

                {/* content area */}
                <main className="flex-1 p-2 sm:p-4 lg:p-5 bg-base-100 w-full">
                    <Outlet />
                </main>

            </div>
        </AdminRoute>
    );
}
