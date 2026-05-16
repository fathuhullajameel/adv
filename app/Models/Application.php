<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;

class Application extends Model
{
    protected $fillable = [
        'clerk_user_id',
        'service_type',
        'status',
        'form_data',
        'moderator_remarks',
        'supervisor_remarks',
        'cost',
        'is_paid'
    ];

    protected $casts = [
        'form_data' => 'array',
        'is_paid' => 'boolean',
    ];

    public function attachments(): HasMany
    {
        return $this->hasMany(Attachment::class);
    }

    public function payment(): HasOne
    {
        return $this->hasOne(Payment::class);
    }
}
