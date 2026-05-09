<!DOCTYPE html>
<html>
<head>
    <title>Rapport IsaFinance</title>
    <style>
        body { font-family: sans-serif; }
        .header { text-align: center; border-bottom: 2px solid #4f46e5; padding: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Rapport de Trésorerie IsaFinance</h1>
        <p>Utilisateur : {{ $user }} | Date : {{ date('d/m/Y') }}</p>
    </div>
    <h2>Solde Actuel : {{ number_format($solde) }} FCFA</h2>
    <h3>Liste des dettes</h3>
    <table>
        <thead>
            <tr><th>Créancier</th><th>Montant</th></tr>
        </thead>
        <tbody>
            @foreach($dettes as $d)
            <tr><td>{{ $d->creditor_name }}</td><td>{{ number_format($d->amount) }} FCFA</td></tr>
            @endforeach
        </tbody>
    </table>
</body>
</html>