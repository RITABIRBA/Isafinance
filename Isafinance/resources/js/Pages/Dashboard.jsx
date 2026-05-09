import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, stats, listeDettes }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Tableau de bord</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12 bg-gray-50">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* CARTES DE STATISTIQUES SUPÉRIEURES */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-white">
                        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-green-500 text-indigo-900">
                            <p className="text-4xl font-black">{new Intl.NumberFormat('fr-FR').format(stats.solde)} FCFA</p>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-red-500 text-indigo-900">
                            <p className="text-4xl font-black">{new Intl.NumberFormat('fr-FR').format(stats.depenses)} FCFA</p>
                        </div>
                        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-orange-500 text-indigo-900">
                            <p className="text-4xl font-black">{new Intl.NumberFormat('fr-FR').format(stats.dettes)} FCFA</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* SECTION ANALYSE IA */}
                        <div className="bg-indigo-900 p-8 rounded-3xl text-white shadow-xl">
                            <h3 className="flex items-center text-xl font-bold mb-6">
                                <span className="mr-2">💡</span> Analyse de l'IA
                            </h3>
                            <p className="text-lg mb-8 leading-relaxed">{stats.conseil_IA}</p>
                            
                            <div className="bg-indigo-950 p-6 rounded-2xl">
                                <div className="flex justify-between text-sm mb-2">
                                    <span>Taux d'endettement actuel</span>
                                    <span className="font-bold">{stats.taux_endettement}%</span>
                                </div>
                                <div className="w-full bg-indigo-800 rounded-full h-4 overflow-hidden">
                                    <div 
                                        className="bg-orange-500 h-full transition-all duration-500" 
                                        style={{ width: `${Math.min(stats.taux_endettement, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>

                        {/* ACTIONS RAPIDES */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm flex flex-col justify-center space-y-4">
                            <p className="text-center text-gray-500 font-bold uppercase text-sm tracking-widest mb-4">Actions Rapides</p>
                            <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-lg hover:bg-indigo-700 transition">
                                + Ajouter une opération
                            </button>
                            <button className="w-full py-4 bg-orange-500 text-white font-bold rounded-2xl shadow-lg hover:bg-orange-600 transition">
                                + Enregistrer une dette
                            </button>
                        </div>
                    </div>

                    {/* DÉTAILS DES CRÉANCIERS */}
                    <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-gray-100">
                            <h3 className="font-bold text-indigo-900 uppercase text-sm tracking-widest">Détails des créanciers</h3>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-400 text-xs uppercase font-bold">
                                <tr>
                                    <th className="px-8 py-4">Nom</th>
                                    <th className="px-8 py-4 text-right">Montant</th>
                                    <th className="px-8 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {listeDettes.map((dette) => (
                                    <tr key={dette.id} className="hover:bg-gray-50 transition">
                                        <td className="px-8 py-5 font-semibold text-gray-700">{dette.creditor_name}</td>
                                        <td className="px-8 py-5 text-right font-bold text-indigo-900">{new Intl.NumberFormat('fr-FR').format(dette.amount)} FCFA</td>
                                        <td className="px-8 py-5 text-right">
                                            <button className="text-indigo-400 hover:text-indigo-600 font-bold">Détails</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}