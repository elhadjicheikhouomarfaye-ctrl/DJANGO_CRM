import React from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const Home = () => {
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
        <main className="min-h-screen bg-slate-50 text-slate-900">
            <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
                <div className="container mx-auto flex items-center justify-between px-6 md:px-16 lg:px-24 py-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-3xl bg-indigo-700 p-3 shadow-lg border border-indigo-600 flex items-center justify-center text-white">
                            <Logo className="w-full h-full object-contain" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-slate-900">ISEP DFE</h1>
                            <p className="text-sm text-slate-500">Plateforme de gestion pédagogique</p>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700">
                        <a href="#home" className="hover:text-indigo-700 transition">Accueil</a>
                        <a href="#features" className="hover:text-indigo-700 transition">Fonctionnalités</a>
                        <a href="#about" className="hover:text-indigo-700 transition">À propos</a>
                        <a href="#contact" className="hover:text-indigo-700 transition">Contact</a>
                    </div>

                    <div className="hidden md:flex items-center gap-3">
                        <Link to="/login" className="rounded-full border border-indigo-600 px-5 py-2.5 text-indigo-700 hover:bg-indigo-50 transition">Connexion</Link>
                        <Link to="/register" className="rounded-full bg-indigo-700 px-5 py-2.5 text-white shadow-lg hover:bg-indigo-600 transition">Inscription</Link>
                    </div>

                    <button className="md:hidden text-slate-700" onClick={() => setMenuOpen(true)}>
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>

                {menuOpen && (
                    <div className="md:hidden bg-white border-t border-slate-200 px-6 py-6">
                        <div className="flex flex-col gap-4 text-slate-700 text-base">
                            <a href="#home" onClick={() => setMenuOpen(false)} className="hover:text-indigo-700 transition">Accueil</a>
                            <a href="#features" onClick={() => setMenuOpen(false)} className="hover:text-indigo-700 transition">Fonctionnalités</a>
                            <a href="#about" onClick={() => setMenuOpen(false)} className="hover:text-indigo-700 transition">À propos</a>
                            <a href="#contact" onClick={() => setMenuOpen(false)} className="hover:text-indigo-700 transition">Contact</a>
                            <Link to="/login" className="rounded-full border border-indigo-600 px-5 py-3 text-center text-indigo-700 hover:bg-indigo-50 transition">Connexion</Link>
                            <Link to="/register" className="rounded-full bg-indigo-700 px-5 py-3 text-center text-white hover:bg-indigo-600 transition">Inscription</Link>
                        </div>
                    </div>
                )}
            </nav>

            <section id="home" className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.16),_transparent_25%)]">
                <div className="container mx-auto px-6 md:px-16 lg:px-24 py-24">
                    <div className="grid gap-12 lg:grid-cols-2 items-center">
                        <div className="space-y-8">
                            <span className="inline-flex rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">ISEP DFE | Gestion académique</span>
                            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-950 leading-tight">Une plateforme professionnelle pour les écoles et les filières ISEP.</h1>
                            <p className="text-lg leading-8 text-slate-600 max-w-2xl">Pilotez la gestion des étudiants, des membres et des documents avec une interface sécurisée, claire et conçue pour un établissement d’enseignement supérieur.</p>
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                <Link to="/login" className="inline-flex items-center justify-center rounded-full bg-indigo-700 px-8 py-3 text-base font-semibold text-white shadow-lg hover:bg-indigo-600 transition">Accéder au tableau</Link>
                                <Link to="/register" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-8 py-3 text-base font-semibold text-slate-700 hover:bg-slate-100 transition">Demander un compte</Link>
                            </div>
                        </div>

                        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 shadow-2xl">
                            <div className="grid gap-6">
                                <div className="rounded-3xl border border-indigo-100 bg-indigo-50 p-6">
                                    <p className="text-sm uppercase tracking-[0.24em] font-semibold text-indigo-700">Performance</p>
                                    <p className="mt-3 text-3xl font-semibold text-slate-950">Gestion centralisée</p>
                                    <p className="mt-4 text-slate-600">Des outils centralisés pour piloter les données pédagogiques et administratives.</p>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                                        <p className="text-sm text-slate-500">Membres</p>
                                        <p className="mt-3 text-2xl font-semibold text-slate-900">120+</p>
                                    </div>
                                    <div className="rounded-3xl bg-white p-5 shadow-sm border border-slate-200">
                                        <p className="text-sm text-slate-500">Documents</p>
                                        <p className="mt-3 text-2xl font-semibold text-slate-900">450+</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="features" className="bg-white py-24">
                <div className="container mx-auto px-6 md:px-16 lg:px-24">
                    <div className="text-center max-w-3xl mx-auto mb-14">
                        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-indigo-600">Fonctionnalités clés</p>
                        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-slate-950">Des outils adaptés à l’organisation d’une école.</h2>
                    </div>
                    <div className="grid gap-6 xl:grid-cols-3">
                        {[
                            {
                                title: 'Gestion des filières',
                                description: 'Structurez les parcours, affectez les documents et suivez les spécialités en un seul endroit.',
                            },
                            {
                                title: 'Contrôle des membres',
                                description: 'Ajoutez, modifiez et suivez facilement les étudiants, professeurs et personnels.',
                            },
                            {
                                title: 'Partage sécurisé',
                                description: 'Partagez des documents selon la filière ou les droits des utilisateurs.',
                            },
                        ].map((feature) => (
                            <div key={feature.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm hover:shadow-lg transition">
                                <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                                <p className="mt-4 text-slate-600 leading-7">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section id="about" className="py-24">
                <div className="container mx-auto px-6 md:px-16 lg:px-24">
                    <div className="grid gap-10 lg:grid-cols-2 items-center">
                        <div className="space-y-6">
                            <p className="inline-flex items-center rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">Conçu pour ISEP</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-950">Améliorez le pilotage pédagogique de votre établissement.</h2>
                            <p className="text-slate-600 leading-8">ISEP DFE aide les équipes à centraliser les données des élèves, gérer les filières et conserver les documents administratifs en toute sécurité.</p>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3 text-slate-600">
                                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-700 text-white">✓</span>
                                    Suivi clair des filières et des membres.
                                </li>
                                <li className="flex items-start gap-3 text-slate-600">
                                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-700 text-white">✓</span>
                                    Interface responsive et professionnelle.
                                </li>
                                <li className="flex items-start gap-3 text-slate-600">
                                    <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-700 text-white">✓</span>
                                    Accès sécurisé pour les administrateurs et les étudiants.
                                </li>
                            </ul>
                        </div>
                        <div className="rounded-[2rem] border border-slate-200 bg-slate-950/5 p-10 shadow-2xl">
                            <div className="space-y-6">
                                <div className="rounded-3xl bg-white p-6 shadow-sm">
                                    <p className="text-sm text-slate-500">Éducation</p>
                                    <p className="mt-3 text-2xl font-semibold text-slate-950">Optimisation des processus</p>
                                </div>
                                <div className="rounded-3xl bg-white p-6 shadow-sm">
                                    <p className="text-sm text-slate-500">Accompagnement</p>
                                    <p className="mt-3 text-2xl font-semibold text-slate-950">Support opérationnel dédié</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" className="bg-indigo-700 py-24 text-white">
                <div className="container mx-auto px-6 md:px-16 lg:px-24">
                    <div className="grid gap-10 lg:grid-cols-2 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold">Prêt à digitaliser la gestion ISEP ?</h2>
                            <p className="mt-4 text-slate-200 leading-8">Accédez à votre espace et commencez à gérer vos membres, vos filières et vos documents avec efficacité.</p>
                        </div>
                        <div className="rounded-3xl bg-white/10 p-10 border border-white/10 shadow-2xl">
                            <p className="text-sm uppercase tracking-[0.28em] text-indigo-200">Contact rapide</p>
                            <p className="mt-4 text-lg font-semibold text-white">support@isep-dfe.local</p>
                            <p className="mt-2 text-slate-200">+221 77 123 4567</p>
                            <Link to="/login" className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-slate-950 font-semibold hover:bg-slate-100 transition">Accéder au dashboard</Link>
                        </div>
                    </div>
                </div>
            </section>

            <footer className="bg-slate-950 text-slate-400 py-8 text-center text-sm">
                <p>© 2026 ISEP DFE. Tous droits réservés.</p>
            </footer>
        </main>
    );
};

export default Home;
