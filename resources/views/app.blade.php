<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <meta name="description" content="Gráfica Lifei — Impressão, design gráfico e branding em Maputo. Cartões de visita, banners, livros, t-shirts, stickers e muito mais.">
        <meta name="keywords" content="gráfica, impressão, design, branding, Maputo, banners, cartões de visita">
        <meta property="og:title" content="Gráfica Lifei — Impressão & Design">
        <meta property="og:description" content="Da ideia ao papel. Impressão profissional, design e branding.">
        <meta property="og:type" content="website">

        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Gráfica Lifei') }}</title>
        </x-inertia::head>
    </head>
    <body class="bg-paper font-sans text-ink antialiased">
        <x-inertia::app />
    </body>
</html>
