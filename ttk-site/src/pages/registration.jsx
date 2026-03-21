import "../App.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import openEye from "../assets/eye-close-up-svgrepo-com.svg"
import closeEye from "../assets/eye-password-hide-svgrepo-com.svg"

export default function Registration() {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [formData, setFormData] = useState({
        fullname: "",
        username: "",
        password: "",
        confirmPassword: ""
    })
    const navigate = useNavigate()

    const handleLogin = () => {
        navigate('/login')
    }

    const passwordsMatch = formData.password === formData.confirmPassword;

    return (
        <>
            <div className="bg-sky-200 h-screen w-screen flex items-center justify-center">
                <div className="bg-white p-10 rounded-lg shadow-lg">
                    <h1 className="text-2xl font-bold mb-4">Регистрация</h1>
                    <form>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="fullname">
                                ФИО (Только кириллицей)
                            </label>
                            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="fullname" type="text" placeholder="Полное имя" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                                Логин (только латиницей)
                            </label>
                            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Логин" />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                                Пароль (только латиницей, цифрами и символами)
                            </label>
                            <div className="flex justify-between items-center shadow appearance-none border rounded w-full py-2 px-3 gap-1.5" >
                                <input className="flex-auto appearance-none text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="password" type={showPassword ? "text" : "password"} placeholder="Пароль" onChange={(e) => setFormData({...formData, password: e.target.value})} />
                                <button className="flex-none border-l border-l-gray-500 pl-2" type="button" onClick={() => setShowPassword(!showPassword)}>
                                    <img src={showPassword ? closeEye : openEye} alt={showPassword ? "Скрыть пароль" : "Показать пароль"} className="w-5 h-5 cursor-pointer" />
                                </button>
                            </div>   
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
                                Повтор пароля
                            </label>
                            <div className="flex justify-between items-center shadow appearance-none border rounded w-full py-2 px-3 gap-1.5" >
                                <input className="flex-auto appearance-none text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="confirmPassword" type={showConfirmPassword ? "text" : "password"} placeholder="Повтор пароля" onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} />
                                <button className="flex-none border-l border-l-gray-500 pl-2" type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
                                    <img src={showConfirmPassword ? closeEye : openEye} alt={showConfirmPassword ? "Скрыть пароль" : "Показать пароль"} className="w-5 h-5 cursor-pointer" />
                                </button>
                            </div> 
                            {passwordsMatch ? null : <p className="text-red-500 text-xs italic mt-2">Пароли не совпадают</p>}  
                        </div>
                        <div className="flex items-center justify-between gap-4">
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200" type="button">
                                Зарегистрироваться
                            </button>
                            <button onClick={handleLogin} className="bg-gray-200 hover:bg-gray-300 text-black font-semibold py-2 px-4 rounded focus:outline-none focus:shadow-outline duration-200" type="button">
                                Войти в существующий аккаунт
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
