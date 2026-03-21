import { useState, useEffect } from 'react';

function EditUserWindow({ user, onSave, onClose }) {
  const [login, setLogin] = useState('');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    if (user) {
      setLogin(user.login || '');
      setFullName(user.fullName || '');
    }
  }, [user]);

  const handleSave = () => {
    if (!login.trim() || !fullName.trim()) {
      alert('Логин и ФИО обязательны');
      return;
    }

    const updatedData = {
      login: login.trim(),
      fullName: fullName.trim(),
    };

    onSave(user.id, updatedData);
  };

  return (
    <div className="fixed inset-0 bg-sky-200 bg-opacity-60 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Редактирование пользователя</h2>
        <div className="mb-3">
          <label className="block text-gray-700 text-sm font-semibold mb-1">Логин</label>
          <input
            type="text"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>
        <div className="mb-3">
          <label className="block text-gray-700 text-sm font-semibold mb-1">ФИО</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 rounded"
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

export default EditUserWindow;
