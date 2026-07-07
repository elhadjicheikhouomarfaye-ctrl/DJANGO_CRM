import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { apiFetch } from '../api'
import Logo from './Logo'

const Dashboard = () => {
    const navigate = useNavigate()
    const [isSidebarOpen, setIsSidebarOpen] = useState(true)
    const [loading, setLoading] = useState(true)
    const [user, setUser] = useState(null)
    const [members, setMembers] = useState([])
    const [documents, setDocuments] = useState([])
    const [filieres, setFilieres] = useState([])
    const [selectedView, setSelectedView] = useState('dashboard')
    const [showAddForm, setShowAddForm] = useState(false)
    const [newMember, setNewMember] = useState({
        username: '',
        password: '',
        password2: '',
        prenom: '',
        nom: '',
        email: '',
        telephone: '',
        adresse: '',
        filiere_id: '',
        statut: 'Actif',
        image_profile: null,
    })
    const fallbackFilieres = [
        { id: 'DFE', nom: 'DFE' },
        { id: 'DBE', nom: 'DBE' },
    ]
    const [error, setError] = useState('')

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const currentUser = await apiFetch('/auth/me/')
                setUser(currentUser)

                if (currentUser.is_staff || currentUser.user?.is_staff) {
                    const [membersData, filieresData, documentsData] = await Promise.all([
                        apiFetch('/members/'),
                        apiFetch('/filieres/'),
                        apiFetch('/documents/'),
                    ])
                    setMembers(Array.isArray(membersData) ? membersData : [])
                    setFilieres(Array.isArray(filieresData) ? filieresData : [])
                    setDocuments(Array.isArray(documentsData) ? documentsData : [])
                } else {
                    const sharedDocs = await apiFetch('/documents/shared/')
                    setDocuments(Array.isArray(sharedDocs) ? sharedDocs : [])
                }
            } catch {
                navigate('/login')
            } finally {
                setLoading(false)
            }
        }
        loadDashboard()
    }, [navigate])

    const handleLogout = async () => {
        try {
            await apiFetch('/auth/logout/', { method: 'POST' })
        } catch (err) {
            console.error(err)
        }
        navigate('/login')
    }

    const handleToggleAddForm = () => {
        setShowAddForm((current) => !current)
        setError('')
    }

    const handleChangeNewMember = (field, value) => {
        setNewMember((prev) => ({ ...prev, [field]: value }))
    }

    const resolveFiliereId = (value) => {
        if (!value) return null
        if (typeof value === 'number') return value
        if (/^[0-9]+$/.test(value)) return Number(value)
        return value
    }

    const handleSubmitMember = async (event) => {
        event.preventDefault()
        setError('')

        if (!newMember.prenom.trim() || !newMember.nom.trim() || !newMember.email.trim()) {
            setError('Le prénom, le nom et l’email sont requis.')
            return
        }

        if (newMember.username || newMember.password || newMember.password2) {
            if (!newMember.username.trim() || !newMember.password.trim() || !newMember.password2.trim()) {
                setError('Pour créer un compte utilisateur, renseignez le nom d’utilisateur et le mot de passe.')
                return
            }
            if (newMember.password !== newMember.password2) {
                setError('Les mots de passe ne correspondent pas.')
                return
            }
        }

        try {
            const filiereId = resolveFiliereId(newMember.filiere_id)
            let body
            let options

            if (newMember.image_profile) {
                body = new FormData()
                body.append('username', newMember.username)
                body.append('password', newMember.password)
                body.append('password2', newMember.password2)
                body.append('prenom', newMember.prenom)
                body.append('nom', newMember.nom)
                body.append('email', newMember.email)
                body.append('telephone', newMember.telephone)
                body.append('adresse', newMember.adresse)
                body.append('statut', newMember.statut)
                if (filiereId !== null) {
                    body.append('filiere_id', filiereId)
                }
                body.append('image_profile', newMember.image_profile)
                options = { method: 'POST', body }
            } else {
                options = {
                    method: 'POST',
                    body: JSON.stringify({
                        username: newMember.username,
                        password: newMember.password,
                        password2: newMember.password2,
                        prenom: newMember.prenom,
                        nom: newMember.nom,
                        email: newMember.email,
                        telephone: newMember.telephone,
                        adresse: newMember.adresse,
                        statut: newMember.statut,
                        filiere_id: filiereId,
                    }),
                }
            }

            const created = await apiFetch('/members/', options)
            setMembers([created, ...members])
            setNewMember({
                username: '',
                password: '',
                password2: '',
                prenom: '',
                nom: '',
                email: '',
                telephone: '',
                adresse: '',
                filiere_id: '',
                statut: 'Actif',
                image_profile: null,
            })
            setShowAddForm(false)
        } catch (err) {
            setError(err.detail || JSON.stringify(err) || 'Impossible d’ajouter le membre.')
        }
    }

    const handleDeleteMember = async (id) => {
        try {
            await apiFetch(`/members/${id}/`, { method: 'DELETE' })
            setMembers((prev) => prev.filter((member) => member.id !== id))
        } catch (err) {
            console.error(err)
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement du dashboard...</div>
            </div>
        )
    }

    const isAdmin = user?.is_staff
    const currentMember = user?.member || user
    const fullName = currentMember ? `${currentMember.prenom || ''} ${currentMember.nom || ''}`.trim() : ''
    const displayName = fullName || user?.username || user?.email || 'Utilisateur'

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-slate-100 via-white to-indigo-100">
            <aside className={`${isSidebarOpen ? 'w-72' : 'w-24'} bg-white/90 backdrop-blur-xl border-r border-gray-200 shadow-xl transition-all duration-300 flex flex-col`}>
                <div className="flex items-center justify-between p-5 border-b border-gray-200">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-white p-1 shadow-lg border border-gray-200 flex items-center justify-center overflow-hidden">
                            <Logo className="w-full h-full object-contain" />
                        </div>
                        {isSidebarOpen && (
                            <div>
                                <h1 className="text-gray-800 font-bold text-lg">ISEP_DFE</h1>
                                <p className="text-xs text-gray-500">{isAdmin ? 'Admin Dashboard' : 'Espace utilisateur'}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-500 hover:text-indigo-600 transition">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                        </svg>
                    </button>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {[
                        { label: 'Accueil', view: 'home' },
                        { label: 'Dashboard', view: 'dashboard' },
                        { label: 'Contact', view: 'contact' },
                    ].map((item) => (
                        <button
                            key={item.view}
                            onClick={() => setSelectedView(item.view)}
                            className={`w-full text-left flex items-center gap-4 px-4 py-3 rounded-2xl transition ${selectedView === item.view ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'}`}
                        >
                            <span className="font-medium">{isSidebarOpen ? item.label : item.label.charAt(0)}</span>
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="bg-indigo-50 rounded-2xl p-3 flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center">
                            <span className="text-white font-semibold">{fullName.charAt(0) || 'U'}</span>
                        </div>
                        {isSidebarOpen && (
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{fullName || 'Utilisateur'}</p>
                                <p className="text-xs text-gray-500">{isAdmin ? 'Administrateur' : 'Membre'}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={handleLogout} className="mt-4 w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-3 rounded-2xl transition shadow-lg">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
                        </svg>
                        {isSidebarOpen && 'Déconnexion'}
                    </button>
                </div>
            </aside>

            <main className="flex-1 p-6 overflow-y-auto">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-4xl font-bold text-gray-800">{isAdmin ? 'Tableau de bord administrateur' : 'Tableau de bord utilisateur'}</h1>
                        <p className="text-gray-500 mt-2">Bienvenue, {fullName || 'votre espace'}. Gérez vos membres, vos documents et votre profil.</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <Link to="/" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Accueil</Link>
                        <Link to="/contacts" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Contact</Link>
                        <Link to="/profile" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Profil</Link>
                        <Link to="/filieres" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Filières</Link>
                        <Link to="/upload" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Upload</Link>
                    </div>
                </div>

                {isAdmin ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                                <p className="text-sm text-gray-500">Membres</p>
                                <p className="mt-4 text-3xl font-bold text-gray-800">{members.length}</p>
                            </div>
                            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                                <p className="text-sm text-gray-500">Filières</p>
                                <p className="mt-4 text-3xl font-bold text-gray-800">{filieres.length}</p>
                            </div>
                            <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                                <p className="text-sm text-gray-500">Documents partagés</p>
                                <p className="mt-4 text-3xl font-bold text-gray-800">{documents.length}</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 border-b border-gray-100">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800">Liste des membres</h2>
                                    <p className="text-sm text-gray-500 mt-1">Gérez les comptes, modifiez, supprimez ou consultez les détails.</p>
                                </div>
                                <button onClick={handleToggleAddForm} className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-2xl shadow-lg transition">{showAddForm ? 'Fermer' : 'Ajouter un membre'}</button>
                            </div>

                            {showAddForm && (
                                <div className="p-6 border-b border-gray-100 bg-slate-50">
                                    <form onSubmit={handleSubmitMember} className="grid gap-4 md:grid-cols-3 items-end">
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Nom d'utilisateur</label>
                                            <input value={newMember.username} onChange={(e) => handleChangeNewMember('username', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Nom d'utilisateur" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Mot de passe</label>
                                            <input value={newMember.password} onChange={(e) => handleChangeNewMember('password', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="password" placeholder="Mot de passe" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Confirmer le mot de passe</label>
                                            <input value={newMember.password2} onChange={(e) => handleChangeNewMember('password2', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="password" placeholder="Confirmer le mot de passe" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Prénom</label>
                                            <input value={newMember.prenom} onChange={(e) => handleChangeNewMember('prenom', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Prénom" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Nom</label>
                                            <input value={newMember.nom} onChange={(e) => handleChangeNewMember('nom', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Nom" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Email</label>
                                            <input value={newMember.email} onChange={(e) => handleChangeNewMember('email', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="email" placeholder="Email" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Téléphone</label>
                                            <input value={newMember.telephone} onChange={(e) => handleChangeNewMember('telephone', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Téléphone" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Adresse</label>
                                            <input value={newMember.adresse} onChange={(e) => handleChangeNewMember('adresse', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" placeholder="Adresse" />
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Filière</label>
                                            <select value={newMember.filiere_id || ''} onChange={(e) => handleChangeNewMember('filiere_id', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                                                <option value="">Aucune</option>
                                                {(filieres.length ? filieres : fallbackFilieres).map((filiere, index) => (
                                                    <option key={filiere.id ?? `fallback-${index}`} value={filiere.id || filiere.nom}>{filiere.nom}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm text-gray-600 mb-2">Photo de profil</label>
                                            <input type="file" accept="image/*" onChange={(e) => handleChangeNewMember('image_profile', e.target.files?.[0] || null)} className="w-full rounded-2xl border border-gray-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                                        </div>
                                        <div className="md:col-span-3 flex flex-wrap gap-3 mt-2">
                                            <button type="submit" className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-2xl shadow-lg transition">Ajouter</button>
                                            <button type="button" onClick={handleToggleAddForm} className="bg-white border border-gray-200 text-gray-700 px-5 py-3 rounded-2xl shadow-sm hover:bg-gray-50 transition">Annuler</button>
                                        </div>
                                        {error && <p className="md:col-span-3 text-sm text-red-600">{error}</p>}
                                    </form>
                                </div>
                            )}

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[720px]">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">ID</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Nom</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Email</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Statut</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Filière</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {members.length === 0 ? (
                                            <tr>
                                                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                                                    Aucun membre disponible. Ajoutez un membre ou rechargez la page.
                                                </td>
                                            </tr>
                                        ) : (
                                            members.map((member) => (
                                                <tr key={member.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4 text-gray-600">{member.id}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-semibold">{member.prenom?.charAt(0) || member.nom?.charAt(0) || '?'}</div>
                                                            <div>
                                                                <p className="font-semibold text-gray-800">{member.prenom} {member.nom}</p>
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-500">{member.email}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${member.statut === 'Actif' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>{member.statut || 'Actif'}</span>
                                                    </td>
                                                    <td className="px-6 py-4 text-gray-600">{member.filiere?.nom || '—'}</td>
                                                    <td className="px-6 py-4">
                                                        <div className="flex items-center gap-2">
                                                            <Link to={`/members/${member.id}/detail`} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-700 hover:bg-green-100">Détails</Link>
                                                            <Link to={`/members/${member.id}/edit`} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100">Modifier</Link>
                                                            <button onClick={() => { if (window.confirm('Confirmer la suppression de ce membre ?')) handleDeleteMember(member.id) }} className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-red-50 text-red-700 hover:bg-red-100">Supprimer</button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="bg-white rounded-3xl p-6 shadow-xl mt-8 border border-gray-100">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800">Documents partagés</h2>
                                    <p className="text-sm text-gray-500 mt-1">Documents enregistrés par filière ou partagés manuellement.</p>
                                </div>
                                <Link to="/upload" className="inline-flex items-center rounded-3xl bg-emerald-600 px-5 py-3 text-white font-semibold hover:bg-emerald-500 transition">Téléverser un document</Link>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[640px]">
                                    <thead className="bg-slate-50">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Titre</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Filière</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Date</th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">Télécharger</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {documents.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-10 text-center text-gray-500">Aucun document disponible.</td>
                                            </tr>
                                        ) : (
                                            documents.map((doc) => (
                                                <tr key={doc.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                                                    <td className="px-6 py-4 text-gray-800">{doc.titre}</td>
                                                    <td className="px-6 py-4 text-gray-600">{doc.filiere?.nom || 'Tous'}</td>
                                                    <td className="px-6 py-4 text-gray-600">{new Date(doc.uploaded_at).toLocaleDateString('fr-FR')}</td>
                                                    <td className="px-6 py-4">
                                                        {doc.fichier ? (
                                                            <a href={doc.fichier} target="_blank" rel="noreferrer" className="text-indigo-600 hover:text-indigo-800">Télécharger</a>
                                                        ) : '—'}
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="grid grid-cols-1 gap-6">
                        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Profil</h2>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <p className="text-sm text-gray-500">Nom</p>
                                    <p className="text-lg font-semibold text-gray-800">{currentMember.prenom} {currentMember.nom}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <p className="text-lg font-semibold text-gray-800">{user.email}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Téléphone</p>
                                    <p className="text-lg font-semibold text-gray-800">{currentMember.telephone || 'Non renseigné'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Filière</p>
                                    <p className="text-lg font-semibold text-gray-800">{currentMember.filiere?.nom || 'Aucune'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-100">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Documents partagés</h2>
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[640px]">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Titre</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Filière</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Date</th>
                                            <th className="text-left py-4 px-6 text-gray-500 font-semibold">Télécharger</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {documents.map((doc) => (
                                            <tr key={doc.id} className="border-t border-gray-100 hover:bg-gray-50 transition">
                                                <td className="px-6 py-4 text-gray-800">{doc.titre}</td>
                                                <td className="px-6 py-4 text-gray-600">{doc.filiere?.nom || 'Tous'}</td>
                                                <td className="px-6 py-4 text-gray-600">{new Date(doc.uploaded_at).toLocaleDateString('fr-FR')}</td>
                                                <td className="px-6 py-4">
                                                    {doc.fichier ? (
                                                        <a href={doc.fichier} target="_blank" rel="noreferrer" className="text-indigo-600 hover:text-indigo-800">Télécharger</a>
                                                    ) : '—'}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default Dashboard