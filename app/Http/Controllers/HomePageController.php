<?php

namespace App\Http\Controllers;

class HomePageController extends Controller
{
    public function __invoke(): \Illuminate\Contracts\View\Factory|\Illuminate\Contracts\View\View
    {
        return view('home');
    }
}
