[index.html](https://github.com/user-attachments/files/26093519/index.html)
<!DOCTYPE html>
<html lang="es" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NutriAI - Análisis Inteligente de Biomarcadores</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    colors: {
                        primary: '#10b981',
                        secondary: '#0ea5e9',
                        accent: '#8b5cf6',
                        dark: '#0f172a',
                    },
                    animation: {
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    },
                    keyframes: {
                        float: {
                            '0%, 100%': { transform: 'translateY(0)' },
                            '50%': { transform: 'translateY(-20px)' },
                        }
                    }
                }
            }
        }
    </script>
    <style>
        .gradient-text {
            background: linear-gradient(135deg, #10b981 0%, #0ea5e9 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .glass-effect {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .blob {
            position: absolute;
            filter: blur(40px);
            opacity: 0.4;
            animation: move 20s infinite alternate;
        }
        @keyframes move {
            from { transform: translate(0, 0) scale(1); }
            to { transform: translate(20px, -20px) scale(1.1); }
        }
        .test-option:hover {
            transform: translateX(10px);
            border-color: #10b981;
        }
        .upload-zone {
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(14, 165, 233, 0.1) 100%);
            border: 2px dashed rgba(16, 185, 129, 0.3);
        }
        .upload-zone:hover {
            border-color: #10b981;
            background: linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(14, 165, 233, 0.2) 100%);
        }
    </style>
</head>
<body class="bg-dark text-white overflow-x-hidden">

    <!-- Navigation -->
    <nav class="fixed w-full z-50 glass-effect border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                <div class="flex items-center space-x-2">
                    <div class="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center">
                        <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <span class="text-2xl font-bold gradient-text">NutriAI</span>
                </div>
                <div class="hidden md:flex space-x-8">
                    <a href="#como-funciona" class="hover:text-primary transition-colors">Cómo funciona</a>
                    <a href="#test" class="hover:text-primary transition-colors">Test inicial</a>
                    <a href="#planes" class="hover:text-primary transition-colors">Planes</a>
                    <a href="#seguridad" class="hover:text-primary transition-colors">Seguridad</a>
                </div>
                <button onclick="scrollToSection('test')" class="bg-gradient-to-r from-primary to-secondary px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-105">
                    Comenzar Test
                </button>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <!-- Background Blobs -->
        <div class="blob bg-primary w-96 h-96 rounded-full top-0 left-0 -translate-x-1/2 -translate-y-1/2"></div>
        <div class="blob bg-secondary w-96 h-96 rounded-full bottom-0 right-0 translate-x-1/2 translate-y-1/2"></div>
        <div class="blob bg-accent w-64 h-64 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="space-y-8 animate-fade-in">
                    <div class="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 border border-white/20">
                        <span class="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                        <span class="text-sm font-medium">Powered by IA + Expertos Nutricionistas</span>
                    </div>
                    <h1 class="text-5xl md:text-7xl font-bold leading-tight">
                        Descubre qué necesita tu cuerpo con <span class="gradient-text">precisión molecular</span>
                    </h1>
                    <p class="text-xl text-gray-400 max-w-lg">
                        Sube tu analítica y recibe un informe detallado con recomendaciones personalizadas basadas en nuestra base de datos validada por expertos.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button onclick="scrollToSection('test')" class="bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-primary/50 transition-all transform hover:scale-105 flex items-center justify-center space-x-2">
                            <span>Hacer Test Inicial</span>
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
                            </svg>
                        </button>
                        <button onclick="scrollToSection('como-funciona')" class="px-8 py-4 rounded-full font-bold text-lg border border-white/20 hover:bg-white/10 transition-all flex items-center justify-center space-x-2">
                            <span>Ver demo</span>
                        </button>
                    </div>
                    <div class="flex items-center space-x-4 text-sm text-gray-400">
                        <div class="flex -space-x-2">
                            <img src="https://i.pravatar.cc/100?img=1" class="w-8 h-8 rounded-full border-2 border-dark" alt="User">
                            <img src="https://i.pravatar.cc/100?img=2" class="w-8 h-8 rounded-full border-2 border-dark" alt="User">
                            <img src="https://i.pravatar.cc/100?img=3" class="w-8 h-8 rounded-full border-2 border-dark" alt="User">
                        </div>
                        <span>+10,000 usuarios confían en NutriAI</span>
                    </div>
                </div>
                
                <!-- Interactive Preview Card -->
                <div class="relative animate-float">
                    <div class="glass-effect rounded-3xl p-6 border border-white/20 shadow-2xl">
                        <div class="flex justify-between items-center mb-6">
                            <div class="flex space-x-2">
                                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div class="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <span class="text-xs text-gray-400">Informe Generado por IA</span>
                        </div>
                        
                        <div class="space-y-4">
                            <div class="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                                <div class="flex items-center space-x-3">
                                    <div class="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                                        <span class="text-red-400 font-bold">B12</span>
                                    </div>
                                    <div>
                                        <p class="font-semibold">Vitamina B12</p>
                                        <p class="text-xs text-gray-400">Deficiencia moderada</p>
                                    </div>
                                </div>
                                <span class="text-red-400 font-bold">↓ 145 pg/mL</span>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                                <div class="flex items-center space-x-3">
                                    <div class="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                                        <span class="text-yellow-400 font-bold">D</span>
                                    </div>
                                    <div>
                                        <p class="font-semibold">Vitamina D</p>
                                        <p class="text-xs text-gray-400">Nivel subóptimo</p>
                                    </div>
                                </div>
                                <span class="text-yellow-400 font-bold">↔ 28 ng/mL</span>
                            </div>

                            <div class="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                                <div class="flex items-center space-x-3">
                                    <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <span class="text-green-400 font-bold">Fe</span>
                                    </div>
                                    <div>
                                        <p class="font-semibold">Hierro</p>
                                        <p class="text-xs text-gray-400">Nivel óptimo</p>
                                    </div>
                                </div>
                                <span class="text-green-400 font-bold">✓ 85 μg/dL</span>
                            </div>

                            <div class="mt-6 p-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-xl border border-primary/30">
                                <p class="text-sm font-semibold text-primary mb-2">Recomendación IA:</p>
                                <p class="text-sm text-gray-300">Suplementación con metilcobalamina 1000mcg diarios durante 3 meses. Incluir alimentos fortificados.</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Floating Elements -->
                    <div class="absolute -top-6 -right-6 glass-effect p-4 rounded-2xl border border-white/20 animate-pulse-slow">
                        <div class="flex items-center space-x-2">
                            <div class="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                                <svg class="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                </svg>
                            </div>
                            <span class="text-sm font-semibold">98% Precisión</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Stats Section -->
    <section class="py-20 border-y border-white/10 bg-white/5">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div class="space-y-2">
                    <p class="text-4xl font-bold gradient-text">50+</p>
                    <p class="text-gray-400">Biomarcadores analizados</p>
                </div>
                <div class="space-y-2">
                    <p class="text-4xl font-bold gradient-text">15k+</p>
                    <p class="text-gray-400">Informes generados</p>
                </div>
                <div class="space-y-2">
                    <p class="text-4xl font-bold gradient-text">200+</p>
                    <p class="text-gray-400">Estudios científicos</p>
                </div>
                <div class="space-y-2">
                    <p class="text-4xl font-bold gradient-text">24h</p>
                    <p class="text-gray-400">Tiempo de respuesta</p>
                </div>
            </div>
        </div>
    </section>

    <!-- How it Works -->
    <section id="como-funciona" class="py-32 relative">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-20">
                <h2 class="text-4xl md:text-5xl font-bold mb-6">Cómo funciona <span class="gradient-text">NutriAI</span></h2>
                <p class="text-xl text-gray-400 max-w-2xl mx-auto">Tres simples pasos para obtener tu informe nutricional completo</p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Step 1 -->
                <div class="glass-effect rounded-3xl p-8 border border-white/10 hover:border-primary/50 transition-all group">
                    <div class="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <span class="text-3xl font-bold">1</span>
                    </div>
                    <h3 class="text-2xl font-bold mb-4">Sube tu analítica</h3>
                    <p class="text-gray-400 mb-6">Arrastra y suelta tu informe de sangre en PDF. Soportamos todos los formatos estándar de laboratorios.</p>
                    <div class="upload-zone rounded-xl p-6 text-center">
                        <svg class="w-12 h-12 mx-auto mb-2 text-primary/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
                        </svg>
                        <p class="text-sm text-gray-400">PDF, JPG, PNG hasta 10MB</p>
                    </div>
                </div>

                <!-- Step 2 -->
                <div class="glass-effect rounded-3xl p-8 border border-white/10 hover:border-secondary/50 transition-all group">
                    <div class="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <span class="text-3xl font-bold">2</span>
                    </div>
                    <h3 class="text-2xl font-bold mb-4">IA + Expertos</h3>
                    <p class="text-gray-400 mb-6">Nuestro algoritmo analiza tus biomarcadores y lo contrasta con nuestra base de datos validada por nutricionistas.</p>
                    <div class="flex items-center space-x-2 mb-4">
                        <div class="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                            <div class="h-full bg-gradient-to-r from-primary to-secondary w-3/4 rounded-full animate-pulse"></div>
                        </div>
                        <span class="text-sm text-primary">Analizando...</span>
                    </div>
                    <div class="flex space-x-2">
                        <span class="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs">Machine Learning</span>
                        <span class="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs">Validación humana</span>
                    </div>
                </div>

                <!-- Step 3 -->
                <div class="glass-effect rounded-3xl p-8 border border-white/10 hover:border-accent/50 transition-all group">
                    <div class="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <span class="text-3xl font-bold">3</span>
                    </div>
                    <h3 class="text-2xl font-bold mb-4">Recibe tu informe</h3>
                    <p class="text-gray-400 mb-6">Obtén un PDF detallado con deficiencias detectadas, recomendaciones personalizadas y plan de acción.</p>
                    <div class="bg-white/5 rounded-xl p-4 border border-white/10">
                        <div class="flex items-center justify-between mb-2">
                            <span class="text-sm font-semibold">Informe_Nutricional.pdf</span>
                            <span class="text-xs text-primary">Descargado</span>
                        </div>
                        <div class="w-full bg-white/10 h-1 rounded-full">
                            <div class="bg-primary h-1 rounded-full w-full"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Interactive Test Section -->
    <section id="test" class="py-32 bg-gradient-to-b from-dark to-gray-900 relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
        
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-12">
                <h2 class="text-4xl md:text-5xl font-bold mb-6">Test Inicial de <span class="gradient-text">Screening</span></h2>
                <p class="text-xl text-gray-400">Responde 5 preguntas rápidas para identificar posibles biomarcadores alterados antes de subir tu analítica.</p>
            </div>

            <div class="glass-effect rounded-3xl p-8 md:p-12 border border-white/20 shadow-2xl" id="test-container">
                <!-- Progress -->
                <div class="mb-8">
                    <div class="flex justify-between text-sm text-gray-400 mb-2">
                        <span>Pregunta <span id="current-question">1</span> de 5</span>
                        <span id="progress-percent">20%</span>
                    </div>
                    <div class="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                        <div id="progress-bar" class="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500" style="width: 20%"></div>
                    </div>
                </div>

                <!-- Question Container -->
                <div id="question-container" class="min-h-[300px]">
                    <!-- Questions will be injected here by JS -->
                </div>

                <!-- Results Container (Hidden initially) -->
                <div id="results-container" class="hidden text-center">
                    <div class="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
                        <svg class="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                    </div>
                    <h3 class="text-3xl font-bold mb-4">¡Análisis completado!</h3>
                    <p class="text-gray-400 mb-8 text-lg">Basado en tus respuestas, estos son los biomarcadores que podrían necesitar atención:</p>
                    
                    <div id="biomarkers-result" class="grid md:grid-cols-3 gap-4 mb-8">
                        <!-- Results injected here -->
                    </div>

                    <div class="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl p-6 border border-primary/30 mb-8">
                        <p class="text-lg font-semibold text-primary mb-2">Recomendación:</p>
                        <p class="text-gray-300">Te sugerimos el <span class="font-bold text-white">Plan Avanzado</span> para un análisis completo de estos marcadores.</p>
                    </div>

                    <button onclick="resetTest()" class="text-gray-400 hover:text-white underline mr-4">Repetir test</button>
                    <button onclick="scrollToSection('planes')" class="bg-gradient-to-r from-primary to-secondary px-8 py-3 rounded-full font-bold hover:shadow-lg hover:shadow-primary/50 transition-all">
                        Ver planes disponibles
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Pricing Plans -->
    <section id="planes" class="py-32">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="text-center mb-20">
                <h2 class="text-4xl md:text-5xl font-bold mb-6">Elige tu <span class="gradient-text">plan</span></h2>
                <p class="text-xl text-gray-400">Desde análisis básicos hasta monitoreo continuo con nutricionistas</p>
            </div>

            <div class="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                <!-- Basic Plan -->
                <div class="glass-effect rounded-3xl p-8 border border-white/10 hover:border-primary/50 transition-all hover:transform hover:scale-105">
                    <div class="text-center mb-8">
                        <h3 class="text-2xl font-bold mb-2">Básico</h3>
                        <p class="text-gray-400 text-sm">Para quienes quieren empezar</p>
                    </div>
                    <div class="text-center mb-8">
                        <span class="text-5xl font-bold">€29</span>
                        <span class="text-gray-400">/informe</span>
                    </div>
                    <ul class="space-y-4 mb-8">
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Análisis de 15 biomarcadores esenciales</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Informe PDF básico</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Recomendaciones generales</span>
                        </li>
                        <li class="flex items-center space-x-3 text-gray-500">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                            <span>Sin seguimiento</span>
                        </li>
                    </ul>
                    <button class="w-full py-3 rounded-full border border-white/20 hover:bg-white/10 transition-all font-semibold">
                        Seleccionar Básico
                    </button>
                </div>

                <!-- Advanced Plan (Featured) -->
                <div class="glass-effect rounded-3xl p-8 border-2 border-primary relative transform md:scale-110 shadow-2xl shadow-primary/20">
                    <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-secondary px-4 py-1 rounded-full text-sm font-bold">
                        Más popular
                    </div>
                    <div class="text-center mb-8">
                        <h3 class="text-2xl font-bold mb-2">Avanzado</h3>
                        <p class="text-gray-400 text-sm">Análisis completo recomendado</p>
                    </div>
                    <div class="text-center mb-8">
                        <span class="text-5xl font-bold gradient-text">€59</span>
                        <span class="text-gray-400">/informe</span>
                    </div>
                    <ul class="space-y-4 mb-8">
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span class="font-semibold">Análisis de 35+ biomarcadores</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Informe PDF premium detallado</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Plan de suplementación personalizado</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Consulta con nutricionista (30min)</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Seguimiento a 3 meses</span>
                        </li>
                    </ul>
                    <button class="w-full py-3 rounded-full bg-gradient-to-r from-primary to-secondary font-bold hover:shadow-lg hover:shadow-primary/50 transition-all">
                        Seleccionar Avanzado
                    </button>
                </div>

                <!-- Premium Plan -->
                <div class="glass-effect rounded-3xl p-8 border border-white/10 hover:border-accent/50 transition-all hover:transform hover:scale-105">
                    <div class="text-center mb-8">
                        <h3 class="text-2xl font-bold mb-2">Premium</h3>
                        <p class="text-gray-400 text-sm">Para optimización continua</p>
                    </div>
                    <div class="text-center mb-8">
                        <span class="text-5xl font-bold">€149</span>
                        <span class="text-gray-400">/año</span>
                    </div>
                    <ul class="space-y-4 mb-8">
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Todo lo del plan Avanzado</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>3 análisis completos al año</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Nutricionista dedicado</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>App móvil con tracking diario</span>
                        </li>
                        <li class="flex items-center space-x-3">
                            <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            <span>Alertas inteligentes</span>
                        </li>
                    </ul>
                    <button class="w-full py-3 rounded-full border border-accent text-accent hover:bg-accent hover:text-white transition-all font-semibold">
                        Seleccionar Premium
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Security & Trust -->
    <section id="seguridad" class="py-20 bg-white/5 border-y border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 class="text-3xl md:text-4xl font-bold mb-6">Tus datos están <span class="gradient-text">seguros</span></h2>
                    <div class="space-y-6">
                        <div class="flex items-start space-x-4">
                            <div class="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                </svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg mb-1">Encriptación AES-256</h4>
                                <p class="text-gray-400">Todos los datos médicos se encriptan con los mismos estándares que usan los bancos.</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4">
                            <div class="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                <svg class="w-6 h-6 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                                </svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg mb-1">Cumplimiento GDPR</h4>
                                <p class="text-gray-400">100% compliant con la normativa europea de protección de datos médicos.</p>
                            </div>
                        </div>
                        <div class="flex items-start space-x-4">
                            <div class="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                <svg class="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                                </svg>
                            </div>
                            <div>
                                <h4 class="font-bold text-lg mb-1">Validación científica</h4>
                                <p class="text-gray-400">Nuestra base de datos incluye +200 estudios peer-reviewed revisados por nuestro comité médico.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="glass-effect rounded-3xl p-8 border border-white/10">
                    <div class="grid grid-cols-2 gap-4">
                        <div class="bg-white/5 rounded-2xl p-6 text-center">
                            <div class="text-3xl font-bold text-primary mb-1">ISO 27001</div>
                            <div class="text-sm text-gray-400">Certificación</div>
                        </div>
                        <div class="bg-white/5 rounded-2xl p-6 text-center">
                            <div class="text-3xl font-bold text-secondary mb-1">HIPAA</div>
                            <div class="text-sm text-gray-400">Compliant</div>
                        </div>
                        <div class="bg-white/5 rounded-2xl p-6 text-center">
                            <div class="text-3xl font-bold text-accent mb-1">CE</div>
                            <div class="text-sm text-gray-400">Marcado médico</div>
                        </div>
                        <div class="bg-white/5 rounded-2xl p-6 text-center">
                            <div class="text-3xl font-bold text-primary mb-1">SSL</div>
                            <div class="text-sm text-gray-400">Encriptación</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="py-32 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
        <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">¿Listo para optimizar tu salud?</h2>
            <p class="text-xl text-gray-300 mb-8">Únete a miles de personas que ya han descubierto sus deficiencias nutricionales ocultas.</p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <button onclick="scrollToSection('test')" class="bg-white text-dark px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105">
                    Hacer test gratuito
                </button>
                <button class="border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-dark transition-all">
                    Contactar ventas
                </button>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/10 py-12 bg-dark">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid md:grid-cols-4 gap-8 mb-8">
                <div>
                    <div class="flex items-center space-x-2 mb-4">
                        <div class="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                            <span class="font-bold text-sm">N</span>
                        </div>
                        <span class="text-xl font-bold gradient-text">NutriAI</span>
                    </div>
                    <p class="text-gray-400 text-sm">Revolucionando la nutrición personalizada mediante inteligencia artificial y ciencia validada.</p>
                </div>
                <div>
                    <h4 class="font-bold mb-4">Producto</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" class="hover:text-primary transition-colors">Cómo funciona</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">Planes</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">Para empresas</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold mb-4">Recursos</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" class="hover:text-primary transition-colors">Blog</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">Base de conocimiento</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">FAQ</a></li>
                    </ul>
                </div>
                <div>
                    <h4 class="font-bold mb-4">Legal</h4>
                    <ul class="space-y-2 text-gray-400 text-sm">
                        <li><a href="#" class="hover:text-primary transition-colors">Privacidad</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">Términos</a></li>
                        <li><a href="#" class="hover:text-primary transition-colors">Aviso médico</a></li>
                    </ul>
                </div>
            </div>
            <div class="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
                <p class="text-gray-500 text-sm">© 2024 NutriAI. Todos los derechos reservados.</p>
                <div class="flex space-x-4 mt-4 md:mt-0">
                    <a href="#" class="text-gray-400 hover:text-white transition-colors">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                    </a>
                    <a href="#" class="text-gray-400 hover:text-white transition-colors">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    </a>
                </div>
            </div>
        </div>
    </footer>

    <script>
        // Test Data
        const questions = [
            {
                id: 1,
                text: "¿Con qué frecuencia te sientes cansado/a durante el día?",
                options: [
                    { text: "Rara vez, tengo energía estable", value: "none", markers: [] },
                    { text: "A veces tras comer", value: "mild", markers: ["glucosa"] },
                    { text: "Frecuentemente, especialmente por la tarde", value: "moderate", markers: ["hierro", "b12", "vitamina_d"] },
                    { text: "Casi siempre, es crónico", value: "severe", markers: ["hierro", "b12", "vitamina_d", "acido_folico"] }
                ]
            },
            {
                id: 2,
                text: "¿Cómo describirías tu estado de ánimo últimamente?",
                options: [
                    { text: "Estable y positivo", value: "none", markers: [] },
                    { text: "Algo irritable o estresado", value: "mild", markers: ["magnesio"] },
                    { text: "Bajón frecuente o ansiedad", value: "moderate", markers: ["b12", "vitamina_d", "omega3"] },
                    { text: "Depresivo o apático", value: "severe", markers: ["b12", "vitamina_d", "hierro", "zinc"] }
                ]
            },
            {
                id: 3,
                text: "¿Tienes problemas con tu piel, cabello o uñas?",
                options: [
                    { text: "No, todo normal", value: "none", markers: [] },
                    { text: "Cabello algo débil o piel seca", value: "mild", markers: ["biotina", "zinc"] },
                    { text: "Caída de cabello o uñas quebradizas", value: "moderate", markers: ["biotina", "zinc", "hierro", "colageno"] },
                    { text: "Problemas severos de piel o pérdida masiva de cabello", value: "severe", markers: ["biotina", "zinc", "hierro", "vitamina_a", "omega3"] }
                ]
            },
            {
                id: 4,
                text: "¿Experimentas calambres musculares o dolor articular?",
                options: [
                    { text: "Nunca o raramente", value: "none", markers: [] },
                    { text: "Ocasionalmente tras ejercicio", value: "mild", markers: ["magnesio"] },
                    { text: "Frecuentes calambres o rigidez", value: "moderate", markers: ["magnesio", "vitamina_d", "calcio"] },
                    { text: "Dolor crónico o calambres nocturnos severos", value: "severe", markers: ["magnesio", "vitamina_d", "calcio", "omega3", "colageno"] }
                ]
            },
            {
                id: 5,
                text: "¿Cómo es tu dieta habitual?",
                options: [
                    { text: "Variada con muchas frutas/verduras", value: "none", markers: [] },
                    { text: "Algo procesada pero balanceada", value: "mild", markers: ["multivitaminico"] },
                    { text: "Poca variedad o restrictiva", value: "moderate", markers: ["multivitaminico", "b12", "hierro", "zinc"] },
                    { text: "Muy procesada o dietas extremas", value: "severe", markers: ["multivitaminico", "b12", "hierro", "zinc", "omega3", "magnesio"] }
                ]
            }
        ];

        const biomarkerInfo = {
            "hierro": { name: "Hierro", icon: "Fe", color: "red", desc: "Fatiga y debilidad" },
            "b12": { name: "Vitamina B12", icon: "B12", color: "blue", desc: "Sistema nervioso" },
            "vitamina_d": { name: "Vitamina D", icon: "D", color: "yellow", desc: "Huesos e inmunidad" },
            "magnesio": { name: "Magnesio", icon: "Mg", color: "green", desc: "Músculos y sueño" },
            "zinc": { name: "Zinc", icon: "Zn", color: "purple", desc: "Inmunidad y piel" },
            "acido_folico": { name: "Ácido Fólico", icon: "B9", color: "pink", desc: "Energía celular" },
            "omega3": { name: "Omega-3", icon: "Ω3", color: "cyan", desc: "Antiinflamatorio" },
            "biotina": { name: "Biotina", icon: "B7", color: "orange", desc: "Piel y cabello" },
            "colageno": { name: "Colágeno", icon: "C", color: "rose", desc: "Articulaciones" },
            "vitamina_a": { name: "Vitamina A", icon: "A", color: "amber", desc: "Visión y piel" },
            "calcio": { name: "Calcio", icon: "Ca", color: "gray", desc: "Huesos" },
            "glucosa": { name: "Glucosa", icon: "Glu", color: "indigo", desc: "Energía" },
            "multivitaminico": { name: "Multivitamínico", icon: "MV", color: "teal", desc: "Cobertura general" }
        };

        let currentQuestion = 0;
        let answers = [];

        function initTest() {
            showQuestion(0);
        }

        function showQuestion(index) {
            const container = document.getElementById('question-container');
            const question = questions[index];
            
            let html = `
                <div class="fade-in">
                    <h3 class="text-2xl font-bold mb-8 text-center">${question.text}</h3>
                    <div class="space-y-4">
            `;
            
            question.options.forEach((option, i) => {
                html += `
                    <button onclick="selectOption(${i})" class="test-option w-full text-left p-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 flex items-center justify-between group">
                        <span class="text-lg font-medium">${option.text}</span>
                        <svg class="w-6 h-6 text-primary opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                        </svg>
                    </button>
                `;
            });
            
            html += `</div></div>`;
            container.innerHTML = html;
            
            // Update progress
            document.getElementById('current-question').textContent = index + 1;
            document.getElementById('progress-percent').textContent = ((index + 1) / questions.length * 100) + '%';
            document.getElementById('progress-bar').style.width = ((index + 1) / questions.length * 100) + '%';
        }

        function selectOption(optionIndex) {
            answers.push(questions[currentQuestion].options[optionIndex]);
            currentQuestion++;
            
            if (currentQuestion < questions.length) {
                showQuestion(currentQuestion);
            } else {
                showResults();
            }
        }

        function showResults() {
            document.getElementById('question-container').classList.add('hidden');
            document.getElementById('results-container').classList.remove('hidden');
            
            // Calculate markers
            const markerCounts = {};
            answers.forEach(answer => {
                answer.markers.forEach(marker => {
                    markerCounts[marker] = (markerCounts[marker] || 0) + 1;
                });
            });
            
            // Sort by frequency
            const sortedMarkers = Object.entries(markerCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 3);
            
            // Display results
            const resultsContainer = document.getElementById('biomarkers-result');
            if (sortedMarkers.length === 0) {
                resultsContainer.innerHTML = '<div class="col-span-3 text-center text-gray-400">No se detectaron deficiencias significativas. ¡Tu alimentación parece equilibrada!</div>';
            } else {
                resultsContainer.innerHTML = sortedMarkers.map(([marker, count]) => {
                    const info = biomarkerInfo[marker];
                    const colors = {
                        red: 'bg-red-500/20 text-red-400 border-red-500/30',
                        blue: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
                        yellow: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
                        green: 'bg-green-500/20 text-green-400 border-green-500/30',
                        purple: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
                        pink: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
                        cyan: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
                        orange: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
                        rose: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
                        amber: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
                        gray: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
                        indigo: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/30',
                        teal: 'bg-teal-500/20 text-teal-400 border-teal-500/30'
                    };
                    
                    return `
                        <div class="${colors[info.color]} rounded-2xl p-6 border text-center">
                            <div class="text-3xl font-bold mb-2">${info.icon}</div>
                            <div class="font-bold text-lg mb-1">${info.name}</div>
                            <div class="text-sm opacity-80">${info.desc}</div>
                            <div class="mt-3 text-xs bg-black/20 rounded-full px-3 py-1 inline-block">
                                Probabilidad: ${count > 2 ? 'Alta' : 'Moderada'}
                            </div>
                        </div>
                    `;
                }).join('');
            }
        }

        function resetTest() {
            currentQuestion = 0;
            answers = [];
            document.getElementById('results-container').classList.add('hidden');
            document.getElementById('question-container').classList.remove('hidden');
            showQuestion(0);
        }

        function scrollToSection(id) {
            document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
        }

        // Initialize GSAP animations
        if (typeof gsap !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            
            // Animate elements on scroll
            gsap.utils.toArray('.glass-effect').forEach((element, i) => {
                gsap.from(element, {
                    scrollTrigger: {
                        trigger: element,
                        start: 'top 80%',
                    },
                    y: 50,
                    opacity: 0,
                    duration: 0.8,
                    delay: i * 0.1,
                    ease: 'power3.out'
                });
            });
        }

        // Initialize test on load
        window.addEventListener('load', initTest);
    </script>
</body>
</html>
