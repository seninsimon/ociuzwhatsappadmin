// components/Sidebar.jsx
export default function Sidebar({ users, selected, onSelect } : any) {
  return (
    <div className="w-1/3 border-r border-gray-200 bg-[#F9FAFB] p-4 space-y-4">
      <h2 className="font-semibold text-lg">Users</h2>

      {users.map((user : any) => (
        <div
          key={user.phone}
          onClick={() => onSelect(user)}
          className={`p-3 rounded-lg cursor-pointer border 
            ${selected?.phone === user.phone 
              ? "bg-gray-200" 
              : "hover:bg-gray-100"}`}
        >
          <p className="font-medium">{user.name || "Unknown"}</p>
          <p className="text-sm text-gray-500">{user.phone}</p>
        </div>
      ))}
    </div>
  );
}