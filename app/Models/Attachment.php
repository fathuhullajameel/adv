<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attachment extends Model
{
    protected $fillable = [
        'application_id',
        'file_path',
        'file_name',
        'file_type'
    ];

    public function application()
    {
        return $this->belongsTo(Application::class);
    }
}
