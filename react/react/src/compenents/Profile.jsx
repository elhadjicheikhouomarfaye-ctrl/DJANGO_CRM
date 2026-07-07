import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { apiFetch } from '../api'

const Profile = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [uploading, setUploading] = useState(false)

    useEffect(() => {
        let mounted = true
        const fetchProfile = async () => {
            try {
                setLoading(true)
                const currentUser = await apiFetch('/auth/me/')
                if (mounted) setUser(currentUser)
            } catch (err) {
                if (mounted) setError(err?.detail || 'Impossible de charger le profil.')
                navigate('/login')
            } finally {
                if (mounted) setLoading(false)
            }
        }
        fetchProfile()
        return () => { mounted = false }
    }, [navigate])

    const handleProfileImageChange = async (e) => {
        const file = e.target.files?.[0]
        if (!file) return
        const member = user?.member || user
        if (!member?.id) {
            setError('Membre introuvable.')
            return
        }
        setUploading(true)
        setError('')
        try {
            const fd = new FormData()
            fd.append('image_profile', file)
            await apiFetch(`/members/${member.id}/`, { method: 'PUT', body: fd })
            const refreshed = await apiFetch('/auth/me/')
            setUser(refreshed)
        } catch (err) {
            setError(err?.detail || 'Impossible de mettre à jour la photo.')
        } finally {
            setUploading(false)
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement du profil...</div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="rounded-3xl bg-white px-8 py-6 shadow-lg text-red-600">{error}</div>
            </div>
        )
    }

    const member = user?.member || user
    const profileUser = user
    const imageUrl = member?.image_profile?.url || 'https://via.placeholder.com/200?text=Avatar'

    return (
        <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto grid gap-6 lg:grid-cols-[280px_1fr]">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
                    <Link to="/dashboard" className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-500 mb-4">
                        ← Retour au dashboard
                    </Link>
                    <div className="text-center">
                        <img src={imageUrl} alt="Profil" className="mx-auto h-40 w-40 rounded-full object-cover border-4 border-indigo-100 shadow-sm" />
                        <h1 className="mt-5 text-2xl font-bold text-gray-900">{member?.prenom} {member?.nom}</h1>
                        <p className="mt-2 text-sm text-gray-500">{profileUser?.email}</p>
                        <div className="mt-3">
                            <label className="inline-flex items-center cursor-pointer text-indigo-600">
                                <input type="file" accept="image/*" onChange={handleProfileImageChange} className="hidden" />
                                <span className="underline">Changer la photo</span>
                            </label>
                            {uploading && <p className="text-sm text-gray-500 mt-2">Téléversement...</p>}
                        </div>
                    </div>
                    <div className="mt-8 space-y-4">
                        <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-sm text-gray-500">Téléphone</p>
                            <p className="mt-1 text-gray-800">{member?.telephone || 'Non renseigné'}</p>
                        </div>
                        <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-sm text-gray-500">Adresse</p>
                            <p className="mt-1 text-gray-800">{member?.adresse || 'Non renseignée'}</p>
                        </div>
                        <div className="rounded-3xl bg-slate-50 p-4">
                            <p className="text-sm text-gray-500">Filière</p>
                            <p className="mt-1 text-gray-800">{member?.filiere?.nom || 'Aucune'}</p>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
                    <h2 className="text-2xl font-bold text-gray-900">Informations du profil</h2>
                    <div className="mt-6 grid gap-4">
                        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                            <span className="text-sm text-gray-500">Nom complet</span>
                            <span className="text-gray-800">{member?.prenom} {member?.nom}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                            <span className="text-sm text-gray-500">Email</span>
                            <span className="text-gray-800">{profileUser?.email}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                            <span className="text-sm text-gray-500">Statut</span>
                            <span className="text-gray-800">{member?.statut || 'Actif'}</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                            <span className="text-sm text-gray-500">Date de naissance</span>
                            <span className="text-gray-800">{member?.date_naiss || 'Non renseignée'}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Profile
