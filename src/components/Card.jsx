export default function Card() {
  return (
    <div className="bg-white shadow-md rounded p-4 w-64">
      <img
        src={User.avatar || "https://via.placeholder.com/150"}
        alt={User.name}
        className="rounded mb-2"
      />
      <h3 className="text-lg font-bold">Card Title</h3>
      <p className="text-gray-600">This is a description inside the card.</p>
      <button className="mt-2 px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600">
        Action
      </button>
    </div>
  );
}
