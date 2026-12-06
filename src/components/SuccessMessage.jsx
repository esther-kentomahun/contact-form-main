function SuccessMessage() {
  return (
        <div
            role="status"
            aria-live="polite"
            className="fixed top-2 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-[#2A4244] text-white p-3 rounded-xl shadow-lg z-50">
            <div className="flex items-center gap-3 mb-3">
                <img
                    src="/images/icon-success-check.svg"
                    alt=""
                    className="w-5 h-5"
               />
                <h2 className="font-bold text-lg">Message Sent!</h2>
            </div>
            <p className="text-sm text-gray-200">Thanks for completing the form. We'll be in touch soon!</p>
        </div>
    );
}

export default SuccessMessage;