import React, { useState, useEffect, useCallback, useMemo } from 'react';
import useMeasure from 'react-use-measure';
import { useTransition, animated, useSpringRef } from '@react-spring/web';
import {
  Sofa,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Camera,
  X,
  Layers,
  ChevronDown,
  MapPin,
  Clock,
  Navigation,
  PhoneCall,
  Palette,
  Truck,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';

const WHATSAPP_NUMBER = '5493571000000'; // Reemplazar por número real con código de país
const INSTAGRAM_URL = 'https://www.instagram.com/'; // Reemplazar por el perfil real de Instagram
const AUTOPLAY_MS = 7000;
const MASONRY_SHUFFLE_MS = 15000;
const MASONRY_VISIBLE_COUNT = 12; // Cantidad visible a la vez cuando está en "Todos" (útil si cargás 50+)

const WORKSHOP_INFO = {
  address: 'Justiniano Posse 2443',
  schedule: 'Lunes a Sábados de 8:00 a 13:00 y de 16:00 a 21:00',
  zone: 'Río Tercero y alrededores',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Justiniano Posse 2443, Río Tercero, Córdoba'
  )}`,
};

const HERO_BG_IMAGE =
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1800&q=80';

const CATEGORIES = [
  'Todos',
  'Sillones',
  'Volantes de autos',
  'Asientos de motos',
  'Butacas de autos',
];

const HOW_WE_WORK = [
  {
    step: '01',
    title: 'Presupuesto y fotos',
    description:
      'El cliente pide presupuesto al número de teléfono; muchas veces es necesario enviar fotos para evaluar el estado actual de la pieza.',
    icon: PhoneCall,
  },
  {
    step: '02',
    title: 'Selección de materiales',
    description:
      'Se ofrece una amplia variedad de telas, cuerinas, cuero, espumas y demás insumos según el uso y el estilo buscado.',
    icon: Palette,
  },
  {
    step: '03',
    title: 'Pedido a Córdoba capital',
    description:
      'Una vez elegidos los materiales, se piden con un proveedor a Córdoba capital, por lo que el pedido puede demorar un poco.',
    icon: Truck,
  },
  {
    step: '04',
    title: 'Trabajo y entrega',
    description:
      'Con el material en taller se realiza el trabajo y, una vez listo, se contacta al cliente para coordinar la entrega.',
    icon: CheckCircle2,
  },
];

const SLIDES = [
  {
    title: 'Sillones',
    phrase:
      'Renovamos sillones y sofás con espuma de alta densidad y telas pensadas para el uso diario.',
    image: '/img/sillones.png',
  },
  {
    title: 'Volantes de autos',
    phrase:
      'Retapizado artesanal con costuras prolijas y agarre firme para devolverle el tacto original.',
    image: '/img/volantes.png',
  },
  {
    title: 'Asientos de motos',
    phrase:
      'Comodidad y resistencia al sol, la lluvia y los kilómetros, adaptados al estilo de tu moto.',
    image: '/img/motos.png',
  },
  {
    title: 'Butacas de autos',
    phrase:
      'Recuperamos laterales gastados, rellenos y tapizados completos para el interior de tu vehículo.',
    image: '/img/butacas.png',
  },
];

// Podés agregar acá todos los trabajos que quieras (12, 30, 50 o más)
const COMPLETED_WORKS = [
  {
    id: 'asiento-8',
    title: 'Asiento de moto negro clásico con franjas horizontales',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento8.webp',
    height: 350,
    description:
      'Tapizado de asiento de moto en tono negro sobrio con franjas o nervaduras horizontales acolchadas a lo largo de la superficie y terminación prolija en los laterales.',
    materials:
      'Eco-cuero o cuerina negra de alta resistencia, espuma conformada e hilo reforzado.',
  },
  {
    id: 'asiento-7',
    title: 'Asiento de moto negro y verde lima con franjas central',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento7.png',
    height: 350,
    description:
      'Tapizado deportivo de asiento de moto en base negra con sector central acolchado en franjas verde lima, vivo contrastado y pespunte claro en los laterales.',
    materials:
      'Cuerina o eco-cuero negro y verde lima, vivo verde, espuma conformada e hilo claro reforzado.',
  },
  {
    id: 'asiento-6',
    title: 'Asiento de moto negro con franjas y costura contraste',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento6.webp',
    height: 350,
    description:
      'Tapizado de asiento de moto en tono negro con franjas horizontales mullidas, costura en contraste a lo largo de las líneas y borde liso perimetral.',
    materials:
      'Eco-cuero negro texturado, espuma de confort e hilo contrastado de alta tenacidad.',
  },
  {
    id: 'asiento-5',
    title: 'Asiento de moto rojo ladrillo con costuras prolijas',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento5.jpg',
    height: 350,
    description:
      'Tapizado integral de asiento de moto en tono rojo ladrillo o terracota con superficie texturada, división de plaza con costura doble y borde perimetral definido.',
    materials:
      'Material sintético texturado rojo ladrillo resistente a la intemperie e hilo reforzado.',
  },
  {
    id: 'asiento-4',
    title: 'Asiento de moto marrón con costuras rectas claras',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento4.jpg',
    height: 350,
    description:
      'Tapizado artesanal de asiento de moto en tono marrón con líneas paralelas y pespunte claro contrastado a lo largo del asiento y el respaldo.',
    materials:
      'Eco-cuero marrón texturado, espuma conformada e hilo claro reforzado.',
  },
  {
    id: 'asiento-3',
    title: 'Asiento de moto estilo retro romboidal (XSR700)',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento3.jpeg',
    height: 350,
    description:
      'Tapizado de asiento de moto con sector superior capitoné en rombos, franja perimetral con costura contraste y detalle bordado en la parte trasera.',
    materials:
      'Eco-cuero liso negro, tapizado técnico en rombos con costura clara e hilo reforzado.',
  },
  {
    id: 'asiento-2',
    title: 'Asiento de moto bitono negro y rojo',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento2.jpg',
    height: 390,
    description:
      'Renovación integral de asiento de moto con diseño deportivo y nervaduras marcadas para mejorar la sujeción y el confort de manejo.',
    materials:
      'Cuerina automotriz negra y roja, espuma conformada e hilo de alta tenacidad.',
  },
  {
    id: 'asiento-1',
    title: 'Asiento de moto con costuras rombo y textura fibra',
    category: 'Asientos de motos',
    image: '/img/asientos/asiento1.webp',
    height: 320,
    description:
      'Tapizado ergonómico con zona central acolchada en rombos, vivos contrastados y laterales con textura tipo fibra para un acabado moderno y resistente.',
    materials:
      'Material sintético texturado tipo fibra/carbono, tela antideslizante en rombos y relleno de confort.',
  },
  {
    id: 'volante-8',
    title: 'Volante bitono blanco crema y negro con costuras claras',
    category: 'Volantes de autos',
    image: '/img/volantes/volante8.webp',
    height: 330,
    description:
      'Retapizado de volante con sectores laterales y superiores en tono blanco crema o hueso, combinados con zonas negras microperforadas y lisas con pespunte claro.',
    materials:
      'Cuero sintético blanco crema, material negro liso y microperforado e hilo claro reforzado.',
  },
  {
    id: 'volante-7',
    title: 'Volante negro sobrio con apliques plateados',
    category: 'Volantes de autos',
    image: '/img/volantes/volante7.webp',
    height: 330,
    description:
      'Restauración de aro de volante en tono negro uniforme con terminación limpia y prolija, acompañando los detalles cromados o plateados originales del volante.',
    materials:
      'Cuero ecológico negro texturado e hilo de costura tono sobre tono.',
  },
  {
    id: 'volante-6',
    title: 'Volante negro de perfil elegante y tacto suave',
    category: 'Volantes de autos',
    image: '/img/volantes/volante6.webp',
    height: 330,
    description:
      'Tapizado integral de volante en negro mate/satinado con perfil ergonómico y costuras discretas, pensado para mantener un aspecto sobrio y refinado.',
    materials:
      'Cuero sintético negro de tacto suave e hilo reforzado de alta resistencia.',
  },
  {
    id: 'volante-5',
    title: 'Volante negro con pespunte discreto',
    category: 'Volantes de autos',
    image: '/img/volantes/volante5.avif',
    height: 330,
    description:
      'Retapizado de volante automotriz multifunción en tono negro clásico, respetando el diseño original del aro con costura prolija y agarre cómodo.',
    materials:
      'Cuero ecológico negro de uso diario e hilo reforzado.',
  },
  {
    id: 'volante-4',
    title: 'Volante negro microperforado con vivo rojo',
    category: 'Volantes de autos',
    image: '/img/volantes/volante4.webp',
    height: 330,
    description:
      'Retapizado deportivo con aro en cuero microperforado negro y detalle de vivo o franja roja que realza la forma del volante.',
    materials:
      'Cuero sintético microperforado negro, detalle rojo e hilo reforzado.',
  },
  {
    id: 'volante-3',
    title: 'Volante deportivo negro y rojo microperforado',
    category: 'Volantes de autos',
    image: '/img/volantes/volante3.jpg',
    height: 330,
    description:
      'Retapizado de volante con sectores laterales perforados en rojo y zonas superiores/inferiores lisas en negro, manteniendo el tacto firme de conducción.',
    materials:
      'Cuero ecológico microperforado rojo, cuero sintético liso negro e hilo reforzado.',
  },
  {
    id: 'volante-2',
    title: 'Volante deportivo negro con costura bitono y marca roja',
    category: 'Volantes de autos',
    image: '/img/volantes/volante2.jpeg',
    height: 360,
    description:
      'Restauración de aro de volante con combinación de cuero liso y microperforado negro, marca superior centrada en rojo y costura prolija en azul y rojo.',
    materials:
      'Cuero sintético liso y microperforado negro, cinta centradora roja e hilos azul y rojo reforzados.',
  },
  {
    id: 'volante-1',
    title: 'Volante negro con costura y marca superior en rojo',
    category: 'Volantes de autos',
    image: '/img/volantes/volante1.jpg',
    height: 315,
    description:
      'Retapizado limpio de volante automotriz con acabado negro sobrio, marca superior en rojo y pespunte contrastado en todo el aro.',
    materials:
      'Cuero ecológico negro de alta resistencia e hilo rojo reforzado.',
  },
  {
    id: 'sillon-8',
    title: 'Sillón envolvente gris oscuro con patas metálicas negras',
    category: 'Sillones',
    image: '/img/sillones/sillon8.webp',
    height: 365,
    description:
      'Tapizado de butacón envolvente con almohadones mullidos en tono gris oscuro con diseño acanalado y carcasa exterior en gris liso sobre patas metálicas negras.',
    materials:
      'Tela suave gris oscura texturada en el interior, eco-cuero o tela lisa gris en el exterior, espuma mullida y patas metálicas negras.',
  },
  {
    id: 'sillon-7',
    title: 'Sofá marrón con respaldo acanalado y patas de madera',
    category: 'Sillones',
    image: '/img/sillones/sillon7.webp',
    height: 365,
    description:
      'Tapizado de sofá en tono marrón con respaldo de franjas verticales acolchadas, apoyabrazos integrados, dos almohadones de asiento y patas de madera.',
    materials:
      'Tela lisa o texturada marrón, espuma de alta densidad y base con patas de madera.',
  },
  {
    id: 'sillon-6',
    title: 'Sofá gris con costuras vistas y almohadones mullidos',
    category: 'Sillones',
    image: '/img/sillones/sillon6.webp',
    height: 365,
    description:
      'Tapizado de sofá gris de diseño amplio y acolchado, con almohadones de respaldo y apoyabrazos mullidos y pespuntes decorativos en líneas verticales.',
    materials:
      'Tela gris texturada de uso intensivo, espuma mullida de alta recuperación e hilo de pespunte.',
  },
  {
    id: 'sillon-5',
    title: 'Sillón esquinero gris con almohadones de color',
    category: 'Sillones',
    image: '/img/sillones/sillon5.webp',
    height: 365,
    description:
      'Tapizado integral de sillón esquinero gris con chaise longue, líneas rectas y base sobre tacos de madera, acompañado de almohadones decorativos.',
    materials:
      'Tela gris resistente, placas de espuma de alta densidad, guata de terminación y tacos de madera.',
  },
  {
    id: 'sillon-4',
    title: 'Butacón gris con respaldo curvo y patas de madera',
    category: 'Sillones',
    image: '/img/sillones/sillon4.webp',
    height: 365,
    description:
      'Tapizado de butacón o poltrona envolvente en tono gris con respaldo curvo, asiento mullido y base apoyada sobre patas de madera.',
    materials:
      'Tela suave gris texturada, espuma de alta densidad y estructura con patas de madera.',
  },
  {
    id: 'sillon-3',
    title: 'Sillón de dos cuerpos en tono arena',
    category: 'Sillones',
    image: '/img/sillones/sillon3.webp',
    height: 355,
    description:
      'Tapizado completo de sillón de dos plazas con almohadones mullidos, líneas rectas y base con patas de madera a la vista.',
    materials:
      'Tela tejida plana tono arena/lino, placas de espuma de alta densidad y guata de terminación.',
  },
  {
    id: 'sillon-2',
    title: 'Sofá de tres cuerpos en tono crudo con almohadones',
    category: 'Sillones',
    image: '/img/sillones/sillon2.webp',
    height: 375,
    description:
      'Renovación de sofá de tres cuerpos en tono crudo/beige con estructura firme, apoyabrazos anchos, almohadones de respaldo y detalles estampados.',
    materials:
      'Tela texturada en tono crudo/beige, espuma de alta recuperación y almohadones estampados.',
  },
  {
    id: 'sillon-1',
    title: 'Sillón esquinero gris en U con almohadones decorativos',
    category: 'Sillones',
    image: '/img/sillones/sillon1.webp',
    height: 340,
    description:
      'Tapizado integral de sillón esquinero de gran formato con doble chaise longue, asiento amplio, respaldos mullidos y combinación de almohadones decorativos.',
    materials:
      'Tela gris de uso intensivo, espuma de alta densidad, relleno de fibra en respaldos y almohadones.',
  },
  {
    id: 'butaca-8',
    title: 'Par de butacas delanteras bitono gris claro y gris oscuro',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca8.jpg',
    height: 330,
    description:
      'Tapizado de par de butacas delanteras combinando laterales y apoyacabezas en gris claro liso con franja central vertical en gris oscuro tanto en el respaldo como en el asiento.',
    materials:
      'Eco-cuero o cuerina automotriz en gris claro y gris oscuro, espuma de asiento e hilo reforzado.',
  },
  {
    id: 'butaca-7',
    title: 'Par de butacas delanteras oscuras con diseño geométrico',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca7.webp',
    height: 330,
    description:
      'Tapizado de butacas delanteras en tono gris oscuro/negro con sector central tramado de líneas geométricas sutiles, laterales lisos y pespunte claro en los bordes.',
    materials:
      'Tela automotriz tramada con diseño geométrico, laterales en tela o eco-cuero oscuro e hilo claro.',
  },
  {
    id: 'butaca-6',
    title: 'Par de butacas delanteras gris y negro estilo Adventure',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca6.jpg',
    height: 330,
    description:
      'Tapizado de butacas delanteras con laterales grises lisos, refuerzos laterales oscuros, sector central texturado en bloques y detalle bordado en el respaldo.',
    materials:
      'Eco-cuero gris y negro, tela central texturada de alta resistencia e hilo reforzado.',
  },
  {
    id: 'butaca-5',
    title: 'Butaca negra y crema con rombos y apoyabrazos',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca5.jpg',
    height: 350,
    description:
      'Tapizado de butaca de respaldo alto con cabecera integrada, apoyabrazos, sector central acolchado en rombos negros y franjas laterales en tono crema o hueso con vivo claro.',
    materials:
      'Eco-cuero o cuerina negra y crema/hueso, costura en rombos, vivo contrastado e hilo reforzado.',
  },
  {
    id: 'butaca-4',
    title: 'Butaca negra con sector central en rombos y costura contraste',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca4.webp',
    height: 340,
    description:
      'Tapizado de butaca automotriz en tono negro con laterales lisos y zona central de respaldo y asiento acolchada en rombos con pespunte contrastado.',
    materials:
      'Eco-cuero negro liso y acolchado en rombos, espuma de confort e hilo de costura contrastada.',
  },
  {
    id: 'butaca-3',
    title: 'Butacas delanteras deportivas negras con costura clara',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca3.jpg',
    height: 325,
    description:
      'Tapizado de butacas delanteras de corte envolvente en tono negro liso con franjas centrales, laterales reforzados y pespunte claro en los contornos.',
    materials:
      'Cuero sintético o eco-cuero negro automotriz, espuma conformada e hilo claro reforzado.',
  },
  {
    id: 'butaca-2',
    title: 'Plaza trasera de auto en tela gris tramada y negro',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca2.jpg',
    height: 310,
    description:
      'Acondicionamiento y tapizado de asiento trasero automotriz con sectores centrales en tela gris tramada y laterales y zona central del asiento en tono negro liso.',
    materials:
      'Tela automotriz tramada gris/negro, laterales en tela o eco-cuero negro y espuma de asiento.',
  },
  {
    id: 'butaca-1',
    title: 'Plaza trasera de auto en tela gris y negro',
    category: 'Butacas de autos',
    image: '/img/butacas/butaca1.jpg',
    height: 310,
    description:
      'Restauración y acondicionamiento de asiento trasero automotriz con franja central tramada y laterales lisos oscuros.',
    materials:
      'Tela automotriz tramada gris/negro, laterales en tela/eco-cuero negro y espuma de asiento.',
  },
];

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Error al renderizar' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f5efe6] p-8 text-stone-900">
          <div className="mx-auto max-w-xl rounded-2xl border border-red-300 bg-white p-6 shadow">
            <h2 className="text-lg font-bold text-red-700">
              Se produjo un error en la vista
            </h2>
            <p className="mt-2 font-mono text-xs text-stone-700">{this.state.message}</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function WorkCardImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[#efe6d8] p-3 text-center text-stone-700">
        <span className="text-xs font-semibold">Imagen no disponible</span>
        <span className="text-[11px]">{src}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`text-[0px] ${className}`}
    />
  );
}

function WorksMasonry({ works, onSelectWork }) {
  const [measureRef, { width }] = useMeasure();

  const columns = useMemo(() => {
    if (width >= 1400) return 4;
    if (width >= 900) return 3;
    return 2;
  }, [width]);

  const gap = 16;

  const [maxHeight, gridItems] = useMemo(() => {
    const effectiveWidth = width || 1200;
    const colHeights = new Array(columns).fill(0);
    const colWidth = (effectiveWidth - gap * (columns - 1)) / columns;

    const positioned = works.map((work) => {
      const targetCol = colHeights.indexOf(Math.min(...colHeights));
      const x = targetCol * (colWidth + gap);
      const y = colHeights[targetCol];
      const itemHeight = work.height || 320;
      colHeights[targetCol] += itemHeight + gap;

      return {
        ...work,
        x,
        y,
        width: colWidth,
        height: itemHeight,
      };
    });

    return [Math.max(...colHeights, 320), positioned];
  }, [works, width, columns]);

  const transitions = useTransition(gridItems, {
    key: (item) => item.id,
    from: ({ x, y, width: w, height: h }) => ({
      x,
      y,
      width: w,
      height: h,
      opacity: 0,
    }),
    enter: ({ x, y, width: w, height: h }) => ({
      x,
      y,
      width: w,
      height: h,
      opacity: 1,
    }),
    update: ({ x, y, width: w, height: h }) => ({
      x,
      y,
      width: w,
      height: h,
    }),
    leave: { opacity: 0 },
    config: { mass: 4, tension: 460, friction: 65 },
    trail: 25,
  });

  if (works.length === 0) {
    return (
      <div className="rounded-2xl border border-[#dfd2be] bg-[#f5efe6] p-8 text-center text-sm text-stone-700">
        No hay trabajos cargados en esta categoría todavía.
      </div>
    );
  }

  return (
    <div
      ref={measureRef}
      style={{ height: maxHeight }}
      className="relative w-full transition-[height] duration-300"
    >
      {transitions((style, item) => (
        <animated.div
          style={{
            transform: style.x.to((x) => `translate3d(${x}px, 0, 0)`),
            top: style.y,
            width: style.width,
            height: style.height,
            opacity: style.opacity,
          }}
          onClick={() => onSelectWork(item)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectWork(item);
            }
          }}
          className="group absolute left-0 cursor-pointer overflow-hidden rounded-2xl border border-[#dfd2be] bg-[#faf6f0] shadow-xs transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#b8a282]"
        >
          <WorkCardImage
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/80 via-stone-950/40 to-transparent p-4 text-white">
            <span className="inline-block rounded-full bg-[#efe6d8]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#f5efe6] backdrop-blur-xs">
              {item.category}
            </span>
            <h3 className="mt-1.5 text-sm font-bold leading-snug sm:text-base">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#efe6d8]">
              Clic para ver detalles y materiales
            </p>
          </div>
        </animated.div>
      ))}
    </div>
  );
}

function TapimarPage() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [orderedPool, setOrderedPool] = useState(COMPLETED_WORKS);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [selectedWork, setSelectedWork] = useState(null);
  const transRef = useSpringRef();

  const nextSlide = useCallback(() => {
    setIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const goToSlide = useCallback((targetIndex) => {
    setIndex(targetIndex);
  }, []);

  const transitions = useTransition(index, {
    ref: transRef,
    keys: null,
    from: { opacity: 0, transform: 'translate3d(100%, 0, 0)' },
    enter: { opacity: 1, transform: 'translate3d(0%, 0, 0)' },
    leave: { opacity: 0, transform: 'translate3d(-50%, 0, 0)' },
  });

  useEffect(() => {
    transRef.start();
  }, [index, transRef]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextSlide();
    }, AUTOPLAY_MS);

    return () => clearInterval(timer);
  }, [index, isPaused, nextSlide]);

  // Rotación automática de la grilla cada 15s (solo cuando está en "Todos" y sin modal abierto)
  useEffect(() => {
    if (selectedWork || selectedCategory !== 'Todos') return;
    const shuffleTimer = setInterval(() => {
      setOrderedPool((prev) => shuffleArray(prev));
    }, MASONRY_SHUFFLE_MS);

    return () => clearInterval(shuffleTimer);
  }, [selectedWork, selectedCategory]);

  const displayedWorks = useMemo(() => {
    if (selectedCategory === 'Todos') {
      return orderedPool.slice(0, MASONRY_VISIBLE_COUNT);
    }
    return orderedPool.filter((work) => work.category === selectedCategory);
  }, [orderedPool, selectedCategory]);

  useEffect(() => {
    if (!selectedWork) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedWork(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedWork]);

  const currentSlide = SLIDES[index];
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hola Tapicería Martínez! Quiero consultar por un trabajo de: ${currentSlide.title}.`
  )}`;

  const selectedWorkWhatsappUrl = selectedWork
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hola Tapicería Martínez! Vi el trabajo "${selectedWork.title}" (${selectedWork.category}) en la web y quiero consultar.`
      )}`
    : whatsappUrl;

  return (
    <div className="min-h-screen bg-[#f5efe6] text-stone-800">
      {/* Encabezado */}
      <header className="sticky top-0 z-40 border-b border-[#cbb99e] bg-[#dfd2be]/95 text-stone-900 shadow-xs backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3.5 sm:px-8">
          <a
            href="#"
            className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-stone-900"
          >
            <Sofa className="h-6 w-6 text-stone-800" />
            <span>Tapicería Martínez</span>
          </a>

          <nav className="flex items-center gap-5 text-sm font-semibold">
            <a
              href="#como-trabajamos"
              className="hidden text-stone-700 transition hover:text-stone-950 md:inline"
            >
              Cómo trabajamos
            </a>
            <a
              href="#trabajos"
              className="hidden text-stone-700 transition hover:text-stone-950 sm:inline"
            >
              Trabajos realizados
            </a>
            <a
              href="#ubicacion"
              className="hidden text-stone-700 transition hover:text-stone-950 lg:inline"
            >
              Ubicación
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#25D366] px-4 py-1.5 text-white shadow-2xs transition hover:bg-[#1ebe5d]"
            >
              Presupuesto
            </a>
          </nav>
        </div>
      </header>

      {/* Portada estilo Yahoo */}
      <section className="relative flex min-h-[calc(100vh-58px)] w-full items-center overflow-hidden bg-[#e8decb]">
        <img
          src={HERO_BG_IMAGE}
          alt="Taller y tapicería de muebles"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/60 to-stone-950/35" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl font-black uppercase leading-none tracking-tight text-[#faf6f0] sm:text-6xl">
                Tapicería Martínez
                <span className="mt-2 block text-3xl sm:text-5xl">
                  está{' '}
                  <span className="inline-block -rotate-1 rounded-md bg-[#e6d7c1] px-3 py-1 text-stone-950 shadow">
                    renovando
                  </span>{' '}
                  lo tuyo.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#efe6d8] sm:text-lg">
                Tapizado artesanal para el hogar, autos y motos con materiales de primera y
                terminaciones prolijas.
              </p>
            </div>

            {/* Carrusel compacto superpuesto */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="relative h-44 w-full max-w-xl overflow-hidden rounded-2xl border border-[#e6d7c1]/40 bg-[#f5efe6]/20 shadow-xl backdrop-blur-md sm:h-48"
            >
              {transitions((style, i) => {
                const slide = SLIDES[i];
                return (
                  <animated.div
                    style={style}
                    className="absolute inset-0 grid grid-cols-12 items-center gap-3 px-10 py-4 text-[#faf6f0] sm:px-12"
                  >
                    <div className="col-span-7 space-y-1.5">
                      <h2 className="text-lg font-extrabold tracking-tight text-[#eadac0] sm:text-xl">
                        {slide.title}
                      </h2>
                      <p className="line-clamp-3 text-xs leading-relaxed text-[#f5efe6] sm:text-sm">
                        {slide.phrase}
                      </p>
                    </div>

                    <div className="col-span-5 flex h-28 items-center justify-center sm:h-32">
                      <WorkCardImage
                        src={slide.image}
                        alt={slide.title}
                        className="max-h-full w-auto max-w-full rounded-xl object-contain drop-shadow-md"
                      />
                    </div>
                  </animated.div>
                );
              })}

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Anterior"
                className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f5efe6]/25 text-[#faf6f0] transition hover:bg-[#f5efe6]/40"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Siguiente"
                className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#f5efe6]/25 text-[#faf6f0] transition hover:bg-[#f5efe6]/40"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute bottom-2.5 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
                {SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => goToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === index ? 'w-5 bg-[#e6d7c1]' : 'w-1.5 bg-[#f5efe6]/45'
                    }`}
                    aria-label={`Ir a ${slide.title}`}
                  />
                ))}
              </div>
            </div>

            {/* Botones WhatsApp e Instagram */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#25D366] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#1ebe5d] sm:text-base"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Contactar por WhatsApp</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-tr from-[#feda75] via-[#fa7e1e] via-[#d62976] to-[#962fbf] px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:opacity-95 sm:text-base"
              >
                <Camera className="h-5 w-5" />
                <span>Seguinos en Instagram</span>
              </a>
            </div>
          </div>
        </div>

        <a
          href="#trabajos"
          aria-label="Ver trabajos realizados"
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-[#f5efe6]/85 transition hover:text-white"
        >
          <span>Ver trabajos</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </a>
      </section>

      <main className="mx-auto max-w-[1600px] space-y-12 px-2 py-8 sm:px-4 sm:py-12">
        {/* Sección Cómo trabajamos */}
        <section
          id="como-trabajamos"
          className="rounded-3xl border border-[#dfd2be] bg-[#faf6f0] p-5 shadow-xs sm:p-8"
        >
          <div className="mb-6 max-w-3xl">
            <span className="inline-block rounded-full bg-[#e6d7c1] px-3 py-1 text-xs font-semibold text-stone-900">
              Proceso del taller
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              Cómo trabajamos
            </h2>
            <p className="mt-1 text-sm text-stone-600 sm:text-base">
              Un paso a paso claro desde la primera consulta hasta la entrega de tu pieza terminada.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-2xl border border-[#dfd2be] bg-[#f5efe6] p-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-lg bg-[#e6d7c1] px-2.5 py-1 text-xs font-extrabold text-stone-900">
                        Paso {item.step}
                      </span>
                      <IconComponent className="h-5 w-5 text-stone-700" />
                    </div>
                    <h3 className="text-lg font-bold text-stone-900">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-stone-700">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sección Trabajos realizados con filtros y grilla Masonry */}
        <section
          id="trabajos"
          className="rounded-3xl border border-[#dfd2be] bg-[#faf6f0] p-5 shadow-xs sm:p-8"
        >
          <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
                Trabajos realizados
              </h2>
              <p className="mt-1 text-sm text-stone-600 sm:text-base">
                {selectedCategory === 'Todos'
                  ? 'Los trabajos van rotando automáticamente. Hacé clic en cualquiera para ver detalles y materiales.'
                  : `Mostrando todos los trabajos cargados en "${selectedCategory}". Hacé clic en cualquiera para ver detalles.`}
              </p>
            </div>

            {/* Botones de filtro por categoría */}
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-xl border px-4 py-2 text-xs font-bold transition sm:text-sm ${
                      active
                        ? 'border-[#b8a282] bg-[#d8c5a8] text-stone-950 shadow-2xs'
                        : 'border-[#dfd2be] bg-[#f5efe6] text-stone-700 hover:bg-[#efe6d8]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <WorksMasonry works={displayedWorks} onSelectWork={setSelectedWork} />
        </section>

        {/* Sección Ubicación, horarios y zona de cobertura */}
        <section
          id="ubicacion"
          className="overflow-hidden rounded-3xl border border-[#dfd2be] bg-[#faf6f0] shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Izquierda: imagen con desvanecimiento hacia la derecha, dirección y botón Google Maps */}
            <div className="relative flex min-h-[300px] flex-col justify-center overflow-hidden p-6 sm:p-8 lg:col-span-7 lg:min-h-[340px] lg:p-10">
              <img
                src="/img/maps.avif"
                alt="Ubicación del taller Tapicería Martínez"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div
                style={{
                  background:
                    'linear-gradient(90deg, rgba(12, 10, 9, 0.82) 0%, rgba(12, 10, 9, 0.56) 62%, #faf6f0 100%)',
                }}
                className="pointer-events-none absolute inset-0"
              />

              <div className="relative z-10 max-w-md space-y-4">
                <p className="text-3xl font-black tracking-tight text-white drop-shadow sm:text-4xl">
                  {WORKSHOP_INFO.address}
                </p>

                <div>
                  <a
                    href={WORKSHOP_INFO.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl border border-white/80 bg-white px-5 py-3 text-sm font-extrabold text-stone-900 shadow-lg transition hover:scale-[1.02] hover:bg-stone-50"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-[#4285F4] via-[#34A853] to-[#EA4335] text-white">
                      <MapPin className="h-3.5 w-3.5" />
                    </span>
                    <span className="flex items-center gap-0.5">
                      <span className="text-[#4285F4]">G</span>
                      <span className="text-[#EA4335]">o</span>
                      <span className="text-[#FBBC05]">o</span>
                      <span className="text-[#4285F4]">g</span>
                      <span className="text-[#34A853]">l</span>
                      <span className="text-[#EA4335]">e</span>
                      <span className="ml-1 text-stone-900">Maps</span>
                    </span>
                    <ExternalLink className="h-4 w-4 text-[#34A853]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Derecha: horarios arriba y zona de cobertura abajo */}
            <div className="flex flex-col justify-center gap-4 p-5 sm:p-8 lg:col-span-5">
              <div className="rounded-2xl border border-[#dfd2be] bg-[#f5efe6] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                  <Clock className="h-5 w-5 text-stone-700" />
                  <span>Horarios de atención</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-700 sm:text-base">
                  {WORKSHOP_INFO.schedule}
                </p>
              </div>

              <div className="rounded-2xl border border-[#dfd2be] bg-[#f5efe6] p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-stone-900">
                  <Navigation className="h-5 w-5 text-stone-700" />
                  <span>Zona de cobertura</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-700 sm:text-base">
                  {WORKSHOP_INFO.zone}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Pie de página (Footer) */}
      <footer className="border-t border-[#cbb99e] bg-[#dfd2be] text-stone-900">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-4 py-6 text-center sm:flex-row sm:px-8 sm:text-left">
          <div className="flex items-center gap-2.5">
            <Sofa className="h-5 w-5 text-stone-800" />
            <div>
              <p className="text-sm font-extrabold">Tapicería Martínez</p>
              <p className="text-xs text-stone-700">
                {WORKSHOP_INFO.address} · {WORKSHOP_INFO.zone}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#1ebe5d]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-tr from-[#feda75] via-[#fa7e1e] via-[#d62976] to-[#962fbf] px-3.5 py-2 text-xs font-bold text-white transition hover:opacity-95"
            >
              <Camera className="h-4 w-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Modal expandido al hacer clic en un trabajo */}
      {selectedWork && (
        <div
          onClick={() => setSelectedWork(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border border-[#dfd2be] bg-[#faf6f0] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Cerrar detalle"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#d6c7b2] bg-[#f5efe6]/95 text-stone-800 shadow transition hover:bg-[#efe6d8]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="h-64 w-full overflow-hidden md:h-full md:min-h-[420px]">
              <WorkCardImage
                src={selectedWork.image}
                alt={selectedWork.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between space-y-6 overflow-y-auto p-6 sm:p-8">
              <div className="space-y-4">
                <span className="inline-block rounded-full bg-[#e6d7c1] px-3 py-1 text-xs font-semibold text-stone-900">
                  {selectedWork.category}
                </span>

                <h3 className="text-2xl font-extrabold tracking-tight text-stone-900">
                  {selectedWork.title}
                </h3>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Descripción del trabajo
                  </p>
                  <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
                    {selectedWork.description}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dfd2be] bg-[#f5efe6] p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-stone-900">
                    <Layers className="h-4 w-4 text-stone-700" />
                    <span>Materiales utilizados</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-800">
                    {selectedWork.materials}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={selectedWorkWhatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5d]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Consultar por algo similar</span>
                </a>

                <button
                  type="button"
                  onClick={() => setSelectedWork(null)}
                  className="rounded-xl border border-[#cbb99e] bg-[#f5efe6] px-4 py-3 text-sm font-semibold text-stone-800 transition hover:bg-[#efe6d8]"
                >
                  Volver
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <TapimarPage />
    </ErrorBoundary>
  );
}