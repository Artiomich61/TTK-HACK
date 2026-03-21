import "../App.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"


export default function Login() {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const navigate = useNavigate()

    const handleSignUp = () => {
        navigate('/registration')
    }

    const openEye = "https://cdn-icons-png.flaticon.com/512/709/709612.png";
    const closeEye = "https://cdn-icons-png.flaticon.com/512/2767/2767146.png";

    const handleLogin = () => {
        if (!login.trim() || !password.trim()) {
            alert('Пожалуйста, введите логин и пароль')
            return
        }

        // Тут можно добавить реальную проверку (API, mock и т.п.)
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('userLogin', login.trim())
        navigate('/profile')
    }

    return (
        <>
            <div className="bg-sky-200 h-screen w-screen flex items-center justify-center">
                <div className="bg-white p-10 rounded-lg shadow-lg">
                    <h1 className="text-2xl font-bold mb-4">Авторизация</h1>
                    <form>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                Логин
                            </label>
                            <input
                                value={login}
                                onChange={(e) => setLogin(e.target.value)}
                                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="username"
                                type="text"
                                placeholder="Логин"
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                Пароль
                            </label>
                            <div className="flex justify-between items-center shadow appearance-none border rounded w-full py-2 px-3 gap-1.5" >
                                <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="flex-auto appearance-none text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Пароль"
                            />
                                <button className="flex-none border-l border-l-gray-500 pl-2" type="button" onClick={() => setShowPassword(!showPassword)}>
                                    <img src={showPassword ? closeEye : openEye} alt={showPassword ? "Скрыть пароль" : "Показать пароль"} className="w-5 h-5 cursor-pointer" />
                                </button>
                            </div>   
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <button onClick={handleLogin} className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200" type="button">
                                Войти
                            </button>
                            <button onClick={handleSignUp} className="bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200" type="button">
                                Зарегистрироваться
                            </button>
                        </div>
                    </form>
                    <a href="/password-change" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 mt-5">
                            Забыли пароль?
                    </a>
                </div>
            </div>
        </>
    )
}