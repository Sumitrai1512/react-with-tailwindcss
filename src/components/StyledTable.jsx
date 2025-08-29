export default function StyledTable() {
  return (
    <table className="table-auto border-collapse border border-gray-400 w-full text-left">
      <thead className="bg-gray-200">
        <tr>
          <th className="border p-2">Name</th>
          <th className="border p-2">Age</th>
          <th className="border p-2">Role</th>
        </tr>
      </thead>
      <tbody>
        <tr className="hover:bg-gray-100">
          <td className="border p-2">Alice</td>
          <td className="border p-2">25</td>
          <td className="border p-2">Engineer</td>
        </tr>
        <tr className="hover:bg-gray-100 bg-gray-50">
          <td className="border p-2">Bob</td>
          <td className="border p-2">30</td>
          <td className="border p-2">Designer</td>
        </tr>
        <tr className="hover:bg-gray-100">
          <td className="border p-2">Charlie</td>
          <td className="border p-2">28</td>
          <td className="border p-2">Manager</td>
        </tr>
      </tbody>
    </table>
  );
}
