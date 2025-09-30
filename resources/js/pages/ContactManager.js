import React, { useEffect, useState } from "react";
import "../../sass/pages/ContactManager.scss";

export default function ContactManager() {
  const [contacts, setContacts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editedData, setEditedData] = useState({});
  const [loading, setLoading] = useState(false);

  // Fetch contacts from API
  const fetchContacts = async () => {
    const res = await fetch("/api/contacts");
    const data = await res.json();
    setContacts(data);
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Handle inline editing
  const handleChange = (e, id) => {
    setEditedData({
      ...editedData,
      [id]: { ...editedData[id], [e.target.name]: e.target.value }
    });
  };

  // Start editing a contact
  const handleEdit = (contact) => {
    setEditingId(contact.id);
    setEditedData({
      ...editedData,
      [contact.id]: {
        name: contact.name,
        email: contact.email,
        message: contact.message
      }
    });
  };

  // Save edited contact
  const handleSave = async (id) => {
    setLoading(true);
    const res = await fetch(`/api/contacts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editedData[id])
    });
    if (res.ok) {
      setEditingId(null);
      fetchContacts();
    }
    setLoading(false);
  };

  // Delete contact
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    await fetch(`/api/contacts/${id}`, { method: "DELETE" });
    fetchContacts();
  };

  return (
    <div className="contact-manager-page">
      <h1>Manage Contacts</h1>

      <table className="contacts-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Message</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id}>
              <td>
                {editingId === contact.id ? (
                  <input
                    type="text"
                    name="name"
                    value={editedData[contact.id]?.name || ""}
                    onChange={(e) => handleChange(e, contact.id)}
                  />
                ) : (
                  contact.name
                )}
              </td>
              <td>
                {editingId === contact.id ? (
                  <input
                    type="email"
                    name="email"
                    value={editedData[contact.id]?.email || ""}
                    onChange={(e) => handleChange(e, contact.id)}
                  />
                ) : (
                  contact.email
                )}
              </td>
              <td>
                {editingId === contact.id ? (
                  <textarea
                    name="message"
                    value={editedData[contact.id]?.message || ""}
                    onChange={(e) => handleChange(e, contact.id)}
                  />
                ) : (
                  contact.message
                )}
              </td>
              <td>
                {editingId === contact.id ? (
                  <>
                    <button onClick={() => handleSave(contact.id)} disabled={loading}>
                      {loading ? "Saving..." : "Save"}
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="cancel-btn"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEdit(contact)}>Edit</button>
                    <button onClick={() => handleDelete(contact.id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
