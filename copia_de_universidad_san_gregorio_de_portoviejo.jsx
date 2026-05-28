import { useState } from "react";

export default function PaginaUniversitaria() {
  const [mostrarCampus, setMostrarCampus] = useState(false);
  const [usuarioActivo, setUsuarioActivo] = useState(null);
  const usuariosEstudiantes = [
    {
      cedula: "1314559855",
      nombre: "Shiarik Estefanía Andrade Solórzano",
      contrasena: "Shiarik2026",
    },
    {
      cedula: "1309876543",
      nombre: "María López",
      contrasena: "USGP2026",
    },
  ];

  const usuariosDocentes = [
    {
      cedula: "1311111111",
      nombre: "Carlos Mendoza",
      contrasena: "Docente2026",
    },
    {
      cedula: "1322222222",
      nombre: "Ana García",
      contrasena: "ProfesorUSGP",
    },
  ];

  const iniciarSesion = (tipo, cedula, contrasena) => {
    const usuarios = tipo === "estudiante"
      ? usuariosEstudiantes
      : usuariosDocentes;

    const usuarioValido = usuarios.find(
      (u) => u.cedula === cedula && u.contrasena === contrasena
    );

    if (usuarioValido) {
      alert(`Bienvenido ${usuarioValido.nombre}`);
      setUsuarioActivo(usuarioValido);
      setMostrarCampus(true);

      setTimeout(() => {
        const seccion = document.getElementById("campus-estudiantil");
        if (seccion) {
          seccion.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      alert("Correo o contraseña incorrectos");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
      {/* Encabezado */}
      <header className="bg-red-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/08/Universidad_San_Gregorio_de_Portoviejo_logo.png"
              alt="Logo Universidad"
              className="w-16 h-16 object-contain bg-white rounded-full p-1"
            />
            <h1 className="text-2xl md:text-3xl font-bold">
              UNIVERSIDAD SAN GREGORIO DE PORTOVIEJO
            </h1>
          </div>
          <nav className="space-x-4 text-lg flex items-center">
            <a href="#inicio" className="hover:text-yellow-400">Inicio</a>
            <a href="#carreras" className="hover:text-yellow-400">Carreras</a>
            <a href="#nosotros" className="hover:text-yellow-400">Nosotros</a>

            <button
              onClick={() => {
                const login = document.getElementById("login");
                if (login) {
                  login.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-yellow-500 text-black px-4 py-2 rounded-xl font-semibold hover:bg-yellow-600 transition"
            >
              Campus Virtual
            </button>

            {mostrarCampus && (
              <button
                onClick={() => {
                  const campus = document.getElementById("campus-estudiantil");
                  if (campus) {
                    campus.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="bg-white text-red-900 px-4 py-2 rounded-xl font-semibold hover:bg-gray-200 transition"
              >
                Campus Estudiantil
              </button>
            )}
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="relative bg-cover bg-center h-[500px] flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1400&auto=format&fit=crop')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative text-center text-white px-4">
          <h2 className="text-5xl font-extrabold mb-4">
            Bienvenido a la Universidad San Gregorio de Portoviejo
          </h2>
          <p className="text-xl max-w-2xl mx-auto mb-6">
            Formando profesionales líderes con excelencia académica, innovación y compromiso social en el corazón de Manabí.
          </p>
          <button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-2xl shadow-lg transition">
            Conoce más
          </button>
        </div>
      </section>

      {/* Carreras */}
      <section id="carreras" className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-4xl font-bold text-center mb-12 text-red-900">
          Nuestras Carreras
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-3 bg-red-50 border border-red-200 rounded-3xl p-6 text-center mb-4">
            <h4 className="text-3xl font-bold text-red-900 mb-3">
              Más de 40 carreras universitarias
            </h4>
            <p className="text-lg text-gray-700">
              La Universidad San Gregorio de Portoviejo ofrece una amplia oferta académica en áreas de salud, ingeniería, ciencias sociales, administración, educación y tecnología.
            </p>
          </div>
          {[
            {
              titulo: "Medicina",
              descripcion:
                "Forma profesionales capacitados para la prevención, diagnóstico y tratamiento de enfermedades.",
            },
            {
              titulo: "Enfermería",
              descripcion:
                "Prepara especialistas en el cuidado integral de pacientes y atención hospitalaria.",
            },
            {
              titulo: "Odontología",
              descripcion:
                "Desarrolla conocimientos en salud oral, prevención y tratamientos odontológicos modernos.",
            },
            {
              titulo: "Cosmetología",
              descripcion:
                "Forma profesionales especializados en estética, cuidado facial, corporal y tratamientos de belleza modernos.",
            },
            {
              titulo: "Nutrición y Dietética",
              descripcion:
                "Forma expertos en alimentación saludable y planificación nutricional.",
            },
            {
              titulo: "Fisioterapia",
              descripcion:
                "Forma profesionales especializados en rehabilitación física, terapia manual y recuperación funcional de pacientes.",
            },
            {
              titulo: "Fonoaudiología",
              descripcion:
                "Forma profesionales especializados en la prevención, evaluación y tratamiento de trastornos de la comunicación, lenguaje, audición y voz.",
            },
          ].map((carrera, index) => (
            <div
              key={index}
              onClick={() => {
                const login = document.getElementById("login");
                if (login) {
                  login.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="bg-white rounded-3xl shadow-lg p-8 hover:scale-105 hover:shadow-2xl transition cursor-pointer"
            >
              <h4 className="text-2xl font-bold text-red-800 mb-4">
                {carrera.titulo}
              </h4>
              <p className="text-gray-600">{carrera.descripcion}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Nosotros */}
      <section id="nosotros" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <img
            src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=1200&auto=format&fit=crop"
            alt="Campus universitario"
            className="rounded-3xl shadow-xl"
          />

          <div>
            <h3 className="text-4xl font-bold text-red-900 mb-6">
              Sobre Nosotros
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Somos una institución comprometida con la educación de calidad,
              brindando oportunidades de crecimiento académico y profesional a
              nuestros estudiantes.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Contamos con docentes altamente capacitados, laboratorios modernos
              y programas académicos actualizados para enfrentar los retos del
              futuro.
            </p>
          </div>
        </div>
      </section>

      {/* Admisiones */}
      <section id="admisiones" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-4xl font-bold text-center text-red-900 mb-12">
            Proceso de Admisiones
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-100 rounded-3xl p-8 shadow-lg text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-red-900 mb-4">1</div>
              <h4 className="text-2xl font-bold mb-3">Registro</h4>
              <p className="text-gray-600">
                Completa el formulario de inscripción con tus datos personales y académicos.
              </p>
            </div>

            <div className="bg-gray-100 rounded-3xl p-8 shadow-lg text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-red-900 mb-4">2</div>
              <h4 className="text-2xl font-bold mb-3">Evaluación</h4>
              <p className="text-gray-600">
                Participa en el proceso de evaluación académica y entrevista institucional.
              </p>
            </div>

            <div className="bg-gray-100 rounded-3xl p-8 shadow-lg text-center hover:scale-105 transition">
              <div className="text-5xl font-bold text-red-900 mb-4">3</div>
              <h4 className="text-2xl font-bold mb-3">Matriculación</h4>
              <p className="text-gray-600">
                Finaliza tu proceso de admisión y forma parte de nuestra comunidad universitaria.
              </p>
            </div>
            </div>
        </div>
      </section>

      <section className="bg-red-900 text-white py-16 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          <div>
            <h4 className="text-5xl font-bold">40+</h4>
            <p className="mt-2 text-lg">Carreras de grado y posgrado</p>
          </div>
          <div>
            <h4 className="text-5xl font-bold">5000+</h4>
            <p className="mt-2 text-lg">Estudiantes</p>
          </div>
          <div>
            <h4 className="text-5xl font-bold">120+</h4>
            <p className="mt-2 text-lg">Docentes</p>
          </div>
          <div>
            <h4 className="text-5xl font-bold">25</h4>
            <p className="mt-2 text-lg">Años de experiencia</p>
          </div>
        </div>
      </section>

      {/* Login */}
      <section id="login" className="py-16 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-4xl font-bold text-center text-red-900 mb-12">
            Campus Virtual
          </h3>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="bg-gray-100 rounded-3xl shadow-xl p-10">
              <h4 className="text-3xl font-bold text-red-900 mb-6 text-center">
                Estudiantes
              </h4>

              <form
                className="grid gap-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const cedula = e.target[0].value;
                  const contrasena = e.target[1].value;
                  iniciarSesion("estudiante", cedula, contrasena);
                }}
              >
                <input
                  type="text"
                  placeholder="Número de cédula"
                  className="border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />

                <input
                  type="password"
                  placeholder="Contraseña"
                  className="border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />

                <button className="bg-red-900 hover:bg-red-800 text-white py-3 rounded-2xl text-lg font-semibold transition">
                  Ingresar como Estudiante
                </button>
              </form>

              <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-gray-700">
                <p className="font-bold text-red-900 mb-2">Usuarios de prueba:</p>
                <p>1314559855 / Shiarik2026</p>
                <p>1309876543 / USGP2026</p>
              </div>
            </div>

            <div className="bg-gray-100 rounded-3xl shadow-xl p-10">
              <h4 className="text-3xl font-bold text-red-900 mb-6 text-center">
                Docentes
              </h4>

              <form
                className="grid gap-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  const cedula = e.target[0].value;
                  const contrasena = e.target[1].value;
                  iniciarSesion("docente", cedula, contrasena);
                }}
              >
                <input
                  type="text"
                  placeholder="Número de cédula"
                  className="border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />

                <input
                  type="password"
                  placeholder="Contraseña"
                  className="border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                />

                <button className="bg-red-900 hover:bg-red-800 text-white py-3 rounded-2xl text-lg font-semibold transition">
                  Ingresar como Docente
                </button>
              </form>

              <div className="mt-6 bg-red-50 border border-red-200 rounded-2xl p-4 text-sm text-gray-700">
                <p className="font-bold text-red-900 mb-2">Usuarios de prueba:</p>
                <p>1311111111 / Docente2026</p>
                <p>1322222222 / ProfesorUSGP</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {mostrarCampus && (
      <section id="campus-estudiantil" className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl font-bold text-center text-red-900 mb-12">
            Campus Estudiantil
          </h3>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl shadow-xl p-8 lg:col-span-3">
              <h4 className="text-2xl font-bold text-red-900 mb-6">
                Información del Estudiante
              </h4>

              <div className="grid md:grid-cols-2 gap-6 text-gray-700 text-lg">
                <p><span className="font-bold">Nombre:</span> {usuarioActivo?.nombre}</p>
                <p><span className="font-bold">Carrera:</span> Medicina</p>
                <p><span className="font-bold">Semestre:</span> Quinto Semestre</p>
                <p><span className="font-bold">Estado:</span> Activo</p>
              </div>
            </div>

          <div className="mt-12 bg-white rounded-3xl shadow-xl p-8">
            <h4 className="text-2xl font-bold text-red-900 mb-8">
              Materias y Docentes
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-red-900 text-white">
                    <th className="p-4 rounded-tl-2xl">Materia</th>
                    <th className="p-4 rounded-tr-2xl">Docente</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Propedéutica y Semiología Médica</td>
                    <td className="p-4">Dra. Zulema Ávila</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Práctica Clínica I</td>
                    <td className="p-4">Dr. Andrés Moreno</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Gestión en Salud</td>
                    <td className="p-4">Dr. Freddy Saldarriaga</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Medicina Natural Tradicional y Ancestral</td>
                    <td className="p-4">Dr. Felipe Abreu</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Radiología</td>
                    <td className="p-4">Dr. Richard W. Pinargote</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Medicina Tropical</td>
                    <td className="p-4">Dra. María del Carmen Menéndez</td>
                  </tr>

                  <tr className="hover:bg-gray-50">
                    <td className="p-4">Redacción Científica II</td>
                    <td className="p-4">Lic. Mario García PhD</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 grid lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-red-900 mb-6">
                Tareas Académicas
              </h4>

              <div className="space-y-5">
                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Propedéutica y Semiología Médica
                  </h5>
                  <p className="text-gray-700">
                    Elaborar historia clínica completa con exploración física detallada.
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-sm text-gray-500">
                      Fecha de entrega: 15 de junio de 2026
                    </p>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Enviado
                    </span>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Radiología
                  </h5>
                  <p className="text-gray-700">
                    Análisis e interpretación de radiografías torácicas clínicas.
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-sm text-gray-500">
                      Fecha de entrega: 18 de junio de 2026
                    </p>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Enviado
                    </span>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Medicina Tropical
                  </h5>
                  <p className="text-gray-700">
                    Investigación sobre enfermedades endémicas en Ecuador.
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-sm text-gray-500">
                      Fecha de entrega: 20 de junio de 2026
                    </p>
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Enviado
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-red-900 mb-6">
                Lecciones y Evaluaciones
              </h4>

              <div className="space-y-5">
                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Gestión en Salud
                  </h5>
                  <p className="text-gray-700">
                    Lección sobre administración hospitalaria y sistemas de salud.
                  </p>
                  <span className="inline-block mt-3 bg-yellow-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
                    Próxima evaluación
                  </span>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Medicina Natural Tradicional y Ancestral
                  </h5>
                  <p className="text-gray-700">
                    Evaluación oral sobre plantas medicinales ancestrales.
                  </p>
                  <span className="inline-block mt-3 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Programada
                  </span>
                </div>

                <div className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg transition">
                  <h5 className="text-xl font-semibold text-red-800 mb-2">
                    Redacción Científica II
                  </h5>
                  <p className="text-gray-700">
                    Elaboración de artículo científico con normas APA séptima edición.
                  </p>
                  <span className="inline-block mt-3 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    En desarrollo
                  </span>
                </div>
              </div>
            </div>
            </div>
          </div>

          <div className="mt-12 bg-white rounded-3xl shadow-xl p-8">
            <h4 className="text-2xl font-bold text-red-900 mb-8">
              Calificaciones del Primer Parcial
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-red-900 text-white">
                    <th className="p-4 rounded-tl-2xl">Materia</th>
                    <th className="p-4">Avance</th>
                    <th className="p-4">Nota Actual</th>
                    <th className="p-4 rounded-tr-2xl">Estado</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Propedéutica y Semiología Médica</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">5.40</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Práctica Clínica I</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">6.10</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Gestión en Salud</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">5.90</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Radiología</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">6.40</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>

                  <tr className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="p-4">Medicina Tropical</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">5.80</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>

                  <tr className="hover:bg-gray-50">
                    <td className="p-4">Redacción Científica II</td>
                    <td className="p-4">50%</td>
                    <td className="p-4 font-bold text-red-700">6.00</td>
                    <td className="p-4 text-red-600 font-semibold">Reprobando</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Footer */}
      <footer className="bg-red-950 text-white py-6 text-center">
        <p>
          © 2026 Universidad Futuro — Todos los derechos reservados.
        </p>
      </footer>
    </div>
  );
}
