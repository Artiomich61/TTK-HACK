import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ChangePasswordWindow({ user, onSave, onClose }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();


  const handleSave = () => {
    if (newPassword !== confirmPassword) {
      alert('Пароли не совпадают');
      return;
    }

    const passwordRegex = /^[A-Za-z0-9!@#$%^&*]+$/;
    if (!passwordRegex.test(newPassword)) {
      alert('Пароль должен содержать только латинские буквы, цифры и символы');
      return;
    }

    //onSave(user.id, newPassword);
  };

  const openEye = "https://cdn-icons-png.flaticon.com/512/709/709612.png";
  const closeEye = "https://cdn-icons-png.flaticon.com/512/2767/2767146.png";

  return (
    <div className="fixed inset-0 bg-sky-200 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-10 rounded-lg shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-3 flex justify-beetween items-center">
        Смена пароля<span className="dark:text-rose-700 font-bold [text-shadow:0_0_4px_rgba(139,0,0,0.3)] ml-2">{user?.login}</span>
        </h1>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Новый пароль
          </label>
          <div className="flex justify-between items-center shadow appearance-none border rounded w-full py-2 px-3 gap-1.5">
            <input
              className="flex-auto appearance-none text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type={showNewPassword ? "text" : "password"}
              placeholder="Новый пароль"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button
              className="flex-none border-l border-l-gray-500 pl-2"
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
            >
              <img
                src={showNewPassword ? closeEye : openEye}
                alt={showNewPassword ? "Скрыть пароль" : "Показать пароль"}
                className="w-5 h-5 cursor-pointer"
              />
            </button>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-bold mb-2">
            Подтвердите пароль
          </label>
          <div className="flex justify-between items-center shadow appearance-none border rounded w-full py-2 px-3 gap-1.5">
            <input
              className="flex-auto appearance-none text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Подтвердите пароль"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              className="flex-none border-l border-l-gray-500 pl-2"
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <img
                src={showConfirmPassword ? closeEye : openEye}
                alt={showConfirmPassword ? "Скрыть пароль" : "Показать пароль"}
                className="w-5 h-5 cursor-pointer"
              />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handleSave}
            className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200 flex-1"
          >
            Сохранить
          </button>
          <button
            onClick={() => {
              if (onClose) {
                onClose();
              } else {
                navigate(-1);
              }
            }}
            className="bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200 flex-1"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChangePasswordWindow;

