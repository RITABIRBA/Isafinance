<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Transaction;
use App\Models\Debt;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        // 1. Calcul des statistiques financières
        $revenus = $user->transactions()->where('type', 'income')->sum('amount') ?? 0;
        $depenses = $user->transactions()->where('type', 'expense')->sum('amount') ?? 0;
        $totalDettes = $user->debts()->sum('amount') ?? 0;

        // 2. Logique de l'Analyse IA
        $tauxEndettement = $revenus > 0 ? round(($totalDettes / $revenus) * 100, 1) : ($totalDettes > 0 ? 100 : 0);
        
        $conseilIA = "Votre gestion est saine.";
        if ($tauxEndettement > 50) {
            $conseilIA = "Attention : Vos dettes dépassent 50% de vos revenus. Priorisez le remboursement !";
        }

        return Inertia::render('Dashboard', [
            'stats' => [
                'solde' => (float)($revenus - $depenses),
                'depenses' => (float)$depenses,
                'dettes' => (float)$totalDettes,
                'taux_endettement' => $tauxEndettement,
                'conseil_IA' => $conseilIA,
            ],
            'listeDettes' => $user->debts()->latest()->get() ?? [],
        ]);
    }
}