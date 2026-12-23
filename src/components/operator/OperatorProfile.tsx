import { Badge, Button, Field } from "../shared";

export function OperatorProfile() {
  return (
    <>
      <div className="dash-welcome">
        <div>
          <span className="eyebrow">Company account</span>
          <h1>Operator profile</h1>
          <p>Manage company, permit and account information.</p>
        </div>
        <Badge tone="green">Verified</Badge>
      </div>
      <section className="panel form-card">
        <div className="form-grid two">
          <Field label="Owner name" placeholder="" value="Arun Mehta" />
          <Field label="Company name" placeholder="" value="BlueLine Express" />
          <Field label="Email" placeholder="" value="arun@blueline.in" />
          <Field label="Mobile number" placeholder="" value="+91 98450 11882" />
          <Field label="Business / permit details" placeholder="" value="KA-TRANS-2024-0188" />
        </div>
        <div className="card-actions">
          <Button>Save changes</Button>
          <Button variant="ghost">Log out</Button>
        </div>
      </section>
    </>
  );
}
