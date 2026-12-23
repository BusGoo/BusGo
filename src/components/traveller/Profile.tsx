import { useEffect, useState } from "react";
import { busgoApi } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import { Badge, Button, Field } from "../shared";

export function Profile() {
  const { user, refreshUser, logout } = useBusGo();
  const [fullName, setFullName] = useState(user?.fullName ?? "Maya Kapoor");
  const [mobile, setMobile] = useState(user?.mobile ?? "+91 98765 43210");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setMobile(user.mobile ?? "");
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setMessage("");
    try {
      await busgoApi.updateMe({ fullName, mobile });
      await refreshUser();
      setMessage("Profile updated.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const initials = (user?.fullName || "MK")
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="page-shell narrow">
      <div className="content-head">
        <div>
          <span className="eyebrow">Account</span>
          <h1>My profile</h1>
          <p>Manage your contact details and account security.</p>
        </div>
        <Badge tone={user?.status === "DEACTIVATED" ? "red" : "green"}>
          {user ? `${user.status} account` : "Guest mode"}
        </Badge>
      </div>
      <div className="profile-grid">
        <aside className="profile-card">
          <div className="avatar-lg">{initials}</div>
          <h2>{user?.fullName || "Guest Traveller"}</h2>
          <p>{user?.email || "Sign in to sync your profile"}</p>
          <div>
            <b>{user?.role || "TRAVELLER"}</b>
            <span>Account role</span>
          </div>
        </aside>
        <section className="form-card">
          <div className="section-heading">
            <h3>Personal information</h3>
          </div>
          {message && <p style={{ fontSize: 14, color: "#0f766e", marginBottom: 12 }}>{message}</p>}
          <div className="form-grid two">
            <Field label="Full name" placeholder="Full name" value={fullName} onChange={setFullName} />
            <Field label="Email" placeholder="Email" value={user?.email || ""} />
            <Field label="Mobile number" placeholder="+91 ..." value={mobile} onChange={setMobile} />
          </div>
          <div className="card-actions" style={{ marginTop: 16 }}>
            <Button onClick={handleSave} disabled={!user || saving}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
            {user && (
              <Button variant="ghost" onClick={logout}>
                Log out
              </Button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
