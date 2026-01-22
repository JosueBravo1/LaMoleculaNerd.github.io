// ===== SISTEMA DE NAVEGACIÓN =====

// Navegar a una página específica
function navegarA(pageId) {
    // Ocultar todas las páginas
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Mostrar la página solicitada
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        window.scrollTo(0, 0);
        
        // Actualizar navegación activa
        document.querySelectorAll('.nav-main-link').forEach(link => {
            link.classList.remove('active');
        });
        
        // Marcar como activo el enlace correspondiente
        const activeLink = document.querySelector(`.nav-main-link[href="#${pageId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
        
        // Si es la página de óxidos, inicializar sus componentes
        if (pageId === 'oxidosPage') {
            setTimeout(() => {
                inicializarOxidos();
            }, 100);
        }
        
        // Si es la página de anhídridos, inicializar sus componentes
        if (pageId === 'anhidridosPage') {
            setTimeout(() => {
                inicializarAnhidridos();
            }, 100);
        }
        
        // Si es la página de calculadora, inicializar sus componentes
        if (pageId === 'calculadoraPage') {
            setTimeout(() => {
                inicializarCalculadora();
            }, 100);
        }
    }
}

// Inicializar la página de óxidos
function inicializarOxidos() {
    console.log('Inicializando página de óxidos...');
    
    // Inicializar sistema de login
    const usuarioGuardado = localStorage.getItem('usuarioQuimica');
    if (usuarioGuardado) {
        usuarioLogueado = JSON.parse(usuarioGuardado);
        actualizarInterfazUsuarioOxidos();
    }
    
    // Inicializar generador
    const metalSelect = document.getElementById('select-metal');
    if (metalSelect) {
        metalSelect.addEventListener('change', actualizarValencias);
        actualizarValencias();
    }
    
    // Cargar historial
    actualizarHistorial();
    
    // Configurar scroll suave
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idSeccion = this.getAttribute('href').substring(1);
            irASeccion(idSeccion);
        });
    });
}

// Inicializar la página de anhídridos
function inicializarAnhidridos() {
    console.log('Inicializando página de anhídridos...');
    
    // Inicializar sistema de login
    const usuarioGuardado = localStorage.getItem('usuarioQuimica');
    if (usuarioGuardado) {
        usuarioLogueado = JSON.parse(usuarioGuardado);
        actualizarInterfazUsuarioAnhidridos();
    }
    
    // Inicializar generador de anhídridos
    actualizarValenciasAnhidridos();
    
    // Inicializar juegos
    inicializarJuegosAnhidridos();
    
    // Configurar scroll suave
    document.querySelectorAll('#anhidridosPage .nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idSeccion = this.getAttribute('href').substring(1);
            irASeccionAnhidridos(idSeccion);
        });
    });
}

// Inicializar la página de calculadora
function inicializarCalculadora() {
    console.log('Inicializando calculadora de masa molecular...');
    
    // Inicializar sistema de login
    const usuarioGuardado = localStorage.getItem('usuarioQuimica');
    if (usuarioGuardado) {
        usuarioLogueado = JSON.parse(usuarioGuardado);
        actualizarInterfazUsuarioCalculadora();
    }
    
    // Cargar historial de cálculos
    cargarHistorialCalculos();
    
    // Configurar scroll suave
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const idSeccion = this.getAttribute('href').substring(1);
            irASeccion(idSeccion);
        });
    });
}

// ===== SISTEMA DE LOGIN Y REGISTER =====

// Variables globales
let usuarioLogueado = null;

// Mostrar modal de login
function mostrarLogin() {
    cerrarRegister();
    document.getElementById('loginModal').style.display = 'block';
}

// Cerrar modal de login
function cerrarLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

// Mostrar modal de registro
function mostrarRegister() {
    cerrarLogin();
    document.getElementById('registerModal').style.display = 'block';
}

// Cerrar modal de registro
function cerrarRegister() {
    document.getElementById('registerModal').style.display = 'none';
}

// Alternar visibilidad de contraseña
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.parentElement.querySelector('.password-toggle i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Manejar login
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Simulación de login exitoso
    usuarioLogueado = {
        nombre: email.split('@')[0],
        email: email
    };
    
    // Actualizar interfaz en todas las páginas
    actualizarInterfazUsuarioHome();
    actualizarInterfazUsuarioOxidos();
    actualizarInterfazUsuarioAnhidridos();
    actualizarInterfazUsuarioCalculadora();
    
    // Mostrar notificación
    mostrarNotificacionLogin(`¡Bienvenido, ${usuarioLogueado.nombre}! 🎉`, 'exito');
    
    // Cerrar modal
    cerrarLogin();
    
    // Guardar en localStorage
    localStorage.setItem('usuarioQuimica', JSON.stringify(usuarioLogueado));
});

// Manejar registro
document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Validaciones
    if (password !== confirmPassword) {
        mostrarNotificacionLogin('Las contraseñas no coinciden ❌', 'error');
        return;
    }
    
    if (password.length < 8) {
        mostrarNotificacionLogin('La contraseña debe tener al menos 8 caracteres ❌', 'error');
        return;
    }
    
    // Simulación de registro exitoso
    usuarioLogueado = {
        nombre: nombre,
        email: email
    };
    
    // Actualizar interfaz en todas las páginas
    actualizarInterfazUsuarioHome();
    actualizarInterfazUsuarioOxidos();
    actualizarInterfazUsuarioAnhidridos();
    actualizarInterfazUsuarioCalculadora();
    
    // Mostrar notificación
    mostrarNotificacionLogin(`¡Cuenta creada exitosamente, ${nombre}! 🎉`, 'exito');
    
    // Cerrar modal
    cerrarRegister();
    
    // Guardar en localStorage
    localStorage.setItem('usuarioQuimica', JSON.stringify(usuarioLogueado));
});

// Actualizar interfaz en home
function actualizarInterfazUsuarioHome() {
    const userProfile = document.getElementById('userProfile');
    if (userProfile) {
        if (usuarioLogueado) {
            // Ocultar botones de login/register
            document.querySelectorAll('.btn-login-header').forEach(btn => {
                btn.style.display = 'none';
            });
            document.querySelectorAll('.btn-register-header').forEach(btn => {
                btn.style.display = 'none';
            });
            
            // Mostrar perfil de usuario
            userProfile.style.display = 'block';
            document.getElementById('userName').textContent = usuarioLogueado.nombre;
        } else {
            // Mostrar botones de login/register
            document.querySelectorAll('.btn-login-header').forEach(btn => {
                btn.style.display = 'block';
            });
            document.querySelectorAll('.btn-register-header').forEach(btn => {
                btn.style.display = 'block';
            });
            
            // Ocultar perfil de usuario
            userProfile.style.display = 'none';
        }
    }
}

// Actualizar interfaz en óxidos
function actualizarInterfazUsuarioOxidos() {
    const userProfile = document.getElementById('userProfileOxidos');
    if (userProfile) {
        if (usuarioLogueado) {
            // Ocultar botones de login/register
            const oxidosButtons = document.querySelectorAll('#oxidosPage .btn-login-header, #oxidosPage .btn-register-header');
            oxidosButtons.forEach(btn => {
                if (btn) btn.style.display = 'none';
            });
            
            // Mostrar perfil de usuario
            userProfile.style.display = 'block';
            document.getElementById('userNameOxidos').textContent = usuarioLogueado.nombre;
        } else {
            // Mostrar botones de login/register
            const oxidosButtons = document.querySelectorAll('#oxidosPage .btn-login-header, #oxidosPage .btn-register-header');
            oxidosButtons.forEach(btn => {
                if (btn) btn.style.display = 'block';
            });
            
            // Ocultar perfil de usuario
            userProfile.style.display = 'none';
        }
    }
}

// Actualizar interfaz en anhídridos
function actualizarInterfazUsuarioAnhidridos() {
    const userProfile = document.getElementById('userProfileAnhidridos');
    if (userProfile) {
        if (usuarioLogueado) {
            // Ocultar botones de login/register
            const anhidridosButtons = document.querySelectorAll('#anhidridosPage .btn-login-header, #anhidridosPage .btn-register-header');
            anhidridosButtons.forEach(btn => {
                if (btn) btn.style.display = 'none';
            });
            
            // Mostrar perfil de usuario
            userProfile.style.display = 'block';
            document.getElementById('userNameAnhidridos').textContent = usuarioLogueado.nombre;
        } else {
            // Mostrar botones de login/register
            const anhidridosButtons = document.querySelectorAll('#anhidridosPage .btn-login-header, #anhidridosPage .btn-register-header');
            anhidridosButtons.forEach(btn => {
                if (btn) btn.style.display = 'block';
            });
            
            // Ocultar perfil de usuario
            userProfile.style.display = 'none';
        }
    }
}

// Actualizar interfaz en calculadora
function actualizarInterfazUsuarioCalculadora() {
    const userProfile = document.getElementById('userProfileCalculadora');
    if (userProfile) {
        if (usuarioLogueado) {
            // Ocultar botones de login/register
            const calcButtons = document.querySelectorAll('#calculadoraPage .btn-login-header, #calculadoraPage .btn-register-header');
            calcButtons.forEach(btn => {
                if (btn) btn.style.display = 'none';
            });
            
            // Mostrar perfil de usuario
            userProfile.style.display = 'block';
            document.getElementById('userNameCalculadora').textContent = usuarioLogueado.nombre;
        } else {
            // Mostrar botones de login/register
            const calcButtons = document.querySelectorAll('#calculadoraPage .btn-login-header, #calculadoraPage .btn-register-header');
            calcButtons.forEach(btn => {
                if (btn) btn.style.display = 'block';
            });
            
            // Ocultar perfil de usuario
            userProfile.style.display = 'none';
        }
    }
}

// Cerrar sesión
function cerrarSesion() {
    usuarioLogueado = null;
    
    // Actualizar todas las páginas
    actualizarInterfazUsuarioHome();
    actualizarInterfazUsuarioOxidos();
    actualizarInterfazUsuarioAnhidridos();
    actualizarInterfazUsuarioCalculadora();
    
    // Eliminar de localStorage
    localStorage.removeItem('usuarioQuimica');
    
    // Mostrar notificación
    mostrarNotificacionLogin('Sesión cerrada correctamente 👋', 'info');
}

// Notificaciones para el sistema de login
function mostrarNotificacionLogin(mensaje, tipo = 'info') {
    // Crear notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion-login';
    notificacion.innerHTML = mensaje;
    
    // Estilos según tipo
    const colores = {
        'exito': '#2ecc71',
        'error': '#e74c3c',
        'info': '#3498db'
    };
    
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colores[tipo] || '#3498db'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        animation: slideIn 0.3s ease;
        font-weight: 500;
        max-width: 400px;
    `;
    
    document.body.appendChild(notificacion);
    
    // Auto-eliminar después de 4 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.remove();
            }
        }, 300);
    }, 4000);
}

// Cerrar modales haciendo clic fuera
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target === loginModal) {
        cerrarLogin();
    }
    if (event.target === registerModal) {
        cerrarRegister();
    }
}

// ===== BASE DE DATOS DE ANHÍDRIDOS =====

const baseDatosAnhidridos = {
    'C': {
        nombre: 'Carbono',
        simbolo: 'C',
        estados: [2, 4],
        nombres: {
            1: null,
            2: { tradicional: 'Monóxido de carbono', stock: 'Óxido de carbono(II)' },
            3: null,
            4: { tradicional: 'Anhídrido carbónico', stock: 'Óxido de carbono(IV)' }
        },
        formulas: {
            1: null,
            2: 'CO',
            3: null,
            4: 'CO₂'
        },
        explicaciones: {
            2: 'El carbono con estado +2 forma monóxido de carbono',
            4: 'El carbono con estado +4 forma anhídrido carbónico'
        }
    },
    'S': {
        nombre: 'Azufre',
        simbolo: 'S',
        estados: [4, 6],
        nombres: {
            1: null,
            2: null,
            3: null,
            4: { tradicional: 'Anhídrido sulfuroso', stock: 'Óxido de azufre(IV)' },
            5: null,
            6: { tradicional: 'Anhídrido sulfúrico', stock: 'Óxido de azufre(VI)' }
        },
        formulas: {
            1: null,
            2: null,
            3: null,
            4: 'SO₂',
            5: null,
            6: 'SO₃'
        },
        explicaciones: {
            4: 'El azufre con estado +4 (menor) usa sufijo -oso',
            6: 'El azufre con estado +6 (mayor) usa sufijo -ico'
        }
    },
    'N': {
        nombre: 'Nitrógeno',
        simbolo: 'N',
        estados: [1, 2, 3, 4, 5],
        nombres: {
            1: { tradicional: 'Anhídrido hiponitroso', stock: 'Óxido de nitrógeno(I)' },
            2: { tradicional: 'Óxido nítrico', stock: 'Óxido de nitrógeno(II)' },
            3: { tradicional: 'Anhídrido nitroso', stock: 'Óxido de nitrógeno(III)' },
            4: { tradicional: 'Dióxido de nitrógeno', stock: 'Óxido de nitrógeno(IV)' },
            5: { tradicional: 'Anhídrido nítrico', stock: 'Óxido de nitrógeno(V)' }
        },
        formulas: {
            1: 'N₂O',
            2: 'NO',
            3: 'N₂O₃',
            4: 'NO₂',
            5: 'N₂O₅'
        },
        explicaciones: {
            1: 'Nitrógeno +1: hipo-...-oso para estado menor',
            2: 'Nitrógeno +2: óxido nítrico (nomenclatura especial)',
            3: 'Nitrógeno +3: -oso para estado bajo',
            4: 'Nitrógeno +4: dióxido de nitrógeno',
            5: 'Nitrógeno +5: -ico para estado mayor'
        }
    },
    'P': {
        nombre: 'Fósforo',
        simbolo: 'P',
        estados: [3, 5],
        nombres: {
            1: null,
            2: null,
            3: { tradicional: 'Anhídrido fosforoso', stock: 'Óxido de fósforo(III)' },
            4: null,
            5: { tradicional: 'Anhídrido fosfórico', stock: 'Óxido de fósforo(V)' }
        },
        formulas: {
            1: null,
            2: null,
            3: 'P₂O₃',
            4: null,
            5: 'P₂O₅'
        },
        explicaciones: {
            3: 'Fósforo +3 (menor): sufijo -oso',
            5: 'Fósforo +5 (mayor): sufijo -ico'
        }
    },
    'Cl': {
        nombre: 'Cloro',
        simbolo: 'Cl',
        estados: [1, 3, 5, 7],
        nombres: {
            1: { tradicional: 'Anhídrido hipocloroso', stock: 'Óxido de cloro(I)' },
            2: null,
            3: { tradicional: 'Anhídrido cloroso', stock: 'Óxido de cloro(III)' },
            4: null,
            5: { tradicional: 'Anhídrido clórico', stock: 'Óxido de cloro(V)' },
            6: null,
            7: { tradicional: 'Anhídrido perclórico', stock: 'Óxido de cloro(VII)' }
        },
        formulas: {
            1: 'Cl₂O',
            2: null,
            3: 'Cl₂O₃',
            4: null,
            5: 'Cl₂O₅',
            6: null,
            7: 'Cl₂O₇'
        },
        explicaciones: {
            1: 'Cloro +1: hipo-...-oso (estado menor)',
            3: 'Cloro +3: -oso (estado siguiente)',
            5: 'Cloro +5: -ico (estado siguiente)',
            7: 'Cloro +7: per-...-ico (estado mayor)'
        }
    },
    'Br': {
        nombre: 'Bromo',
        simbolo: 'Br',
        estados: [1, 3, 5, 7],
        nombres: {
            1: { tradicional: 'Anhídrido hipobromoso', stock: 'Óxido de bromo(I)' },
            3: { tradicional: 'Anhídrido bromoso', stock: 'Óxido de bromo(III)' },
            5: { tradicional: 'Anhídrido brómico', stock: 'Óxido de bromo(V)' },
            7: { tradicional: 'Anhídrido perbrómico', stock: 'Óxido de bromo(VII)' }
        },
        formulas: {
            1: 'Br₂O',
            3: 'Br₂O₃',
            5: 'Br₂O₅',
            7: 'Br₂O₇'
        },
        explicaciones: {
            1: 'Bromo +1: hipo-...-oso',
            3: 'Bromo +3: -oso',
            5: 'Bromo +5: -ico',
            7: 'Bromo +7: per-...-ico'
        }
    },
    'I': {
        nombre: 'Yodo',
        simbolo: 'I',
        estados: [1, 3, 5, 7],
        nombres: {
            1: { tradicional: 'Anhídrido hipoyodoso', stock: 'Óxido de yodo(I)' },
            3: { tradicional: 'Anhídrido yodoso', stock: 'Óxido de yodo(III)' },
            5: { tradicional: 'Anhídrido yódico', stock: 'Óxido de yodo(V)' },
            7: { tradicional: 'Anhídrido peryódico', stock: 'Óxido de yodo(VII)' }
        },
        formulas: {
            1: 'I₂O',
            3: 'I₂O₃',
            5: 'I₂O₅',
            7: 'I₂O₇'
        },
        explicaciones: {
            1: 'Yodo +1: hipo-...-oso',
            3: 'Yodo +3: -oso',
            5: 'Yodo +5: -ico',
            7: 'Yodo +7: per-...-ico'
        }
    },
    'Si': {
        nombre: 'Silicio',
        simbolo: 'Si',
        estados: [4],
        nombres: {
            4: { tradicional: 'Anhídrido silícico', stock: 'Óxido de silicio(IV)' }
        },
        formulas: {
            4: 'SiO₂'
        },
        explicaciones: {
            4: 'Silicio con estado +4 usa sufijo -ico'
        }
    },
    'B': {
        nombre: 'Boro',
        simbolo: 'B',
        estados: [3],
        nombres: {
            3: { tradicional: 'Anhídrido bórico', stock: 'Óxido de boro(III)' }
        },
        formulas: {
            3: 'B₂O₃'
        },
        explicaciones: {
            3: 'Boro con estado +3 usa sufijo -ico'
        }
    },
    'Se': {
        nombre: 'Selenio',
        simbolo: 'Se',
        estados: [4, 6],
        nombres: {
            4: { tradicional: 'Anhídrido selenioso', stock: 'Óxido de selenio(IV)' },
            6: { tradicional: 'Anhídrido selénico', stock: 'Óxido de selenio(VI)' }
        },
        formulas: {
            4: 'SeO₂',
            6: 'SeO₃'
        },
        explicaciones: {
            4: 'Selenio +4: sufijo -oso',
            6: 'Selenio +6: sufijo -ico'
        }
    }
};

// ===== FUNCIONALIDADES PARA ANHÍDRIDOS =====

// Actualizar valencias para anhídridos
function actualizarValenciasAnhidridos() {
    const noMetalSelect = document.getElementById('select-no-metal');
    const valenciaSelect = document.getElementById('select-valencia-anhidrido');
    
    if (!noMetalSelect || !valenciaSelect) return;
    
    noMetalSelect.addEventListener('change', function() {
        const simboloNoMetal = this.value;
        const noMetal = baseDatosAnhidridos[simboloNoMetal];
        
        if (!noMetal) return;
        
        // Limpiar opciones actuales
        valenciaSelect.innerHTML = '';
        
        // Agregar nuevas opciones solo para estados válidos
        noMetal.estados.forEach(valencia => {
            const option = document.createElement('option');
            option.value = valencia;
            option.textContent = `+${valencia}`;
            
            // Verificar si existe fórmula para esta valencia
            if (noMetal.formulas[valencia]) {
                valenciaSelect.appendChild(option);
            }
        });
        
        // Seleccionar el primer estado disponible
        if (noMetal.estados.length > 0) {
            valenciaSelect.value = noMetal.estados[0];
        }
    });
    
    // Inicializar con el primer elemento
    const simboloInicial = noMetalSelect.value;
    const noMetalInicial = baseDatosAnhidridos[simboloInicial];
    
    if (noMetalInicial) {
        valenciaSelect.innerHTML = '';
        noMetalInicial.estados.forEach(valencia => {
            if (noMetalInicial.formulas[valencia]) {
                const option = document.createElement('option');
                option.value = valencia;
                option.textContent = `+${valencia}`;
                valenciaSelect.appendChild(option);
            }
        });
    }
}

// Generar anhídrido
function generarAnhidrido() {
    const noMetalSelect = document.getElementById('select-no-metal');
    const valenciaSelect = document.getElementById('select-valencia-anhidrido');
    
    if (!noMetalSelect || !valenciaSelect) return;
    
    const simboloNoMetal = noMetalSelect.value;
    const valencia = parseInt(valenciaSelect.value);
    
    // Verificar si el no metal existe
    if (!baseDatosAnhidridos[simboloNoMetal]) {
        mostrarNotificacion('❌ No metal no encontrado', 'error');
        return;
    }
    
    const noMetal = baseDatosAnhidridos[simboloNoMetal];
    
    // Verificar si existe fórmula para esta valencia
    if (!noMetal.formulas[valencia]) {
        mostrarNotificacion(`⚠️ ${noMetal.nombre} no forma anhídridos con valencia +${valencia}`, 'advertencia');
        return;
    }
    
    // Obtener datos del anhídrido
    const formula = noMetal.formulas[valencia];
    const nombreTradicional = noMetal.nombres[valencia]?.tradicional || 'No disponible';
    const nombreStock = noMetal.nombres[valencia]?.stock || 'No disponible';
    const explicacion = noMetal.explicaciones[valencia] || 'Sin explicación disponible';
    
    // Mostrar resultados
    document.getElementById('simbolo-no-metal').textContent = noMetal.simbolo;
    document.getElementById('nombre-no-metal').textContent = noMetal.nombre;
    document.getElementById('simbolo-quimico-no-metal').textContent = noMetal.simbolo;
    document.getElementById('valencia-no-metal').textContent = `+${valencia}`;
    document.getElementById('formula-anhidrido').textContent = formula;
    document.getElementById('nombre-anhidrido').textContent = nombreTradicional;
    document.getElementById('explicacion-anhidrido').innerHTML = `
        <strong>${explicacion}</strong><br><br>
        <small><i>También se conoce como: ${nombreStock}</i></small>
    `;
    
    // Mostrar el contenedor de resultados
    const resultadoDiv = document.getElementById('resultado-generador-anhidridos');
    resultadoDiv.style.display = 'block';
    resultadoDiv.style.animation = 'fadeIn 0.5s ease';
    
    // Agregar al historial
    agregarAlHistorialAnhidridos({
        simbolo: noMetal.simbolo,
        nombre: noMetal.nombre,
        valencia: valencia,
        formula: formula,
        nombreTradicional: nombreTradicional,
        fecha: new Date().toLocaleString()
    });
    
    // Mostrar notificación
    mostrarNotificacion(`✅ Anhídrido generado: ${formula} - ${nombreTradicional}`, 'exito');
}

// Cargar ejemplo aleatorio de anhídrido
function cargarEjemploAnhidrido() {
    const noMetales = Object.keys(baseDatosAnhidridos);
    const noMetalAleatorio = noMetales[Math.floor(Math.random() * noMetales.length)];
    const noMetal = baseDatosAnhidridos[noMetalAleatorio];
    
    // Seleccionar una valencia aleatoria que tenga fórmula
    const estadosValidos = noMetal.estados.filter(val => noMetal.formulas[val]);
    if (estadosValidos.length === 0) return;
    
    const valenciaAleatoria = estadosValidos[Math.floor(Math.random() * estadosValidos.length)];
    
    // Establecer valores en los selects
    document.getElementById('select-no-metal').value = noMetalAleatorio;
    
    // Actualizar valencias primero
    actualizarValenciasAnhidridos();
    
    // Luego establecer la valencia
    setTimeout(() => {
        document.getElementById('select-valencia-anhidrido').value = valenciaAleatoria;
        
        // Generar el anhídrido
        generarAnhidrido();
    }, 100);
    
    mostrarNotificacion('🔀 Ejemplo aleatorio cargado', 'info');
}

// Historial de anhídridos generados
let historialAnhidridos = JSON.parse(localStorage.getItem('historialAnhidridos')) || [];

// Agregar al historial de anhídridos
function agregarAlHistorialAnhidridos(anhidrido) {
    // Agregar al inicio del array
    historialAnhidridos.unshift(anhidrido);
    
    // Mantener solo los últimos 10
    if (historialAnhidridos.length > 10) {
        historialAnhidridos = historialAnhidridos.slice(0, 10);
    }
    
    // Guardar en localStorage
    localStorage.setItem('historialAnhidridos', JSON.stringify(historialAnhidridos));
    
    // Actualizar visualización
    actualizarHistorialAnhidridos();
}

// Actualizar historial de anhídridos
function actualizarHistorialAnhidridos() {
    const listaHistorial = document.getElementById('lista-historial-anhidridos');
    if (!listaHistorial) return;
    
    listaHistorial.innerHTML = '';
    
    if (historialAnhidridos.length === 0) {
        listaHistorial.innerHTML = `
            <div class="historial-vacio">
                <i class="fas fa-history"></i>
                <p>Aún no has generado anhídridos</p>
            </div>
        `;
        return;
    }
    
    historialAnhidridos.forEach(anhidrido => {
        const item = document.createElement('div');
        item.className = 'item-historial';
        item.innerHTML = `
            <div class="info-historial">
                <div class="formula-historial">${anhidrido.formula}</div>
                <div class="nombre-historial">${anhidrido.nombreTradicional}</div>
            </div>
            <div class="fecha-historial">${anhidrido.fecha}</div>
        `;
        listaHistorial.appendChild(item);
    });
}

// Copiar resultado de anhídrido
function copiarResultadoAnhidrido() {
    const formula = document.getElementById('formula-anhidrido')?.textContent;
    const nombre = document.getElementById('nombre-anhidrido')?.textContent;
    
    if (!formula || !nombre) {
        mostrarNotificacion('No hay resultados para copiar', 'advertencia');
        return;
    }
    
    const texto = `${formula} - ${nombre}`;
    
    navigator.clipboard.writeText(texto).then(() => {
        mostrarNotificacion('📋 Resultado copiado al portapapeles', 'exito');
    }).catch(err => {
        console.error('Error al copiar: ', err);
        mostrarNotificacion('❌ Error al copiar', 'error');
    });
}

// ===== JUEGOS INTERACTIVOS PARA ANHÍDRIDOS =====

// Variables para juegos de anhídridos
let puntuacionAnhidridos = 0;
let correctasAnhidridos = 0;
let intentosAnhidridos = 0;
let juegosCompletadosAnhidridos = 0;
let temporizadorCarrera = null;
let tiempoRestanteCarrera = 60;

// Inicializar juegos
function inicializarJuegosAnhidridos() {
    // Inicializar historial de juegos
    const progresoGuardado = localStorage.getItem('progresoJuegosAnhidridos');
    if (progresoGuardado) {
        const progreso = JSON.parse(progresoGuardado);
        puntuacionAnhidridos = progreso.puntuacion || 0;
        correctasAnhidridos = progreso.correctas || 0;
        intentosAnhidridos = progreso.intentos || 0;
        actualizarEstadisticasAnhidridos();
    }
    
    // Actualizar historial de anhídridos
    actualizarHistorialAnhidridos();
}

// Actualizar estadísticas de juegos
function actualizarEstadisticasAnhidridos() {
    document.getElementById('puntuacion-anhidridos').textContent = puntuacionAnhidridos;
    document.getElementById('correctas-anhidridos').textContent = correctasAnhidridos;
    document.getElementById('intentos-anhidridos').textContent = intentosAnhidridos;
}

// Reiniciar juegos
function reiniciarJuegosAnhidridos() {
    if (intentosAnhidridos > 0) {
        const confirmar = confirm('¿Reiniciar todos los juegos? Perderás tu progreso actual.');
        if (!confirmar) return;
    }
    
    puntuacionAnhidridos = 0;
    correctasAnhidridos = 0;
    intentosAnhidridos = 0;
    juegosCompletadosAnhidridos = 0;
    
    // Detener temporizador si existe
    if (temporizadorCarrera) {
        clearInterval(temporizadorCarrera);
        temporizadorCarrera = null;
    }
    
    actualizarEstadisticasAnhidridos();
    mostrarNotificacion('🎮 Juegos reiniciados', 'info');
    
    // Reiniciar visualmente cada juego
    reiniciarCarrera();
    reiniciarMemorama();
    reiniciarQuiz();
}

// Mostrar ayuda para juegos
function mostrarAyudaAnhidridos() {
    const ayudaHTML = `
        <div class="ayuda-contenido">
            <h3><i class="fas fa-gamepad"></i> Cómo jugar los juegos de anhídridos</h3>
            
            <div class="juego-info">
                <h4>🏃 Carrera de Anhídridos</h4>
                <p>Arrastra cada fórmula a su nombre correcto antes de que termine el tiempo.</p>
                <ul>
                    <li>¡Tienes 60 segundos!</li>
                    <li>10 puntos por cada acierto</li>
                    <li>5 puntos de bonificación si completas antes del tiempo</li>
                </ul>
            </div>
            
            <div class="juego-info">
                <h4>🧠 Memorama de Anhídridos</h4>
                <p>Encuentra las parejas de fórmulas y nombres correspondientes.</p>
                <ul>
                    <li>8 parejas para encontrar</li>
                    <li>5 puntos por cada pareja encontrada</li>
                    <li>20 puntos de bonificación si completas con menos de 20 movimientos</li>
                </ul>
            </div>
            
            <div class="juego-info">
                <h4>⚡ Quiz de Velocidad</h4>
                <p>Responde correctamente a las preguntas en el menor tiempo posible.</p>
                <ul>
                    <li>10 preguntas de opción múltiple</li>
                    <li>15 puntos por respuesta correcta</li>
                    <li>Puntos extra según la velocidad</li>
                </ul>
            </div>
            
            <button onclick="cerrarAyudaAnhidridos()" class="btn-cerrar-ayuda">Entendido</button>
        </div>
    `;
    
    const overlay = document.createElement('div');
    overlay.id = 'ayuda-anhidridos-overlay';
    overlay.innerHTML = ayudaHTML;
    document.body.appendChild(overlay);
    
    // Añadir estilos
    const estilos = document.createElement('style');
    estilos.textContent = `
        #ayuda-anhidridos-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
            padding: 20px;
        }
        .ayuda-contenido {
            background: white;
            padding: 40px;
            border-radius: 20px;
            max-width: 600px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }
        .ayuda-contenido h3 {
            color: #2c3e50;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .juego-info {
            margin-bottom: 25px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 10px;
            border-left: 4px solid #3498db;
        }
        .juego-info h4 {
            color: #2c3e50;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .juego-info ul {
            margin: 10px 0 0 20px;
        }
        .juego-info li {
            margin-bottom: 5px;
        }
        .btn-cerrar-ayuda {
            background: #3498db;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 1.1rem;
            cursor: pointer;
            margin-top: 20px;
            width: 100%;
            font-weight: 600;
        }
        .btn-cerrar-ayuda:hover {
            background: #2980b9;
        }
    `;
    document.head.appendChild(estilos);
}

function cerrarAyudaAnhidridos() {
    const overlay = document.getElementById('ayuda-anhidridos-overlay');
    if (overlay) overlay.remove();
}

// Ver respuestas de juegos
function verRespuestasAnhidridos() {
    const respuestasHTML = `
        <div class="respuestas-contenido">
            <h3><i class="fas fa-key"></i> Ejemplos de Anhídridos</h3>
            <div class="lista-respuestas-anhidridos">
                <table>
                    <thead>
                        <tr>
                            <th>Fórmula</th>
                            <th>Nombre Tradicional</th>
                            <th>No Metal</th>
                            <th>Valencia</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td>CO₂</td><td>Anhídrido carbónico</td><td>Carbono</td><td>+4</td></tr>
                        <tr><td>SO₂</td><td>Anhídrido sulfuroso</td><td>Azufre</td><td>+4</td></tr>
                        <tr><td>SO₃</td><td>Anhídrido sulfúrico</td><td>Azufre</td><td>+6</td></tr>
                        <tr><td>N₂O</td><td>Anhídrido hiponitroso</td><td>Nitrógeno</td><td>+1</td></tr>
                        <tr><td>N₂O₃</td><td>Anhídrido nitroso</td><td>Nitrógeno</td><td>+3</td></tr>
                        <tr><td>N₂O₅</td><td>Anhídrido nítrico</td><td>Nitrógeno</td><td>+5</td></tr>
                        <tr><td>P₂O₃</td><td>Anhídrido fosforoso</td><td>Fósforo</td><td>+3</td></tr>
                        <tr><td>P₂O₅</td><td>Anhídrido fosfórico</td><td>Fósforo</td><td>+5</td></tr>
                        <tr><td>Cl₂O</td><td>Anhídrido hipocloroso</td><td>Cloro</td><td>+1</td></tr>
                        <tr><td>Cl₂O₇</td><td>Anhídrido perclórico</td><td>Cloro</td><td>+7</td></tr>
                    </tbody>
                </table>
            </div>
            <button onclick="cerrarRespuestasAnhidridos()" class="btn-cerrar-respuestas">Cerrar</button>
        </div>
    `;
    
    const overlay = document.createElement('div');
    overlay.id = 'respuestas-anhidridos-overlay';
    overlay.innerHTML = respuestasHTML;
    document.body.appendChild(overlay);
    
    // Añadir estilos
    const estilos = document.createElement('style');
    estilos.textContent = `
        #respuestas-anhidridos-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
            padding: 20px;
        }
        .respuestas-contenido {
            background: white;
            padding: 40px;
            border-radius: 20px;
            max-width: 700px;
            width: 100%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }
        .respuestas-contenido h3 {
            color: #2c3e50;
            margin-bottom: 30px;
            display: flex;
            align-items: center;
            gap: 10px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 25px;
        }
        th {
            background: #3498db;
            color: white;
            padding: 15px;
            text-align: left;
            font-weight: 600;
        }
        td {
            padding: 12px 15px;
            border-bottom: 1px solid #eee;
        }
        tr:nth-child(even) {
            background: #f8f9fa;
        }
        tr:hover {
            background: #e8f4fc;
        }
        .btn-cerrar-respuestas {
            background: #e74c3c;
            color: white;
            border: none;
            padding: 15px 30px;
            border-radius: 8px;
            font-size: 1.1rem;
            cursor: pointer;
            width: 100%;
            font-weight: 600;
        }
        .btn-cerrar-respuestas:hover {
            background: #c0392b;
        }
    `;
    document.head.appendChild(estilos);
}

function cerrarRespuestasAnhidridos() {
    const overlay = document.getElementById('respuestas-anhidridos-overlay');
    if (overlay) overlay.remove();
}

// ===== JUEGO 1: CARRERA DE ANHÍDRIDOS =====

let paresCarrera = [];
let paresRestantesCarrera = 0;

function iniciarCarrera() {
    // Detener temporizador anterior si existe
    if (temporizadorCarrera) {
        clearInterval(temporizadorCarrera);
    }
    
    // Reiniciar variables
    tiempoRestanteCarrera = 60;
    paresRestantesCarrera = 4;
    
    // Actualizar interfaz
    document.getElementById('contador-tiempo').textContent = `${tiempoRestanteCarrera}s`;
    document.getElementById('barra-tiempo').style.width = '100%';
    document.getElementById('mensaje-carrera').textContent = '¡Comienza la carrera!';
    document.getElementById('resultado-carrera').style.display = 'block';
    
    // Generar pares de anhídridos
    paresCarrera = generarParesCarrera();
    mostrarParesCarrera();
    
    // Iniciar temporizador
    temporizadorCarrera = setInterval(() => {
        tiempoRestanteCarrera--;
        document.getElementById('contador-tiempo').textContent = `${tiempoRestanteCarrera}s`;
        document.getElementById('barra-tiempo').style.width = `${(tiempoRestanteCarrera / 60) * 100}%`;
        
        if (tiempoRestanteCarrera <= 0) {
            finalizarCarrera(false);
        }
    }, 1000);
    
    // Configurar eventos de arrastre
    configurarDragAndDrop();
}

function generarParesCarrera() {
    // Seleccionar 4 anhídridos aleatorios
    const noMetales = Object.keys(baseDatosAnhidridos);
    const pares = [];
    
    while (pares.length < 4) {
        const noMetalAleatorio = noMetales[Math.floor(Math.random() * noMetales.length)];
        const noMetal = baseDatosAnhidridos[noMetalAleatorio];
        
        // Seleccionar una valencia que tenga fórmula
        const estadosValidos = noMetal.estados.filter(val => noMetal.formulas[val]);
        if (estadosValidos.length === 0) continue;
        
        const valenciaAleatoria = estadosValidos[Math.floor(Math.random() * estadosValidos.length)];
        const formula = noMetal.formulas[valenciaAleatoria];
        const nombre = noMetal.nombres[valenciaAleatoria]?.tradicional;
        
        if (formula && nombre) {
            pares.push({ formula, nombre });
        }
    }
    
    return pares;
}

function mostrarParesCarrera() {
    const tablero = document.getElementById('tablero-carrera');
    tablero.innerHTML = '';
    
    // Separar fórmulas y nombres
    const formulas = [...paresCarrera.map(p => p.formula)];
    const nombres = [...paresCarrera.map(p => p.nombre)];
    
    // Mezclar arrays
    formulas.sort(() => Math.random() - 0.5);
    nombres.sort(() => Math.random() - 0.5);
    
    // Mostrar fórmulas (arrastrables)
    formulas.forEach(formula => {
        const div = document.createElement('div');
        div.className = 'formula-carrera';
        div.textContent = formula;
        div.draggable = true;
        div.dataset.formula = formula;
        tablero.appendChild(div);
    });
    
    // Mostrar nombres (zonas de destino)
    nombres.forEach(nombre => {
        const div = document.createElement('div');
        div.className = 'nombre-carrera';
        div.textContent = 'Arrastra aquí';
        div.dataset.nombreCorrecto = nombre;
        tablero.appendChild(div);
    });
}

function configurarDragAndDrop() {
    const formulas = document.querySelectorAll('.formula-carrera');
    const nombres = document.querySelectorAll('.nombre-carrera');
    
    formulas.forEach(formula => {
        formula.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', formula.dataset.formula);
            formula.classList.add('dragging');
        });
        
        formula.addEventListener('dragend', () => {
            formula.classList.remove('dragging');
        });
    });
    
    nombres.forEach(nombre => {
        nombre.addEventListener('dragover', (e) => {
            e.preventDefault();
            nombre.classList.add('drag-over');
        });
        
        nombre.addEventListener('dragleave', () => {
            nombre.classList.remove('drag-over');
        });
        
        nombre.addEventListener('drop', (e) => {
            e.preventDefault();
            nombre.classList.remove('drag-over');
            
            const formula = e.dataTransfer.getData('text/plain');
            const nombreCorrecto = nombre.dataset.nombreCorrecto;
            
            // Buscar el par correcto
            const parCorrecto = paresCarrera.find(p => p.formula === formula);
            
            if (parCorrecto && parCorrecto.nombre === nombreCorrecto) {
                // Correcto
                nombre.textContent = parCorrecto.nombre;
                nombre.classList.add('correcta');
                nombre.style.pointerEvents = 'none';
                
                // Deshabilitar la fórmula
                const formulaElem = document.querySelector(`.formula-carrera[data-formula="${formula}"]`);
                if (formulaElem) {
                    formulaElem.style.opacity = '0.5';
                    formulaElem.style.pointerEvents = 'none';
                    formulaElem.classList.add('correcta');
                }
                
                // Actualizar puntuación
                puntuacionAnhidridos += 10;
                correctasAnhidridos++;
                intentosAnhidridos++;
                paresRestantesCarrera--;
                
                actualizarEstadisticasAnhidridos();
                
                if (paresRestantesCarrera === 0) {
                    finalizarCarrera(true);
                }
            } else {
                // Incorrecto
                nombre.style.borderColor = '#e74c3c';
                nombre.style.backgroundColor = '#fadbd8';
                
                setTimeout(() => {
                    nombre.style.borderColor = '';
                    nombre.style.backgroundColor = '';
                }, 1000);
                
                intentosAnhidridos++;
                actualizarEstadisticasAnhidridos();
            }
        });
    });
}

function finalizarCarrera(completado) {
    clearInterval(temporizadorCarrera);
    temporizadorCarrera = null;
    
    if (completado) {
        // Bonificación por tiempo
        const bonificacion = Math.max(5, Math.floor(tiempoRestanteCarrera / 5));
        puntuacionAnhidridos += bonificacion;
        
        document.getElementById('mensaje-carrera').innerHTML = `
            🎉 ¡Carrera completada!<br>
            <strong>${puntuacionAnhidridos} puntos</strong><br>
            Tiempo restante: ${tiempoRestanteCarrera}s (${bonificacion} puntos extra)
        `;
        
        reproducirSonido('victoria');
    } else {
        document.getElementById('mensaje-carrera').innerHTML = `
            ⏰ ¡Se acabó el tiempo!<br>
            <strong>${puntuacionAnhidridos} puntos</strong><br>
            ${paresRestantesCarrera} pares restantes
        `;
        
        reproducirSonido('animar');
    }
    
    actualizarEstadisticasAnhidridos();
    guardarProgresoJuegos();
}

function reiniciarCarrera() {
    if (temporizadorCarrera) {
        clearInterval(temporizadorCarrera);
        temporizadorCarrera = null;
    }
    
    document.getElementById('resultado-carrera').style.display = 'none';
    document.getElementById('tablero-carrera').innerHTML = '';
}

// ===== JUEGO 2: MEMORAMA =====

let cartasMemorama = [];
let cartasVolteadas = [];
let parejasEncontradas = 0;
let movimientosMemorama = 0;

function iniciarMemorama() {
    reiniciarMemorama();
    
    // Generar cartas
    cartasMemorama = generarCartasMemorama();
    mostrarCartasMemorama();
    
    document.getElementById('mensaje-memorama').textContent = '¡Encuentra todas las parejas!';
}

function generarCartasMemorama() {
    const noMetales = Object.keys(baseDatosAnhidridos);
    const cartas = [];
    
    // Seleccionar 4 anhídridos diferentes
    const anhídridosSeleccionados = [];
    while (anhídridosSeleccionados.length < 4) {
        const noMetalAleatorio = noMetales[Math.floor(Math.random() * noMetales.length)];
        const noMetal = baseDatosAnhidridos[noMetalAleatorio];
        
        const estadosValidos = noMetal.estados.filter(val => noMetal.formulas[val] && noMetal.nombres[val]);
        if (estadosValidos.length === 0) continue;
        
        const valencia = estadosValidos[Math.floor(Math.random() * estadosValidos.length)];
        const formula = noMetal.formulas[valencia];
        const nombre = noMetal.nombres[valencia].tradicional;
        
        // Evitar duplicados
        if (!anhídridosSeleccionados.some(a => a.formula === formula)) {
            anhídridosSeleccionados.push({ formula, nombre });
        }
    }
    
    // Crear parejas de cartas
    anhídridosSeleccionados.forEach(anhídrido => {
        // Carta con fórmula
        cartas.push({
            tipo: 'formula',
            contenido: anhídrido.formula,
            pareja: anhídrido.nombre
        });
        
        // Carta con nombre
        cartas.push({
            tipo: 'nombre',
            contenido: anhídrido.nombre,
            pareja: anhídrido.formula
        });
    });
    
    // Mezclar cartas
    return cartas.sort(() => Math.random() - 0.5);
}

function mostrarCartasMemorama() {
    const tablero = document.getElementById('tablero-memorama');
    tablero.innerHTML = '';
    
    cartasMemorama.forEach((carta, index) => {
        const div = document.createElement('div');
        div.className = 'carta-memorama';
        div.dataset.index = index;
        div.innerHTML = `<div class="cara-reverso">?</div>`;
        
        div.addEventListener('click', () => voltearCarta(index));
        tablero.appendChild(div);
    });
}

function voltearCarta(index) {
    const carta = cartasMemorama[index];
    const elemento = document.querySelector(`.carta-memorama[data-index="${index}"]`);
    
    if (cartasVolteadas.length >= 2 || cartasVolteadas.includes(index) || elemento.classList.contains('emparejada')) {
        return;
    }
    
    // Mostrar contenido
    elemento.innerHTML = `<div class="cara-frente">${carta.contenido}</div>`;
    elemento.classList.add('volteada');
    cartasVolteadas.push(index);
    
    if (cartasVolteadas.length === 2) {
        movimientosMemorama++;
        document.getElementById('contador-movimientos').textContent = movimientosMemorama;
        
        setTimeout(() => {
            verificarPareja();
        }, 1000);
    }
}

function verificarPareja() {
    const [index1, index2] = cartasVolteadas;
    const carta1 = cartasMemorama[index1];
    const carta2 = cartasMemorama[index2];
    
    const elemento1 = document.querySelector(`.carta-memorama[data-index="${index1}"]`);
    const elemento2 = document.querySelector(`.carta-memorama[data-index="${index2}"]`);
    
    // Verificar si son pareja
    if ((carta1.tipo === 'formula' && carta1.pareja === carta2.contenido) ||
        (carta2.tipo === 'formula' && carta2.pareja === carta1.contenido)) {
        
        // Es pareja
        elemento1.classList.add('emparejada');
        elemento2.classList.add('emparejada');
        
        parejasEncontradas++;
        puntuacionAnhidridos += 5;
        correctasAnhidridos++;
        intentosAnhidridos++;
        
        document.getElementById('contador-parejas').textContent = `${parejasEncontradas}/4`;
        
        if (parejasEncontradas === 4) {
            // Bonificación por pocos movimientos
            if (movimientosMemorama <= 20) {
                puntuacionAnhidridos += 20;
            }
            
            document.getElementById('mensaje-memorama').innerHTML = `
                🎉 ¡Memorama completado!<br>
                <strong>${puntuacionAnhidridos} puntos</strong><br>
                Movimientos: ${movimientosMemorama}
            `;
            
            reproducirSonido('victoria');
        }
        
        actualizarEstadisticasAnhidridos();
    } else {
        // No son pareja, voltear de nuevo
        elemento1.classList.remove('volteada');
        elemento2.classList.remove('volteada');
        elemento1.innerHTML = `<div class="cara-reverso">?</div>`;
        elemento2.innerHTML = `<div class="cara-reverso">?</div>`;
        
        intentosAnhidridos++;
        actualizarEstadisticasAnhidridos();
    }
    
    cartasVolteadas = [];
}

function reiniciarMemorama() {
    cartasVolteadas = [];
    parejasEncontradas = 0;
    movimientosMemorama = 0;
    
    document.getElementById('contador-movimientos').textContent = '0';
    document.getElementById('contador-parejas').textContent = '0/4';
    document.getElementById('resultado-memorama').style.display = 'block';
}

// ===== JUEGO 3: QUIZ DE VELOCIDAD =====

let preguntasQuiz = [];
let preguntaActual = 0;
let puntuacionQuiz = 0;
let temporizadorQuiz = null;
let tiempoQuiz = 30;
let quizActivo = false;

function iniciarQuiz() {
    if (quizActivo) return;
    
    reiniciarQuiz();
    quizActivo = true;
    
    // Generar preguntas
    preguntasQuiz = generarPreguntasQuiz(10);
    preguntaActual = 0;
    
    // Mostrar primera pregunta
    mostrarPreguntaQuiz();
    
    // Iniciar temporizador
    temporizadorQuiz = setInterval(() => {
        tiempoQuiz--;
        document.getElementById('tiempo-quiz').textContent = `${tiempoQuiz}s`;
        document.getElementById('barra-progreso-quiz').style.width = `${(tiempoQuiz / 30) * 100}%`;
        
        if (tiempoQuiz <= 0) {
            finalizarQuiz();
        }
    }, 1000);
    
    document.getElementById('mensaje-quiz').textContent = '¡Responde rápidamente!';
    document.getElementById('btn-pausar').innerHTML = '<i class="fas fa-pause"></i> Pausar';
}

function generarPreguntasQuiz(cantidad) {
    const noMetales = Object.keys(baseDatosAnhidridos);
    const preguntas = [];
    
    while (preguntas.length < cantidad) {
        const noMetalAleatorio = noMetales[Math.floor(Math.random() * noMetales.length)];
        const noMetal = baseDatosAnhidridos[noMetalAleatorio];
        
        const estadosValidos = noMetal.estados.filter(val => noMetal.formulas[val] && noMetal.nombres[val]);
        if (estadosValidos.length === 0) continue;
        
        const valencia = estadosValidos[Math.floor(Math.random() * estadosValidos.length)];
        const formula = noMetal.formulas[valencia];
        const respuestaCorrecta = noMetal.nombres[valencia].tradicional;
        
        // Generar opciones incorrectas
        const opciones = [respuestaCorrecta];
        
        while (opciones.length < 4) {
            const otroNoMetal = baseDatosAnhidridos[noMetales[Math.floor(Math.random() * noMetales.length)]];
            const otrosEstados = otroNoMetal.estados.filter(val => otroNoMetal.nombres[val]);
            
            if (otrosEstados.length > 0) {
                const otraValencia = otrosEstados[Math.floor(Math.random() * otrosEstados.length)];
                const opcion = otroNoMetal.nombres[otraValencia]?.tradicional;
                
                if (opcion && !opciones.includes(opcion)) {
                    opciones.push(opcion);
                }
            }
        }
        
        // Mezclar opciones
        opciones.sort(() => Math.random() - 0.5);
        
        preguntas.push({
            pregunta: `¿Cuál es el nombre tradicional de ${formula}?`,
            opciones: opciones,
            respuesta: respuestaCorrecta
        });
    }
    
    return preguntas;
}

function mostrarPreguntaQuiz() {
    if (preguntaActual >= preguntasQuiz.length) {
        finalizarQuiz();
        return;
    }
    
    const pregunta = preguntasQuiz[preguntaActual];
    
    document.getElementById('texto-pregunta').textContent = pregunta.pregunta;
    
    const opcionesDiv = document.getElementById('opciones-quiz');
    opcionesDiv.innerHTML = '';
    
    pregunta.opciones.forEach((opcion, index) => {
        const div = document.createElement('div');
        div.className = 'opcion-quiz';
        div.textContent = opcion;
        div.dataset.opcion = opcion;
        
        div.addEventListener('click', () => seleccionarOpcionQuiz(opcion));
        opcionesDiv.appendChild(div);
    });
    
    // Actualizar progreso
    const progreso = ((preguntaActual + 1) / preguntasQuiz.length) * 100;
    document.getElementById('barra-progreso-quiz').style.width = `${progreso}%`;
}

function seleccionarOpcionQuiz(opcionSeleccionada) {
    if (!quizActivo) return;
    
    const pregunta = preguntasQuiz[preguntaActual];
    
    // Marcar opción seleccionada
    document.querySelectorAll('.opcion-quiz').forEach(opcion => {
        opcion.classList.remove('seleccionada');
        if (opcion.dataset.opcion === opcionSeleccionada) {
            opcion.classList.add('seleccionada');
        }
    });
    
    // Verificar respuesta
    setTimeout(() => {
        if (opcionSeleccionada === pregunta.respuesta) {
            // Correcto
            const puntos = 15 + Math.max(0, Math.floor(tiempoQuiz / 3));
            puntuacionQuiz += puntos;
            puntuacionAnhidridos += puntos;
            correctasAnhidridos++;
            
            reproducirSonido('correcto');
        } else {
            // Incorrecto
            reproducirSonido('incorrecto');
        }
        
        intentosAnhidridos++;
        preguntaActual++;
        
        // Actualizar estadísticas
        document.getElementById('puntos-quiz').textContent = puntuacionQuiz;
        actualizarEstadisticasAnhidridos();
        
        // Mostrar siguiente pregunta
        if (preguntaActual < preguntasQuiz.length) {
            mostrarPreguntaQuiz();
        } else {
            finalizarQuiz();
        }
    }, 500);
}

function pausarQuiz() {
    if (!quizActivo) return;
    
    if (temporizadorQuiz) {
        clearInterval(temporizadorQuiz);
        temporizadorQuiz = null;
        quizActivo = false;
        document.getElementById('btn-pausar').innerHTML = '<i class="fas fa-play"></i> Continuar';
    } else {
        quizActivo = true;
        temporizadorQuiz = setInterval(() => {
            tiempoQuiz--;
            document.getElementById('tiempo-quiz').textContent = `${tiempoQuiz}s`;
            document.getElementById('barra-progreso-quiz').style.width = `${(tiempoQuiz / 30) * 100}%`;
            
            if (tiempoQuiz <= 0) {
                finalizarQuiz();
            }
        }, 1000);
        document.getElementById('btn-pausar').innerHTML = '<i class="fas fa-pause"></i> Pausar';
    }
}

function finalizarQuiz() {
    if (temporizadorQuiz) {
        clearInterval(temporizadorQuiz);
        temporizadorQuiz = null;
    }
    
    quizActivo = false;
    
    // Calcular puntuación final
    const preguntasCorrectas = Math.round(puntuacionQuiz / 15);
    
    let mensaje = '';
    if (preguntasCorrectas === preguntasQuiz.length) {
        mensaje = `🏆 ¡PERFECTO! ${preguntasCorrectas}/${preguntasQuiz.length} correctas<br>
                  <strong>${puntuacionQuiz} puntos</strong> en el quiz`;
    } else if (preguntasCorrectas >= preguntasQuiz.length / 2) {
        mensaje = `👍 ¡BIEN HECHO! ${preguntasCorrectas}/${preguntasQuiz.length} correctas<br>
                  <strong>${puntuacionQuiz} puntos</strong> en el quiz`;
    } else {
        mensaje = `📚 ¡PRACTICA MÁS! ${preguntasCorrectas}/${preguntasQuiz.length} correctas<br>
                  <strong>${puntuacionQuiz} puntos</strong> en el quiz`;
    }
    
    document.getElementById('mensaje-quiz').innerHTML = mensaje;
    guardarProgresoJuegos();
}

function reiniciarQuiz() {
    if (temporizadorQuiz) {
        clearInterval(temporizadorQuiz);
        temporizadorQuiz = null;
    }
    
    quizActivo = false;
    tiempoQuiz = 30;
    puntuacionQuiz = 0;
    
    document.getElementById('tiempo-quiz').textContent = '30s';
    document.getElementById('puntos-quiz').textContent = '0';
    document.getElementById('barra-progreso-quiz').style.width = '100%';
    document.getElementById('resultado-quiz').style.display = 'block';
}

// ===== FUNCIONES AUXILIARES PARA ANHÍDRIDOS =====

// Guardar progreso de juegos
function guardarProgresoJuegos() {
    if (usuarioLogueado) {
        const progreso = {
            usuario: usuarioLogueado.email,
            fecha: new Date().toISOString(),
            puntuacion: puntuacionAnhidridos,
            correctas: correctasAnhidridos,
            intentos: intentosAnhidridos,
            juegosCompletados: juegosCompletadosAnhidridos
        };
        
        localStorage.setItem(`progresoJuegosAnhidridos_${usuarioLogueado.email}`, JSON.stringify(progreso));
    }
}

// Navegación por secciones en página de anhídridos
function irASeccionAnhidridos(idSeccion) {
    const seccion = document.getElementById(idSeccion);
    if (seccion) {
        seccion.scrollIntoView({ behavior: 'smooth' });
        
        // Actualizar navegación activa
        document.querySelectorAll('#anhidridosPage .nav-link').forEach(link => {
            link.classList.remove('active');
        });
        document.querySelector(`#anhidridosPage a[href="#${idSeccion}"]`).classList.add('active');
    }
}

// Funciones de recursos para anhídridos
function descargarPDFAnhidridos() {
    mostrarNotificacion('📄 Preparando PDF de la lección de anhídridos...', 'info');
    
    setTimeout(() => {
        mostrarNotificacion('✅ PDF de anhídridos listo para descargar (simulado)', 'exito');
    }, 1500);
}

function imprimirPaginaAnhidridos() {
    window.print();
}

function mostrarMasEjemplosAnhidridos() {
    const ejemplosHTML = `
        <div class="ejemplos-contenido">
            <h3><i class="fas fa-list"></i> Más Ejemplos de Anhídridos</h3>
            <div class="lista-ejemplos-anhidridos">
                ${Object.entries(baseDatosAnhidridos).map(([simbolo, noMetal]) => `
                    <div class="ejemplo-completo">
                        <div class="encabezado-ejemplo">
                            <span class="simbolo-ejemplo">${simbolo}</span>
                            <span class="nombre-ejemplo">${noMetal.nombre}</span>
                        </div>
                        <div class="anhidridos-ejemplo">
                            ${noMetal.estados.filter(val => noMetal.formulas[val]).map(valencia => {
                                const formula = noMetal.formulas[valencia];
                                const nombre = noMetal.nombres[valencia]?.tradicional || 'No disponible';
                                return `
                                    <div class="anhidrido-item">
                                        <span class="formula-anhidrido">${formula}</span>
                                        <span class="nombre-anhidrido">${nombre}</span>
                                        <span class="valencia-anhidrido">${noMetal.simbolo}${valencia > 0 ? '⁺' : '⁻'}${Math.abs(valencia)}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
            <button onclick="cerrarEjemplosAnhidridos()" class="btn-cerrar-ejemplos">Cerrar</button>
        </div>
    `;
    
    const overlay = document.createElement('div');
    overlay.id = 'ejemplos-anhidridos-overlay';
    overlay.innerHTML = ejemplosHTML;
    document.body.appendChild(overlay);
    
    // Añadir estilos
    const estilos = document.createElement('style');
    estilos.textContent = `
        #ejemplos-anhidridos-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            padding: 20px;
        }
        .lista-ejemplos-anhidridos {
            max-height: 60vh;
            overflow-y: auto;
            margin-bottom: 20px;
        }
        .anhidrido-item {
            background: #2c3e50;
            color: white;
            padding: 15px;
            margin: 10px 0;
            border-radius: 8px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .formula-anhidrido {
            font-family: 'Courier New', monospace;
            font-weight: bold;
            font-size: 1.3rem;
        }
        .nombre-anhidrido {
            flex: 1;
            margin: 0 20px;
        }
        .valencia-anhidrido {
            font-family: 'Courier New', monospace;
            font-weight: bold;
        }
    `;
    document.head.appendChild(estilos);
}

function cerrarEjemplosAnhidridos() {
    const overlay = document.getElementById('ejemplos-anhidridos-overlay');
    if (overlay) overlay.remove();
}

// ===== CALCULADORA DE MASA MOLECULAR =====

// (TODO EL CÓDIGO DE LA CALCULADORA DE MASA MOLECULAR SE MANTIENE IGUAL)

// ===== SISTEMA DE PRÁCTICA INTERACTIVA (ÓXIDOS) =====

// (TODO EL CÓDIGO DE LA PRÁCTICA DE ÓXIDOS SE MANTIENE IGUAL)

// ===== GENERADOR DE ÓXIDOS =====

// (TODO EL CÓDIGO DEL GENERADOR DE ÓXIDOS SE MANTIENE IGUAL)

// ===== SISTEMA DE SONIDOS =====

// (TODO EL CÓDIGO DE SONIDOS SE MANTIENE IGUAL)

// ===== SISTEMA DE NOTIFICACIONES =====
function mostrarNotificacion(mensaje, tipo = 'info') {
    // Eliminar notificación anterior si existe
    const notificacionAnterior = document.querySelector('.notificacion');
    if (notificacionAnterior) {
        notificacionAnterior.remove();
    }
    
    // Determinar colores según tipo
    let colorFondo, colorTexto, icono;
    
    switch(tipo) {
        case 'exito':
            colorFondo = '#2ecc71';
            colorTexto = 'white';
            icono = 'fas fa-check-circle';
            break;
        case 'error':
            colorFondo = '#e74c3c';
            colorTexto = 'white';
            icono = 'fas fa-exclamation-circle';
            break;
        case 'advertencia':
            colorFondo = '#f39c12';
            colorTexto = 'white';
            icono = 'fas fa-exclamation-triangle';
            break;
        case 'info':
        default:
            colorFondo = '#3498db';
            colorTexto = 'white';
            icono = 'fas fa-info-circle';
    }
    
    // Crear notificación
    const notificacion = document.createElement('div');
    notificacion.className = 'notificacion';
    notificacion.innerHTML = `
        <i class="${icono}"></i>
        <span>${mensaje}</span>
    `;
    
    // Estilos de la notificación
    notificacion.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${colorFondo};
        color: ${colorTexto};
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        gap: 12px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
        max-width: 400px;
        font-weight: 500;
    `;
    
    document.body.appendChild(notificacion);
    
    // Auto-eliminar después de 4 segundos
    setTimeout(() => {
        notificacion.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.remove();
            }
        }, 300);
    }, 4000);
}

// ===== INICIALIZACIÓN DE LA PÁGINA =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('=== PLATAFORMA DE QUÍMICA INICIALIZADA ===');
    
    // 1. Verificar si hay usuario logueado
    const usuarioGuardado = localStorage.getItem('usuarioQuimica');
    if (usuarioGuardado) {
        usuarioLogueado = JSON.parse(usuarioGuardado);
        actualizarInterfazUsuarioHome();
    }
    
    // 2. Configurar navegación principal
    document.querySelectorAll('.nav-main-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('href').substring(1);
            navegarA(pageId);
        });
    });
    
    // 3. Configurar año actual en el footer
    const yearElement = document.querySelector('.copyright');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2026', currentYear);
    }
    
    // 4. Configurar eventos para la calculadora
    const formulaInput = document.getElementById('formula-input');
    if (formulaInput) {
        formulaInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                calcularMasaMolecular();
            }
        });
    }
    
    // 5. Cargar historial de cálculos
    cargarHistorialCalculos();
    
    // 6. Mensaje de bienvenida inicial
    setTimeout(() => {
        mostrarNotificacion('👋 ¡Bienvenido a La Molécula Nerd! Explora nuestras herramientas de química.', 'info');
    }, 1000);
    
    console.log('=== TODO CONFIGURADO CORRECTAMENTE ===');
});

// ===== EXPORTAR FUNCIONES PARA HTML =====
// Funciones para anhídridos
window.generarAnhidrido = generarAnhidrido;
window.cargarEjemploAnhidrido = cargarEjemploAnhidrido;
window.copiarResultadoAnhidrido = copiarResultadoAnhidrido;
window.reiniciarJuegosAnhidridos = reiniciarJuegosAnhidridos;
window.mostrarAyudaAnhidridos = mostrarAyudaAnhidridos;
window.verRespuestasAnhidridos = verRespuestasAnhidridos;
window.iniciarCarrera = iniciarCarrera;
window.iniciarMemorama = iniciarMemorama;
window.iniciarQuiz = iniciarQuiz;
window.pausarQuiz = pausarQuiz;
window.descargarPDFAnhidridos = descargarPDFAnhidridos;
window.imprimirPaginaAnhidridos = imprimirPaginaAnhidridos;
window.mostrarMasEjemplosAnhidridos = mostrarMasEjemplosAnhidridos;

// Funciones existentes (se mantienen)
window.navegarA = navegarA;
window.seleccionarOpcion = seleccionarOpcion;
window.reiniciarPractica = reiniciarPractica;
window.mostrarAyuda = mostrarAyuda;
window.verRespuestas = verRespuestas;
window.generarOxido = generarOxido;
window.cargarEjemplo = cargarEjemplo;
window.copiarResultado = copiarResultado;
window.irASeccion = irASeccion;
window.descargarPDF = descargarPDF;
window.imprimirPagina = imprimirPagina;
window.mostrarMasEjemplos = mostrarMasEjemplos;
window.mostrarFormulario = mostrarFormulario;
window.mostrarLogin = mostrarLogin;
window.mostrarRegister = mostrarRegister;
window.cerrarLogin = cerrarLogin;
window.cerrarRegister = cerrarRegister;
window.togglePassword = togglePassword;
window.cerrarSesion = cerrarSesion;

// Funciones de la calculadora
window.insertarEjemplo = insertarEjemplo;
window.limpiarCalculadora = limpiarCalculadora;
window.calcularMasaMolecular = calcularMasaMolecular;
window.mostrarDetallesCalculo = mostrarDetallesCalculo;
window.copiarResultadoMasa = copiarResultadoMasa;
window.limpiarHistorial = limpiarHistorial;
window.exportarHistorial = exportarHistorial;
window.cargarCalculoDesdeHistorial = cargarCalculoDesdeHistorial;