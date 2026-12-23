import { Badge, Button, Field } from "../shared";

export function Profile() {
  return (
    <div className="page-shell narrow">
      <div className="content-head">
        <div>
          <span className="eyebrow">Account</span>
          <h1>My profile</h1>
          <p>Manage your contact details and account security.</p>
        </div>
        <Badge tone="green">Active account</Badge>
      </div>
      <div className="profile-grid">
        <aside className="profile-card">
          <div className="avatar-lg">MK</div>
          <h2>Maya Kapoor</h2>
          <p>Traveller since March 2024</p>
          <div>
            <b>14</b>
            <span>Trips booked</span>
          </div>
        </aside>
        <section className="form-card">
          <div className="section-heading">
            <h3>Personal information</h3>
            <Button variant="secondary">Edit profile</Button>
          </div>
          <div className="form-grid two">
            <Field label="Full name" placeholder="" value="Maya Kapoor" />
            <Field label="Email" placeholder="" value="maya@example.com" />
            <Field label="Mobile number" placeholder="" value="+91 98765 43210" />
          </div>
          <hr />
          <h3>Change password</h3>
          <div className="form-grid two">
            <Field label="Current password" placeholder="••••••••" type="password" />
            <Field label="New password" placeholder="Minimum 8 characters" type="password" />
          </div>
          <div className="card-actions">
            <Button>Save changes</Button>
            <Button variant="ghost">Log out</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
