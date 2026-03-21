import { useState } from 'react';

function ChangePasswordWindow({ user, onSave, onClose }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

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

    onSave(user.id, newPassword);
    onClose();
  };

  const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000
  };

  const modalStyle = {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '12px',
    width: '300px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '6px',
    fontSize: '14px',
    boxSizing: 'border-box'
  };

  const saveButtonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    marginBottom: '10px'
  };

  const cancelButtonStyle = {
    width: '100%',
    padding: '10px',
    backgroundColor: '#f5f5f5',
    color: '#333',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer'
  };

  return (
    <div style={modalOverlayStyle}>
      <div style={modalStyle}>
        
        <h2 style={{ marginBottom: '20px', fontSize: '24px' }}>Смена пароля</h2>
        <p style={{ marginBottom: '20px', color: '#666' }}>
          для {user?.login}
        </p>
        <div style={{marginBottom: '15px'}}>
          
          <input
            type="password"
            placeholder='Новый пароль'
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            style={inputStyle}
            
          />
        </div>

        <div style={{marginBottom: '20px'}}>
          
          <input
            type="password"
            placeholder="Подтведите пароль"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            style={inputStyle}
          />
        </div>

        <button onClick={handleSave} style={saveButtonStyle}>Сохранить</button>
        <button onClick={onClose} style={cancelButtonStyle}>Отмена</button>
      </div>
    </div>
  );
}

export default ChangePasswordWindow;