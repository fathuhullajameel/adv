<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'application_id',
        'transaction_id',
        'amount',
        'status',
        'payment_method'
    ];

    public function application()
    {
        return $this->belongsTo(Application::class);
    }
}
