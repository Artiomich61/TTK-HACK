import { useState } from 'react';
import { mockUsers } from '../mock/user';
import UserTable from './UserTable';




function admin(){
const [users, setUsers] = useState(mockUsers);

    const handleEdit = (user)  => {
        console.log('Редактировать', user)
    }
    const handleDelete = (user)  => {
        console.log('Удалить', user)
    }
    const handleСhangePassword = (user)  => {
        console.log('Сменить пароль', user)
    }
    const handleAssignRoles = (user)  => {
        console.log('Назначить роли', user)
    }
    return(
        <div>
            <h1>Управление Пользователем</h1>
            <UserTable
                users={users}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onChangePassword={handleСhangePassword}
                onAssignRoles={handleAssignRoles}
            />
        </div>
    );

}


export default admin;