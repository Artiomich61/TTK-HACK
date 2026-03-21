import { useState } from 'react';
import { mockUsers } from '../mock/user';
import UserTable from './UserTable';
import ChangePasswordWindow from './ChangePasswordWindow';

function Admin() {
  const [users, setUsers] = useState(mockUsers);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEdit = (user) => {
    console.log('Редактировать', user);
  };

  const handleDelete = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    console.log('Удалить', userId);
  };

  const handleChangePassword = (user) => {  // ← латинская C
    setSelectedUser(user);
    setIsPasswordModalOpen(true);
    console.log('Сменить пароль', user);
  };

  const handleSavePassword = (userId, newPassword) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, password: newPassword }
        : user
    ));
    console.log('Пароль изменен для пользователя:', userId);
  };

  const handleAssignRoles = (user) => {
    console.log('Назначить роли', user);
  };

  return (
    <div>
      <h1>Управление Пользователем</h1>
      <UserTable
        users={users}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onChangePassword={handleChangePassword}  // ← исправлено
        onAssignRoles={handleAssignRoles}
      />

      {isPasswordModalOpen && (
        <ChangePasswordWindow
          user={selectedUser}
          onSave={handleSavePassword}
          onClose={() => setIsPasswordModalOpen(false)}
        />
      )}
    </div>
  );
}

export default Admin;