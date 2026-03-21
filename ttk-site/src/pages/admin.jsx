import { useState } from 'react';
import { mockUsers } from '../mock/user';
import UserTable from './UserTable';
import ChangePasswordWindow from './ChangePasswordWindow';
import EditUserWindow from './EditUserWindow';
import AssignRolesWindow from './AssignRolesWindow';

function Admin() {
  const [users, setUsers] = useState(mockUsers);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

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

  const [isAssignRolesOpen, setIsAssignRolesOpen] = useState(false);
  const [assigningUser, setAssigningUser] = useState(null);

  const handleAssignRoles = (user) => {
    setAssigningUser(user);
    setIsAssignRolesOpen(true);
  };

  const handleSaveRoles = (userId, roles) => {
    setUsers(users.map((user) =>
      user.id === userId ? { ...user, roles } : user
    ));
    setIsAssignRolesOpen(false);
    setAssigningUser(null);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsEditModalOpen(true);
  };

  const handleSaveUser = (userId, updatedData) => {
    setUsers(users.map((user) =>
      user.id === userId ? { ...user, ...updatedData } : user
    ));
    setIsEditModalOpen(false);
    setEditingUser(null);
  };

  return (
    <div className="bg-sky-200 min-h-screen p-6">
      <div className="mx-auto max-w-6xl bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-semibold text-gray-700 mb-6 border-b border-gray-200 pb-3">
          Управление пользователем
        </h1>
        <UserTable
          users={users}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onChangePassword={handleChangePassword}
          onAssignRoles={handleAssignRoles}
        />

        {isPasswordModalOpen && (
          <ChangePasswordWindow
            user={selectedUser}
            onSave={handleSavePassword}
            onClose={() => setIsPasswordModalOpen(false)}
          />
        )}

        {isEditModalOpen && (
          <EditUserWindow
            user={editingUser}
            onSave={handleSaveUser}
            onClose={() => setIsEditModalOpen(false)}
          />
        )}

        {isAssignRolesOpen && (
          <AssignRolesWindow
            user={assigningUser}
            onSave={handleSaveRoles}
            onClose={() => setIsAssignRolesOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default Admin;