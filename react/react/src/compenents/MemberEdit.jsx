import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { apiFetch } from '../api'

const MemberEdit = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [member, setMember] = useState(null)
  const [filieres, setFilieres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [formValues, setFormValues] = useState({
    prenom: '',
    nom: '',
    email: '',
    telephone: '',
    adresse: '',
    statut: 'Actif',
    filiere_id: '',
  })

  useEffect(() => {
    const loadMember = async () => {
      try {
        const [memberData, filieresData] = await Promise.all([
          apiFetch(`/members/${id}/`),
          apiFetch('/filieres/'),
        ])
        setMember(memberData)
        setFilieres(filieresData)
        setFormValues({
          prenom: memberData.prenom || '',
          nom: memberData.nom || '',
          email: memberData.email || '',
          telephone: memberData.telephone || '',
          adresse: memberData.adresse || '',
          statut: memberData.statut || 'Actif',
          filiere_id: memberData.filiere?.id || '',
        })
      } catch (err) {
        setError(err.detail || 'Impossible de charger le membre.')
      } finally {
        setLoading(false)
      }
    }
    loadMember()
  }, [id])

  const handleChange = (field, value) => {
    setFormValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!formValues.prenom.trim() || !formValues.nom.trim() || !formValues.email.trim()) {
      setError('Le prénom, le nom et l’email sont requis.')
      return
    }

    try {
      await apiFetch(`/members/${id}/`, {
        method: 'PUT',
        body: JSON.stringify({
          prenom: formValues.prenom,
          nom: formValues.nom,
          email: formValues.email,
          telephone: formValues.telephone,
          adresse: formValues.adresse,
          statut: formValues.statut,
          filiere_id: formValues.filiere_id || null,
        }),
      })
      navigate(`/members/${id}/detail`)
    } catch (err) {
      setError(err.detail || 'Impossible de mettre à jour le membre.')
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement des informations...</div>
      </div>
    )
  }

  if (error && !member) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white px-8 py-6 shadow-lg text-red-600">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Modifier le membre</h1>
            <p className="text-gray-500 mt-2">Mettez à jour les informations du membre et enregistrez les modifications.</p>
          </div>
          <Link to={`/members/${id}/detail`} className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 hover:bg-gray-50">Voir le membre</Link>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Prénom</label>
              <input value={formValues.prenom} onChange={(e) => handleChange('prenom', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="text-sm text-gray-500">Nom</label>
              <input value={formValues.nom} onChange={(e) => handleChange('nom', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Email</label>
              <input value={formValues.email} onChange={(e) => handleChange('email', e.target.value)} type="email" className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="text-sm text-gray-500">Téléphone</label>
              <input value={formValues.telephone} onChange={(e) => handleChange('telephone', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Adresse</label>
              <input value={formValues.adresse} onChange={(e) => handleChange('adresse', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="text-sm text-gray-500">Statut</label>
              <select value={formValues.statut} onChange={(e) => handleChange('statut', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="Actif">Actif</option>
                <option value="Inactif">Inactif</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-sm text-gray-500">Filière</label>
            <select value={formValues.filiere_id} onChange={(e) => handleChange('filiere_id', e.target.value)} className="w-full rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500">
              <option value="">Aucune</option>
              {filieres.map((filiere) => (
                <option key={filiere.id} value={filiere.id}>{filiere.nom}</option>
              ))}
            </select>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex flex-wrap gap-3 pt-2">
            <button type="submit" className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-500 transition">Enregistrer</button>
            <Link to={`/members/${id}/detail`} className="rounded-2xl border border-gray-200 bg-white px-5 py-3 text-gray-700 hover:bg-gray-50">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MemberEdit
