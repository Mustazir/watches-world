import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [saved, setSaved] = useState(false);

  const orders = JSON.parse(localStorage.getItem("cl_orders") || "[]").filter(
    (o) => o.userId === user.id,
  );

  const handleSave = () => {
    updateProfile(form);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="pt-24 min-h-screen pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-serif text-4xl font-bold text-white mb-8">
          My Profile
        </h1>

        {/* Avatar + info card */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 mb-6 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-gold flex items-center justify-center text-black font-bold text-4xl flex-shrink-0">
            {user.avatar || user.name[0].toUpperCase()}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h2 className="font-serif text-3xl text-white font-bold">
              {user.name}
            </h2>
            <p className="text-gray-400">{user.email}</p>
            <p className="text-gold text-sm mt-1">Member since {user.joined}</p>
            <div className="flex gap-3 mt-4 justify-center sm:justify-start">
              <span className="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-gray-300">
                {orders.length} Orders
              </span>
              <span className="bg-gold/10 border border-gold/30 px-3 py-1 rounded-full text-xs text-gold">
                ⭐ Premium Member
              </span>
            </div>
          </div>
        </div>

        {/* Edit form */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold text-lg">
              Account Details
            </h3>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-gold border border-gold/40 px-4 py-1.5 rounded-lg text-sm hover:bg-gold hover:text-black transition-all"
              >
                Edit
              </button>
            )}
          </div>
          {saved && (
            <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-3 text-green-300 text-sm mb-4">
              ✅ Profile updated successfully!
            </div>
          )}
          <div className="space-y-4">
            {[
              { label: "Full Name", key: "name" },
              { label: "Email Address", key: "email" },
            ].map((f) => (
              <div key={f.key}>
                <label className="text-gray-400 text-xs uppercase tracking-wider mb-1 block">
                  {f.label}
                </label>
                {editing ? (
                  <input
                    value={form[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    className="w-full bg-black/40 border border-gold/40 text-white px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:border-gold"
                  />
                ) : (
                  <p className="text-white text-sm bg-black/20 px-4 py-2.5 rounded-xl border border-white/5">
                    {user[f.key]}
                  </p>
                )}
              </div>
            ))}
            {editing && (
              <div className="flex gap-3 pt-2">
                <button
                  onClick={handleSave}
                  className="bg-gold hover:bg-gold-dark text-black font-bold px-6 py-2 rounded-xl text-sm transition-all hover:scale-105"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="border border-white/20 text-gray-400 hover:text-white px-6 py-2 rounded-xl text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link
            to="/orders"
            className="bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl p-5 text-center transition-all hover:scale-105 hover:bg-gold/5"
          >
            <div className="text-3xl mb-2"> </div>
            <p className="text-white font-semibold">My Orders</p>
            <p className="text-gray-400 text-xs mt-1">{orders.length} orders</p>
          </Link>
          <Link
            to="/cart"
            className="bg-white/5 border border-white/10 hover:border-gold/40 rounded-2xl p-5 text-center transition-all hover:scale-105 hover:bg-gold/5"
          >
            <div className="text-3xl mb-2"> </div>
            <p className="text-white font-semibold">My Cart</p>
            <p className="text-gray-400 text-xs mt-1">View cart items</p>
          </Link>
          <button
            onClick={logout}
            className="bg-red-900/20 border border-red-500/20 hover:border-red-400/60 rounded-2xl p-5 text-center transition-all hover:scale-105"
          >
            <div className="text-3xl mb-2"> </div>
            <p className="text-red-400 font-semibold">Logout</p>
            <p className="text-gray-500 text-xs mt-1">Sign out of account</p>
          </button>
        </div>
      </div>
    </div>
  );
}
