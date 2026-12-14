import React from "react";

export default function ContactFields() {
  return (
    <>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name">Name *</label>

          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-organization">Company (optional)</label>

          <input
            id="contact-organization"
            type="text"
            name="organization"
            placeholder="Company or association"
            autoComplete="organization"
          />
        </div>
      </div>

      {/* EMAIL */}

      <div className="form-field">
        <label htmlFor="contact-email">Email Address *</label>

        <input
          id="contact-email"
          type="email"
          name="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
        />
      </div>
    </>
  );
}
