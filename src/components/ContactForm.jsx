import { useState } from "react";
function ContactForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        queryType: "",
        message: "",
        consent: false,
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({...formData, [name]: type === "checkbox" ? checked : value,});
    };
    const validateForm = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) {
            newErrors.firstName = "This field is required";
        }
        if (!formData.lastName.trim()) {
            newErrors.lastName = "This field is required";
        }
        if (!formData.email.trim()) {
            newErrors.email = "This field is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email address";
        }
        if (!formData.queryType) {
            newErrors.queryType = "Please select a query type";
        }
        if (!formData.message.trim()) {
            newErrors.message = "This field is required";
        }
        if (!formData.consent) {
            newErrors.consent = "To submit this form, please consent to being contacted";
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            console.log("Form submitted successfully:", formData);
        }
    };
  return (
    <section className="w-full max-w-xl bg-white rounded-2xl p-6 md:p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">
        Contact Us
      </h1>

      <form className="space-y-5" onSubmit={handleSubmit}>

        {/* First Name and Last Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm mb-2">
              First Name *
            </label>
            <input
              value={formData.firstName}
              onChange={handleChange}
              type="text"
              id="firstName"
              name="firstName"
              className="w-full border border-gray-400 rounded-lg p-2 outline-none focus:border-green-700"
            />
          </div>

          <div>
            <label htmlFor="lastName" className="block text-sm mb-2">
              Last Name *
            </label>
            <input
              value={formData.lastName}
              onChange={handleChange}
              type="text"
              id="lastName"
              name="lastName"
              className="w-full border border-gray-400 rounded-lg p-2 outline-none focus:border-green-700"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm mb-2">
            Email Address *
          </label>
          <input
            value={formData.email}
            onChange={handleChange}
            type="email"
            id="email"
            name="email"
            className="w-full border border-gray-400 rounded-lg p-2 outline-none focus:border-green-700"
          />
        </div>

        {/* Query Type */}
        <div>
          <p className="text-sm mb-2">Query Type *</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-3 border border-gray-400 rounded-lg p-2 cursor-pointer text-sm">
              <input
                checked={formData.queryType === "general"}
                type="radio"
                name="queryType"
                value="general"
              />
              General Enquiry
            </label>

            <label className="flex items-center gap-3 border border-gray-400 rounded-lg p-2 cursor-pointer text-sm">
              <input
                checked={formData.queryType === "support"}
                type="radio"
                name="queryType"
                value="support"
              />
              Support Request
            </label>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm mb-2">
            Message *
          </label>
          <textarea
            value={formData.message}
            onChange={handleChange}
            id="message"
            name="message"
            rows="3"
            className="w-full border border-gray-400 rounded-lg p-2 outline-none focus:border-green-700 resize-none"
          ></textarea>
        </div>

        {/* Consent */}
        <div className="flex items-center gap-2">
          <input
            checked={formData.consent}
            onChange={handleChange}
            type="checkbox"
            id="consent"
            name="consent"
          />
          <label htmlFor="consent" className="text-sm">
            I consent to being contacted by the team. *
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#0C7D69] text-white font-semibold py-2 rounded-lg hover:bg[#064E42] transition"
        >
          Submit
        </button>

      </form>
    </section>
  );
}
export default ContactForm;