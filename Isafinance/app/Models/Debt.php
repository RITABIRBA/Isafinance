<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Debt extends Model
{
    
    protected $fillable = ['creditor_name', 'amount', 'type', 'user_id'];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}