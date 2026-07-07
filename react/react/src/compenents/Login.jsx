import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { apiFetch } from '../api'

const Login = () => {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        try {
            await apiFetch('/auth/login/', {
                method: 'POST',
                body: JSON.stringify({ username, password }),
            })
            navigate('/dashboard')
        } catch (err) {
            setError(err.detail || 'Impossible de se connecter. Vérifiez vos identifiants.')
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-gradient-to-br from-slate-100 to-indigo-50">
            <div className="bg-white text-gray-700 w-full max-w-md mx-4 p-8 rounded-3xl shadow-xl">
                <h2 className="text-3xl font-bold mb-4 text-gray-900 text-center">Connexion</h2>
                <p className="text-sm text-gray-500 mb-6 text-center">Connectez-vous avec votre compte Django.</p>
                {error && <div className="mb-4 rounded-2xl bg-red-100 text-red-700 px-4 py-3">{error}</div>}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-600">Nom d'utilisateur</label>
                        <input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-2 w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="text"
                            placeholder="Nom d'utilisateur"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-600">Mot de passe</label>
                        <input
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-2 w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="password"
                            placeholder="Mot de passe"
                            required
                        />
                    </div>
                    <div className="text-right">
                        <a href="#" className="text-sm text-indigo-600 hover:underline">Mot de passe oublié?</a>
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-full bg-indigo-600 py-3 text-white font-semibold hover:bg-indigo-500 transition"
                    >
                        Se connecter
                    </button>
                </form>
                <p className="text-center mt-6 text-sm text-gray-500">
                    Pas encore de compte? <Link to="/register" className="text-indigo-600 font-semibold hover:underline">S'inscrire</Link>
                </p>
            </div>
        </div>
    )
}

export default Login