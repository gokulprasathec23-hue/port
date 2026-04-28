import { useState } from 'react';

function Contact() {

  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (
    <div className="container mt-5 pt-5">
      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit} className="mt-3">

        <input
          className="form-control mb-3"
          placeholder="Name"
          onChange={(e) => setForm({...form, name: e.target.value})}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e) => setForm({...form, email: e.target.value})}
        />

        <textarea
          className="form-control mb-3"
          placeholder="Message"
          onChange={(e) => setForm({...form, message: e.target.value})}
        />

        <button className="btn btn-primary">Send</button>

      </form>
    </div>
  );
}

export default Contact;