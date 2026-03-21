function UserTable({users, onEdit, onDelete, onChangePassword, onAssignRoles}) {
  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold text-gray-700 mb-4">Список пользователей</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg overflow-hidden">
            <thead className="bg-blue-50">
              <tr className="text-left text-sm font-semibold text-gray-700">
                <th className="px-4 py-3">Логин пользователя</th>
                <th className="px-4 py-3">ФИО пользователя</th>
                <th className="px-4 py-3">Роль</th>
                <th className="px-4 py-3">Дата регистрации</th>
                <th className="px-4 py-3">Действия</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-sm text-gray-600">{user.login}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.fullName}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.roles.join(', ')}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{user.registeredAt}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => onEdit(user)} className="bg-blue-500 hover:bg-blue-700 text-white text-xs font-semibold py-1.5 px-2.5 rounded focus:outline-none focus:shadow-outline duration-200">
                        Редактировать
                      </button>
                      <button onClick={() => onDelete(user.id)} className="bg-red-500 hover:bg-red-700 text-white text-xs font-semibold py-1.5 px-2.5 rounded focus:outline-none focus:shadow-outline duration-200">
                        Удалить
                      </button>
                      <button onClick={() => onChangePassword(user)} className="bg-gray-200 hover:bg-gray-300 text-black text-xs font-semibold py-1.5 px-2.5 rounded focus:outline-none focus:shadow-outline duration-200">
                        Сменить пароль
                      </button>
                      <button onClick={() => onAssignRoles(user)} className="bg-emerald-500 hover:bg-emerald-700 text-white text-xs font-semibold py-1.5 px-2.5 rounded focus:outline-none focus:shadow-outline duration-200">
                        Назначить роли
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
  );
}

export default UserTable;