import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { apiFetch } from '../api'

const Upload = () => {
  const navigate = useNavigate()
  const [filieres, setFilieres] = useState([])
  const [titre, setTitre] = useState('')
  const [fichier, setFichier] = useState(null)
  const [filiereId, setFiliereId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const loadFilieres = async () => {
      try {
        const filieresData = await apiFetch('/filieres/')
        setFilieres(Array.isArray(filieresData) ? filieresData : [])
      } catch {
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }
    loadFilieres()
  }, [navigate])

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccess('')

    if (!titre.trim() || !fichier) {
      setError('Le titre et le fichier sont requis.')
      return
    }

    const formData = new FormData()
    formData.append('titre', titre)
    formData.append('fichier', fichier)
    if (filiereId) {
      formData.append('filiere_id', filiereId)
    }

    try {
      await apiFetch('/documents/', {
        method: 'POST',
        body: formData,
      })
      setSuccess('Document téléchargé avec succès.')
      setTitre('')
      setFichier(null)
      setFiliereId('')
      navigate('/dashboard')
    } catch (err) {
      setError(err.detail || 'Impossible de téléverser le document.')
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white px-8 py-6 shadow-lg">Chargement des filières...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-xl border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Téléverser un document</h1>
            <p className="text-sm text-gray-500 mt-1">Ajoutez un fichier et associez-le à une filière.</p>
          </div>
          <Link to="/dashboard" className="inline-flex items-center rounded-3xl bg-indigo-600 px-5 py-3 text-white font-semibold hover:bg-indigo-500 transition">Retour au dashboard</Link>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Titre</label>
            <input
              type="text"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Titre du document"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Fichier</label>
            <input
              type="file"
              accept="*/*"
              onChange={(e) => setFichier(e.target.files?.[0] || null)}
              className="mt-2 block w-full text-sm text-gray-600"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Filière (optionnel)</label>
            <select
              value={filiereId}
              onChange={(e) => setFiliereId(e.target.value)}
              className="mt-2 block w-full rounded-2xl border border-gray-200 px-4 py-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Aucune</option>
              {filieres.map((filiere) => (
                <option key={filiere.id} value={filiere.id}>{filiere.nom}</option>
              ))}
            </select>
            <p className="mt-2 text-sm text-gray-500">Si vous choisissez une filière, le document sera partagé automatiquement avec tous les membres de cette filière.</p>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-green-600">{success}</p>}

          <button
            type="submit"
            className="rounded-3xl bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-500 transition"
          >
            Téléverser
          </button>
        </form>
      </div>
    </div>
  )
}

export default Upload
