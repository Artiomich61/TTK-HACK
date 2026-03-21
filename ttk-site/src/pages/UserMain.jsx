import { useNavigate } from 'react-router-dom';

export default function UserMain() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userLogin');
    navigate('/login');
  };

  const login = localStorage.getItem('userLogin') || 'Пользователь';

  return (
    <div className="min-h-screen bg-sky-200 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold mb-4">Личный кабинет</h1>
        <p className="text-lg mb-6">Добро пожаловать, <strong>{login}</strong>!</p>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-3">Потоковое видео</h2>
          <video
            controls
            width="100%"
            className="rounded-lg border border-gray-300"
            poster="https://via.placeholder.com/640x360?text=Video+Stream"
          >
            <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
            Ваш браузер не поддерживает видео-плеер.
          </video>
        </section>

        <section className="mb-6">
          <h2 className="text-2xl font-semibold mb-3">Потоковое аудио</h2>
          <audio controls className="w-full">
            <source src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" type="audio/mpeg" />
            Ваш браузер не поддерживает аудио-плеер.
          </audio>
        </section>

        <div className="grid gap-4">
          <button
            type="button"
            onClick={() => navigate('/admin')}
            className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
          >
            Перейти в админку
          </button>
          <button
            type="button"
            onClick={() => navigate('/password-change')}
            className="bg-gray-500 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded"
          >
            Сменить пароль
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded"
          >
            Выйти
          </button>
        </div>
      </div>
    </div>
  );
}
