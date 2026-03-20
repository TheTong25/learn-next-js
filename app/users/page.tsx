// app/users/page.tsx
import { getUsers } from '../../lib/db-queries';

export default async function UsersListPage() {
  const users = await getUsers();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">User Directory</h1>
      
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="space-y-4">
          {users.map((user) => (
            <li key={user._id?.toString()} className="p-4 border rounded shadow-sm">
              <p className="font-semibold">{user.name}</p>
              <p className="text-gray-600">{user.email}</p>
              <p className="text-xs text-gray-400">
                Joined: {user.createdAt.toLocaleDateString()}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}