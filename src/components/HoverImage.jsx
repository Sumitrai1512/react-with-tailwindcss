export default function HoverImage() {
  return (
    <div className="w-64">
      <img
        src="https://picsum.photos/300"
        alt="Example"
        className="rounded shadow-lg transform hover:scale-105 transition duration-300"
      />

    </div>
  );
}
