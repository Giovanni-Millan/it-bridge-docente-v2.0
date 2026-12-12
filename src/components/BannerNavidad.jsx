/*
 * BANNER DE NAVIDAD (temporal) arriba del Panel de Bienvenida.
 * Se apaga junto con la nieve y las luces: NAVIDAD_ACTIVA = false
 * en src/components/DecoracionNavidad.jsx. Ver ARQUITECTURA_SISTEMA.md §13.
 *
 * Al pasar el mouse (o tocarlo en celular): el banner se eleva, cruza un
 * destello, las esferas se sacuden, la estrella gira y la nieve se mueve.
 */
import { NAVIDAD_ACTIVA } from "./DecoracionNavidad.jsx";

const ESTILOS = `
.banner-navidad{transition:transform .45s cubic-bezier(.2,.8,.2,1),box-shadow .45s ease}
.banner-navidad-nieve{transition:background-position 3s ease-out,opacity .6s ease}
.banner-navidad-destello{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(105deg,transparent 35%,rgba(253,230,138,.16) 50%,transparent 65%);
  transform:translateX(-110%)}
.banner-navidad-liston{transition:width .45s cubic-bezier(.2,.8,.2,1)}

/* Reposo: las esferas se mecen suave, los brillos titilan */
.banner-navidad-esfera{animation:banner-navidad-mecer 5s ease-in-out infinite}
.banner-navidad-esfera.b{animation-delay:-1.7s;animation-duration:6s}
.banner-navidad-esfera.c{animation-delay:-3.1s;animation-duration:5.5s}
@keyframes banner-navidad-mecer{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg)}}
.banner-navidad-brillo{animation:banner-navidad-titilar 2.8s ease-in-out infinite}
@keyframes banner-navidad-titilar{0%,100%{opacity:.35}50%{opacity:1}}
.banner-navidad-estrella{transform-box:fill-box;transform-origin:center;
  transition:transform .8s cubic-bezier(.3,1.6,.5,1)}

/* Hover / toque */
.banner-navidad:hover,.banner-navidad:active{transform:translateY(-4px);
  box-shadow:0 18px 40px -12px rgba(20,83,45,.55),0 0 0 1px rgba(242,193,78,.35)}
.banner-navidad:hover .banner-navidad-destello,
.banner-navidad:active .banner-navidad-destello{animation:banner-navidad-barrer 1.1s ease-out}
@keyframes banner-navidad-barrer{to{transform:translateX(110%)}}
.banner-navidad:hover .banner-navidad-nieve,
.banner-navidad:active .banner-navidad-nieve{background-position:6px 44px;opacity:.13}
.banner-navidad:hover .banner-navidad-liston{width:10px}
.banner-navidad:hover .banner-navidad-sacudir,
.banner-navidad:active .banner-navidad-sacudir{animation:banner-navidad-sacudir 1.3s ease-out}
.banner-navidad:hover .banner-navidad-sacudir.b{animation-delay:.08s}
.banner-navidad:hover .banner-navidad-sacudir.c{animation-delay:.16s}
@keyframes banner-navidad-sacudir{
  0%{transform:rotate(0)}15%{transform:rotate(16deg)}32%{transform:rotate(-12deg)}
  50%{transform:rotate(8deg)}68%{transform:rotate(-4deg)}84%{transform:rotate(2deg)}100%{transform:rotate(0)}}
.banner-navidad:hover .banner-navidad-estrella,
.banner-navidad:active .banner-navidad-estrella{transform:rotate(144deg) scale(1.45)}

@media (prefers-reduced-motion:reduce){
  .banner-navidad,.banner-navidad *{animation:none!important;transition:none!important}
  .banner-navidad:hover,.banner-navidad:active{transform:none}}
@media print{.banner-navidad{display:none}}
`;

// Esferas colgantes: [x, largo del hilo, radio, color, clase]
const ESFERAS = [
  [40, 34, 13, "#dc2626", ""],
  [92, 58, 10, "#f2c14e", "b"],
  [140, 24, 8, "#f8fafc", "c"],
];

export default function BannerNavidad({ nombre }) {
  if (!NAVIDAD_ACTIVA) return null;

  return (
    <section
      className="banner-navidad relative overflow-hidden rounded-2xl mb-6 shadow-lg"
      style={{ background: "linear-gradient(115deg,#0f3d2e 0%,#14532d 55%,#166534 100%)" }}
      // Necesario para que :active funcione al tocar en iPhone
      onTouchStart={() => {}}
    >
      <style>{ESTILOS}</style>

      {/* Franja roja con filete dorado, como liston de regalo */}
      <div className="banner-navidad-liston absolute inset-y-0 left-0 w-1.5 bg-red-600" aria-hidden="true">
        <div className="absolute inset-y-0 right-0 w-px translate-x-full bg-amber-300/70" />
      </div>

      {/* Puntos de nieve muy tenues */}
      <div
        className="banner-navidad-nieve absolute inset-0 opacity-[0.07] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(#fff 1px,transparent 1.5px)",
          backgroundSize: "22px 22px",
          backgroundPosition: "0 0",
        }}
      />

      {/* Destello que cruza al pasar el mouse */}
      <div className="banner-navidad-destello" aria-hidden="true" />

      <div className="relative flex flex-col items-center text-center gap-1 px-6 pt-1 pb-6 sm:flex-row sm:items-center sm:justify-between sm:text-left sm:gap-6 sm:pl-8 sm:pr-10 sm:py-6">
        <div className="min-w-0 order-2 sm:order-1">
          <p className="text-amber-300 text-[10px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-[0.22em] uppercase">
            Instituto Tecnológico Bridge
          </p>
          <h2 className="mt-1.5 text-white text-xl sm:text-2xl lg:text-3xl font-bold leading-tight break-words">
            ¡Feliz Navidad{nombre ? `, ${nombre}` : ""}!
          </h2>
          <p className="mt-2 text-emerald-50/85 text-sm sm:text-base max-w-2xl">
            Gracias por tu entrega y por inspirar a nuestros estudiantes este año.
            Te deseamos unas fiestas llenas de paz y un próspero 2027.
          </p>
        </div>

        {/* Esferas colgantes y estrella: arriba y centradas en celular, a la derecha en pantallas grandes */}
        <svg
          className="order-1 sm:order-2 flex-none w-[120px] h-[69px] sm:w-[180px] sm:h-[104px] -mt-1 sm:mt-0"
          viewBox="0 0 180 104"
          aria-hidden="true"
        >
          {ESFERAS.map(([x, hilo, r, color, clase]) => (
            <g
              key={x}
              className={`banner-navidad-esfera ${clase}`}
              style={{ transformBox: "view-box", transformOrigin: `${x}px 0px` }}
            >
              <g
                className={`banner-navidad-sacudir ${clase}`}
                style={{ transformBox: "view-box", transformOrigin: `${x}px 0px` }}
              >
                <line x1={x} y1="-4" x2={x} y2={hilo} stroke="#f2c14e" strokeOpacity="0.55" strokeWidth="1" />
                <rect x={x - 3} y={hilo - 1} width="6" height="5" rx="1" fill="#f2c14e" />
                <circle cx={x} cy={hilo + 4 + r} r={r} fill={color} />
                <circle cx={x - r * 0.35} cy={hilo + 4 + r * 0.6} r={r * 0.28} fill="#fff" opacity="0.45" />
              </g>
            </g>
          ))}
          <g className="banner-navidad-brillo">
            <path
              className="banner-navidad-estrella"
              d="M165 72 l2.2 5.6 5.8.4-4.5 3.7 1.5 5.7-5-3.2-5 3.2 1.5-5.7-4.5-3.7 5.8-.4z"
              fill="#f2c14e"
            />
          </g>
          <circle className="banner-navidad-brillo" cx="118" cy="90" r="1.6" fill="#fde68a" style={{ animationDelay: "-1.2s" }} />
          <circle className="banner-navidad-brillo" cx="12" cy="86" r="1.3" fill="#fde68a" style={{ animationDelay: "-0.6s" }} />
        </svg>
      </div>
    </section>
  );
}
