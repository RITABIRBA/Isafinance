<?php

namespace App\Http\Controllers; // Vérifie bien que c'est exactement ce dossier

use Illuminate\Http\Request;
use App\Models\Transaction;
use App\Models\Debt;

class DashboardController extends Controller
{
    public function index()
    {
        // 1. Calcul des indicateurs clés (KPIs) [cite: 13, 15]
        $entrees = Transaction::where('type', 'entree')->sum('montant');
        $sorties = Transaction::where('type', 'sortie')->sum('montant');
        
        // Dettes non payées [cite: 15]
        $totalDettes = Debt::where('status', 'non_paye')->sum('montant');

        $soldeActuel = $entrees - $sorties;

        // 2. Innovation : Analyse intelligente (Exemple simple) [cite: 18, 19]
        $conseil = "Tout semble en ordre.";
        if ($totalDettes > $soldeActuel) {
            $conseil = "Attention : Vos dettes dépassent votre solde. Relancez vos clients en retard.";
        }

        return response()->json([
            'stats' => [
                'solde' => $soldeActuel,
                'entrees' => $entrees,
                'sorties' => $sorties,
                'dettes' => $totalDettes,
            ],
            'conseil_intelligent' => $conseil
        ]);
    }
}