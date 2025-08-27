import { useState } from "react";

function BookList() {
  const books = [
    { id: 1, title: "Atomic Habits", author: "James Clear" },
    { id: 2, title: "Deep Work", author: "Cal Newport" },
    { id: 3, title: "The Pragmatic Programmer", author: "Andrew Hunt" },
  ];

  const [selectedBook, setSelectedBook] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedBook && formData.name && formData.email && formData.phone) {
      setSubmitted(true);
    } else {
      alert("Please fill in all fields and select a book.");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold mb-6">Admission Portal</h1>

      {/* Book Selection */}
      <h2 className="text-xl font-semibold mb-3">Step 1: Choose a Book</h2>
      <ul className="space-y-3 w-full max-w-md mb-6">
        {books.map((book) => (
          <li key={book.id}>
            <button
              type="button"
              onClick={() => setSelectedBook(book)}
              className={`w-full p-4 rounded-xl shadow text-left cursor-pointer transition
                hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-400
                ${
                  selectedBook?.id === book.id
                    ? "bg-blue-200 ring-1 ring-blue-400"
                    : ""
                }`}
            >
              <div className="font-semibold">{book.title}</div>
              <div className="text-sm text-gray-600">{book.author}</div>
            </button>
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-3">Step 2: Fill Your Details</h2>
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 bg-gray-50 p-6 rounded-2xl shadow"
      >
        <input
          type="text"
          name="name"
          placeholder="Enter your Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Enter your Email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-400"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Enter your Phone Number"
          value={formData.phone}
          onChange={handleChange}
          className="w-full p-3 border rounded-lg focus:ring focus:ring-blue-400"
        />
        <button
          type="submit"
          className="w-full p-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition"
        >
          Submit Admission
        </button>
      </form>
      {submitted && (
        <div className="mt-6 p-4 bg-green-100 rounded-lg shadow text-green-900 max-w-md w-full">
           Admission Submitted!
          <div>
            <strong>Name:</strong> {formData.name}
          </div>
          <div>
            <strong>Email:</strong> {formData.email}
          </div>
          <div>
            <strong>Phone:</strong> {formData.phone}
          </div>
          <div>
            <strong>Selected Book:</strong> {selectedBook?.title}
          </div>
        </div>
      )}
    </div>
  );
}

export default BookList;
