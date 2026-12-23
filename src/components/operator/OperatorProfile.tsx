import { useEffect, useState } from "react";
import { busgoApi, type OperatorProfileResponse } from "../../api/busgoApi";
import { useBusGo } from "../../context/BusGoContext";
import { Badge, Button, Field } from "../shared";

export function OperatorProfile() {
  const { logout } = useBusGo();
  const [profile, setProfile] = useState<OperatorProfileResponse | null>(null);
  const [ownerName, setOwnerName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    busgoApi.operatorProfile().then((p) => {
      setProfile(p);
      setOwnerName(p.ownerName);
      setCompanyName(p.companyName);
      setContactEmail(p.contactEmail || "");
      setContactPhone(p.contactPhone || "");
      setLicenseNumber(p.licenseNumber || "");
      setAddress(p.address || "");
    }).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      const updated = await busgoApi.updateOperatorProfile({
        companyName,
        ownerName,
        contactEmail,
        contactPhone,
        address,
        licenseNumber,
      });
      setProfile(updated);
      setMessage("Operator profile saved.");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">Company account</span>
          <h1>Operator profile</h1>
          <p>Manage company, permit and account information.</p>
        </div>
        <Badge tone={profile?.verificationStatus === "VERIFIED" ? "green" : "orange"}>
          {profile?.verificationStatus || "LOADING"}
        </Badge>
      </div>
      <section className="panel form-card">
        {message && <p style={{ fontSize: 14, color: "#0f766e", marginBottom: 12 }}>{message}</p>}
        <div className="form-grid two">
          <Field label="Owner name" placeholder="Owner name" value={ownerName} onChange={setOwnerName} />
          <Field label="Company name" placeholder="Company name" value={companyName} onChange={setCompanyName} />
          <Field label="Email" placeholder="Email" value={contactEmail} onChange={setContactEmail} />
          <Field label="Mobile number" placeholder="Phone" value={contactPhone} onChange={setContactPhone} />
          <Field label="License / permit" placeholder="License number" value={licenseNumber} onChange={setLicenseNumber} />
          <Field label="Address" placeholder="City, State" value={address} onChange={setAddress} />
        </div>
        <div className="card-actions" style={{ marginTop: 16 }}>
          <Button onClick={handleSave} disabled={saving}>
            {saving ? "Saving..." : "Save changes"}
          </Button>
          <Button variant="ghost" onClick={logout}>
            Log out
          </Button>
        </div>
      </section>
    </>
  );
}
