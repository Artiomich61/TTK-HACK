function UserTable({users, onEdit, onDelete, onChangePassword, onAssignRoles}) {
  return (
    <table>
      <thead>
        <tr>
          <th>Логин Пользователя</th>
          <th>ФИО Пользователя</th>
          <th>Роль</th>
          <th>Дата Регистрации</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        {users.map(user => (
          <tr key={user.id}>
            <td>{user.login}</td>
            <td>{user.fullName}</td>
            <td>{user.roles.join(', ')}</td>
            <td>{user.registeredAt}</td>
            <td>
              <button onClick={() => onEdit(user)}>Редактировать</button>
              <button onClick={() => onDelete(user.id)}>Удалить</button>
              <button onClick={() => onChangePassword(user)}>Сменить пароль</button>
              <button onClick={() => onAssignRoles(user)}>Назначить роли</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;