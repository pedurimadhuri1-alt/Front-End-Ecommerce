import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../api/adminApi";

export default function AdminUsers() {

    const [users, setUsers] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const res = await getUsers();
            setUsers(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const removeUser = async (id) => {

        if (!window.confirm("Delete this user?")) return;

        try {

            await deleteUser(id);

            alert("User Deleted Successfully");

            loadUsers();

        } catch (err) {

            console.log(err);

            alert(err.response?.data?.message || "Delete Failed");

        }

    };

    return (

        <div className="max-w-7xl mx-auto p-8">

            <h1 className="text-3xl font-bold mb-8">
                All Users
            </h1>

            <table className="w-full border">

                <thead>

                    <tr className="bg-gray-200">

                        <th className="p-3">Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Verified</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {users.map((user) => (

                        <tr
                            key={user._id}
                            className="border text-center"
                        >

                            <td className="p-3">
                                {user.name}
                            </td>

                            <td>
                                {user.email}
                            </td>

                            <td>

                                <span
                                    className={`px-3 py-1 rounded text-white ${
                                        user.role === "admin"
                                            ? "bg-red-500"
                                            : "bg-green-500"
                                    }`}
                                >
                                    {user.role}
                                </span>

                            </td>

                            <td>

                                {user.isVerified ? (
                                    <span className="text-green-600 font-bold">
                                        Yes
                                    </span>
                                ) : (
                                    <span className="text-red-600 font-bold">
                                        No
                                    </span>
                                )}

                            </td>

                            <td>

                                {user.role !== "admin" && (

                                    <button
                                        onClick={() => removeUser(user._id)}
                                        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                                    >
                                        Delete
                                    </button>

                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}