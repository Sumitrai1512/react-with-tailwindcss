export default function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className="bg-white shadow p-4 rounded">
          <h3 className="font-bold">Card {n}</h3>
          <p className="text-gray-600">Description for card {n}</p>
        </div>
      ))}
    </div>
  );
}
