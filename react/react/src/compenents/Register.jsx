import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { apiFetch } from '../api'

const Register = () => {
    const navigate = useNavigate()
    const [prenom, setPrenom] = useState('')
    const [nom, setNom] = useState('')
    const [email, setEmail] = useState('')
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [password2, setPassword2] = useState('')
    const [telephone, setTelephone] = useState('')
    const [adresse, setAdresse] = useState('')
    const [filiereId, setFiliereId] = useState('')
    const [filieres, setFilieres] = useState([])
    const [error, setError] = useState('')

    useEffect(() => {
        const loadFilieres = async () => {
            try {
                const filieresData = await apiFetch('/filieres/')
                setFilieres(Array.isArray(filieresData) ? filieresData : [])
            } catch (err) {
                console.error('Impossible de charger les filières :', err)
            }
        }
        loadFilieres()
    }, [])

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')

        if (password !== password2) {
            setError('Les mots de passe ne correspondent pas.')
            return
        }

        try {
            await apiFetch('/auth/register/', {
                method: 'POST',
                body: JSON.stringify({
                    username,
                    email,
                    password,
                    password2,
                    prenom,
                    nom,
                    telephone,
                    adresse,
                    filiere_id: filiereId || null,
                }),
            })
            navigate('/login')
        } catch (err) {
            if (typeof err === 'object' && err !== null) {
                if (err.detail) {
                    setError(err.detail)
                    return
                }
                const messages = Object.values(err)
                    .flat()
                    .join(' ') || 'Impossible de créer le compte. Vérifiez les champs.'
                setError(messages)
                return
            }
            setError('Impossible de créer le compte. Vérifiez les champs.')
        }
    }

    return (
        <div className="flex h-screen items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100">
            <div className="bg-white text-gray-700 w-full max-w-md mx-4 md:p-8 p-6 text-left text-sm rounded-3xl shadow-xl">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Créer un compte</h2>
                    <p className="text-gray-500 mt-2">Créez votre compte pour accéder au dashboard.</p>
                </div>

                {error && <div className="mb-4 rounded-2xl bg-red-100 text-red-700 px-4 py-3">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="prenom" className="text-gray-600 font-medium">Prénom</label>
                            <input
                                id="prenom"
                                value={prenom}
                                onChange={(e) => setPrenom(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="text"
                                placeholder="Prénom"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="nom" className="text-gray-600 font-medium">Nom</label>
                            <input
                                id="nom"
                                value={nom}
                                onChange={(e) => setNom(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="text"
                                placeholder="Nom"
                                required
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="email" className="text-gray-600 font-medium">Email</label>
                        <input
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="email"
                            placeholder="john@example.com"
                            required
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="telephone" className="text-gray-600 font-medium">Téléphone</label>
                            <input
                                id="telephone"
                                value={telephone}
                                onChange={(e) => setTelephone(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="tel"
                                placeholder="Téléphone"
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="adresse" className="text-gray-600 font-medium">Adresse</label>
                            <input
                                id="adresse"
                                value={adresse}
                                onChange={(e) => setAdresse(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="text"
                                placeholder="Adresse"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="filiere" className="text-gray-600 font-medium">Filière</label>
                        <select
                            id="filiere"
                            value={filiereId}
                            onChange={(e) => setFiliereId(e.target.value)}
                            className="mt-2 rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="">Sélectionner une filière</option>
                            {filieres.map((filiere) => (
                                <option key={filiere.id} value={filiere.id}>{filiere.nom}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label htmlFor="username" className="text-gray-600 font-medium">Nom d'utilisateur</label>
                        <input
                            id="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            type="text"
                            placeholder="Nom d'utilisateur"
                            required
                        />
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password" className="text-gray-600 font-medium">Mot de passe</label>
                            <input
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="password"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        <div className="flex flex-col gap-1">
                            <label htmlFor="password2" className="text-gray-600 font-medium">Confirmer le mot de passe</label>
                            <input
                                id="password2"
                                value={password2}
                                onChange={(e) => setPassword2(e.target.value)}
                                className="w-full rounded-full border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                type="password"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-full bg-indigo-600 py-3 text-white font-semibold hover:bg-indigo-500 transition"
                    >
                        S'inscrire
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Vous avez déjà un compte? <Link to="/login" className="text-indigo-600 font-semibold hover:underline">Se connecter</Link>
                </div>
            </div>
        </div>
    )
}

export default Register