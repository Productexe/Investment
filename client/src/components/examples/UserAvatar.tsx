import { UserAvatar } from '../UserAvatar';

export default function UserAvatarExample() {
  const users = [
    {
      firstName: "John",
      lastName: "Doe",
      profilePicture: null,
    },
    {
      firstName: "Sarah",
      lastName: "Chen",
      profilePicture: null,
    },
    {
      firstName: "Michael",
      lastName: "Johnson",
      profilePicture: null,
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="space-y-2">
        <h3 className="font-medium">Small Avatars</h3>
        <div className="flex gap-2">
          {users.map((user, index) => (
            <UserAvatar key={index} user={user} size="sm" />
          ))}
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium">Medium Avatars</h3>
        <div className="flex gap-2">
          {users.map((user, index) => (
            <UserAvatar key={index} user={user} size="md" />
          ))}
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium">Large Avatars</h3>
        <div className="flex gap-2">
          {users.map((user, index) => (
            <UserAvatar key={index} user={user} size="lg" />
          ))}
        </div>
      </div>
    </div>
  );
}