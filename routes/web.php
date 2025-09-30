<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| We only need one route to serve the React SPA. React Router will handle
| navigation between pages (Home, About, Contact).
|
*/

Route::get('/{any}', function () {
    return view('welcome');
})->where('any', '.*');
