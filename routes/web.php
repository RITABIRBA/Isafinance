<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController; 
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    // Route principale du Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    
    // Routes pour les transactions et dettes
    Route::post('/transactions', [DashboardController::class, 'store'])->name('transactions.store');
    Route::post('/debts', [DashboardController::class, 'storeDebt'])->name('debts.store');
    Route::delete('/debts/{id}', [DashboardController::class, 'destroyDebt'])->name('debts.destroy');

    // Route pour le PDF 
    Route::get('/dashboard/report/pdf', [DashboardController::class, 'exportPDF'])->name('report.pdf');
});

require __DIR__.'/auth.php';