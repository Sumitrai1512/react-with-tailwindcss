export default function InputForm() {
  return (
    <form className="flex flex-col gap-3 max-w-sm">
      <input type="text" placeholder="Name" className="p-2 border rounded focus:ring-2 focus:ring-blue-400" />
      <input type="email" placeholder="Email" className="p-2 border rounded focus:ring-2 focus:ring-blue-400" />
      <input type="password" placeholder="Password" className="p-2 border rounded focus:ring-2 focus:ring-blue-400" />
      <button className="px-3 py-2 rounded bg-green-500 text-white hover:bg-green-600">
        Submit
      </button>
    </form>
  );
}
