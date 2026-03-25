
import { useNavigate } from "react-router-dom";

const UserTable = ({ users }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-auto">

      <table className="w-full min-w-[600px] border-collapse">

        <thead>
          <tr className="bg-gray-200 text-center text-sm md:text-base">
            <th className="p-2 md:p-3 text-black">Name</th>
            <th className="p-2 md:p-3  text-black">Email</th>
            <th className="p-2 md:p-3  text-black">Phone</th>
            <th className="p-2 md:p-3  text-black">Company</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              onClick={() => navigate(`/user/${user.id}`)}
              className="hover:bg-gray-100 cursor-pointer border-b text-xs md:text-sm"
            >
              <td className="p-2 md:p-3 break-words  text-black">{user.name}</td>
              <td className="p-2 md:p-3 break-words  text-black">{user.email}</td>
              <td className="p-2 md:p-3 break-words  text-black">{user.phone}</td>
              <td className="p-2 md:p-3 break-words  text-black">
                {user.company.name}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
};

export default UserTable;