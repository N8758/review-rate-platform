import { useState } from "react";
import "./AddCompanyModal.css";

function AddCompanyModal({ addCompany }) {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    foundedOn: "",
    logo: "",
    logoFile: null,
    description: "",
  });

  const handleChange = (e) => {
    if (e.target.type === "file") {
      setFormData({ ...formData, logoFile: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return alert("Please enter company name");
    if (!formData.address.trim()) {
  return alert("Please enter address");
}

const addressRegex =
/^[A-Za-z0-9\s,./-]+$/;

if (!addressRegex.test(formData.address)) {
  return alert("Invalid address");
}

const words = formData.address.trim().split(/\s+/);

if (words.length < 5) {
  return alert(
    "Enter complete address"
  );
}

const hasNumber = /\d/.test(formData.address);

if (!hasNumber) {
  return alert(
    "Address must contain Office/Building number: For example: Office No 201, MG Road, Pune Maharashtra 411005"
  );
}
    if (!formData.foundedOn) return alert("Please select founded date");
    if (!formData.logo && !formData.logoFile)
      return alert("Please add logo URL or upload logo");

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    addCompany(data);
    setShowModal(false);
  };

  return (
    <>
      <button className="add-company-btn" onClick={() => setShowModal(true)}>
        + Add Company
      </button>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="company-modal" onClick={(e) => e.stopPropagation()}>

            {/* Purple blob — top left, matches Figma */}
            <div className="modal-blob" />

            {/* Close ✕ */}
            <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>

            <h2 className="modal-title">Add Company</h2>

            <form className="company-form" onSubmit={handleSubmit}>

              {/* Company Name */}
              <label className="modal-label">Company name</label>
              <input
                className="modal-input"
                name="name"
                placeholder="Enter..."
                value={formData.name}
                onChange={handleChange}
              />

              {/* Location */}
              <label className="modal-label">Location</label>
              <div className="input-icon-wrap">
                <input
                  className="modal-input has-icon"
                  name="address"
                  placeholder="Select Location"
                  value={formData.address}
                  onChange={handleChange}
                />
                {/* Pin icon — right side */}
                <svg className="input-icon" viewBox="0 0 24 24" fill="#9ca3af" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>

              {/* Founded On */}
              <label className="modal-label">Founded on</label>
              <div className="input-icon-wrap">
                <input
                  className="modal-input has-icon"
                  type="date"
                  name="foundedOn"
                  value={formData.foundedOn}
                  onChange={handleChange}
                />
                {/* Calendar icon — right side */}
                <svg className="input-icon" viewBox="0 0 24 24" fill="#9ca3af" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 4h-1V2h-2v2H8V2H6v2H5C3.9 4 3 4.9 3 6v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z"/>
                </svg>
              </div>

              {/* Logo URL */}
              <label className="modal-label">Logo URL</label>
              <input
                className="modal-input"
                name="logo"
                placeholder="Enter logo URL..."
                value={formData.logo}
                onChange={handleChange}
              />

              {/* Logo File Upload */}
              <label className="modal-label">Or Upload Logo</label>
              <input
                className="modal-input file-input"
                type="file"
                name="logoFile"
                onChange={handleChange}
              />

              {/* Description */}
              <label className="modal-label">Description</label>
              <textarea
                className="modal-textarea"
                name="description"
                placeholder="Description"
                value={formData.description}
                maxLength="300"
                onChange={handleChange}
              />
              <p className="char-count">{formData.description.length}/300</p>

              {/* Save button */}
              <button className="modal-save-btn" type="submit">Save</button>

            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default AddCompanyModal;