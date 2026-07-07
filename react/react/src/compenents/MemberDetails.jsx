import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../api'

const MemberDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadMember = async () => {
      try {
        const data = await apiFetch(`/members/${id}/`)
        setMember(data)
      } catch (err) {
        setError(err.detail || 'Impossible de charger le membre.')
      } finally {
        setLoading(false)
      }
    }
    loadMember()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement du membre...</div>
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

  if (!member) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Membre introuvable.</div>
      </div>
    )
  }

  const profileImage = member.image_profile?.url || 'https://via.placeholder.com/180?text=Profil'

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Détails du membre</h1>
            <p className="text-gray-500 mt-2">Visualisez les informations complètes et modifiez le profil si nécessaire.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/dashboard" className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Retour</Link>
            <Link to={`/members/${member.id}/edit`} className="rounded-2xl bg-indigo-600 px-4 py-3 text-sm text-white hover:bg-indigo-500">Modifier</Link>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200">
            <div className="text-center">
              <img src={profileImage} alt="Profil" className="mx-auto h-40 w-40 rounded-full object-cover border-4 border-indigo-100 shadow-sm" />
              <h2 className="mt-5 text-2xl font-bold text-gray-900">{member.prenom} {member.nom}</h2>
              <p className="text-sm text-gray-500">{member.email}</p>
            </div>
            <div className="mt-8 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-gray-500">Statut</p>
                <p className="mt-1 text-gray-800">{member.statut || 'Actif'}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-gray-500">Filière</p>
                <p className="mt-1 text-gray-800">{member.filiere?.nom || 'Aucune'}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-gray-500">Téléphone</p>
                <p className="mt-1 text-gray-800">{member.telephone || 'Non renseigné'}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm text-gray-500">Adresse</p>
                <p className="mt-1 text-gray-800">{member.adresse || 'Non renseignée'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900">Informations complémentaires</h2>
            <div className="mt-6 grid gap-4">
              <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                <span className="text-sm text-gray-500">ID</span>
                <span className="text-gray-800">{member.id}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                <span className="text-sm text-gray-500">Date de naissance</span>
                <span className="text-gray-800">{member.date_naiss || 'Non renseignée'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                <span className="text-sm text-gray-500">Créé le</span>
                <span className="text-gray-800">{member.created_at ? new Date(member.created_at).toLocaleDateString('fr-FR') : 'Inconnu'}</span>
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5">
                <span className="text-sm text-gray-500">Modifié le</span>
                <span className="text-gray-800">{member.updated_at ? new Date(member.updated_at).toLocaleDateString('fr-FR') : 'Inconnu'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MemberDetails
