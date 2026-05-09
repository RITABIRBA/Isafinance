import React from 'react';

// Composant pour les petites cartes de stats
const StatCard = ({ title, value, color, icon }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
            <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
                <p className="text-2xl font-bold mt-2 text-gray-900">{value.toLocaleString()} FCFA</p>
            </div>
            <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-xl`}>
                {icon}
            </div>
        </div>
    </div>
);

export default function Dashboard({ stats, conseil_intelligent }) {
    // Si vous n'avez pas encore les données du backend, utilisez ces valeurs par défaut :
    const data = stats || { solde: 0, entrees: 0, sorties: 0, dettes: 0 };
    const message = conseil_intelligent || "Analyse de vos flux financiers en cours...";

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Barre Latérale (Sidebar) */}
            <aside className="w-64 bg-slate-900 text-white hidden md:block">
                <div className="p-6">
                    <h2 className="text-xl font-bold tracking-tight text-indigo-400">ISA FINANCE</h2>
                </div>
                <nav className="mt-6">
                    <a href="#" className="block py-3 px-6 bg-indigo-600 text-white">Tableau de bord</a>
                    <a href="#" className="block py-3 px-6 text-gray-400 hover:bg-slate-800 transition">Transactions</a>
                    <a href="#" className="block py-3 px-6 text-gray-400 hover:bg-slate-800 transition">Dettes</a>
                    <a href="#" className="block py-3 px-6 text-gray-400 hover:bg-slate-800 transition">Rapports</a>
                </nav>
            </aside>

            {/* Contenu Principal */}
            <main className="flex-1 p-8">
                <header className="mb-8">
                    <h1 className="text-3xl font-extrabold text-gray-900">Vue d'ensemble</h1>
                    <p className="text-gray-500">Suivez la santé financière de votre entreprise en temps réel[cite: 4].</p>
                </header>

                {/* Section Innovation : Analyse Intelligente */}
                <div className="mb-8 p-5 bg-indigo-50 border-l-4 border-indigo-500 rounded-r-xl shadow-sm">
                    <div className="flex items-center">
                        <span className="text-2xl mr-3">💡</span>
                        <div>
                            <h4 className="font-bold text-indigo-900">Conseil Intelligent</h4>
                            <p className="text-indigo-700 text-sm">{message} [cite: 19]</p>
                        </div>
                    </div>
                </div>

                {/* Grille des indicateurs (KPIs) */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard 
                        title="Solde Disponible" 
                        value={data.solde} 
                        color="bg-blue-500 text-blue-600" 
                        icon="💰" 
                    />
                    <StatCard 
                        title="Entrées du mois" 
                        value={data.entrees} 
                        color="bg-green-500 text-green-600" 
                        icon="📈" 
                    />
                    <StatCard 
                        title="Dépenses du mois" 
                        value={data.sorties} 
                        color="bg-red-500 text-red-600" 
                        icon="📉" 
                    />
                    <StatCard 
                        title="Dettes totales" 
                        value={data.dettes} 
                        color="bg-orange-500 text-orange-600" 
                        icon="🔔" 
                    />
                </div>

                {/* Zone pour les graphiques ou dernières transactions */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Dernières Opérations</h3>
                    <div className="text-center py-10 text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                        La liste des transactions s'affichera ici.
                    </div>
                </div>
            </main>
        </div>
    );
}