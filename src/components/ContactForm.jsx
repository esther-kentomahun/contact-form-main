import { useState } from "react";
import SuccessMessage from "./SuccessMessage";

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
  const [isSubmitted, setIsSubmitted] = useState(false);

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
      setIsSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        queryType: "",
        message: "",
        consent: false,
      });
      setErrors({});
    }
  };
  return (
    <section className="w-full max-w-xl bg-white rounded-2xl p-6 md:p-8">
      {isSubmitted && <SuccessMessage />}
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
              className={`w-full border rounded-lg p-2 outline-none focus:border-[#0C7D69] ${
                errors.firstName ? "border-[hsl(0,66%,54%)]" : "border-gray-400"
              }`}
            />
            {errors.firstName && (
              <p className="text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
                {errors.firstName}
              </p>
            )}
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
              className={`w-full border rounded-lg p-2 outline-none focus:border-[#0C7D69] ${
                errors.lastName ? "border-[hsl(0,66%,54%)]" : "border-gray-400"
              }`}
            />
            {errors.lastName && (
              <p className="text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
                {errors.lastName}
              </p>
            )}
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
            className={`w-full border rounded-lg p-2 outline-none focus:border-[#0C7D69] ${
              errors.email ? "border-[hsl(0,66%,54%)]" : "border-gray-400"
            }`}
          />
          {errors.email && (
            <p className="text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
              {errors.email}
            </p>
          )}
        </div>

        {/* Query Type */}
        <div>
          <p className="text-sm mb-2">Query Type *</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-3 border border-gray-400 rounded-lg p-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="queryType"
                value="general"
                checked={formData.queryType === "general"}
                onChange={handleChange}
                className="appearance-none w-5 h-5 shrink-0 rounded-full border border-gray-400 cursor-pointer checked:border-[#0C7D69] checked:bg-[url('/images/icon-radio-selected.svg')] checked:bg-[length:20px_20px] checked:bg-center checked:bg-no-repeat"
              />
              General Enquiry
            </label>

            <label className="flex items-center gap-3 border border-gray-400 rounded-lg p-2 cursor-pointer text-sm">
              <input
                type="radio"
                name="queryType"
                value="support"
                checked={formData.queryType === "support"}
                onChange={handleChange}
                className="appearance-none w-5 h-5 shrink-0 rounded-full border border-gray-400 cursor-pointer checked:border-[#0C7D69] checked:bg-[url('/images/icon-radio-selected.svg')] checked:bg-[length:20px_20px] checked:bg-center checked:bg-no-repeat"
              />
              Support Request
            </label>
          </div>
          {errors.queryType && (
            <p className="text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
              {errors.queryType}
            </p>
          )}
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
            className={`w-full border rounded-lg p-2 outline-none focus:border-[#0C7D69] resize-none ${
              errors.message ? "border-[hsl(0,66%,54%)]" : "border-gray-400"
            }`}>
          </textarea>
          {errors.message && (
            <p className="text-red-600 text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
              {errors.message}
            </p>
          )}
        </div>

        {/* Consent */}
        <div>
          <div className="flex items-center gap-2">
            <div className="relative w-4 h-4 shrink-0">
              <input
                type="checkbox"
                id="consent"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
                className="appearance-none w-4 h-4 rounded-sm border border-gray-400 cursor-pointer checked:border-[#0C7D69]"
              />
              {formData.consent && (
                <img
                  src="/images/icon-checkbox-check.svg"
                  alt=""
                  className="absolute inset-0 z-10 w-4 h-4 pointer-events-none"
                />
              )}
            </div>
            <label htmlFor="consent" className="text-sm">
              I consent to being contacted by the team. *
            </label>
          </div>
          {errors.consent && (
            <p className="text-sm mt-1" style={{color:"hsl(0,66%,54%)"}}>
              {errors.consent}
            </p>
          )}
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