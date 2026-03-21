import { useState, useEffect } from 'react';

const AVAILABLE_ROLES = ['Администратор', 'Пользователь', 'Ведущий'];

function AssignRolesWindow({ user, onSave, onClose }) {
  const [selectedRoles, setSelectedRoles] = useState([]);

  useEffect(() => {
    if (user) {
      setSelectedRoles(user.roles || []);
    }
  }, [user]);

  const toggleRole = (role) => {
    setSelectedRoles((r) =>
      r.includes(role) ? r.filter((item) => item !== role) : [...r, role]
    );
  };

  const handleSave = () => {
    if (!user) return;
    onSave(user.id, selectedRoles);
  };

  return (
    <div className="fixed inset-0 bg-sky-200 bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Назначить роли для {user?.login}</h2>
        <div className="space-y-2 mb-4">
          {AVAILABLE_ROLES.map((role) => (
            <label key={role} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedRoles.includes(role)}
                onChange={() => toggleRole(role)}
                className="form-checkbox h-4 w-4 text-blue-600"
              />
              <span className="text-gray-700">{role}</span>
            </label>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-emerald-500 hover:bg-emerald-700 text-white font-semibold py-2 rounded"
          >
            Сохранить
          </button>
          <button
            onClick={onClose}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 rounded"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}

export default AssignRolesWindow;
