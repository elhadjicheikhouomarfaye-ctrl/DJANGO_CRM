const Contacts = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl bg-white rounded-3xl p-8 shadow-xl border border-gray-200">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Contact</h1>
        <p className="text-gray-600 mb-8">Pour toute question ou support, contactez l'équipe administrative ou utilisez les informations ci-dessous.</p>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-gray-100 bg-indigo-50 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Support technique</h2>
            <p className="text-gray-600">Email: <a href="mailto:support@isep-dfe.local" className="text-indigo-600 hover:underline">support@isep-dfe.local</a></p>
            <p className="text-gray-600">Téléphone: <span className="font-medium">+33 1 23 45 67 89</span></p>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">Adresse</h2>
            <p className="text-gray-600">Institut Supérieur d'Études Professionnelles</p>
            <p className="text-gray-600">12 rue de l'Université</p>
            <p className="text-gray-600">75000 Paris, France</p>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Formulaire rapide</h2>
          <form className="grid gap-4 sm:grid-cols-2">
            <input className="rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="text" placeholder="Votre nom" />
            <input className="rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="email" placeholder="Votre email" />
            <input className="sm:col-span-2 rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" type="text" placeholder="Objet" />
            <textarea className="sm:col-span-2 rounded-2xl border border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500" rows="4" placeholder="Message" />
            <button className="sm:col-span-2 rounded-2xl bg-indigo-600 px-6 py-3 text-white font-semibold hover:bg-indigo-500 transition">Envoyer le message</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contacts