<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('schedule_closures', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('tenant_id');
            $table->unsignedBigInteger('schedule_id');
            // Zero represents the entire departure; positive values are unit slots.
            $table->unsignedInteger('unit_no')->default(0);
            $table->date('start_date');
            $table->date('end_date')->nullable();
            $table->boolean('repeats_weekly')->default(false);
            $table->timestamps();
            $table->index(['tenant_id', 'schedule_id', 'start_date'], 'schedule_closure_lookup');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('schedule_closures');
    }
};
