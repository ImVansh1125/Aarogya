// src/admin/pages/Users.tsx
import React, { useMemo, useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";

type UserRole = "patient" | "doctor" | "pathologist" | "admin";

interface UserRow {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  joined: string; // ISO date
  active: boolean;
}

const initialUsers: UserRow[] = [
  { id: "u1", name: "Ravi Kumar", email: "ravi@example.com", phone: "+91 91234 56789", role: "patient", joined: "2024-10-01", active: true },
  { id: "u2", name: "Dr. Anita", email: "anita@example.com", phone: "+91 99876 54321", role: "doctor", joined: "2023-06-14", active: true },
  { id: "u3", name: "Lab Operator", email: "lab@example.com", phone: "+91 98765 43210", role: "pathologist", joined: "2022-03-05", active: false },
];

export default function Users() {
  const [users, setUsers] = useState<UserRow[]>(initialUsers);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        (u.email || "").toLowerCase().includes(q) ||
        (u.phone || "").toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q)
    );
  }, [users, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  // CRUD stubs
  const handleDelete = (id: string) => {
    if (!confirm("Delete this user?")) return;
    setUsers((s) => s.filter((u) => u.id !== id));
  };

  const handleToggleActive = (id: string) => {
    setUsers((s) => s.map((u) => (u.id === id ? { ...u, active: !u.active } : u)));
  };

  const handleAddDummy = () => {
    const id = "u" + Math.random().toString(36).slice(2, 8);
    setUsers((s) => [
      ...s,
      {
        id,
        name: "New User " + id,
        email: `${id}@example.com`,
        phone: "",
        role: "patient",
        joined: new Date().toISOString().slice(0, 10),
        active: true,
      },
    ]);
    setPage(1);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--medical-navy)]">Users</h1>
          <p className="text-sm text-gray-500">Manage registered users and roles</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="px-3 py-2 rounded-lg border border-gray-200 w-64"
            />
          </div>

          <button onClick={handleAddDummy} className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--medical-green)] text-white rounded-md">
            <Plus className="w-4 h-4" /> Add user
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-lg shadow-sm overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-50 text-left text-sm text-gray-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Joined</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700">
            {current.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            ) : (
              current.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="px-4 py-3">
                    <div className="font-medium text-[var(--medical-navy)]">{u.name}</div>
                    <div className="text-xs text-gray-500">{u.id}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-sm">{u.email}</div>
                    <div className="text-xs text-gray-500">{u.phone}</div>
                  </td>
                  <td className="px-4 py-3 capitalize">{u.role}</td>
                  <td className="px-4 py-3">{u.joined}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleToggleActive(u.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        u.active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {u.active ? "Active" : "Disabled"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-2 rounded hover:bg-gray-50" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 rounded hover:bg-gray-50" title="Delete" onClick={() => handleDelete(u.id)}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          Showing {(page - 1) * pageSize + 1} - {Math.min(page * pageSize, filtered.length)} of {filtered.length} users
        </div>

        <div className="flex items-center gap-2">
          <button
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 rounded-md border"
          >
            Prev
          </button>
          <div className="px-3 py-1 rounded-md border bg-white">{page}</div>
          <button
            disabled={page >= pages}
            onClick={() => setPage((p) => Math.min(pages, p + 1))}
            className="px-3 py-1 rounded-md border"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
