import { useState } from "react";

const NewsletterSubscribe = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (!validateEmail(email)) {
      setStatus("error");
      return;
    }

    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-lg mx-auto shadow-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-2">Stay in the Loop</h2>
      <p className="text-sm text-gray-600 mb-4">
        Join thousands of remote job seekers who get hand-picked opportunities delivered straight to their inbox. No spam, ever.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="flex-1 px-4 py-2 text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>

      {status === "success" && (
        <p className="text-green-600 text-sm mt-3">🎉 You're all set! We'll keep you posted with the latest jobs.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm mt-3">Hmm, that doesn’t look like a valid email. Try again?</p>
      )}
    </div>
  );
};

export default NewsletterSubscribe;
