import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { apiFetch } from '../api'

const Filieres = () => {
    const navigate = useNavigate()
    const [filieres, setFilieres] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const loadFilieres = async () => {
            try {
                const filieresData = await apiFetch('/filieres/')
                setFilieres(filieresData)
            } catch {
                navigate('/login')
            } finally {
                setLoading(false)
            }
        }
        loadFilieres()
    }, [navigate])

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement des filières...</div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Filières</h1>
                        <p className="text-sm text-gray-500 mt-1">Liste des filières disponibles dans l'application.</p>
                    </div>
                    <Link to="/dashboard" className="inline-flex items-center rounded-3xl bg-indigo-600 px-5 py-3 text-white font-semibold hover:bg-indigo-500 transition">Retour au dashboard</Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">#</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Nom</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Description</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {filieres.length ? filieres.map((filiere) => (
                                <tr key={filiere.id}>
                                    <td className="px-6 py-4 text-sm text-gray-600">{filiere.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{filiere.nom}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{filiere.description || 'Pas de description'}</td>
                                </tr>
                            )) : (
                                <tr>
                                    <td className="px-6 py-4 text-sm text-gray-600" colSpan={3}>Aucune filière disponible.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Filieres
