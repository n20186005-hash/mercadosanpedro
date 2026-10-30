// Data-driven registry for the San Pedro Market long-tail topic pages.
// Each topic carries independent Spanish + English content so the static site
// can render either locale from the same TopicPage component. Keep both sides
// in sync and grounded in the cited sources; do not invent prices, hours or
// reviews. P1 topics (phase 1+2 of the SEO plan) are implemented first; P2/P3
// can be added by appending entries to TOPICS with the same shape.
import type { Locale } from '../i18n';
export type { Locale } from '../i18n';
import { SITE_URL, MAPS_SHARE_URL, GOVT_TOURISM_URL } from './site';

export type TopicGroup = 'historia' | 'comida' | 'compras' | 'lugares' | 'rutas' | 'visita';

export interface TopicSection {
  id?: string;
  eyebrow: string;
  h2: string;
  lead?: string;
  body?: string[];
  cards?: [string, string][];
  note?: string;
}

export interface TopicContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  updated: string;
  facts?: { label: string; value: string; sub?: string }[];
  sections: TopicSection[];
  faq: [string, string][];
  sources?: { name: string; url: string }[];
}

export interface Topic {
  slug: string;
  slugEn: string;
  group: TopicGroup;
  priority: 1 | 2 | 3;
  related: string[];
  es: TopicContent;
  en: TopicContent;
}

export const GROUP_LABELS: Record<TopicGroup, { es: string; en: string }> = {
  historia: { es: 'Historia y patrimonio', en: 'History & heritage' },
  comida: { es: 'Comida y bebidas', en: 'Food & drinks' },
  compras: { es: 'Compras', en: 'Shopping' },
  lugares: { es: 'Lugares cercanos', en: 'Nearby places' },
  rutas: { es: 'Rutas e itinerarios', en: 'Routes & itineraries' },
  visita: { es: 'Planifica tu visita', en: 'Plan your visit' }
};

export const AS_OF = '22 de octubre de 2026 (UTC)';

const SHARED_SOURCES = {
  maps: { name: 'Google Maps — Mercado Central de San Pedro', url: MAPS_SHARE_URL },
  mincetur: { name: 'Inventario MINCETUR, ficha 6899', url: GOVT_TOURISM_URL },
  prompEs: { name: 'PROMPERÚ — Mercado San Pedro (es)', url: 'https://www.peru.travel/es/atractivos/mercado-san-pedro' },
  prompEn: { name: 'PROMPERÚ — San Pedro Market (en)', url: 'https://www.peru.travel/attractions/san-pedro-market' },
  cultura: { name: 'Ministerio de Cultura del Perú', url: 'https://www.gob.pe/cultura' }
};

export const TOPICS: Topic[] = [
  // ───────────────────────── A. Historia y patrimonio ─────────────────────────
  {
    slug: 'historia-mercado-san-pedro',
    slugEn: 'history-san-pedro-market',
    group: 'historia',
    priority: 1,
    related: ['patrimonio-cultural-san-pedro', 'plazoleta-iglesia-san-pedro-cusco', 'ruta-mercado-san-pedro-60-minutos'],
    es: {
      metaTitle: 'Historia del Mercado San Pedro de Cusco: desde 1925',
      metaDescription: 'Cómo nació el Mercado Central de San Pedro de Cusco, su inauguración en 1925, el nombre original Mercado Frisancho y su papel en la vida cotidiana de la ciudad.',
      eyebrow: 'Historia y patrimonio',
      h1: 'Historia del Mercado San Pedro de Cusco',
      lead: 'El Mercado Central de San Pedro es uno de los mercados de abastos más conocidos del centro histórico de Cusco. Se inauguró en 1925 y durante un tiempo llevó el nombre de Mercado Frisancho, antes de identificarse definitivamente con el barrio y la plazoleta de San Pedro que lo rodean.',
      updated: AS_OF,
      facts: [
        { label: 'Inauguración', value: '1925' },
        { label: 'Nombre original', value: 'Mercado Frisancho' },
        { label: 'Ubicación', value: 'Barrio de San Pedro' },
        { label: 'Estado', value: 'Patrimonio cultural (2024)' }
      ],
      sections: [
        {
          id: 'origenes',
          eyebrow: 'Orígenes',
          h2: 'De la plaza de abastos a Mercado Frisancho',
          lead: 'El mercado se construyó para ordenar el comercio de alimentos y productos del valle del Cusco en un solo recinto cubierto.',
          body: [
            'A principios del siglo XX, el crecimiento de la ciudad hizo necesario disponer de un espacio permanente donde agricultores, comerciantes y cocinas populares pudieran reunirse. El recinto de San Pedro se inauguró en 1925 y, en sus primeros años, fue bautizado como Mercado Frisancho.',
            'Con el tiempo, la gente empezó a llamarlo simplemente Mercado de San Pedro, por la plazoleta e iglesia que quedan justo enfrente. Ambos nombres conviven en la memoria local: el oficial de la infraestructura y el nombre que usa a diario quien lo visita.'
          ]
        },
        {
          id: 'edificio',
          eyebrow: 'El edificio',
          h2: 'Una estructura de hierro y techo amplio',
          lead: 'Su nave cubierta de gran dimensión lo diferencia de los mercados al aire libre de la ciudad.',
          body: [
            'El mercado se organiza en pasillos largos bajo un mismo techo, con zonas para frutas, verduras, granos, carnes, panes, hierbas y cocinas preparadas. Esa distribución permite recorrerlo con calma y comparar precios dentro del mismo recinto.',
            'La ficha técnica de inventario de MINCETUR describe su importancia como equipamiento comercial histórico del Cusco y respalda su identidad y su historia de apertura.'
          ]
        },
        {
          id: 'hoy',
          eyebrow: 'Hoy',
          h2: 'Un mercado vivo del centro histórico',
          lead: 'Sigue siendo un lugar de abasto para vecinos y, al mismo tiempo, un punto de interés para quien visita Cusco.',
          body: [
            'Además de compras y comida, el mercado funciona como nodo de transporte y de encuentro del barrio de San Pedro. Por eso conviene entenderlo como parte del recorrido histórico de la ciudad, no solo como un puesto de ventas.'
          ]
        }
      ],
      faq: [
        ['¿Cuándo se inauguró el Mercado San Pedro?', 'El recinto actual se inauguró en 1925, según la ficha de inventario de MINCETUR y la documentación patrimonial del Cusco.'],
        ['¿Por qué también se llama Mercado Frisancho?', 'Frisancho fue el nombre original del mercado en sus primeros años. Con el tiempo predominó el nombre San Pedro, por la plazoleta e iglesia frente al edificio.'],
        ['¿El Mercado San Pedro es patrimonio?', 'En 2024 fue reconocido como parte del patrimonio cultural del Perú. Consulta la sección de patrimonio de esta guía para más detalle y fuentes.'],
        ['¿El mercado es lo mismo que la plazoleta de San Pedro?', 'No. El mercado es el edificio de abastos; la plazoleta e iglesia de San Pedro quedan enfrente. Ambos forman el entorno que da nombre al barrio.']
      ],
      sources: [SHARED_SOURCES.mincetur, SHARED_SOURCES.prompEs, SHARED_SOURCES.cultura]
    },
    en: {
      metaTitle: 'History of San Pedro Market Cusco: since 1925',
      metaDescription: 'How San Pedro Market in Cusco began, its 1925 opening, its original name Mercado Frisancho, and its role in everyday life in the historic centre.',
      eyebrow: 'History & heritage',
      h1: 'History of San Pedro Market in Cusco',
      lead: 'The Mercado Central de San Pedro is one of the best-known food markets in Cusco’s historic centre. It opened in 1925 and was originally called Mercado Frisancho before becoming firmly identified with the San Pedro square and church in front of it.',
      updated: AS_OF,
      facts: [
        { label: 'Opened', value: '1925' },
        { label: 'Original name', value: 'Mercado Frisancho' },
        { label: 'Location', value: 'San Pedro district' },
        { label: 'Status', value: 'Cultural heritage (2024)' }
      ],
      sections: [
        {
          id: 'origins',
          eyebrow: 'Origins',
          h2: 'From a produce square to Mercado Frisancho',
          lead: 'The market was built to bring Cusco Valley food and goods together under one roof.',
          body: [
            'In the early 20th century, the city’s growth made a permanent covered space necessary, where farmers, traders and cooked-food stalls could gather. The San Pedro building opened in 1925 and was first named Mercado Frisancho.',
            'Over time people simply called it Mercado de San Pedro, after the square and church right outside. Both names live on in local memory: the official name of the building and the everyday name used by visitors.'
          ]
        },
        {
          id: 'building',
          eyebrow: 'The building',
          h2: 'A wide iron-framed hall',
          lead: 'Its large covered nave sets it apart from Cusco’s open-air markets.',
          body: [
            'The market is laid out in long aisles under one roof, with areas for fruit, vegetables, grains, meat, bread, herbs and prepared food. That layout lets you walk it calmly and compare prices in one place.',
            'MINCETUR’s inventory record describes it as a historic commercial landmark of Cusco and supports its identity and opening history.'
          ]
        },
        {
          id: 'today',
          eyebrow: 'Today',
          h2: 'A living market in the historic centre',
          lead: 'It remains a neighbourhood food market and, at the same time, a point of interest for visitors to Cusco.',
          body: [
            'Beyond shopping and food, the market works as a transport and meeting hub for the San Pedro district. It is best understood as part of the city’s historic walk, not only as a row of stalls.'
          ]
        }
      ],
      faq: [
        ['When did San Pedro Market open?', 'The current building opened in 1925, according to MINCETUR’s inventory record and Cusco’s heritage documentation.'],
        ['Why is it also called Mercado Frisancho?', 'Frisancho was the market’s original name in its early years. Later the name San Pedro, from the square and church in front, became the common name.'],
        ['Is San Pedro Market a heritage site?', 'In 2024 it was recognised as part of Peru’s cultural heritage. See this guide’s heritage section for detail and sources.'],
        ['Is the market the same as San Pedro square?', 'No. The market is the covered building; the San Pedro square and church are just outside. Together they give the district its name.']
      ],
      sources: [SHARED_SOURCES.mincetur, SHARED_SOURCES.prompEn, SHARED_SOURCES.cultura]
    }
  },
  {
    slug: 'patrimonio-cultural-san-pedro',
    slugEn: 'cultural-heritage-san-pedro',
    group: 'historia',
    priority: 1,
    related: ['historia-mercado-san-pedro', 'plazoleta-iglesia-san-pedro-cusco', 'ruta-san-pedro-santa-clara-san-francisco'],
    es: {
      metaTitle: 'Patrimonio cultural del Mercado San Pedro (2024)',
      metaDescription: 'Qué significa la declaratoria de patrimonio cultural del Mercado San Pedro de Cusco en 2024 y por qué importa para su conservación.',
      eyebrow: 'Historia y patrimonio',
      h1: 'Patrimonio cultural del Mercado San Pedro',
      lead: 'En 2024 el Mercado Central de San Pedro pasó a formar parte de la declaratoria de patrimonio cultural del Perú. Esto resalta su valor como equipamiento histórico del Cusco y refuerza la necesidad de conservar su estructura y su función comercial tradicional.',
      updated: AS_OF,
      facts: [
        { label: 'Reconocimiento', value: 'Patrimonio cultural' },
        { label: 'Año', value: '2024' },
        { label: 'Marco', value: 'Ministerio de Cultura del Perú' },
        { label: 'Tipo', value: 'Equipamiento histórico' }
      ],
      sections: [
        {
          id: 'que-es',
          eyebrow: 'Qué significa',
          h2: 'De mercado de abastos a bien cultural',
          lead: 'El reconocimiento pone el foco en el valor colectivo del recinto, no solo en su actividad comercial.',
          body: [
            'Ser parte del patrimonio cultural significa que el mercado se valora como testimonio de la organización económica y social del Cusco. La declaratoria ayuda a proteger su estructura y a visibilizar su papel en la vida diaria de la ciudad.',
            'No convierte al mercado en un museo: sigue siendo un espacio de compras, comida y transporte. La protección busca que esa función continúe sin perder su identidad.'
          ]
        },
        {
          id: 'conservacion',
          eyebrow: 'Conservación',
          h2: 'Por qué importa para la visita',
          lead: 'Entender el mercado como patrimonio cambia la forma de recorrerlo.',
          body: [
            'El visitante puede apreciar no solo los productos, sino la arquitectura de la nave cubierta y la continuidad de oficios como las cocinas preparadas, los puestos de granos y las hierbas andinas.',
            'La documentación técnica del Ministerio de Cultura describe las etapas de construcción, la estructura y su estado de conservación. Esta guía no reproduce ese informe técnico; lo cita como fuente.'
          ]
        }
      ],
      faq: [
        ['¿El Mercado San Pedro es patrimonio cultural?', 'Sí. En 2024 fue incorporado a la declaratoria de patrimonio cultural del Perú por el Ministerio de Cultura.'],
        ['¿Eso cambia el horario o el ingreso?', 'No. El reconocimiento patrimonial no altera el horario ni el ingreso libre. Los horarios siguen siendo referenciales y difieren entre fuentes; confírmalos antes de ir.'],
        ['¿Es un museo?', 'No. Sigue siendo un mercado de abastos en funcionamiento; la protección busca conservar su estructura y su uso tradicional.'],
        ['¿Dónde verifico la declaratoria?', 'En las fuentes oficiales del Ministerio de Cultura del Perú. Esta guía cita la fuente pero no sustituye la consulta directa.']
      ],
      sources: [SHARED_SOURCES.cultura, SHARED_SOURCES.mincetur]
    },
    en: {
      metaTitle: 'San Pedro Market cultural heritage (2024)',
      metaDescription: 'What the 2024 cultural-heritage recognition of San Pedro Market in Cusco means and why it matters for its conservation.',
      eyebrow: 'History & heritage',
      h1: 'Cultural heritage of San Pedro Market',
      lead: 'In 2024 the Mercado Central de San Pedro was included in Peru’s cultural-heritage declaration. This highlights its value as a historic piece of Cusco’s infrastructure and reinforces the need to preserve both its structure and its traditional commercial role.',
      updated: AS_OF,
      facts: [
        { label: 'Recognition', value: 'Cultural heritage' },
        { label: 'Year', value: '2024' },
        { label: 'Framework', value: 'Ministry of Culture of Peru' },
        { label: 'Type', value: 'Historic infrastructure' }
      ],
      sections: [
        {
          id: 'meaning',
          eyebrow: 'What it means',
          h2: 'From food market to cultural asset',
          lead: 'The recognition puts the focus on the market’s collective value, not only its commerce.',
          body: [
            'Being part of the cultural heritage means the market is valued as evidence of Cusco’s economic and social organisation. The declaration helps protect its structure and makes visible its role in daily city life.',
            'It does not turn the market into a museum: it remains a place to shop, eat and commute. Protection aims to keep that function alive without losing its identity.'
          ]
        },
        {
          id: 'conservation',
          eyebrow: 'Conservation',
          h2: 'Why it matters for visitors',
          lead: 'Seeing the market as heritage changes how you walk through it.',
          body: [
            'Visitors can appreciate not only the products but the covered-hall architecture and the continuity of trades such as cooked-food stalls, grain stands and Andean herbs.',
            'The Ministry of Culture’s technical documentation describes the construction phases, structure and conservation status. This guide cites that source but does not reproduce the technical report.'
          ]
        }
      ],
      faq: [
        ['Is San Pedro Market cultural heritage?', 'Yes. In 2024 it was included in Peru’s cultural-heritage declaration by the Ministry of Culture.'],
        ['Does that change hours or entry?', 'No. Heritage status does not change the free entry or hours. Hours remain reference values that differ by source; confirm before going.'],
        ['Is it a museum?', 'No. It is still an operating food market; protection aims to preserve its structure and traditional use.'],
        ['Where do I verify the declaration?', 'On the official sources of Peru’s Ministry of Culture. This guide cites the source but does not replace direct consultation.']
      ],
      sources: [SHARED_SOURCES.cultura, SHARED_SOURCES.mincetur]
    }
  },
  {
    slug: 'cuanto-cuesta-mercado-san-pedro',
    slugEn: 'san-pedro-market-cost',
    group: 'visita',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro', 'jugos-naturales-san-pedro'],
    es: {
      metaTitle: '¿Cuánto cuesta ir al Mercado San Pedro?',
      metaDescription: 'El Mercado San Pedro no cobra entrada. Te explicamos lo que sí tiene costo: comida, jugos, compras y propinas, y cómo pagar en Cusco.',
      eyebrow: 'Planifica tu visita',
      h1: '¿Cuánto cuesta visitar el Mercado San Pedro?',
      lead: 'Entrar al Mercado San Pedro es gratuito: es un mercado de abastos, no un atractivo de pago. El costo depende de lo que compres o comas dentro. Aquí tienes una referencia de presupuestos para no llevarte sorpresas.',
      updated: AS_OF,
      facts: [
        { label: 'Entrada', value: 'Libre (gratis)' },
        { label: 'Moneda', value: 'Sol peruano (PEN)' },
        { label: 'Pago', value: 'Efectivo recomendado' },
        { label: 'Propina', value: 'Opcional' }
      ],
      sections: [
        {
          id: 'entrada',
          eyebrow: 'Entrada',
          h2: 'No hay boleto de ingreso',
          lead: 'El mercado es un espacio público de comercio.',
          body: [
            'No existe una taquilla ni un cobro por recorrer las naves. Puedes entrar, mirar y comparar sin obligación de compra.',
            'Eso lo diferencia de atractivos de pago del Cusco como algunos sitios arqueológicos. El mercado se financia con las ventas de sus puestos, no con entradas.'
          ]
        },
        {
          id: 'gastos',
          eyebrow: 'Qué puede costar',
          h2: 'Presupuesto según lo que hagas',
          lead: 'Los precios varían por puesto y temporada; estos son rangos orientativos.',
          cards: [
            ['Desayuno', 'Desde unos pocos soles en un puesto de comida preparada; un jugo natural suele costar unos pocos soles más.'],
            ['Almuerzo', 'Un menú del día en los comedores del mercado suele ser de los platos más económicos del centro.'],
            ['Compras', 'Frutas, granos y panes tienen precio de mercado local; regatear no es costumbre, pero conviene preguntar antes de pesar.'],
            ['Souvenirs', 'Los precios de artesanía dependen del material; pide el precio antes de sacar la cámara o tocar la mercadería.']
          ]
        },
        {
          id: 'pago',
          eyebrow: 'Cómo pagar',
          h2: 'Efectivo y tarjeta',
          lead: 'Lleva efectivo, especialmente en puestos pequeños.',
          body: [
            'La moneda es el sol peruano (PEN). Muchos puestos pequeños solo aceptan efectivo; algunos comedores y tiendas de artesanía aceptan tarjeta, pero no cuentes con ello en todos lados.',
            'Cambia o retira efectivo antes de entrar. Dentro del mercado es fácil encontrar cajeros y ventanillas, pero las filas pueden ser largas en horas punta.'
          ]
        }
      ],
      faq: [
        ['¿Se paga para entrar al Mercado San Pedro?', 'No. La entrada es libre. Solo pagas por lo que compras o comes.'],
        ['¿Aceptan tarjetas?', 'Algunos puestos grandes y tiendas de artesanía sí, pero muchos puestos pequeños solo efectivo. Lleva soles.'],
        ['¿Se puede regatear?', 'No es costumbre regatear en un mercado de abastos. Pregunta el precio antes de pesar o comprar.'],
        ['¿Cuánto llevar en efectivo?', 'Depende de lo que planees. Para desayunar y comprar algunos frutos, unos 50–100 soles suelen bastar; ajusta según tus compras.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.mincetur]
    },
    en: {
      metaTitle: 'How much does San Pedro Market cost?',
      metaDescription: 'San Pedro Market has no entry fee. Here is what costs money — food, juices, shopping and tips — and how to pay in Cusco.',
      eyebrow: 'Plan your visit',
      h1: 'How much does San Pedro Market cost?',
      lead: 'Entering San Pedro Market is free: it is a food market, not a paid attraction. Your cost depends on what you buy or eat inside. Here is a budget reference so you are not surprised.',
      updated: AS_OF,
      facts: [
        { label: 'Entry', value: 'Free' },
        { label: 'Currency', value: 'Peruvian sol (PEN)' },
        { label: 'Payment', value: 'Cash recommended' },
        { label: 'Tip', value: 'Optional' }
      ],
      sections: [
        {
          id: 'entry',
          eyebrow: 'Entry',
          h2: 'There is no ticket',
          lead: 'The market is a public commercial space.',
          body: [
            'There is no box office or fee to walk the aisles. You can enter, look around and compare without any obligation to buy.',
            'That sets it apart from paid attractions in Cusco such as some archaeological sites. The market is funded by its stalls, not by entry fees.'
          ]
        },
        {
          id: 'spend',
          eyebrow: 'What can cost',
          h2: 'Budget by what you do',
          lead: 'Prices vary by stall and season; these are indicative ranges.',
          cards: [
            ['Breakfast', 'From a few soles at a cooked-food stall; a fresh juice usually costs a few soles more.'],
            ['Lunch', 'A set menu in the market comedores is often among the cheapest meals in the centre.'],
            ['Shopping', 'Fruit, grains and bread are at local market prices; haggling is not the custom, but ask before weighing.'],
            ['Souvenirs', 'Craft prices depend on the material; ask the price before photographing or touching goods.']
          ]
        },
        {
          id: 'payment',
          eyebrow: 'How to pay',
          h2: 'Cash and card',
          lead: 'Carry cash, especially for small stalls.',
          body: [
            'The currency is the Peruvian sol (PEN). Many small stalls take cash only; some comedores and craft shops take cards, but do not rely on it everywhere.',
            'Withdraw or change cash before entering. There are ATMs nearby, but queues can be long at peak times.'
          ]
        }
      ],
      faq: [
        ['Do you pay to enter San Pedro Market?', 'No. Entry is free. You only pay for what you buy or eat.'],
        ['Do they accept cards?', 'Some large stalls and craft shops do, but many small stalls are cash only. Bring soles.'],
        ['Is haggling expected?', 'Not in a food market. Ask the price before weighing or buying.'],
        ['How much cash to bring?', 'It depends on your plans. For breakfast and some fruit, 50–100 soles is often enough; adjust for your shopping.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.mincetur]
    }
  },
  // ───────────────────────── B. Comida y bebidas ─────────────────────────
  {
    slug: 'desayunar-en-mercado-san-pedro',
    slugEn: 'breakfast-at-san-pedro-market',
    group: 'comida',
    priority: 1,
    related: ['jugos-naturales-san-pedro', 'cafe-cerca-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro'],
    es: {
      metaTitle: 'Desayunar en el Mercado San Pedro (Cusco)',
      metaDescription: 'Dónde y qué desayunar en el Mercado San Pedro de Cusco: puestos de comida preparada, jugos naturales y horarios recomendados para ir temprano.',
      eyebrow: 'Comida y bebidas',
      h1: 'Desayunar en el Mercado San Pedro',
      lead: 'El mercado es un lugar práctico para desayunar barato y variado. Los puestos de comida preparada abren temprano y ofrecen platos calientes, pan y jugos naturales antes de que la ciudad despierte del todo.',
      updated: AS_OF,
      facts: [
        { label: 'Mejor hora', value: 'Temprano (07:00–09:00)' },
        { label: 'Tipo', value: 'Comida preparada' },
        { label: 'Precio', value: 'Económico' },
        { label: 'Pago', value: 'Efectivo' }
      ],
      sections: [
        {
          id: 'cuando',
          eyebrow: 'Cuándo ir',
          h2: 'Ve temprano',
          lead: 'La mejor experiencia de desayuno es en la apertura.',
          body: [
            'Los puestos de comida preparada suelen estar activos desde la mañana. Ir entre 07:00 y 09:00 te da más opciones y menos gente que al mediodía.',
            'Recuerda que los horarios de apertura del mercado son referenciales y difieren entre fuentes; los puestos de comida pueden abrir y cerrar según el día.'
          ]
        },
        {
          id: 'que',
          eyebrow: 'Qué pedir',
          h2: 'Opciones de desayuno',
          lead: 'Desde un plato caliente hasta un jugo recién exprimido.',
          cards: [
            ['Plato caliente', 'Muchos comedores sirven desayunos con huevo, pan y café o té a precio de mercado local.'],
            ['Jugo natural', 'Es la especialidad del mercado: fruta recién licuada, fría y barata (ver guía de jugos).'],
            ['Pan', 'Puedes comprar pan chuta u otro pan local para acompañar.']
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Cómo hacerlo bien',
          lead: 'Pequeñas precauciones mejoran la experiencia.',
          body: [
            'Elige puestos con movimiento de gente local y comida recién hecha. Pregunta el precio antes de sentarte o pedir.',
            'Si vienes de la altura, un desayuno caliente y un jugo ayudan a arrancar el día; camina con calma.'
          ]
        }
      ],
      faq: [
        ['¿Se puede desayunar en el Mercado San Pedro?', 'Sí. Los puestos de comida preparada abren temprano y ofrecen desayunos calientes, pan y jugos naturales.'],
        ['¿A qué hora es mejor ir?', 'Entre 07:00 y 09:00 hay más opciones y menos gente. Los horarios son referenciales; confirma el día que vayas.'],
        ['¿Es caro?', 'No. Es una de las opciones más económicas del centro de Cusco, aunque los precios varían por puesto.'],
        ['¿Aceptan tarjeta para desayunar?', 'Muchos puestos pequeños solo efectivo. Lleva soles.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Breakfast at San Pedro Market (Cusco)',
      metaDescription: 'Where and what to eat for breakfast at San Pedro Market in Cusco: cooked-food stalls, fresh juices and the best time to go early.',
      eyebrow: 'Food & drinks',
      h1: 'Breakfast at San Pedro Market',
      lead: 'The market is a practical spot for a cheap, varied breakfast. Cooked-food stalls open early and offer hot plates, bread and fresh juices before the city fully wakes up.',
      updated: AS_OF,
      facts: [
        { label: 'Best time', value: 'Early (07:00–09:00)' },
        { label: 'Type', value: 'Cooked food' },
        { label: 'Price', value: 'Budget' },
        { label: 'Payment', value: 'Cash' }
      ],
      sections: [
        {
          id: 'when',
          eyebrow: 'When to go',
          h2: 'Go early',
          lead: 'The best breakfast experience is at opening.',
          body: [
            'Cooked-food stalls are usually busy from the morning. Going between 07:00 and 09:00 gives you more choice and fewer crowds than midday.',
            'Remember that the market’s opening hours are reference values that differ by source; food stalls may open and close depending on the day.'
          ]
        },
        {
          id: 'what',
          eyebrow: 'What to order',
          h2: 'Breakfast options',
          lead: 'From a hot plate to a freshly blended juice.',
          cards: [
            ['Hot plate', 'Many comedores serve breakfasts with egg, bread and coffee or tea at local market prices.'],
            ['Fresh juice', 'The market’s speciality: freshly blended, cold and cheap fruit (see the juice guide).'],
            ['Bread', 'You can buy chuta bread or other local bread to go with it.']
          ]
        },
        {
          id: 'tips',
          eyebrow: 'Tips',
          h2: 'How to do it well',
          lead: 'Small precautions improve the experience.',
          body: [
            'Pick stalls with local customers and freshly made food. Ask the price before sitting down or ordering.',
            'If you are feeling the altitude, a hot breakfast and a juice help start the day; walk slowly.'
          ]
        }
      ],
      faq: [
        ['Can you have breakfast at San Pedro Market?', 'Yes. Cooked-food stalls open early and offer hot breakfasts, bread and fresh juices.'],
        ['What is the best time to go?', 'Between 07:00 and 09:00 there is more choice and fewer people. Hours are reference values; confirm on the day.'],
        ['Is it expensive?', 'No. It is among the cheapest options in central Cusco, though prices vary by stall.'],
        ['Do they take cards for breakfast?', 'Many small stalls are cash only. Bring soles.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'jugos-naturales-san-pedro',
    slugEn: 'fresh-juices-san-pedro',
    group: 'comida',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro', 'cafe-cerca-mercado-san-pedro'],
    es: {
      metaTitle: 'Jugos naturales en el Mercado San Pedro',
      metaDescription: 'Los jugos naturales son la especialidad del Mercado San Pedro: frutas andinas, cómo pedirlos, precios y consejos de higiene al elegir puesto.',
      eyebrow: 'Comida y bebidas',
      h1: 'Jugos naturales en el Mercado San Pedro',
      lead: 'Si hay algo que pedir en el mercado, son los jugos naturales. Fruta recién licuada, fría y barata, preparada frente a ti. Es una de las experiencias más recomendadas para quien visita Cusco.',
      updated: AS_OF,
      facts: [
        { label: 'Estrella', value: 'Jugos naturales' },
        { label: 'Precio', value: 'Desde unos pocos soles' },
        { label: 'Forma', value: 'Licuado al momento' },
        { label: 'Pago', value: 'Efectivo' }
      ],
      sections: [
        {
          id: 'por-que',
          eyebrow: 'Por qué',
          h2: 'La especialidad del mercado',
          lead: 'PROMPERÚ destaca los jugos entre los productos del mercado.',
          body: [
            'El Cusco es tierra de frutas de altura y el mercado reúne muchas de ellas en un solo pasillo. Pedir un jugo natural es pedir fruta del día, no un producto envasado.',
            'Por eso el vaso de jugo se ha vuelto casi un símbolo de la visita: fresco, grande y a precio local.'
          ]
        },
        {
          id: 'como-pedir',
          eyebrow: 'Cómo pedir',
          h2: 'Elige fruta y tamaño',
          lead: 'Puedes combinar frutas o pedir una sola.',
          body: [
            'En la mayoría de puestos dices la fruta (o mezcla) y el tamaño del vaso. Si no conoces los nombres, basta con señalar la fruta o pedir "uno mixto".',
            'Pregunta siempre el precio antes de que lo preparen. Algunos puestos añaden leche, avena o miel; dilo claro si lo quieres solo con fruta y agua o hielo.'
          ]
        },
        {
          id: 'higiene',
          eyebrow: 'Higiene',
          h2: 'Elige con cabeza',
          lead: 'Pequeñas precauciones reducen riesgos.',
          body: [
            'Prefiere puestos con movimiento de gente local y fruta limpia y expuesta. Pide hielo solo si estás seguro de su procedencia; muchos viajeros lo omiten.',
            'Lleva efectivo suelto y confirma el precio. Los puestos pueden no aceptar tarjeta.'
          ]
        }
      ],
      faq: [
        ['¿Qué jugo pedir en el Mercado San Pedro?', 'Depende de la temporada. Pide una fruta sola o un mixto; señalar la fruta basta si no sabes el nombre.'],
        ['¿Cuánto cuesta un jugo?', 'Suele costar unos pocos soles. Pregunta el precio antes de que lo preparen, porque varía por tamaño y mezcla.'],
        ['¿Es seguro tomar jugo con hielo?', 'Los viajeros suelen pedirlo sin hielo si dudan del agua. Pide "sin hielo" si prefieres precaución.'],
        ['¿Aceptan tarjeta?', 'Muchos puestos pequeños solo efectivo. Lleva soles.']
      ],
      sources: [SHARED_SOURCES.prompEs, SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'Fresh juices at San Pedro Market',
      metaDescription: 'Fresh juices are the market’s speciality: Andean fruit, how to order, prices and hygiene tips for choosing a stall.',
      eyebrow: 'Food & drinks',
      h1: 'Fresh juices at San Pedro Market',
      lead: 'If there is one thing to order at the market, it is a fresh juice. Fruit blended in front of you, cold and cheap. It is one of the most recommended experiences for visitors to Cusco.',
      updated: AS_OF,
      facts: [
        { label: 'Star', value: 'Fresh juices' },
        { label: 'Price', value: 'From a few soles' },
        { label: 'Style', value: 'Blended to order' },
        { label: 'Payment', value: 'Cash' }
      ],
      sections: [
        {
          id: 'why',
          eyebrow: 'Why',
          h2: 'The market’s speciality',
          lead: 'PROMPERÚ highlights juices among the market’s products.',
          body: [
            'Cusco is highland-fruit country and the market gathers many of them in one aisle. Ordering a fresh juice means asking for that day’s fruit, not a packaged product.',
            'That is why the juice glass has become almost a symbol of the visit: fresh, large and at local price.'
          ]
        },
        {
          id: 'order',
          eyebrow: 'How to order',
          h2: 'Pick fruit and size',
          lead: 'You can mix fruits or ask for a single one.',
          body: [
            'At most stalls you name the fruit (or mix) and the cup size. If you don’t know the names, point at the fruit or ask for "uno mixto".',
            'Always ask the price before they prepare it. Some stalls add milk, oats or honey; say so if you want fruit only with water or ice.'
          ]
        },
        {
          id: 'hygiene',
          eyebrow: 'Hygiene',
          h2: 'Choose with care',
          lead: 'Small precautions reduce risk.',
          body: [
            'Prefer stalls with local customers and clean, displayed fruit. Ask for ice only if you trust its source; many travellers skip it.',
            'Carry small cash and confirm the price. Stalls may not take cards.'
          ]
        }
      ],
      faq: [
        ['What juice to order at San Pedro Market?', 'It depends on the season. Ask for a single fruit or a mix; pointing at the fruit is enough if you don’t know the name.'],
        ['How much is a juice?', 'Usually a few soles. Ask the price before they prepare it, as it varies by size and mix.'],
        ['Is it safe to drink juice with ice?', 'Travellers often ask for no ice if unsure about the water. Say "sin hielo" if you prefer caution.'],
        ['Do they take cards?', 'Many small stalls are cash only. Bring soles.']
      ],
      sources: [SHARED_SOURCES.prompEn, SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'almuerzo-menu-del-dia-san-pedro',
    slugEn: 'lunch-set-menu-san-pedro',
    group: 'comida',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'jugos-naturales-san-pedro', 'cuanto-cuesta-mercado-san-pedro'],
    es: {
      metaTitle: 'Almuerzo y menú del día en el Mercado San Pedro',
      metaDescription: 'Dónde almorzar en el Mercado San Pedro de Cusco: comedores con menú del día, qué incluye y cómo identificar un buen puesto.',
      eyebrow: 'Comida y bebidas',
      h1: 'Almuerzo y menú del día en el Mercado San Pedro',
      lead: 'Al mediodía, los comedores del mercado ofrecen menús del día a precio de mercado local: sopa, plato de fondo y bebida. Es una de las formas más baratas y auténticas de comer en Cusco.',
      updated: AS_OF,
      facts: [
        { label: 'Hora', value: 'Mediodía (12:00–15:00)' },
        { label: 'Formato', value: 'Menú del día' },
        { label: 'Incluye', value: 'Sopa + plato + bebida' },
        { label: 'Precio', value: 'Económico' }
      ],
      sections: [
        {
          id: 'que-es',
          eyebrow: 'Qué es',
          h2: 'El menú del día',
          lead: 'Un almuerzo completo por un precio fijo.',
          body: [
            'En los comedores del mercado el menú del día suele incluir una sopa, un plato de fondo (arroz, carne o pollo, papa y verduras) y una bebida. Es comida casera, no restaurante turístico.',
            'Los platos cambian según el día y la disponibilidad. No esperes una carta fija: el menú se anuncia en una pizarra o se dice en voz alta.'
          ]
        },
        {
          id: 'como-elegir',
          eyebrow: 'Cómo elegir',
          h2: 'Mira antes de sentarte',
          lead: 'El movimiento de gente local es la mejor señal.',
          body: [
            'Recorre los comedores, mira qué cocinan y pregunta el precio del menú. Si hay mucha gente comiendo, suele ser buena señal de rotación y frescura.',
            'Pregunta si el menú incluye bebida y si puedes pedir porciones pequeñas si no tienes mucho apetito.'
          ]
        },
        {
          id: 'pagos',
          eyebrow: 'Pagos',
          h2: 'Efectivo y paciencia',
          lead: 'Lleva suelto y cuenta con el ritmo local.',
          body: [
            'Muchos comedores solo aceptan efectivo. Lleva soles y, si vas en hora punta, cuenta con esperar mesa.',
            'Si vienes de la altura, come ligero y camina despacio después del almuerzo.'
          ]
        }
      ],
      faq: [
        ['¿Se puede almorzar en el Mercado San Pedro?', 'Sí. Los comedores ofrecen menú del día al mediodía, con sopa, plato de fondo y bebida.'],
        ['¿Qué incluye el menú del día?', 'Normalmente sopa, plato de fondo y bebida. Varía por día; pregúntalo antes de sentarte.'],
        ['¿Es barato?', 'Suele ser de los almuerzos más económicos del centro de Cusco, aunque el precio varía por comedor.'],
        ['¿Aceptan tarjeta?', 'Muchos comedores solo efectivo. Lleva soles.']
      ],
      sources: [SHARED_SOURCES.prompEs, SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'Lunch and set menu at San Pedro Market',
      metaDescription: 'Where to have lunch at San Pedro Market in Cusco: comedores with set menu, what it includes and how to spot a good stall.',
      eyebrow: 'Food & drinks',
      h1: 'Lunch and set menu at San Pedro Market',
      lead: 'At midday, the market’s comedores serve a set menu at local market price: soup, main plate and a drink. It is one of the cheapest and most authentic ways to eat in Cusco.',
      updated: AS_OF,
      facts: [
        { label: 'Time', value: 'Midday (12:00–15:00)' },
        { label: 'Format', value: 'Set menu' },
        { label: 'Includes', value: 'Soup + main + drink' },
        { label: 'Price', value: 'Budget' }
      ],
      sections: [
        {
          id: 'what',
          eyebrow: 'What it is',
          h2: 'The set menu',
          lead: 'A full lunch at a fixed price.',
          body: [
            'At the market comedores the set menu usually includes a soup, a main plate (rice, meat or chicken, potato and vegetables) and a drink. It is home-style food, not a tourist restaurant.',
            'Dishes change by day and availability. Don’t expect a fixed menu: it is announced on a board or spoken aloud.'
          ]
        },
        {
          id: 'choose',
          eyebrow: 'How to choose',
          h2: 'Look before you sit',
          lead: 'Local crowds are the best signal.',
          body: [
            'Walk the comedores, see what they cook and ask the menu price. If many people are eating, it usually signals turnover and freshness.',
            'Ask whether the menu includes a drink and whether small portions are possible if your appetite is small.'
          ]
        },
        {
          id: 'pay',
          eyebrow: 'Payment',
          h2: 'Cash and patience',
          lead: 'Bring change and expect the local pace.',
          body: [
            'Many comedores take cash only. Bring soles and, if you go at peak time, expect to wait for a table.',
            'If you are feeling the altitude, eat lightly and walk slowly after lunch.'
          ]
        }
      ],
      faq: [
        ['Can you have lunch at San Pedro Market?', 'Yes. The comedores serve a set menu at midday, with soup, main plate and drink.'],
        ['What does the set menu include?', 'Usually soup, main plate and drink. It varies by day; ask before sitting down.'],
        ['Is it cheap?', 'Often among the cheapest lunches in central Cusco, though price varies by comedor.'],
        ['Do they take cards?', 'Many comedores are cash only. Bring soles.']
      ],
      sources: [SHARED_SOURCES.prompEn, SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'cafe-cerca-mercado-san-pedro',
    slugEn: 'coffee-near-san-pedro-market',
    group: 'comida',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'jugos-naturales-san-pedro', 'ruta-mercado-san-pedro-60-minutos'],
    es: {
      metaTitle: 'Café cerca del Mercado San Pedro',
      metaDescription: 'Dónde tomar café junto al Mercado San Pedro de Cusco: cafeterías del barrio, café peruano y dónde descansar después de recorrer el mercado.',
      eyebrow: 'Comida y bebidas',
      h1: 'Café cerca del Mercado San Pedro',
      lead: 'Después de recorrer el mercado, el barrio de San Pedro tiene cafeterías donde descansar con un café peruano. Algunas quedan a pocos pasos de la plazoleta; otras, a pocas cuadras, en calles como Túpac Amaru y Heladeros.',
      updated: AS_OF,
      facts: [
        { label: 'Café', value: 'Peruano de especialidad' },
        { label: 'Cercanía', value: 'A pocos pasos' },
        { label: 'Uso', value: 'Descanso / wifi' },
        { label: 'Pago', value: 'Efectivo o tarjeta' }
      ],
      sections: [
        {
          id: 'donde',
          eyebrow: 'Dónde',
          h2: 'Cafeterías del barrio',
          lead: 'El cafè peruano tiene espacio propio junto al mercado.',
          body: [
            'Cusco produce café de altura y varias cafeterías del barrio de San Pedro lo sirven. Algunas quedan sobre Túpac Amaru, la calle que bordea el mercado; otras, a pocas cuadras, sobre calles como Heladeros.',
            'Estos locales suelen tener mesas para sentarse, enchufes y wifi, lo que los hace útiles para descansar tras el mercado o planear la caminata hacia el centro.'
          ]
        },
        {
          id: 'como',
          eyebrow: 'Cómo aprovecharlo',
          h2: 'Un alto entre compras y caminata',
          lead: 'Úsalo como punto de transición.',
          body: [
            'Un café es un buen momento para sentarte, hidratarte con calma y decidir tu ruta: hacia la Plaza San Francisco, el Arco de Santa Clara o la Plaza de Armas.',
            'Antes de ir, verifica el horario y el estado de cada local, porque pueden cambiar. Esta guía menciona nombres conocidos del barrio a modo de referencia, no como recomendación de sociedad.'
          ]
        }
      ],
      faq: [
        ['¿Hay café cerca del Mercado San Pedro?', 'Sí. El barrio tiene cafeterías sobre calles como Túpac Amaru y Heladeros, a pocos pasos o cuadras del mercado.'],
        ['¿Vale la pena el café peruano?', 'Cusco produce café de altura y muchos locales lo sirven de especialidad. Es buen lugar para un descanso.'],
        ['¿Tienen wifi?', 'Varias cafeterías del barrio cuentan con mesas y wifi, útiles para planear la caminata. Confirma al entrar.'],
        ['¿Cómo sé si un local está abierto?', 'Verifica el horario y el estado antes de ir; pueden cambiar. Esta guía cita nombres como referencia, no como garantía.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Coffee near San Pedro Market',
      metaDescription: 'Where to get coffee next to San Pedro Market in Cusco: neighbourhood cafés, Peruvian coffee and where to rest after the market.',
      eyebrow: 'Food & drinks',
      h1: 'Coffee near San Pedro Market',
      lead: 'After walking the market, the San Pedro district has cafés where you can rest with Peruvian coffee. Some are steps from the square; others, a few blocks away on streets like Túpac Amaru and Heladeros.',
      updated: AS_OF,
      facts: [
        { label: 'Coffee', value: 'Peruvian speciality' },
        { label: 'Proximity', value: 'Steps away' },
        { label: 'Use', value: 'Rest / wifi' },
        { label: 'Payment', value: 'Cash or card' }
      ],
      sections: [
        {
          id: 'where',
          eyebrow: 'Where',
          h2: 'Neighbourhood cafés',
          lead: 'Peruvian coffee has its own place by the market.',
          body: [
            'Cusco grows highland coffee and several San Pedro cafés serve it. Some sit on Túpac Amaru, the street beside the market; others are a few blocks away on streets like Heladeros.',
            'These spots often have tables, sockets and wifi, which makes them useful to rest after the market or plan your walk to the centre.'
          ]
        },
        {
          id: 'how',
          eyebrow: 'How to use it',
          h2: 'A stop between shopping and walking',
          lead: 'Use it as a transition point.',
          body: [
            'A coffee is a good moment to sit, hydrate and decide your route: toward San Francisco square, Santa Clara arch or the Plaza de Armas.',
            'Before going, check each venue’s hours and status, as they can change. This guide mentions known district names as reference, not as a paid recommendation.'
          ]
        }
      ],
      faq: [
        ['Is there coffee near San Pedro Market?', 'Yes. The district has cafés on streets like Túpac Amaru and Heladeros, steps or blocks from the market.'],
        ['Is Peruvian coffee worth it?', 'Cusco grows highland coffee and many venues serve it as speciality. It is a good rest stop.'],
        ['Do they have wifi?', 'Several district cafés have tables and wifi, useful to plan the walk. Confirm on arrival.'],
        ['How do I know a venue is open?', 'Check hours and status before going; they can change. This guide names places as reference, not as a guarantee.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── C. Compras ─────────────────────────
  {
    slug: 'souvenirs-mercado-san-pedro',
    slugEn: 'souvenirs-san-pedro-market',
    group: 'compras',
    priority: 1,
    related: ['cuanto-cuesta-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro', 'ruta-mercado-san-pedro-60-minutos'],
    es: {
      metaTitle: 'Souvenirs en el Mercado San Pedro',
      metaDescription: 'Qué souvenirs comprar en el Mercado San Pedro de Cusco: artesanía, textiles y productos andinos, y cómo elegir sin sobrepagar.',
      eyebrow: 'Compras',
      h1: 'Souvenirs en el Mercado San Pedro',
      lead: 'El mercado reúne artesanía, textiles y productos andinos en un mismo recinto. Es práctico para comprar regalos, pero conviene saber qué buscar y preguntar el precio antes de tocar la mercadería.',
      updated: AS_OF,
      facts: [
        { label: 'Tipo', value: 'Artesanía y andino' },
        { label: 'Precio', value: 'Preguntar antes' },
        { label: 'Pago', value: 'Efectivo preferido' },
        { label: 'Cuidado', value: 'Sin tocar sin permiso' }
      ],
      sections: [
        {
          id: 'que-comprar',
          eyebrow: 'Qué comprar',
          h2: 'Artesanía y productos andinos',
          lead: 'No es una tienda de camino turístico, sino un mercado de barrio.',
          body: [
            'Encontrarás textiles, chompas de lana o alpaca, bolsos, gorros, hierbas y productos secos andinos. Los precios suelen ser de mercado local, distintos a los de las tiendas del centro histórico.',
            'Para artículos de alpaca y tejidos, pregunta siempre el material y el precio. Esta guía no inventa certificaciones ni garantiza autenticidad: eso se confirma con el vendedor.'
          ]
        },
        {
          id: 'como-elegir',
          eyebrow: 'Cómo elegir',
          h2: 'Pregunta antes de comprar',
          lead: 'Tres reglas simples para no llevarte sorpresas.',
          cards: [
            ['Pregunta el precio', 'En un mercado de abastos no se regatea por costumbre, pero sí se pregunta antes de pesar o envolver.'],
            ['Material', 'Si buscas alpaca o lana, pide que te lo confirmen en voz alta y compara entre puestos.'],
            ['Sin tocar sin permiso', 'Pide antes de manipular la mercadería; algunos puestos lo agradecen y otros lo prohíben.']
          ]
        }
      ],
      faq: [
        ['¿Venden souvenirs en el Mercado San Pedro?', 'Sí. Hay artesanía, textiles y productos andinos, pero es un mercado de barrio, no una tienda de turismo.'],
        ['¿Se puede regatear?', 'No es costumbre en un mercado de abastos. Pregunta el precio antes de comprar.'],
        ['¿Es más barato que el centro?', 'Suele tener precios de mercado local, aunque varía por puesto y temporada. Compara.'],
        ['¿Cómo sé si es alpaca?', 'Pregunta al vendedor y compara entre puestos. Esta guía no certifica materiales.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Souvenirs at San Pedro Market',
      metaDescription: 'What souvenirs to buy at San Pedro Market in Cusco: crafts, textiles and Andean products, and how to choose without overpaying.',
      eyebrow: 'Shopping',
      h1: 'Souvenirs at San Pedro Market',
      lead: 'The market gathers crafts, textiles and Andean products under one roof. It is handy for gifts, but it helps to know what to look for and to ask the price before touching the goods.',
      updated: AS_OF,
      facts: [
        { label: 'Type', value: 'Crafts & Andean' },
        { label: 'Price', value: 'Ask first' },
        { label: 'Payment', value: 'Cash preferred' },
        { label: 'Care', value: 'Don’t touch without asking' }
      ],
      sections: [
        {
          id: 'what',
          eyebrow: 'What to buy',
          h2: 'Crafts and Andean products',
          lead: 'It is a neighbourhood market, not a tourist shop.',
          body: [
            'You will find textiles, wool or alpaca sweaters, bags, hats, herbs and dried Andean products. Prices are usually local market prices, different from the historic-centre shops.',
            'For alpaca items and weavings, always ask the material and price. This guide does not invent certifications or guarantee authenticity: that is confirmed with the seller.'
          ]
        },
        {
          id: 'choose',
          eyebrow: 'How to choose',
          h2: 'Ask before buying',
          lead: 'Three simple rules to avoid surprises.',
          cards: [
            ['Ask the price', 'In a food market haggling is not the custom, but you do ask before weighing or wrapping.'],
            ['Material', 'If you want alpaca or wool, ask for it aloud and compare across stalls.'],
            ['Don’t touch without asking', 'Ask before handling goods; some stalls appreciate it, others forbid it.']
          ]
        }
      ],
      faq: [
        ['Does San Pedro Market sell souvenirs?', 'Yes. There are crafts, textiles and Andean products, but it is a neighbourhood market, not a tourist shop.'],
        ['Can you haggle?', 'Not the custom in a food market. Ask the price before buying.'],
        ['Is it cheaper than the centre?', 'Usually local market prices, though it varies by stall and season. Compare.'],
        ['How do I know if it is alpaca?', 'Ask the seller and compare across stalls. This guide does not certify materials.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── D. Lugares cercanos ─────────────────────────
  {
    slug: 'plazoleta-iglesia-san-pedro-cusco',
    slugEn: 'san-pedro-plaza-church-cusco',
    group: 'lugares',
    priority: 1,
    related: ['historia-mercado-san-pedro', 'arco-santa-clara-cusco', 'plaza-san-francisco-cusco'],
    es: {
      metaTitle: 'Plazoleta e Iglesia de San Pedro en Cusco',
      metaDescription: 'La plazoleta e iglesia de San Pedro frente al mercado: qué ver, su relación con el barrio y cómo llegar desde el Mercado San Pedro.',
      eyebrow: 'Lugares cercanos',
      h1: 'Plazoleta e Iglesia de San Pedro',
      lead: 'Enfrente del Mercado San Pedro está la plazoleta e iglesia de San Pedro. Es el corazón del barrio que da nombre al mercado y un buen punto de partida para recorrer el centro a pie.',
      updated: AS_OF,
      facts: [
        { label: 'Frente al', value: 'Mercado San Pedro' },
        { label: 'Uso', value: 'Plaza e iglesia' },
        { label: 'Caminata', value: '0 min (enfrente)' },
        { label: 'Conexión', value: 'Inicio de rutas' }
      ],
      sections: [
        {
          id: 'que-es',
          eyebrow: 'Qué es',
          h2: 'La puerta del barrio',
          lead: 'La plaza y la iglesia dan la bienvenida a quien llega al mercado.',
          body: [
            'La iglesia de San Pedro y su plazoleta quedan justo enfrente del mercado. Juntas forman el hito que identifica al barrio y explican por qué el mercado lleva ese nombre.',
            'Es un lugar de paso y encuentro: desde aquí salen las calles que conectan el mercado con el resto del centro histórico.'
          ]
        },
        {
          id: 'ruta',
          eyebrow: 'Cómo usarlo',
          h2: 'Tu primera parada',
          lead: 'Úsala como referencia para orientarte.',
          body: [
            'Antes de entrar al mercado o al salir, la plaza es un buen punto para ubicarte y tomar una foto del edificio. Desde aquí puedes encarar hacia el Arco de Santa Clara o la Plaza San Francisco.',
            'El mercado y la plaza son el punto de inicio de varias rutas a pie que esta guía propone.'
          ]
        }
      ],
      faq: [
        ['¿La iglesia de San Pedro está junto al mercado?', 'Sí. La plazoleta e iglesia de San Pedro quedan enfrente del Mercado San Pedro.'],
        ['¿Se puede entrar a la iglesia?', 'Las iglesias suelen permitir visita en horarios de misa o turismo; confirma el horario al llegar.'],
        ['¿Por qué el mercado se llama San Pedro?', 'Por la plaza e iglesia de San Pedro que están frente al edificio.'],
        ['¿Es buen punto para empezar una caminata?', 'Sí. Desde ahí puedes ir al Arco de Santa Clara, Plaza San Francisco y la Plaza de Armas.']
      ],
      sources: [SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'San Pedro square and church in Cusco',
      metaDescription: 'The San Pedro square and church in front of the market: what to see, its link to the district and how to get there from San Pedro Market.',
      eyebrow: 'Nearby places',
      h1: 'San Pedro Square and Church',
      lead: 'In front of San Pedro Market is the San Pedro square and church. It is the heart of the district that gives the market its name and a good starting point to walk the centre on foot.',
      updated: AS_OF,
      facts: [
        { label: 'Facing', value: 'San Pedro Market' },
        { label: 'Use', value: 'Square & church' },
        { label: 'Walk', value: '0 min (across)' },
        { label: 'Connection', value: 'Route start' }
      ],
      sections: [
        {
          id: 'what',
          eyebrow: 'What it is',
          h2: 'The gateway to the district',
          lead: 'The square and church welcome those arriving at the market.',
          body: [
            'The San Pedro church and its square sit right in front of the market. Together they are the landmark that identifies the district and explain why the market bears that name.',
            'It is a place of passage and meeting: from here the streets connect the market to the rest of the historic centre.'
          ]
        },
        {
          id: 'route',
          eyebrow: 'How to use it',
          h2: 'Your first stop',
          lead: 'Use it as a reference to orient yourself.',
          body: [
            'Before entering or after leaving the market, the square is a good spot to get your bearings and photograph the building. From here you can head to Santa Clara arch or San Francisco square.',
            'The market and square are the starting point of several walking routes proposed in this guide.'
          ]
        }
      ],
      faq: [
        ['Is San Pedro church next to the market?', 'Yes. The San Pedro square and church are in front of San Pedro Market.'],
        ['Can you go inside the church?', 'Churches usually allow visits during mass or tourist hours; confirm the schedule on arrival.'],
        ['Why is the market called San Pedro?', 'After the San Pedro square and church in front of the building.'],
        ['Is it a good starting point for a walk?', 'Yes. From there you can go to Santa Clara arch, San Francisco square and the Plaza de Armas.']
      ],
      sources: [SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'arco-santa-clara-cusco',
    slugEn: 'santa-clara-arch-cusco',
    group: 'lugares',
    priority: 1,
    related: ['plaza-san-francisco-cusco', 'plazoleta-iglesia-san-pedro-cusco', 'ruta-san-pedro-santa-clara-san-francisco'],
    es: {
      metaTitle: 'Arco de Santa Clara en Cusco',
      metaDescription: 'El Arco de Santa Clara: historia, dónde está, cómo llegar desde el Mercado San Pedro y por qué es buen punto para fotos y caminata.',
      eyebrow: 'Lugares cercanos',
      h1: 'Arco de Santa Clara',
      lead: 'El Arco de Santa Clara es uno de los arcos coloniales que aún conserva el Cusco. Queda a pocos minutos del Mercado San Pedro y es una parada natural en la caminata hacia el centro histórico.',
      updated: AS_OF,
      facts: [
        { label: 'Tipo', value: 'Arco colonial' },
        { label: 'Desde el mercado', value: 'A pocos minutos' },
        { label: 'Ruta', value: 'Hacia el centro' },
        { label: 'Foto', value: 'Sí' }
      ],
      sections: [
        {
          id: 'que-es',
          eyebrow: 'Qué es',
          h2: 'Un arco que sobrevivió al tiempo',
          lead: 'Formaba parte del sistema de arcos y portales de la ciudad.',
          body: [
            'El Arco de Santa Clara es uno de los pocos arcos coloniales que permanecen en pie en Cusco. Originalmente formaba parte de las murallas y portales que organizaban el tránsito de la ciudad.',
            'Hoy es un hito peatonal: marca el paso del barrio de San Pedro hacia el centro y aparece en muchas rutas a pie.'
          ]
        },
        {
          id: 'como-llegar',
          eyebrow: 'Cómo llegar',
          h2: 'Del mercado al arco',
          lead: 'Una caminata corta y llana.',
          body: [
            'Desde la Plazoleta de San Pedro, camina por las calles que bajan hacia el centro; el arco aparece como punto intermedio antes de llegar a la Plaza San Francisco.',
            'Es un tramo llano y fácil, ideal para quienes prefieren caminar despacio. Cuenta con el tránsito local: cruza con cuidado.'
          ]
        }
      ],
      faq: [
        ['¿Qué es el Arco de Santa Clara?', 'Uno de los arcos coloniales que aún se conservan en Cusco, hoy hito peatonal del barrio de San Pedro.'],
        ['¿Está cerca del Mercado San Pedro?', 'Sí. Queda a pocos minutos a pie, como punto intermedio hacia la Plaza San Francisco.'],
        ['¿Se puede fotografiar?', 'Sí. Es un lugar popular para fotos por su arquitectura colonial.'],
        ['¿Cómo incluirlo en una ruta?', 'Úsalo entre el mercado y la Plaza San Francisco, o en la caminata de San Pedro a la Plaza de Armas.']
      ],
      sources: [SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'Santa Clara Arch in Cusco',
      metaDescription: 'Santa Clara Arch: history, where it is, how to get there from San Pedro Market and why it is good for photos and walking.',
      eyebrow: 'Nearby places',
      h1: 'Santa Clara Arch',
      lead: 'Santa Clara Arch is one of the colonial arches still preserved in Cusco. It is a few minutes from San Pedro Market and a natural stop on the walk toward the historic centre.',
      updated: AS_OF,
      facts: [
        { label: 'Type', value: 'Colonial arch' },
        { label: 'From market', value: 'A few minutes' },
        { label: 'Route', value: 'Toward centre' },
        { label: 'Photo', value: 'Yes' }
      ],
      sections: [
        {
          id: 'what',
          eyebrow: 'What it is',
          h2: 'An arch that survived time',
          lead: 'It was part of the city’s arch and portal system.',
          body: [
            'Santa Clara Arch is one of the few colonial arches still standing in Cusco. It originally belonged to the walls and portals that organised the city’s traffic.',
            'Today it is a pedestrian landmark: it marks the passage from the San Pedro district toward the centre and appears on many walking routes.'
          ]
        },
        {
          id: 'how',
          eyebrow: 'How to get there',
          h2: 'From the market to the arch',
          lead: 'A short, flat walk.',
          body: [
            'From San Pedro square, walk down the streets toward the centre; the arch appears as an intermediate point before San Francisco square.',
            'It is a flat, easy stretch, ideal for those who prefer to walk slowly. Watch the local traffic and cross carefully.'
          ]
        }
      ],
      faq: [
        ['What is Santa Clara Arch?', 'One of the colonial arches still preserved in Cusco, now a pedestrian landmark of the San Pedro district.'],
        ['Is it near San Pedro Market?', 'Yes. A few minutes on foot, as an intermediate point toward San Francisco square.'],
        ['Can you photograph it?', 'Yes. It is a popular spot for photos because of its colonial architecture.'],
        ['How to include it in a route?', 'Use it between the market and San Francisco square, or on the San Pedro to Plaza de Armas walk.']
      ],
      sources: [SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'plaza-san-francisco-cusco',
    slugEn: 'san-francisco-plaza-cusco',
    group: 'lugares',
    priority: 1,
    related: ['arco-santa-clara-cusco', 'plaza-de-armas-desde-mercado-san-pedro', 'ruta-san-pedro-santa-clara-san-francisco'],
    es: {
      metaTitle: 'Plaza San Francisco en Cusco',
      metaDescription: 'La Plaza San Francisco de Cusco: la iglesia y el convento, su relación con el mercado y cómo llegar a pie desde San Pedro.',
      eyebrow: 'Lugares cercanos',
      h1: 'Plaza San Francisco',
      lead: 'La Plaza San Francisco es uno de los primeros grandes hitos del centro histórico de Cusco y queda a pocos minutos del Mercado San Pedro. Su iglesia y convento son de las construcciones más importantes de la ciudad.',
      updated: AS_OF,
      facts: [
        { label: 'Desde el mercado', value: 'A pocos minutos' },
        { label: 'Construcción', value: 'Iglesia y convento' },
        { label: 'Ruta', value: 'Centro histórico' },
        { label: 'Foto', value: 'Sí' }
      ],
      sections: [
        {
          id: 'que-es',
          eyebrow: 'Qué es',
          h2: 'Una plaza fundacional',
          lead: 'Une el barrio de San Pedro con el corazón del centro.',
          body: [
            'La Plaza San Francisco se organizó desde los primeros años coloniales como uno de los accesos principales a la ciudad. La iglesia y el convento de San Francisco son de las edificaciones más relevantes de Cusco.',
            'Desde el mercado, es la siguiente parada natural tras el Arco de Santa Clara.'
          ]
        },
        {
          id: 'ruta',
          eyebrow: 'Cómo llegar',
          h2: 'Mercado → San Francisco',
          lead: 'Un tramo llano y señalizado.',
          body: [
            'Camina desde la Plazoleta de San Pedro por las calles que bajan al centro; cruzarás el Arco de Santa Clara y llegarás a la plaza.',
            'Es un recorrido corto, plano y seguro de día. Úsalo como paso hacia la Plaza de Armas o como punto para descansar.'
          ]
        }
      ],
      faq: [
        ['¿La Plaza San Francisco está cerca del mercado?', 'Sí. Queda a pocos minutos a pie del Mercado San Pedro, tras el Arco de Santa Clara.'],
        ['¿Se puede visitar la iglesia?', 'La iglesia suele permitir visita en horarios de misa o turismo; confirma el horario al llegar.'],
        ['¿Por qué es importante?', 'Es uno de los accesos fundacionales al centro y su convento es de las edificaciones clave de Cusco.'],
        ['¿Cómo incluirla en una ruta?', 'Úsala entre el mercado y la Plaza de Armas, o en la caminata San Pedro–Santa Clara–San Francisco.']
      ],
      sources: [SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'San Francisco Square in Cusco',
      metaDescription: 'Cusco’s San Francisco Square: the church and convent, its link with the market and how to walk there from San Pedro.',
      eyebrow: 'Nearby places',
      h1: 'San Francisco Square',
      lead: 'San Francisco Square is one of the first major landmarks of Cusco’s historic centre and is a few minutes from San Pedro Market. Its church and convent are among the city’s most important buildings.',
      updated: AS_OF,
      facts: [
        { label: 'From market', value: 'A few minutes' },
        { label: 'Building', value: 'Church & convent' },
        { label: 'Route', value: 'Historic centre' },
        { label: 'Photo', value: 'Yes' }
      ],
      sections: [
        {
          id: 'what',
          eyebrow: 'What it is',
          h2: 'A foundational square',
          lead: 'It joins the San Pedro district with the heart of the centre.',
          body: [
            'San Francisco Square was laid out in the early colonial years as one of the city’s main entrances. The San Francisco church and convent are among Cusco’s most important buildings.',
            'From the market, it is the natural next stop after Santa Clara Arch.'
          ]
        },
        {
          id: 'route',
          eyebrow: 'How to get there',
          h2: 'Market → San Francisco',
          lead: 'A flat, signed stretch.',
          body: [
            'Walk from San Pedro square down the streets toward the centre; you will cross Santa Clara Arch and reach the square.',
            'It is a short, flat and safe walk by day. Use it as a step toward the Plaza de Armas or as a place to rest.'
          ]
        }
      ],
      faq: [
        ['Is San Francisco Square near the market?', 'Yes. A few minutes on foot from San Pedro Market, after Santa Clara Arch.'],
        ['Can you visit the church?', 'The church usually allows visits during mass or tourist hours; confirm on arrival.'],
        ['Why is it important?', 'It is a foundational entrance to the centre and its convent is a key Cusco building.'],
        ['How to include it in a route?', 'Use it between the market and the Plaza de Armas, or on the San Pedro–Santa Clara–San Francisco walk.']
      ],
      sources: [SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'plaza-de-armas-desde-mercado-san-pedro',
    slugEn: 'cusco-plaza-de-armas-from-market',
    group: 'lugares',
    priority: 1,
    related: ['plaza-san-francisco-cusco', 'arco-santa-clara-cusco', 'medio-dia-cusco-desde-san-pedro'],
    es: {
      metaTitle: 'De la Plaza de Armas al Mercado San Pedro',
      metaDescription: 'Cómo ir de la Plaza de Armas al Mercado San Pedro a pie: distancia, tiempo, calles y puntos de referencia en el centro de Cusco.',
      eyebrow: 'Lugares cercanos',
      h1: 'De la Plaza de Armas al Mercado San Pedro',
      lead: 'La Plaza de Armas y el Mercado San Pedro están conectados por una caminata corta y llana por el centro histórico. PROMPERÚ sitúa la distancia en unos 8 minutos a pie, aunque el tiempo real depende de tu ritmo y las cuestas.',
      updated: AS_OF,
      facts: [
        { label: 'Distancia', value: 'Caminata corta' },
        { label: 'Tiempo ref.', value: '~8 min (PROMPERÚ)' },
        { label: 'Terreno', value: 'Llano en tramos' },
        { label: 'Ruta', value: 'Centro histórico' }
      ],
      sections: [
        {
          id: 'ruta',
          eyebrow: 'La ruta',
          h2: 'Plaza de Armas → San Pedro',
          lead: 'Baja desde el centro hacia el barrio de San Pedro.',
          body: [
            'Desde la Plaza de Armas, baja por las calles del centro en dirección suroeste; pasarás por la Plaza San Francisco y el Arco de Santa Clara antes de llegar a la Plazoleta de San Pedro, frente al mercado.',
            'PROMPERÚ indica unos 8 minutos a pie como referencia. Cuenta con las cuestas del Cusco y camina despacio si vienes de la altura.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Cómo hacerlo bien',
          lead: 'Puntos de referencia claros.',
          cards: [
            ['Referencia 1', 'Parte de la Plaza de Armas y baja hacia el suroeste del centro.'],
            ['Referencia 2', 'La Plaza San Francisco y el Arco de Santa Clara son los hitos intermedios.'],
            ['Referencia 3', 'La Plazoleta de San Pedro, frente al mercado, es tu llegada.']
          ]
        }
      ],
      faq: [
        ['¿Cuánto se tarda del Mercado San Pedro a la Plaza de Armas?', 'PROMPERÚ indica unos 8 minutos a pie como referencia; el tiempo real depende de tu ritmo y las cuestas.'],
        ['¿La caminata es llana?', 'Es llana en tramos, pero Cusco tiene cuestas. Ve despacio si vienes de la altura.'],
        ['¿Qué hitos intermedia la ruta?', 'Plaza San Francisco y Arco de Santa Clara, antes de llegar a la Plazoleta de San Pedro.'],
        ['¿Se puede combinar con otras visitas?', 'Sí. Es la base de la caminata de medio día desde el mercado por el centro.']
      ],
      sources: [SHARED_SOURCES.prompEs, SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'From Plaza de Armas to San Pedro Market',
      metaDescription: 'How to walk from Plaza de Armas to San Pedro Market: distance, time, streets and landmarks in central Cusco.',
      eyebrow: 'Nearby places',
      h1: 'From Plaza de Armas to San Pedro Market',
      lead: 'The Plaza de Armas and San Pedro Market are connected by a short, mostly flat walk through the historic centre. PROMPERÚ places the distance at about 8 minutes on foot, though real time depends on your pace and the slopes.',
      updated: AS_OF,
      facts: [
        { label: 'Distance', value: 'Short walk' },
        { label: 'Ref. time', value: '~8 min (PROMPERÚ)' },
        { label: 'Terrain', value: 'Flat in parts' },
        { label: 'Route', value: 'Historic centre' }
      ],
      sections: [
        {
          id: 'route',
          eyebrow: 'The route',
          h2: 'Plaza de Armas → San Pedro',
          lead: 'Walk down from the centre toward the San Pedro district.',
          body: [
            'From the Plaza de Armas, walk down the centre streets toward the southwest; you will pass San Francisco square and Santa Clara Arch before reaching San Pedro square, across from the market.',
            'PROMPERÚ gives about 8 minutes on foot as a reference. Account for Cusco’s slopes and walk slowly if you are feeling the altitude.'
          ]
        },
        {
          id: 'tips',
          eyebrow: 'Tips',
          h2: 'How to do it well',
          lead: 'Clear landmarks.',
          cards: [
            ['Landmark 1', 'Start at the Plaza de Armas and head southwest from the centre.'],
            ['Landmark 2', 'San Francisco square and Santa Clara Arch are the intermediate points.'],
            ['Landmark 3', 'San Pedro square, across from the market, is your arrival.']
          ]
        }
      ],
      faq: [
        ['How long from San Pedro Market to Plaza de Armas?', 'PROMPERÚ gives about 8 minutes on foot as a reference; real time depends on your pace and the slopes.'],
        ['Is the walk flat?', 'Flat in parts, but Cusco has slopes. Go slowly if you are feeling the altitude.'],
        ['What are the intermediate landmarks?', 'San Francisco square and Santa Clara Arch, before reaching San Pedro square.'],
        ['Can it combine with other visits?', 'Yes. It is the base of the half-day walk from the market through the centre.']
      ],
      sources: [SHARED_SOURCES.prompEn, SHARED_SOURCES.maps]
    }
  },
  // ───────────────────────── E. Rutas e itinerarios ─────────────────────────
  {
    slug: 'ruta-mercado-san-pedro-60-minutos',
    slugEn: 'san-pedro-market-60-minute-route',
    group: 'rutas',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'jugos-naturales-san-pedro', 'plazoleta-iglesia-san-pedro-cusco'],
    es: {
      metaTitle: 'Ruta de 60 minutos por el Mercado San Pedro',
      metaDescription: 'Cómo recorrer el Mercado San Pedro en una hora: zonas a ver, jugos, comida y fotos, con un orden práctico para aprovechar el tiempo.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Ruta de 60 minutos por el Mercado San Pedro',
      lead: 'Si solo tienes una hora, esta ruta te ayuda a ver lo esencial del mercado sin correr: frutas, comida preparada, jugos y la plazoleta frente al edificio.',
      updated: AS_OF,
      facts: [
        { label: 'Duración', value: '~60 min' },
        { label: 'Nivel', value: 'Fácil' },
        { label: 'Terreno', value: 'Llano (interior)' },
        { label: 'Inicio', value: 'Plazoleta San Pedro' }
      ],
      sections: [
        {
          id: 'orden',
          eyebrow: 'El orden',
          h2: 'Un recorrido en 4 pasos',
          lead: 'Empieza afuera y termina con un jugo.',
          cards: [
            ['1. Plazoleta', 'Frente al mercado: foto del edificio y orientación.'],
            ['2. Pasillos', 'Recorre frutas, granos y panes para ver la escala del mercado.'],
            ['3. Comedores', 'Mira los menús y el bullicio de la comida preparada.'],
            ['4. Jugo', 'Cierra con un jugo natural en un puesto con movimiento.']
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Aprovecha el tiempo',
          lead: 'No intentes comprarlo todo.',
          body: [
            'Con una hora basta para recorrer los pasillos principales y probar un jugo. Deja las compras grandes o el almuerzo para otra visita si vas con prisa.',
            'Ve temprano si puedes: habrá menos gente y más opciones en los puestos de comida.'
          ]
        }
      ],
      faq: [
        ['¿Se puede ver el mercado en una hora?', 'Sí. Esta ruta de 60 minutos cubre lo esencial: plaza, pasillos, comedores y un jugo.'],
        ['¿Qué hacer si tengo menos tiempo?', 'Entra, recorre un par de pasillos y toma un jugo; eso ya da una buena idea del lugar.'],
        ['¿Conviene ir temprano?', 'Sí. Hay menos gente y más opciones en los puestos de comida entre 07:00 y 09:00.'],
        ['¿La ruta es apta para todos?', 'Es fácil y llana dentro del mercado, aunque puede haber aglomeraciones.']
      ],
      sources: [SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: '60-minute route through San Pedro Market',
      metaDescription: 'How to walk San Pedro Market in one hour: areas to see, juices, food and photos with a practical order to use your time.',
      eyebrow: 'Routes & itineraries',
      h1: '60-minute route through San Pedro Market',
      lead: 'If you only have an hour, this route helps you see the market essentials without rushing: fruit, cooked food, juices and the square in front of the building.',
      updated: AS_OF,
      facts: [
        { label: 'Duration', value: '~60 min' },
        { label: 'Level', value: 'Easy' },
        { label: 'Terrain', value: 'Flat (indoor)' },
        { label: 'Start', value: 'San Pedro square' }
      ],
      sections: [
        {
          id: 'order',
          eyebrow: 'The order',
          h2: 'A walk in 4 steps',
          lead: 'Start outside and end with a juice.',
          cards: [
            ['1. Square', 'In front of the market: photo of the building and orientation.'],
            ['2. Aisles', 'Walk fruit, grains and bread to see the market’s scale.'],
            ['3. Comedores', 'Look at the menus and the buzz of cooked food.'],
            ['4. Juice', 'Close with a fresh juice at a busy stall.']
          ]
        },
        {
          id: 'tips',
          eyebrow: 'Tips',
          h2: 'Make the most of your time',
          lead: 'Don’t try to buy everything.',
          body: [
            'With one hour you can cover the main aisles and try a juice. Leave big shopping or lunch for another visit if you are in a hurry.',
            'Go early if you can: fewer people and more choice at food stalls.'
          ]
        }
      ],
      faq: [
        ['Can you see the market in an hour?', 'Yes. This 60-minute route covers the essentials: square, aisles, comedores and a juice.'],
        ['What if I have less time?', 'Step in, walk a couple of aisles and get a juice; that already gives a good sense of the place.'],
        ['Is early better?', 'Yes. Fewer people and more choice at food stalls between 07:00 and 09:00.'],
        ['Is the route for everyone?', 'It is easy and flat inside the market, though it can get crowded.']
      ],
      sources: [SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'ruta-gastronomica-san-pedro-dos-horas',
    slugEn: 'san-pedro-food-route-two-hours',
    group: 'rutas',
    priority: 1,
    related: ['desayunar-en-mercado-san-pedro', 'jugos-naturales-san-pedro', 'almuerzo-menu-del-dia-san-pedro'],
    es: {
      metaTitle: 'Ruta gastronómica de 2 horas en el Mercado San Pedro',
      metaDescription: 'Una ruta de comida de dos horas por el Mercado San Pedro: desayuno o almuerzo, jugos, pan y café, con orden de degustación.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Ruta gastronómica de 2 horas por el Mercado San Pedro',
      lead: 'Si quieres enfocarte en la comida, esta ruta de dos horas combina un desayuno o almuerzo, un jugo natural, un poco de pan y un café del barrio para cerrar.',
      updated: AS_OF,
      facts: [
        { label: 'Duración', value: '~2 horas' },
        { label: 'Enfoque', value: 'Comida' },
        { label: 'Nivel', value: 'Fácil' },
        { label: 'Inicio', value: 'Comedores del mercado' }
      ],
      sections: [
        {
          id: 'orden',
          eyebrow: 'El orden',
          h2: 'De lo salado a lo dulce',
          lead: 'Empieza con un plato y termina con café.',
          cards: [
            ['1. Comida', 'Desayuno o menú del día en un comedor con movimiento.'],
            ['2. Jugo', 'Fruta recién licuada como acompañamiento o postre.'],
            ['3. Pan', 'Compra pan chuta u otro pan local para llevar.'],
            ['4. Café', 'Cierra en una cafetería del barrio cercana al mercado.']
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Come con calma',
          lead: 'La altura invita a ir despacio.',
          body: [
            'No apures. Come ligero y camina suavemente después. Si vienes de la altura, hidrátate y evita excederte.',
            'Pregunta precios antes de pedir y lleva efectivo para los puestos pequeños.'
          ]
        }
      ],
      faq: [
        ['¿Cómo armar una ruta de comida en el mercado?', 'Empieza con un plato en un comedor, añade un jugo natural, compra pan y cierra con café del barrio.'],
        ['¿2 horas son suficientes?', 'Sí para una experiencia de comida tranquila; si quieres comprar, añade tiempo.'],
        ['¿Conviene el almuerzo o el desayuno?', 'Depende de la hora. El desayuno es bueno temprano; el menú del día, al mediodía.'],
        ['¿Qué llevar?', 'Efectivo en soles y tiempo para caminar despacio.']
      ],
      sources: [SHARED_SOURCES.prompEs, SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: '2-hour food route at San Pedro Market',
      metaDescription: 'A two-hour food route through San Pedro Market: breakfast or lunch, juices, bread and coffee, with a tasting order.',
      eyebrow: 'Routes & itineraries',
      h1: '2-hour food route through San Pedro Market',
      lead: 'If you want to focus on food, this two-hour route combines breakfast or lunch, a fresh juice, some bread and a neighbourhood coffee to close.',
      updated: AS_OF,
      facts: [
        { label: 'Duration', value: '~2 hours' },
        { label: 'Focus', value: 'Food' },
        { label: 'Level', value: 'Easy' },
        { label: 'Start', value: 'Market comedores' }
      ],
      sections: [
        {
          id: 'order',
          eyebrow: 'The order',
          h2: 'From savoury to sweet',
          lead: 'Start with a plate and end with coffee.',
          cards: [
            ['1. Food', 'Breakfast or set menu at a busy comedor.'],
            ['2. Juice', 'Freshly blended fruit as a side or dessert.'],
            ['3. Bread', 'Buy chuta bread or other local bread to take.'],
            ['4. Coffee', 'Close at a neighbourhood café near the market.']
          ]
        },
        {
          id: 'tips',
          eyebrow: 'Tips',
          h2: 'Eat slowly',
          lead: 'The altitude invites a calm pace.',
          body: [
            'Don’t rush. Eat lightly and walk gently afterwards. If you are feeling the altitude, hydrate and avoid overdoing it.',
            'Ask prices before ordering and bring cash for small stalls.'
          ]
        }
      ],
      faq: [
        ['How to build a food route at the market?', 'Start with a plate at a comedor, add a fresh juice, buy bread and close with neighbourhood coffee.'],
        ['Are 2 hours enough?', 'Yes for a relaxed food experience; add time if you want to shop.'],
        ['Lunch or breakfast?', 'Depends on the hour. Breakfast is good early; the set menu at midday.'],
        ['What to bring?', 'Cash in soles and time to walk slowly.']
      ],
      sources: [SHARED_SOURCES.prompEn, SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'ruta-san-pedro-santa-clara-san-francisco',
    slugEn: 'san-pedro-santa-clara-san-francisco-walk',
    group: 'rutas',
    priority: 1,
    related: ['plazoleta-iglesia-san-pedro-cusco', 'arco-santa-clara-cusco', 'plaza-san-francisco-cusco'],
    es: {
      metaTitle: 'Caminata San Pedro – Santa Clara – San Francisco',
      metaDescription: 'Ruta a pie del Mercado San Pedro al Arco de Santa Clara y la Plaza San Francisco: distancia, tiempo y puntos de interés.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Caminata San Pedro – Santa Clara – San Francisco',
      lead: 'Una ruta corta y llana que conecta el mercado con dos hitos coloniales del centro: el Arco de Santa Clara y la Plaza San Francisco. Ideal después de visitar el mercado.',
      updated: AS_OF,
      facts: [
        { label: 'Duración', value: '~20–30 min' },
        { label: 'Nivel', value: 'Fácil' },
        { label: 'Terreno', value: 'Llano' },
        { label: 'Hitos', value: '2 (arco + plaza)' }
      ],
      sections: [
        {
          id: 'ruta',
          eyebrow: 'La ruta',
          h2: 'Mercado → San Francisco',
          lead: 'Tres puntos unidos a pie.',
          cards: [
            ['Inicio', 'Plazoleta de San Pedro, frente al mercado.'],
            ['Paso 1', 'Arco de Santa Clara, a pocos minutos.'],
            ['Fin', 'Plaza San Francisco, tras el arco.']
          ]
        },
        {
          id: 'por-que',
          eyebrow: 'Por qué',
          h2: 'Más que compras',
          lead: 'Une mercado e historia.',
          body: [
            'Esta caminata aprovecha que el mercado y los hitos coloniales están cerca. Te permite leer la ciudad como un conjunto: abasto, arquitectura y vida cotidiana.',
            'Es llana y segura de día. Cuenta con el tránsito local al cruzar calles.'
          ]
        }
      ],
      faq: [
        ['¿Cómo ir del mercado a la Plaza San Francisco?', 'A pie: baja por el centro, cruza el Arco de Santa Clara y llega a la plaza. Unos 20–30 minutos.'],
        ['¿La ruta es llana?', 'Sí, es mayormente llana y fácil, aunque Cusco tiene algunas cuestas.'],
        ['¿Se puede hacer con niños?', 'Sí, es corta y llana; ve despacio con la altura y el tránsito.'],
        ['¿Qué ver en la plaza?', 'La iglesia y el convento de San Francisco, uno de los edificios clave de Cusco.']
      ],
      sources: [SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'San Pedro – Santa Clara – San Francisco walk',
      metaDescription: 'A walking route from San Pedro Market to Santa Clara Arch and San Francisco Square: distance, time and points of interest.',
      eyebrow: 'Routes & itineraries',
      h1: 'San Pedro – Santa Clara – San Francisco walk',
      lead: 'A short, flat walk that connects the market with two colonial landmarks of the centre: Santa Clara Arch and San Francisco Square. Ideal after visiting the market.',
      updated: AS_OF,
      facts: [
        { label: 'Duration', value: '~20–30 min' },
        { label: 'Level', value: 'Easy' },
        { label: 'Terrain', value: 'Flat' },
        { label: 'Landmarks', value: '2 (arch + square)' }
      ],
      sections: [
        {
          id: 'route',
          eyebrow: 'The route',
          h2: 'Market → San Francisco',
          lead: 'Three points joined on foot.',
          cards: [
            ['Start', 'San Pedro square, across from the market.'],
            ['Step 1', 'Santa Clara Arch, a few minutes away.'],
            ['End', 'San Francisco Square, past the arch.']
          ]
        },
        {
          id: 'why',
          eyebrow: 'Why',
          h2: 'More than shopping',
          lead: 'It links market and history.',
          body: [
            'This walk takes advantage of the market and colonial landmarks being close. It lets you read the city as a whole: supply, architecture and daily life.',
            'It is flat and safe by day. Watch local traffic when crossing streets.'
          ]
        }
      ],
      faq: [
        ['How to go from the market to San Francisco Square?', 'On foot: walk down the centre, cross Santa Clara Arch and reach the square. About 20–30 minutes.'],
        ['Is the route flat?', 'Yes, mostly flat and easy, though Cusco has some slopes.'],
        ['Can it be done with children?', 'Yes, it is short and flat; go slowly with the altitude and traffic.'],
        ['What to see at the square?', 'The San Francisco church and convent, one of Cusco’s key buildings.']
      ],
      sources: [SHARED_SOURCES.maps]
    }
  },
  {
    slug: 'medio-dia-cusco-desde-san-pedro',
    slugEn: 'half-day-cusco-from-san-pedro',
    group: 'rutas',
    priority: 1,
    related: ['plaza-de-armas-desde-mercado-san-pedro', 'ruta-san-pedro-santa-clara-san-francisco', 'cafe-cerca-mercado-san-pedro'],
    es: {
      metaTitle: 'Medio día en Cusco desde el Mercado San Pedro',
      metaDescription: 'Itinerario de medio día que empieza en el Mercado San Pedro y recorre el centro histórico: Santa Clara, San Francisco, Plaza de Armas y café.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Medio día en Cusco desde el Mercado San Pedro',
      lead: 'Un itinerario de unas 4–5 horas que usa el mercado como punto de partida para recorrer el centro histórico a pie: Santa Clara, San Francisco, la Plaza de Armas y un café de descanso.',
      updated: AS_OF,
      facts: [
        { label: 'Duración', value: '~4–5 horas' },
        { label: 'Enfoque', value: 'Centro histórico' },
        { label: 'Nivel', value: 'Fácil / medio' },
        { label: 'Inicio', value: 'Mercado San Pedro' }
      ],
      sections: [
        {
          id: 'orden',
          eyebrow: 'El orden',
          h2: 'Mañana completa',
          lead: 'Mercado, hitos y descanso.',
          cards: [
            ['09:00', 'Recorre el mercado y toma un jugo o desayuno.'],
            ['10:30', 'Camina a San Francisco vía el Arco de Santa Clara.'],
            ['12:00', 'Llega a la Plaza de Armas y almuerza en el centro.'],
            ['14:00', 'Café de descanso antes de seguir o volver.']
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Ritmo de altura',
          lead: 'Deja margen para caminar despacio.',
          body: [
            'Cusco está a más de 3.300 m. No apures el ritmo: hidrátate, come ligero y toma el café como pausa.',
            'Este itinerario es flexible: puedes acortarlo si solo quieres el mercado y la Plaza de Armas.'
          ]
        }
      ],
      faq: [
        ['¿Se puede hacer un medio día desde el mercado?', 'Sí. Unas 4–5 horas cubren mercado, Santa Clara, San Francisco y la Plaza de Armas con calma.'],
        ['¿Conviene empezar en el mercado?', 'Sí. Es un punto de partida natural hacia el centro por calles llanas y señalizadas.'],
        ['¿Qué llevar?', 'Efectivo, agua, calzado cómodo y tiempo para la altura.'],
        ['¿Se puede acortar?', 'Sí. Mercado + Plaza de Armas es un recorrido mínimo de unas 2 horas.']
      ],
      sources: [SHARED_SOURCES.prompEs, SHARED_SOURCES.maps]
    },
    en: {
      metaTitle: 'Half day in Cusco from San Pedro Market',
      metaDescription: 'A half-day itinerary starting at San Pedro Market and walking the historic centre: Santa Clara, San Francisco, Plaza de Armas and coffee.',
      eyebrow: 'Routes & itineraries',
      h1: 'Half day in Cusco from San Pedro Market',
      lead: 'A 4–5 hour itinerary that uses the market as a starting point to walk the historic centre on foot: Santa Clara, San Francisco, the Plaza de Armas and a rest coffee.',
      updated: AS_OF,
      facts: [
        { label: 'Duration', value: '~4–5 hours' },
        { label: 'Focus', value: 'Historic centre' },
        { label: 'Level', value: 'Easy / moderate' },
        { label: 'Start', value: 'San Pedro Market' }
      ],
      sections: [
        {
          id: 'order',
          eyebrow: 'The order',
          h2: 'A full morning',
          lead: 'Market, landmarks and rest.',
          cards: [
            ['09:00', 'Walk the market and have a juice or breakfast.'],
            ['10:30', 'Walk to San Francisco via Santa Clara Arch.'],
            ['12:00', 'Reach the Plaza de Armas and lunch in the centre.'],
            ['14:00', 'Rest coffee before continuing or heading back.']
          ]
        },
        {
          id: 'tips',
          eyebrow: 'Tips',
          h2: 'Altitude pace',
          lead: 'Leave margin to walk slowly.',
          body: [
            'Cusco is above 3,300 m. Don’t rush: hydrate, eat lightly and treat the coffee as a pause.',
            'This itinerary is flexible: you can shorten it to just the market and the Plaza de Armas.'
          ]
        }
      ],
      faq: [
        ['Can you do a half day from the market?', 'Yes. About 4–5 hours calmly cover the market, Santa Clara, San Francisco and the Plaza de Armas.'],
        ['Is starting at the market a good idea?', 'Yes. It is a natural starting point toward the centre via flat, signed streets.'],
        ['What to bring?', 'Cash, water, comfortable shoes and time for the altitude.'],
        ['Can it be shortened?', 'Yes. Market + Plaza de Armas is a minimum 2-hour walk.']
      ],
      sources: [SHARED_SOURCES.prompEn, SHARED_SOURCES.maps]
    }
  },

  // ───────────────────────── B. Planifica tu visita (P2) ─────────────────────────
  {
    slug: 'horario-mercado-san-pedro',
    slugEn: 'san-pedro-market-opening-hours',
    group: 'visita',
    priority: 2,
    related: ['como-llegar-mercado-san-pedro', 'entrada-mercado-san-pedro', 'mejor-momento-visitar-mercado-san-pedro', 'plaza-de-armas-desde-mercado-san-pedro'],
    es: {
      metaTitle: 'Horario del Mercado San Pedro de Cusco',
      metaDescription: 'Cuándo abre y cierra el Mercado San Pedro de Cusco, cómo varían los horarios por sector y qué conviene saber antes de ir.',
      eyebrow: 'Planifica tu visita',
      h1: 'Horario del Mercado San Pedro de Cusco',
      lead: 'El Mercado Central de San Pedro funciona todos los días, pero los horarios cambian según el sector: las cocinas y el abasto abren temprano, mientras que algunos puestos cierran al caer la tarde.',
      updated: AS_OF,
      facts: [
        { label: 'Inauguración', value: '1925' },
        { label: 'Tipo', value: 'Mercado de abastos' },
        { label: 'Zona', value: 'Centro histórico' },
        { label: 'Estado', value: 'Patrimonio cultural' }
      ],
      sections: [
        {
          id: 'general',
          eyebrow: 'En general',
          h2: 'Un mercado de mañana a tarde',
          lead: 'El recinto está activo desde temprano y baja el ritmo hacia la tarde.',
          body: [
            'Las frutas, verduras, carnes y granos arrancan en las primeras horas; las cocinas preparadas y los jugos concentran su mayor movimiento a la hora del desayuno y el almuerzo.',
            'Hacia la tarde varios puestos cierran antes que otros, así que conviene ir con margen si buscas algo concreto.'
          ]
        },
        {
          id: 'sectores',
          eyebrow: 'Por sector',
          h2: 'No todos cierran igual',
          lead: 'No hay un horario oficial único: cada puesto gestiona el suyo.',
          body: [
            'Los sectores de abasto y alimentación mantienen horarios más tempraneros; los de artesanías y recuerdos suelen atender más horas, acorde al paso de visitantes.',
            'Los tiempos son una referencia, no una garantía: al planificar, considera que lo que buscas puede no estar disponible al final del día.'
          ]
        },
        {
          id: 'cuando',
          eyebrow: 'Cuándo ir',
          h2: 'La mejor ventana del día',
          lead: 'La mañana reúne lo mejor del mercado.',
          body: [
            'Para desayunar o tomar jugo natural, la mañana es ideal. Para comprar artesanías con calma, la mañana temprano y el mediodía suelen estar completos.',
            'Si quieres evitar aglomeraciones, las primeras horas de la mañana son las más tranquilas.'
          ]
        }
      ],
      faq: [
        ['¿A qué hora abre el Mercado San Pedro?', 'No tiene un horario oficial único; el recinto está activo desde temprano y la mayoría de puestos atiende durante el día. Verifica al planificar tu visita.'],
        ['¿El mercado abre todos los días?', 'Sí, funciona todos los días, aunque los horarios varían por sector y algunos puestos cierran al caer la tarde.'],
        ['¿A qué hora conviene ir para comer?', 'A la hora del desayuno y del almuerzo hay mayor movimiento de cocinas y jugos; la mañana es la mejor ventana.'],
        ['¿Se puede ir tarde?', 'Sí, pero varios puestos cierran al caer la tarde. Ve con margen si buscas algo específico.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco opening hours',
      metaDescription: 'When San Pedro Market in Cusco opens and closes, how hours vary by section, and what to know before you go.',
      eyebrow: 'Plan your visit',
      h1: 'San Pedro Market Cusco opening hours',
      lead: 'The Mercado Central de San Pedro is open every day, but hours change by section: food stalls and produce open early, while some stalls close by late afternoon.',
      updated: AS_OF,
      facts: [
        { label: 'Opened', value: '1925' },
        { label: 'Type', value: 'Food market' },
        { label: 'Area', value: 'Historic centre' },
        { label: 'Status', value: 'Cultural heritage' }
      ],
      sections: [
        {
          id: 'general',
          eyebrow: 'In general',
          h2: 'A market from morning to afternoon',
          lead: 'The building is active from early morning and slows toward afternoon.',
          body: [
            'Fruit, vegetable, meat and grain sections start in the early hours; cooked-food stalls and juices peak at breakfast and lunch.',
            'By afternoon several stalls close before others, so leave margin if you are looking for something specific.'
          ]
        },
        {
          id: 'sectores',
          eyebrow: 'By section',
          h2: 'Not all stalls close at the same time',
          lead: 'There is no single official timetable: each stall manages its own.',
          body: [
            'Produce and food sections keep earlier hours; craft and souvenir stalls often stay open longer, following visitor flow.',
            'Times are a guide, not a guarantee: when planning, expect what you want may be unavailable late in the day.'
          ]
        },
        {
          id: 'cuando',
          eyebrow: 'When to go',
          h2: 'The best window of the day',
          lead: 'Morning gathers the market at its best.',
          body: [
            'For breakfast or fresh juice, morning is ideal. To buy crafts calmly, early morning and midday are usually full.',
            'To avoid crowds, the first hours of the morning are the quietest.'
          ]
        }
      ],
      faq: [
        ['What time does San Pedro Market open?', 'There is no single official timetable; the building is active from early morning and most stalls serve through the day. Verify when planning your visit.'],
        ['Is the market open every day?', 'Yes, it operates daily, though hours vary by section and some stalls close by late afternoon.'],
        ['When should I go to eat?', 'At breakfast and lunch the cooked-food stalls and juices are busiest; morning is the best window.'],
        ['Can I go late?', 'Yes, but several stalls close by late afternoon. Leave margin if you want something specific.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'como-llegar-mercado-san-pedro',
    slugEn: 'how-to-get-to-san-pedro-market',
    group: 'visita',
    priority: 2,
    related: ['horario-mercado-san-pedro', 'estacion-tren-wanchaq-cusco', 'mercado-san-pedro-cusco-desde-aeropuerto', 'plaza-de-armas-desde-mercado-san-pedro'],
    es: {
      metaTitle: 'Cómo llegar al Mercado San Pedro de Cusco',
      metaDescription: 'Opciones para llegar al Mercado San Pedro de Cusco a pie, en taxi y desde la Plaza de Armas, la estación y el aeropuerto.',
      eyebrow: 'Planifica tu visita',
      h1: 'Cómo llegar al Mercado San Pedro de Cusco',
      lead: 'El mercado queda en el barrio de San Pedro, a pocos minutos a pie del centro histórico. Se puede ir caminando desde la Plaza de Armas o en taxi, y está cerca de la estación de tren y del terminal.',
      updated: AS_OF,
      facts: [
        { label: 'Ubicación', value: 'Barrio de San Pedro' },
        { label: 'A pie desde Plaza de Armas', value: '~10–15 min' },
        { label: 'Cerca de', value: 'Estación Wanchaq' },
        { label: 'Zona', value: 'Centro histórico' }
      ],
      sections: [
        {
          id: 'a-pie',
          eyebrow: 'A pie desde el centro',
          h2: 'Un paseo corto y llano',
          lead: 'La forma más sencilla de combinar el mercado con el casco antiguo.',
          body: [
            'Desde la Plaza de Armas baja por las calles del centro hasta la plazoleta de San Pedro. El recorrido es mayormente llano y señalizado, y tarda unos 10 a 15 minutos.',
            'Es la manera más directa de unir el mercado con una caminata por el centro histórico.'
          ]
        },
        {
          id: 'taxi',
          eyebrow: 'En taxi o vehículo',
          h2: 'Corto trayecto en auto',
          lead: 'Útil con equipaje o poca movilidad.',
          body: [
            'Un taxi o servicio de movilidad desde el centro es un viaje corto. Pide que te deje en la plazoleta de San Pedro o frente al mercado.',
            'El tráfico del centro puede ser lento en horas punta; la caminata a veces resulta más rápida.'
          ]
        },
        {
          id: 'estacion',
          eyebrow: 'Desde la estación y el terminal',
          h2: 'Cerca de Wanchaq',
          lead: 'Muchos viajeros lo usan como primera parada.',
          body: [
            'La estación de tren Wanchaq y el terminal terrestre quedan a una distancia manejable del mercado; es común combinar ambas paradas al llegar a Cusco.',
            'Desde el aeropuerto, el mercado queda a un trayecto en vehículo de varios minutos, según el tráfico.'
          ]
        }
      ],
      faq: [
        ['¿Se puede ir caminando desde la Plaza de Armas?', 'Sí. El recorrido es corto, llano y señalizado, de unos 10 a 15 minutos.'],
        ['¿Vale la pena tomar taxi?', 'Para equipaje o poca movilidad, sí. Desde el centro es un trayecto corto, aunque el tráfico puede demorarlo.'],
        ['¿El mercado está cerca de la estación de tren?', 'Sí, la estación Wanchaq queda a una distancia manejable, y muchos viajeros combinan ambas paradas.'],
        ['¿Cómo llegar desde el aeropuerto?', 'En vehículo, con un trayecto de varios minutos según el tráfico; el mercado está del lado del centro histórico.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'How to get to San Pedro Market Cusco',
      metaDescription: 'Ways to reach San Pedro Market in Cusco on foot, by taxi, and from the Plaza de Armas, the station and the airport.',
      eyebrow: 'Plan your visit',
      h1: 'How to get to San Pedro Market Cusco',
      lead: 'The market is in the San Pedro district, a few minutes’ walk from the historic centre. You can walk from the Plaza de Armas or take a taxi, and it is close to the train station and the terminal.',
      updated: AS_OF,
      facts: [
        { label: 'Location', value: 'San Pedro district' },
        { label: 'Walk from Plaza de Armas', value: '~10–15 min' },
        { label: 'Near', value: 'Wanchaq station' },
        { label: 'Area', value: 'Historic centre' }
      ],
      sections: [
        {
          id: 'a-pie',
          eyebrow: 'On foot from the centre',
          h2: 'A short, flat walk',
          lead: 'The simplest way to combine the market with the old town.',
          body: [
            'From the Plaza de Armas, walk down the centre streets to the San Pedro square. The route is mostly flat and signed, about 10–15 minutes.',
            'It is the most direct way to join the market with a walk through the historic centre.'
          ]
        },
        {
          id: 'taxi',
          eyebrow: 'By taxi or car',
          h2: 'A short drive',
          lead: 'Useful with luggage or limited mobility.',
          body: [
            'A taxi or ride app from the centre is a short trip. Ask to be dropped at the San Pedro square or in front of the market.',
            'Centre traffic can be slow at peak hours; walking is sometimes faster.'
          ]
        },
        {
          id: 'estacion',
          eyebrow: 'From the station and terminal',
          h2: 'Close to Wanchaq',
          lead: 'Many travellers use it as a first stop.',
          body: [
            'Wanchaq train station and the bus terminal are a manageable distance from the market; it is common to combine both stops on arrival in Cusco.',
            'From the airport, the market is a vehicle ride of several minutes depending on traffic.'
          ]
        }
      ],
      faq: [
        ['Can you walk from the Plaza de Armas?', 'Yes. The walk is short, flat and signed, about 10–15 minutes.'],
        ['Is a taxi worth it?', 'For luggage or limited mobility, yes. From the centre it is a short trip, though traffic can delay it.'],
        ['Is the market near the train station?', 'Yes, Wanchaq station is a manageable distance, and many travellers combine both stops.'],
        ['How do I get from the airport?', 'By vehicle, a ride of several minutes depending on traffic; the market is on the historic-centre side of town.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mercado-san-pedro-seguridad',
    slugEn: 'san-pedro-market-safety-tips',
    group: 'visita',
    priority: 2,
    related: ['como-llegar-mercado-san-pedro', 'mercado-san-pedro-con-ninos', 'mejor-momento-visitar-mercado-san-pedro'],
    es: {
      metaTitle: 'Seguridad en el Mercado San Pedro de Cusco',
      metaDescription: 'Consejos prácticos de seguridad para visitar el Mercado San Pedro de Cusco: pertenencias, altura y horarios.',
      eyebrow: 'Planifica tu visita',
      h1: 'Seguridad en el Mercado San Pedro de Cusco',
      lead: 'El mercado es un espacio concurrido y tranquilo para visitantes, pero como cualquier mercado urbano conviene precaución básica con las pertenencias y con la altura de Cusco.',
      updated: AS_OF,
      sections: [
        {
          id: 'pertenencias',
          eyebrow: 'Pertenencias',
          h2: 'Cuida lo básico',
          lead: 'Los mercados aglomerados invitan a distracciones.',
          body: [
            'Lleva dinero y documentos en un lugar seguro y evita sacar objetos de valor en medio del pasillo.',
            'Una mochila frontal y bolsos cerrados reducen el riesgo. No dejes equipaje ni compras sobre los mostradores sin vigilancia.'
          ]
        },
        {
          id: 'altura',
          eyebrow: 'Altura y ritmo',
          h2: 'Camina despacio',
          lead: 'Cusco está por encima de los 3.300 m.',
          body: [
            'La caminata y el peso de las compras pueden cansar más de lo habitual; hidrátate y no te apures.',
            'Si recién llegas, reserva el mercado para el segundo día y deja margen para aclimatarte.'
          ]
        },
        {
          id: 'horarios',
          eyebrow: 'Horarios y zonas',
          h2: 'Mejor de día',
          lead: 'Visita con luz y gente.',
          body: [
            'Prefiere las horas con más afluencia, cuando el recinto está más vivo y vigilado por el propio movimiento.',
            'De noche, las inmediaciones se vacían; regresa al centro con tiempo y en taxi si es tarde.'
          ]
        }
      ],
      faq: [
        ['¿Es seguro el Mercado San Pedro?', 'Es un mercado concurrido y tranquilo para visitantes. Aplica la precaución básica de cualquier mercado urbano con aglomeraciones.'],
        ['¿Qué precaución llevar?', 'Documentos y dinero en lugar seguro, mochila frontal y bolsos cerrados; no dejes objetos sin vigilar.'],
        ['¿La altura afecta la visita?', 'Sí. Camina despacio, hidrátate y, si recién llegas, deja el mercado para el segundo día.'],
        ['¿Se puede ir de noche?', 'Mejor de día. De noche el entorno se vacía; regresa con tiempo y en taxi si es tarde.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Safety at San Pedro Market Cusco',
      metaDescription: 'Practical safety tips for visiting San Pedro Market in Cusco: belongings, altitude and timing.',
      eyebrow: 'Plan your visit',
      h1: 'Safety at San Pedro Market Cusco',
      lead: 'The market is a busy, calm place for visitors, but like any urban market basic care with belongings and with Cusco’s altitude is wise.',
      updated: AS_OF,
      sections: [
        {
          id: 'pertenencias',
          eyebrow: 'Belongings',
          h2: 'Mind the basics',
          lead: 'Crowded markets invite distraction.',
          body: [
            'Keep money and documents secure and avoid showing valuables in the aisle.',
            'A front-facing backpack and closed bags reduce risk. Do not leave luggage or purchases unattended on counters.'
          ]
        },
        {
          id: 'altura',
          eyebrow: 'Altitude and pace',
          h2: 'Walk slowly',
          lead: 'Cusco is above 3,300 m.',
          body: [
            'Walking and carrying purchases can tire you more than usual; hydrate and do not rush.',
            'If you just arrived, save the market for your second day and leave time to acclimatise.'
          ]
        },
        {
          id: 'horarios',
          eyebrow: 'Timing and areas',
          h2: 'Better by day',
          lead: 'Visit with light and people.',
          body: [
            'Prefer the busiest hours, when the building is most alive and naturally watched by the crowd.',
            'At night the surroundings empty; head back to the centre in good time and by taxi if it is late.'
          ]
        }
      ],
      faq: [
        ['Is San Pedro Market safe?', 'It is a busy, calm market for visitors. Apply the basic caution of any crowded urban market.'],
        ['What precaution should I take?', 'Secure documents and money, use a front backpack and closed bags; never leave items unattended.'],
        ['Does altitude affect the visit?', 'Yes. Walk slowly, hydrate, and if you just arrived, leave the market for your second day.'],
        ['Can I go at night?', 'Better by day. At night the area empties; return in good time and by taxi if late.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mejor-momento-visitar-mercado-san-pedro',
    slugEn: 'best-time-to-visit-san-pedro-market',
    group: 'visita',
    priority: 2,
    related: ['horario-mercado-san-pedro', 'mercado-san-pedro-seguridad', 'mercado-san-pedro-fotos-consejos', 'ruta-mercado-san-pedro-tarde'],
    es: {
      metaTitle: 'Mejor momento para visitar el Mercado San Pedro',
      metaDescription: 'Cuándo visitar el Mercado San Pedro de Cusco: mejor hora del día, temporada y cómo evitar aglomeraciones.',
      eyebrow: 'Planifica tu visita',
      h1: 'Mejor momento para visitar el Mercado San Pedro',
      lead: 'La mañana es la mejor ventana: los pasillos están completos, las cocinas recién abiertas y la luz entra por el gran techo. La temporada alta de Cusco también llena el mercado.',
      updated: AS_OF,
      sections: [
        {
          id: 'hora',
          eyebrow: 'La hora',
          h2: 'Mañana, si puedes',
          lead: 'Pasillos completos y menos gente que al mediodía.',
          body: [
            'Entre temprano y media mañana el mercado está en su punto: frutas recién puestas, jugos recién hechos y menos gente.',
            'Al mediodía crece la afluencia por el almuerzo; a última hora de la tarde varios puestos ya cierran.'
          ]
        },
        {
          id: 'temporada',
          eyebrow: 'La temporada',
          h2: 'Todo el año, con picos',
          lead: 'Cusco recibe visitantes todo el año.',
          body: [
            'Los meses de alta temporada (junio a agosto y las fiestas de Inti Raymi) concentran más gente en el mercado.',
            'En temporada baja el ritmo es más relajado y es más fácil hablar con los vendedores.'
          ]
        },
        {
          id: 'evitar',
          eyebrow: 'Evitar aglomeraciones',
          h2: 'Ve con margen',
          lead: 'Una visita corta y temprana es la clave.',
          body: [
            'Si prefieres calma, llega al abrir la mañana y evita el pico del almuerzo. Los fines de semana suelen estar más concurridos.',
            'Una visita de 1 a 2 horas basta para recorrerlo sin prisa.'
          ]
        }
      ],
      faq: [
        ['¿Qué hora es la mejor?', 'La mañana: pasillos completos, cocinas recién abiertas y menos gente que al mediodía.'],
        ['¿Hay temporada mala?', 'No. Cusco se visita todo el año; junio a agosto y el Inti Raymi son los picos de afluencia.'],
        ['¿Cuánto tiempo basta?', 'Una visita de 1 a 2 horas alcanza para recorrerlo con calma.'],
        ['¿Fines de semana o entre semana?', 'Los fines de semana suelen estar más concurridos; entre semana hay más tranquilidad.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Best time to visit San Pedro Market',
      metaDescription: 'When to visit San Pedro Market in Cusco: best time of day, season, and how to avoid crowds.',
      eyebrow: 'Plan your visit',
      h1: 'Best time to visit San Pedro Market',
      lead: 'Morning is the best window: the aisles are full, the cooked stalls are fresh, and light comes through the large roof. Cusco’s high season also fills the market.',
      updated: AS_OF,
      sections: [
        {
          id: 'hora',
          eyebrow: 'The hour',
          h2: 'Morning, if you can',
          lead: 'Full aisles and fewer people than at noon.',
          body: [
            'From early to mid-morning the market is at its best: fresh fruit laid out, fresh juice made, and fewer people.',
            'At lunch the crowd grows for meals; by late afternoon several stalls have already closed.'
          ]
        },
        {
          id: 'temporada',
          eyebrow: 'The season',
          h2: 'All year, with peaks',
          lead: 'Cusco receives visitors all year.',
          body: [
            'High season (June to August and the Inti Raymi festivals) concentrates more people in the market.',
            'In low season the pace is more relaxed and it is easier to talk with vendors.'
          ]
        },
        {
          id: 'evitar',
          eyebrow: 'Avoiding crowds',
          h2: 'Go with margin',
          lead: 'A short, early visit is the key.',
          body: [
            'If you prefer calm, arrive at opening in the morning and avoid the lunch peak. Weekends tend to be busier.',
            'A 1–2 hour visit is enough to walk it without rush.'
          ]
        }
      ],
      faq: [
        ['What is the best hour?', 'Morning: full aisles, fresh cooked stalls and fewer people than at noon.'],
        ['Is there a bad season?', 'No. Cusco is visited all year; June to August and Inti Raymi are the busiest peaks.'],
        ['How much time is enough?', 'A 1–2 hour visit is enough to walk it calmly.'],
        ['Weekend or weekday?', 'Weekends tend to be busier; weekdays are calmer.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'entrada-mercado-san-pedro',
    slugEn: 'san-pedro-market-entrance-fee',
    group: 'visita',
    priority: 2,
    related: ['horario-mercado-san-pedro', 'cuanto-cuesta-mercado-san-pedro', 'que-comprar-mercado-san-pedro'],
    es: {
      metaTitle: 'Entrada al Mercado San Pedro de Cusco',
      metaDescription: '¿Cuesta entrar al Mercado San Pedro de Cusco? Acceso, lo que se paga y cómo funciona la visita.',
      eyebrow: 'Planifica tu visita',
      h1: 'Entrada al Mercado San Pedro de Cusco',
      lead: 'Entrar al recinto del Mercado Central de San Pedro es libre: es un mercado de abastos y encuentro del barrio, no un museo. Se paga solo por lo que compras o consumes.',
      updated: AS_OF,
      sections: [
        {
          id: 'libre',
          eyebrow: 'Acceso libre',
          h2: 'No hay boleto de entrada',
          lead: 'Caminar por sus pasillos no tiene costo.',
          body: [
            'El mercado es un equipamiento público de la ciudad; entrar a mirar y fotografiar no requiere ticket.',
            'Por eso puedes recorrerlo sin la presión de un horario de visita de pago.'
          ]
        },
        {
          id: 'pagas',
          eyebrow: 'Por qué se paga',
          h2: 'Solo lo que consumes',
          lead: 'No hay cuota de visita.',
          body: [
            'Lo que cuesta es lo que compres: un jugo, un desayuno, artesanías o fruta.',
            'Los precios varían por puesto; conviene preguntar y, si quieres, comparar antes de comprar.'
          ]
        },
        {
          id: 'como',
          eyebrow: 'Cómo visitarlo',
          h2: 'Entra y recorre',
          lead: 'No se requiere reserva ni guía para caminarlo.',
          body: [
            'Puedes entrar por cualquiera de los accesos del recinto y recorrerlo a tu ritmo.',
            'Si quieres una visita guiada o una ruta de comida, eso sí tiene un costo aparte, que conviene confirmar con el prestador.'
          ]
        }
      ],
      faq: [
        ['¿Se paga para entrar al mercado?', 'No. El acceso al recinto es libre; es un mercado público, no un museo.'],
        ['¿Qué es lo que cuesta?', 'Solo lo que compres o consumas: comida, jugos o artesanías. No hay cuota de visita.'],
        ['¿Necesito reserva o guía?', 'No para recorrerlo. Una visita guiada o ruta de comida sí tiene costo aparte, que debes confirmar con el prestador.'],
        ['¿Puedo solo entrar a mirar?', 'Sí. Puedes entrar, fotografiar y dar una vuelta sin comprar nada.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco entrance fee',
      metaDescription: 'Does it cost to enter San Pedro Market in Cusco? Access, what you pay for, and how a visit works.',
      eyebrow: 'Plan your visit',
      h1: 'San Pedro Market Cusco entrance fee',
      lead: 'Entering the Mercado Central de San Pedro is free: it is a neighbourhood food market and meeting place, not a museum. You pay only for what you buy or eat.',
      updated: AS_OF,
      sections: [
        {
          id: 'libre',
          eyebrow: 'Free access',
          h2: 'No entrance ticket',
          lead: 'Walking its aisles costs nothing.',
          body: [
            'The market is a public facility of the city; going in to look and photograph requires no ticket.',
            'That is why you can walk it without the pressure of a paid visiting schedule.'
          ]
        },
        {
          id: 'pagas',
          eyebrow: 'What you pay for',
          h2: 'Only what you consume',
          lead: 'There is no visit fee.',
          body: [
            'What costs is what you buy: a juice, a breakfast, crafts or fruit.',
            'Prices vary by stall; it is worth asking and, if you like, comparing before buying.'
          ]
        },
        {
          id: 'como',
          eyebrow: 'How to visit',
          h2: 'Enter and walk',
          lead: 'No booking or guide is required to walk it.',
          body: [
            'You can enter through any of the building’s accesses and walk at your own pace.',
            'If you want a guided tour or a food route, that does have a separate cost, which you should confirm with the provider.'
          ]
        }
      ],
      faq: [
        ['Do you pay to enter the market?', 'No. Access to the building is free; it is a public market, not a museum.'],
        ['What is it that costs?', 'Only what you buy or eat: food, juices or crafts. There is no visit fee.'],
        ['Do I need a booking or guide?', 'Not to walk it. A guided tour or food route does have a separate cost, which you confirm with the provider.'],
        ['Can I just go in to look?', 'Yes. You can enter, photograph and walk around without buying anything.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'que-comprar-mercado-san-pedro',
    slugEn: 'what-to-buy-at-san-pedro-market',
    group: 'visita',
    priority: 2,
    related: ['souvenirs-mercado-san-pedro', 'tejidos-alpaca-mercado-san-pedro', 'regalos-mercado-san-pedro', 'entrada-mercado-san-pedro'],
    es: {
      metaTitle: 'Qué comprar en el Mercado San Pedro de Cusco',
      metaDescription: 'Qué llevarte del Mercado San Pedro de Cusco: artesanías, tejidos de alpaca, frutas y comida, y cómo comprar sin prisa.',
      eyebrow: 'Planifica tu visita',
      h1: 'Qué comprar en el Mercado San Pedro de Cusco',
      lead: 'El mercado reúne lo útil y lo artesanal: frutas y granos andinos, jugos, comida preparada, tejidos de alpaca y recuerdos del Cusco. Es un buen lugar para regalos y para probar productos locales.',
      updated: AS_OF,
      sections: [
        {
          id: 'comida',
          eyebrow: 'Comida y bebida',
          h2: 'Llevate sabor local',
          lead: 'Lo más fácil de probar y comprar.',
          body: [
            'Frutas andinas, jugos naturales y comida preparada son lo más sencillo de llevar.',
            'Una bolsa de fruta o un tarro de mermelada casera son recuerdos comestibles y ligeros.'
          ]
        },
        {
          id: 'artesania',
          eyebrow: 'Artesanía y tejidos',
          h2: 'Alpaca y mano hecha',
          lead: 'Pregunta siempre el material.',
          body: [
            'Encontrarás tejidos de alpaca, chompas, gorros y mantas, además de artesanía en madera y barro.',
            'La alpaca y la lana virgen se diferencian en precio y cuidado: confirmar el material evita confusiones.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Cómo comprar',
          h2: 'Mira, pregunta y compara',
          lead: 'No hay un precio fijo único.',
          body: [
            'Pregunta, compara entre puestos y compra donde te sientas cómodo.',
            'Para regalos, prioriza piezas pequeñas y envoltorio sencillo para facilitar el viaje.'
          ]
        }
      ],
      faq: [
        ['¿Qué es lo más típico para comprar?', 'Frutas andinas, jugos, comida preparada, tejidos de alpaca y artesanía en madera o barro.'],
        ['¿La alpaca es buen regalo?', 'Sí, si confirmas el material. Pregunta si es alpaca o lana virgen; el precio y el cuidado cambian.'],
        ['¿Se puede regatear?', 'Los precios varían por puesto. Preguntar y comparar está bien; negocia con respeto.'],
        ['¿Qué conviene llevar para viaje?', 'Piezas pequeñas, ligeras y bien envueltas: tejidos compactos, frutas secas o mermeladas.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'What to buy at San Pedro Market Cusco',
      metaDescription: 'What to take from San Pedro Market in Cusco: crafts, alpaca textiles, fruit and food, and how to shop without rush.',
      eyebrow: 'Plan your visit',
      h1: 'What to buy at San Pedro Market Cusco',
      lead: 'The market brings together the useful and the handmade: Andean fruit and grains, juices, prepared food, alpaca textiles and Cusco souvenirs. It is a good place for gifts and to try local products.',
      updated: AS_OF,
      sections: [
        {
          id: 'comida',
          eyebrow: 'Food and drink',
          h2: 'Take local flavour home',
          lead: 'The easiest to try and buy.',
          body: [
            'Andean fruit, natural juices and prepared food are the simplest to take.',
            'A bag of fruit or a jar of homemade jam are edible, light souvenirs.'
          ]
        },
        {
          id: 'artesania',
          eyebrow: 'Crafts and textiles',
          h2: 'Alpaca and handmade',
          lead: 'Always ask the material.',
          body: [
            'You will find alpaca textiles, jumpers, hats and blankets, plus wood and clay crafts.',
            'Alpaca and virgin wool differ in price and care: confirming the material avoids confusion.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'How to buy',
          h2: 'Look, ask and compare',
          lead: 'There is no single fixed price.',
          body: [
            'Ask, compare between stalls and buy where you feel comfortable.',
            'For gifts, prioritise small pieces and simple wrapping to make travel easier.'
          ]
        }
      ],
      faq: [
        ['What is most typical to buy?', 'Andean fruit, juices, prepared food, alpaca textiles and wood or clay crafts.'],
        ['Is alpaca a good gift?', 'Yes, if you confirm the material. Ask whether it is alpaca or virgin wool; price and care differ.'],
        ['Can you bargain?', 'Prices vary by stall. Asking and comparing is fine; negotiate respectfully.'],
        ['What is easy to travel with?', 'Small, light, well-wrapped pieces: compact textiles, dried fruit or jams.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mercado-san-pedro-con-ninos',
    slugEn: 'san-pedro-market-with-kids',
    group: 'visita',
    priority: 2,
    related: ['mercado-san-pedro-seguridad', 'mejor-momento-visitar-mercado-san-pedro', 'mercado-san-pedro-cusco-accesibilidad'],
    es: {
      metaTitle: 'Visitar el Mercado San Pedro con niños',
      metaDescription: 'Cómo visitar el Mercado San Pedro de Cusco en familia: ritmo, altura, comida para chicos y consejos prácticos.',
      eyebrow: 'Planifica tu visita',
      h1: 'Visitar el Mercado San Pedro con niños',
      lead: 'El mercado es un lugar divertido para los chicos: colores, frutas raras, jugos y el bullicio de un mercado vivo. Con ritmo tranquilo y precaución con la altura, es una parada familiar.',
      updated: AS_OF,
      sections: [
        {
          id: 'ritmo',
          eyebrow: 'Ritmo familiar',
          h2: 'Sin prisas',
          lead: 'Una vuelta corta evita el cansancio.',
          body: [
            'Recorre solo una parte y deja que los niños miren a su ritmo.',
            'Las primeras horas de la mañana suelen estar más cómodas que el mediodía lleno.'
          ]
        },
        {
          id: 'altura',
          eyebrow: 'Altura y energía',
          h2: 'Hidrata y descansa',
          lead: 'En Cusco la altura cansa más.',
          body: [
            'Lleva agua, haz pausas y no intentes hacer todo el mercado de una vez.',
            'Un jugo natural o una fruta son buenos descansos ligeros para los más pequeños.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'Para los chicos',
          h2: 'Pruebas fáciles',
          lead: 'Opciones suaves y conocidas.',
          body: [
            'Los jugos naturales y la fruta cortada son opciones suaves para probar sin riesgo.',
            'Evita comprar comida ya preparada si tienes dudas de higiene; mejor fruta lavada o envasada.'
          ]
        }
      ],
      faq: [
        ['¿Es aburrido para niños?', 'No: colores, frutas distintas y el bullicio del mercado suelen entretenerlos.'],
        ['¿Cómo manejar la altura con niños?', 'Camina despacio, hidrátalos y haz pausas; no hagas todo el recorrido de una vez.'],
        ['¿Qué comer con niños?', 'Jugos naturales y fruta cortada son opciones suaves; evita comida preparada si dudas de la higiene.'],
        ['¿Conviene cochecito?', 'El piso es llano pero hay gente; un cochecito sirve, aunque hay que maniobrar entre pasillos.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market with kids',
      metaDescription: 'How to visit San Pedro Market in Cusco with family: pace, altitude, food for children and practical tips.',
      eyebrow: 'Plan your visit',
      h1: 'San Pedro Market with kids',
      lead: 'The market is a fun place for children: colours, unusual fruit, juices and the buzz of a living market. With a calm pace and altitude care, it is a family stop.',
      updated: AS_OF,
      sections: [
        {
          id: 'ritmo',
          eyebrow: 'Family pace',
          h2: 'Without rush',
          lead: 'A short round avoids tiredness.',
          body: [
            'Walk only part of it and let the kids look at their pace.',
            'The early morning is usually more comfortable than the full midday.'
          ]
        },
        {
          id: 'altura',
          eyebrow: 'Altitude and energy',
          h2: 'Hydrate and rest',
          lead: 'In Cusco altitude tires you more.',
          body: [
            'Carry water, take breaks and do not try to do the whole market at once.',
            'A natural juice or a piece of fruit are light, easy rests for the little ones.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'For the kids',
          h2: 'Easy tastings',
          lead: 'Gentle, familiar options.',
          body: [
            'Natural juices and cut fruit are gentle options to try without risk.',
            'Avoid ready-made food if you have hygiene doubts; prefer washed or packaged fruit.'
          ]
        }
      ],
      faq: [
        ['Is it boring for kids?', 'No: colours, different fruit and the market buzz usually keep them entertained.'],
        ['How to handle altitude with kids?', 'Walk slowly, hydrate them and take breaks; do not do the whole route at once.'],
        ['What to eat with kids?', 'Natural juices and cut fruit are gentle options; avoid prepared food if you doubt hygiene.'],
        ['Is a stroller useful?', 'The floor is flat but crowded; a stroller helps, though you must manoeuvre the aisles.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mercado-san-pedro-fotos-consejos',
    slugEn: 'san-pedro-market-photography-tips',
    group: 'visita',
    priority: 2,
    related: ['mejor-momento-visitar-mercado-san-pedro', 'plazoleta-iglesia-san-pedro-cusco', 'mapa-mercado-san-pedro-cusco'],
    es: {
      metaTitle: 'Fotos en el Mercado San Pedro de Cusco',
      metaDescription: 'Consejos para fotografiar el Mercado San Pedro de Cusco: mejor luz, respeto a los vendedores y buenos encuadres.',
      eyebrow: 'Planifica tu visita',
      h1: 'Fotos en el Mercado San Pedro de Cusco',
      lead: 'El gran techo de hierro, los puestos de color y la luz de la mañana hacen del mercado un buen escenario fotográfico. La clave es la luz suave y el respeto a quienes trabajan allí.',
      updated: AS_OF,
      sections: [
        {
          id: 'luz',
          eyebrow: 'Luz',
          h2: 'Mañana, luz de techo',
          lead: 'Iluminación pareja por la mañana.',
          body: [
            'La luz que entra por el techo amplio da una iluminación pareja por la mañana. Evita el mediodía, cuando los contrastes se disparan.',
            'Una cámara o el celular bastan; no necesitas equipo profesional.'
          ]
        },
        {
          id: 'respeto',
          eyebrow: 'Respeto',
          h2: 'Pide antes de retratar',
          lead: 'Los rostros, mejor con permiso.',
          body: [
            'Pregunta antes de fotografiar a una persona o su puesto. Muchos vendedores aceptan a cambio de una compra o una sonrisa.',
            'Las fotos de productos y pasillos suelen estar bien; las de rostros, mejor con permiso.'
          ]
        },
        {
          id: 'encuadres',
          eyebrow: 'Encuadres',
          h2: 'Color y estructura',
          lead: 'Busca líneas y color.',
          body: [
            'Los montones de fruta, los tejidos y los pasillos largos dan buenos planos.',
            'La plazoleta e iglesia de San Pedro, justo afuera, son un buen plano de cierre.'
          ]
        }
      ],
      faq: [
        ['¿Cuál es la mejor hora para fotos?', 'La mañana, con luz pareja bajo el techo amplio; evita el mediodía.'],
        ['¿Puedo fotografiar a los vendedores?', 'Pregunta primero. Muchos aceptan si compras o con una sonrisa; los rostros, mejor con permiso.'],
        ['¿Necesito equipo profesional?', 'No. Cámara o celular bastan para los encuadres de color y estructura.'],
        ['¿Dónde sacar buenas fotos afuera?', 'La plazoleta e iglesia de San Pedro, justo frente al mercado, son un buen plano de cierre.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Photos at San Pedro Market Cusco',
      metaDescription: 'Tips for photographing San Pedro Market in Cusco: best light, respect for vendors, and good frames.',
      eyebrow: 'Plan your visit',
      h1: 'Photos at San Pedro Market Cusco',
      lead: 'The wide iron roof, colourful stalls and morning light make the market a good photo setting. The key is soft light and respect for those who work there.',
      updated: AS_OF,
      sections: [
        {
          id: 'luz',
          eyebrow: 'Light',
          h2: 'Morning, roof light',
          lead: 'Even light in the morning.',
          body: [
            'The light through the wide roof gives even illumination in the morning. Avoid midday, when contrast spikes.',
            'A camera or phone is enough; no professional gear needed.'
          ]
        },
        {
          id: 'respeto',
          eyebrow: 'Respect',
          h2: 'Ask before you shoot',
          lead: 'Faces, better with permission.',
          body: [
            'Ask before photographing a person or their stall. Many vendors agree in exchange for a purchase or a smile.',
            'Photos of products and aisles are usually fine; faces, better with permission.'
          ]
        },
        {
          id: 'encuadres',
          eyebrow: 'Frames',
          h2: 'Colour and structure',
          lead: 'Look for lines and colour.',
          body: [
            'Piles of fruit, textiles and long aisles give good shots.',
            'The San Pedro square and church, right outside, make a good closing shot.'
          ]
        }
      ],
      faq: [
        ['What is the best hour for photos?', 'Morning, with even light under the wide roof; avoid midday.'],
        ['Can I photograph vendors?', 'Ask first. Many agree if you buy or with a smile; faces, better with permission.'],
        ['Do I need professional gear?', 'No. A camera or phone is enough for colour and structure shots.'],
        ['Where to take good photos outside?', 'The San Pedro square and church, right across from the market, make a good closing shot.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── C. Comida (P2) ─────────────────────────
  {
    slug: 'comida-tipica-mercado-san-pedro',
    slugEn: 'typical-food-at-san-pedro-market',
    group: 'comida',
    priority: 2,
    related: ['desayunar-en-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro', 'jugos-naturales-san-pedro', 'ruta-gastronomica-san-pedro-dos-horas'],
    es: {
      metaTitle: 'Comida típica del Mercado San Pedro de Cusco',
      metaDescription: 'Qué platos probar en el Mercado San Pedro de Cusco: desayunos, almuerzos, jugos y comida andina preparada.',
      eyebrow: 'Comida y bebidas',
      h1: 'Comida típica del Mercado San Pedro de Cusco',
      lead: 'El mercado es una de las mejores mesas del centro: desayunos calientes, almuerzos del día, jugos naturales y platos andinos preparados en el momento.',
      updated: AS_OF,
      sections: [
        {
          id: 'desayunos',
          eyebrow: 'Desayunos',
          h2: 'Empezar el día',
          body: [
            'El desayuno es fuerte: pan, huevo, café y sopas ligeras que preparan en el acto.',
            'Es la comida más económica y rápida para arrancar la mañana en el mercado.'
          ]
        },
        {
          id: 'almuerzo',
          eyebrow: 'Almuerzo',
          h2: 'El menú del día',
          body: [
            'Al mediodía aparecen los platos del día: arroz, carne o pollo, papa y sopa, a precio de comida casera.',
            'Es la hora de mayor movimiento de las cocinas preparadas.'
          ]
        },
        {
          id: 'andina',
          eyebrow: 'Andina preparada',
          h2: 'Del valle a tu plato',
          body: [
            'Encontrarás papas nativas, quinua, maíz y carnes en platos sencillos y contundentes.',
            'Pide lo que veas cocinarse; lo preparado en el momento suele estar más fresco.'
          ]
        }
      ],
      faq: [
        ['¿Qué plato probar primero?', 'Un desayuno caliente o un almuerzo del día: son los más representativos y económicos.'],
        ['¿La comida es segura?', 'Come donde haya movimiento local y comida recién hecha; evita lo que lleva rato expuesto.'],
        ['¿Hay opciones vegetarianas?', 'Sí: papas, quinua, maíz y verduras andinas aparecen en varios platos; pregunta sin carne.'],
        ['¿Cuánto cuesta comer?', 'Los precios varían por puesto y cambian; confirma antes de pedir. No damos cifras fijas.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Typical food at San Pedro Market Cusco',
      metaDescription: 'What dishes to try at San Pedro Market in Cusco: breakfasts, lunches, juices and prepared Andean food.',
      eyebrow: 'Food & drinks',
      h1: 'Typical food at San Pedro Market Cusco',
      lead: 'The market is one of the best tables in the centre: hot breakfasts, set lunches, natural juices and Andean dishes prepared on the spot.',
      updated: AS_OF,
      sections: [
        {
          id: 'desayunos',
          eyebrow: 'Breakfasts',
          h2: 'Start the day',
          body: [
            'Breakfast is hearty: bread, egg, coffee and light soups made to order.',
            'It is the cheapest, fastest way to begin the morning at the market.'
          ]
        },
        {
          id: 'almuerzo',
          eyebrow: 'Lunch',
          h2: 'The set menu',
          body: [
            'At midday the day’s plates appear: rice, meat or chicken, potato and soup, at home-cooking prices.',
            'It is the busiest hour for the prepared-food stalls.'
          ]
        },
        {
          id: 'andina',
          eyebrow: 'Prepared Andean',
          h2: 'From the valley to your plate',
          body: [
            'You will find native potatoes, quinoa, corn and meats in simple, filling dishes.',
            'Order what you see cooking; food made to order is usually fresher.'
          ]
        }
      ],
      faq: [
        ['What dish to try first?', 'A hot breakfast or a set lunch: the most representative and affordable.'],
        ['Is the food safe?', 'Eat where there is local movement and freshly made food; avoid what has been out for a while.'],
        ['Are there vegetarian options?', 'Yes: native potatoes, quinoa, corn and Andean vegetables appear in several dishes; ask for no meat.'],
        ['How much does eating cost?', 'Prices vary by stall and change; confirm before ordering. We give no fixed figures.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'frutas-exoticas-mercado-san-pedro',
    slugEn: 'exotic-fruits-san-pedro-market',
    group: 'comida',
    priority: 2,
    related: ['jugos-naturales-san-pedro', 'comida-tipica-mercado-san-pedro', 'comida-callejera-mercado-san-pedro'],
    es: {
      metaTitle: 'Frutas exóticas del Mercado San Pedro de Cusco',
      metaDescription: 'Frutas andinas para probar en el Mercado San Pedro de Cusco: lúcuma, tuna, granadilla, aguaymanto y más.',
      eyebrow: 'Comida y bebidas',
      h1: 'Frutas exóticas del Mercado San Pedro de Cusco',
      lead: 'El mercado es el lugar para descubrir la fruta del valle del Cusco: lúcuma, tuna (higo chumbo), granadilla, aguaymanto y otras que rara vez se ven fuera de los Andes.',
      updated: AS_OF,
      sections: [
        {
          id: 'conoce',
          eyebrow: 'Para conocer',
          h2: 'Nombres andinos',
          body: [
            'La lúcuma, la tuna (higo chumbo), la granadilla y el aguaymanto son habituales en la sección de fruta.',
            'Pregunta el nombre y cómo se come; los vendedores suelen explicar con gusto.'
          ]
        },
        {
          id: 'jugos',
          eyebrow: 'En jugo',
          h2: 'La mejor forma de probarlas',
          body: [
            'Los jugos naturales combinan estas frutas y son la manera más fácil de probarlas sin pelar nada.',
            'Pide tu mezcla y confirma si lleva leche o solo fruta y agua.'
          ]
        },
        {
          id: 'temporada',
          eyebrow: 'Según la temporada',
          h2: 'No todo, todo el año',
          body: [
            'Varias de estas frutas tienen temporada; en algunos meses faltan o cambian.',
            'Si buscas una en particular, pregunta si está de temporada.'
          ]
        }
      ],
      faq: [
        ['¿Qué fruta probar?', 'Lúcuma, tuna (higo chumbo), granadilla y aguaymanto son las más distintivas del valle.'],
        ['¿Se pueden comprar para llevar?', 'Sí, en bolsa o bandeja; elige fruta firme y pide que te la acomoden para el viaje.'],
        ['¿Los jugos son seguros?', 'Toma jugos recién hechos y, si tienes dudas, pide sin hielo o con agua hervida.'],
        ['¿Hay fruta todo el año?', 'No toda. Varias tienen temporada; pregunta qué hay de temporada al llegar.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Exotic fruits at San Pedro Market Cusco',
      metaDescription: 'Andean fruits to try at San Pedro Market in Cusco: lucuma, prickly pear, granadilla, golden berry and more.',
      eyebrow: 'Food & drinks',
      h1: 'Exotic fruits at San Pedro Market Cusco',
      lead: 'The market is the place to discover the fruit of the Cusco valley: lucuma, prickly pear, granadilla, golden berry and others rarely seen outside the Andes.',
      updated: AS_OF,
      sections: [
        {
          id: 'conoce',
          eyebrow: 'To know',
          h2: 'Andean names',
          body: [
            'Lucuma, prickly pear (tuna), granadilla and golden berry (aguaymanto) are common in the fruit section.',
            'Ask the name and how to eat it; vendors usually explain gladly.'
          ]
        },
        {
          id: 'jugos',
          eyebrow: 'As juice',
          h2: 'The easiest way to try them',
          body: [
            'Natural juices blend these fruits and are the easiest way to taste them without peeling anything.',
            'Order your mix and confirm if it has milk or just fruit and water.'
          ]
        },
        {
          id: 'temporada',
          eyebrow: 'By season',
          h2: 'Not all, all year',
          body: [
            'Several of these fruits are seasonal; in some months they are absent or change.',
            'If you want a particular one, ask whether it is in season.'
          ]
        }
      ],
      faq: [
        ['What fruit to try?', 'Lucuma, prickly pear, granadilla and golden berry are the most distinctive of the valley.'],
        ['Can I buy to take away?', 'Yes, in a bag or tray; choose firm fruit and ask them to pack it for travel.'],
        ['Are the juices safe?', 'Take freshly made juices and, if unsure, ask without ice or with boiled water.'],
        ['Is fruit available all year?', 'Not all. Several are seasonal; ask what is in season on arrival.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'comida-callejera-mercado-san-pedro',
    slugEn: 'street-food-san-pedro-market',
    group: 'comida',
    priority: 2,
    related: ['comida-tipica-mercado-san-pedro', 'desayunar-en-mercado-san-pedro', 'almuerzo-menu-del-dia-san-pedro'],
    es: {
      metaTitle: 'Comida callejera en el Mercado San Pedro',
      metaDescription: 'Qué encontrar de comida callejera y puestos en el Mercado San Pedro de Cusco: antojitos, jugos y desayunos.',
      eyebrow: 'Comida y bebidas',
      h1: 'Comida callejera en el Mercado San Pedro',
      lead: 'Más que un mercado con puestos fijos, San Pedro es comida callejera bajo techo: antojitos, jugos y desayunos que se preparan frente a ti.',
      updated: AS_OF,
      sections: [
        {
          id: 'puestos',
          eyebrow: 'Puestos y humo',
          h2: 'Cocina a la vista',
          body: [
            'Las cocinas preparadas funcionan como pequeños puestos de comida rápida andina, frente al pasillo.',
            'Ver cocinar da confianza: elige donde hay más gente local.'
          ]
        },
        {
          id: 'antojos',
          eyebrow: 'Antojitos',
          h2: 'Bocados rápidos',
          body: [
            'Entre panes, empanadas y bocados calientes, hay opciones para picar sin sentarte a un plato completo.',
            'Ideal para probar vario sin llenarte.'
          ]
        },
        {
          id: 'jugos',
          eyebrow: 'Jugos y batidos',
          h2: 'La bebida del mercado',
          body: [
            'Los jugos naturales son el acompañamiento casi obligado de cualquier visita.',
            'Combínalos con fruta de temporada para probar sabores del valle.'
          ]
        }
      ],
      faq: [
        ['¿Es comida callejera?', 'Sí, en sentido de puestos de comida rápida andina bajo un mismo techo.'],
        ['¿Se puede picar sin sentarse?', 'Sí: panes, empanadas y bocados calientes permiten probar vario de pie.'],
        ['¿Los jugos son de fruta real?', 'Sí, se hacen con fruta del mercado; confirma tu mezcla al pedir.'],
        ['¿Conviene ir con hambre?', 'Mejor con hambre moderada: hay mucho que probar y es fácil pasarse.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Street food at San Pedro Market',
      metaDescription: 'What street food and stalls to find at San Pedro Market in Cusco: snacks, juices and breakfasts.',
      eyebrow: 'Food & drinks',
      h1: 'Street food at San Pedro Market',
      lead: 'More than a market with fixed stalls, San Pedro is covered street food: snacks, juices and breakfasts made in front of you.',
      updated: AS_OF,
      sections: [
        {
          id: 'puestos',
          eyebrow: 'Stalls and smoke',
          h2: 'Cooking in view',
          body: [
            'The prepared-food stalls work like small Andean fast-food counters, facing the aisle.',
            'Seeing it cook builds trust: pick where there are more locals.'
          ]
        },
        {
          id: 'antojos',
          eyebrow: 'Snacks',
          h2: 'Quick bites',
          body: [
            'Among breads, empanadas and hot bites, there are options to nibble without a full sit-down plate.',
            'Ideal to try several without filling up.'
          ]
        },
        {
          id: 'jugos',
          eyebrow: 'Juices and shakes',
          h2: 'The market drink',
          body: [
            'Natural juices are the almost mandatory companion of any visit.',
            'Blend them with seasonal fruit to taste valley flavours.'
          ]
        }
      ],
      faq: [
        ['Is it street food?', 'Yes, in the sense of Andean fast-food stalls under one roof.'],
        ['Can I nibble without sitting?', 'Yes: breads, empanadas and hot bites let you try several standing.'],
        ['Are the juices real fruit?', 'Yes, made with market fruit; confirm your mix when ordering.'],
        ['Should I arrive hungry?', 'Better with moderate hunger: there is a lot to try and it is easy to overdo it.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── D. Compras (P2) ─────────────────────────
  {
    slug: 'precios-mercado-san-pedro-cusco',
    slugEn: 'san-pedro-market-prices-cusco',
    group: 'compras',
    priority: 2,
    related: ['cuanto-cuesta-mercado-san-pedro', 'souvenirs-mercado-san-pedro', 'que-comprar-mercado-san-pedro', 'tejidos-alpaca-mercado-san-pedro'],
    es: {
      metaTitle: 'Precios del Mercado San Pedro de Cusco',
      metaDescription: 'Cómo son los precios en el Mercado San Pedro de Cusco, cómo pagar y por qué conviene comparar antes de comprar.',
      eyebrow: 'Compras',
      h1: 'Precios del Mercado San Pedro de Cusco',
      lead: 'El mercado no tiene precios únicos: cada puesto fija el suyo y varían según el producto y la temporada. La clave es preguntar y comparar.',
      updated: AS_OF,
      sections: [
        {
          id: 'variables',
          eyebrow: 'Precios variables',
          h2: 'Sin etiqueta fija',
          body: [
            'Frutas, artesanías y comida se cotizan por puesto; lo que pagas depende de lo que elijas.',
            'Por eso no hay una cifra que sirva para todos los casos.'
          ]
        },
        {
          id: 'pagar',
          eyebrow: 'Cómo pagar',
          h2: 'Efectivo a mano',
          body: [
            'Lleva efectivo pequeño; no todos los puestos aceptan tarjeta y el cambio exacto facilita la compra.',
            'Para compras mayores, confirma el medio de pago antes.'
          ]
        },
        {
          id: 'comparar',
          eyebrow: 'Comparar primero',
          h2: 'Da una vuelta',
          body: [
            'Antes de comprar artesanía o fruta en cantidad, da una vuelta y compara dos o tres puestos.',
            'Preguntar con respeto y comprar donde te sientas cómodo es la norma del mercado.'
          ]
        }
      ],
      faq: [
        ['¿Hay precios fijos?', 'No. Cada puesto fija el suyo; por eso comparar antes de comprar es conveniente.'],
        ['¿Aceptan tarjetas?', 'No todos los puestos; lleva efectivo pequeño por si acaso.'],
        ['¿Se puede regatear?', 'Preguntar y comparar está bien; negocia con respeto, sin regateo agresivo.'],
        ['¿Debo confirmar el precio?', 'Sí, confirma antes de comprar, sobre todo en artesanía y compras en cantidad.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco prices',
      metaDescription: 'How prices work at San Pedro Market in Cusco, how to pay and why it pays to compare before buying.',
      eyebrow: 'Shopping',
      h1: 'San Pedro Market Cusco prices',
      lead: 'The market has no single prices: each stall sets its own and they vary by product and season. The key is to ask and compare.',
      updated: AS_OF,
      sections: [
        {
          id: 'variables',
          eyebrow: 'Variable prices',
          h2: 'No fixed tag',
          body: [
            'Fruit, crafts and food are priced per stall; what you pay depends on what you choose.',
            'That is why there is no figure that fits every case.'
          ]
        },
        {
          id: 'pagar',
          eyebrow: 'How to pay',
          h2: 'Cash at hand',
          body: [
            'Carry small cash; not all stalls take cards and exact change makes buying easier.',
            'For larger purchases, confirm the payment method first.'
          ]
        },
        {
          id: 'comparar',
          eyebrow: 'Compare first',
          h2: 'Take a walk',
          body: [
            'Before buying crafts or fruit in quantity, walk around and compare two or three stalls.',
            'Asking respectfully and buying where you feel comfortable is the market norm.'
          ]
        }
      ],
      faq: [
        ['Are there fixed prices?', 'No. Each stall sets its own; that is why comparing before buying helps.'],
        ['Do they take cards?', 'Not all stalls; carry small cash just in case.'],
        ['Can you bargain?', 'Asking and comparing is fine; negotiate respectfully, without aggressive haggling.'],
        ['Should I confirm the price?', 'Yes, confirm before buying, especially crafts and quantity purchases.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'regalos-mercado-san-pedro',
    slugEn: 'san-pedro-market-souvenir-ideas',
    group: 'compras',
    priority: 2,
    related: ['souvenirs-mercado-san-pedro', 'que-comprar-mercado-san-pedro', 'tejidos-alpaca-mercado-san-pedro'],
    es: {
      metaTitle: 'Regalos del Mercado San Pedro de Cusco',
      metaDescription: 'Ideas de regalos y recuerdos para llevar del Mercado San Pedro de Cusco: tejidos, artesanía y comida envasada.',
      eyebrow: 'Compras',
      h1: 'Regalos del Mercado San Pedro de Cusco',
      lead: 'Para regalos, el mercado tiene opciones ligeras y locales: tejidos pequeños, artesanía y comida envasada que viaja bien.',
      updated: AS_OF,
      sections: [
        {
          id: 'tex',
          eyebrow: 'Tejidos pequeños',
          h2: 'Ligeros y locales',
          body: [
            'Gorros, bufandas y bolsitos de alpaca o lana son regalos compactos y fáciles de llevar.',
            'Confirma el material para explicarlo bien al entregar el regalo.'
          ]
        },
        {
          id: 'art',
          eyebrow: 'Artesanía',
          h2: 'Madera, barro y más',
          body: [
            'Piezas en madera, barro y decoración andina son recuerdos con identidad del Cusco.',
            'Elige piezas que resistan el viaje y pide envoltorio sencillo.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'Comida envasada',
          h2: 'Sabores para llevar',
          body: [
            'Mermeladas, frutos secos y chocolates de origen son regalos comestibles y fáciles de empacar.',
            'Revisa que el envase cierre bien para el transporte.'
          ]
        }
      ],
      faq: [
        ['¿Qué regalo viaja bien?', 'Tejidos compactos, frutos secos y mermeladas: ligeros y cerrados.'],
        ['¿La alpaca es buen regalo?', 'Sí, si confirmas el material; pregunta si es alpaca o lana virgen.'],
        ['¿Dónde encontrarlos?', 'En los pasillos de artesanía y en las secciones de abasto para la comida envasada.'],
        ['¿Conviene envolver?', 'Sí, pide envoltorio sencillo para proteger la pieza en el viaje.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco souvenir ideas',
      metaDescription: 'Gift and souvenir ideas to take from San Pedro Market in Cusco: textiles, crafts and packaged food.',
      eyebrow: 'Shopping',
      h1: 'San Pedro Market Cusco souvenir ideas',
      lead: 'For gifts, the market has light, local options: small textiles, crafts and packaged food that travels well.',
      updated: AS_OF,
      sections: [
        {
          id: 'tex',
          eyebrow: 'Small textiles',
          h2: 'Light and local',
          body: [
            'Alpaca or wool hats, scarves and small bags are compact, easy-to-carry gifts.',
            'Confirm the material so you can describe it well when giving.'
          ]
        },
        {
          id: 'art',
          eyebrow: 'Crafts',
          h2: 'Wood, clay and more',
          body: [
            'Wood, clay and Andean decorative pieces are souvenirs with Cusco identity.',
            'Choose pieces that survive travel and ask for simple wrapping.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'Packaged food',
          h2: 'Flavours to take',
          body: [
            'Jams, dried fruit and origin chocolates are edible, easy-to-pack gifts.',
            'Check the package seals well for transport.'
          ]
        }
      ],
      faq: [
        ['What gift travels well?', 'Compact textiles, dried fruit and jams: light and sealed.'],
        ['Is alpaca a good gift?', 'Yes, if you confirm the material; ask whether it is alpaca or virgin wool.'],
        ['Where to find them?', 'In the craft aisles and in the produce sections for packaged food.'],
        ['Is wrapping worth it?', 'Yes, ask for simple wrapping to protect the piece on the trip.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'tejidos-alpaca-mercado-san-pedro',
    slugEn: 'alpaca-textiles-san-pedro-market',
    group: 'compras',
    priority: 2,
    related: ['souvenirs-mercado-san-pedro', 'regalos-mercado-san-pedro', 'que-comprar-mercado-san-pedro'],
    es: {
      metaTitle: 'Tejidos de alpaca en el Mercado San Pedro',
      metaDescription: 'Qué saber al comprar tejidos de alpaca en el Mercado San Pedro de Cusco: material, cuidado y cómo distinguirlos.',
      eyebrow: 'Compras',
      h1: 'Tejidos de alpaca en el Mercado San Pedro',
      lead: 'Los tejidos de alpaca son uno de los clásicos del mercado. Saber distinguir el material y confirmar el precio evita confusiones.',
      updated: AS_OF,
      sections: [
        {
          id: 'material',
          eyebrow: 'El material',
          h2: 'Alpaca o lana',
          body: [
            'La alpaca es más fina y cálida que la lana virgen; el precio y el cuidado cambian entre ambas.',
            'Pregunta siempre qué es lo que estás comprando.'
          ]
        },
        {
          id: 'piezas',
          eyebrow: 'Qué piezas hay',
          h2: 'De lo pequeño a lo grande',
          body: [
            'Gorros, chompas, bufandas, mantas y ponchos aparecen en distintos grosores y precios.',
            'Las piezas pequeñas son ideales para probar sin gran inversión.'
          ]
        },
        {
          id: 'cuidado',
          eyebrow: 'Cuidado',
          h2: 'Lavar con delicadeza',
          body: [
            'Los tejidos de alpaca suelen lavarse a mano con agua tibia y jabón suave.',
            'Pregunta al vendedor cómo cuidar la pieza que eliges.'
          ]
        }
      ],
      faq: [
        ['¿Cómo distinguir alpaca de lana?', 'La alpaca es más fina y cálida; el precio suele ser mayor. Confirma el material con el vendedor.'],
        ['¿Qué pieza comprar primero?', 'Un gorro o una bufanda: pequeños, útiles y fáciles de llevar.'],
        ['¿Se lava en máquina?', 'Mejor a mano con agua tibia y jabón suave; pregunta el cuidado exacto de la pieza.'],
        ['¿Conviene comparar?', 'Sí, el precio varía por puesto; compara antes de decidirte.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Alpaca textiles at San Pedro Market',
      metaDescription: 'What to know when buying alpaca textiles at San Pedro Market in Cusco: material, care and how to tell them apart.',
      eyebrow: 'Shopping',
      h1: 'Alpaca textiles at San Pedro Market',
      lead: 'Alpaca textiles are a market classic. Knowing how to tell the material and confirming the price avoids confusion.',
      updated: AS_OF,
      sections: [
        {
          id: 'material',
          eyebrow: 'The material',
          h2: 'Alpaca or wool',
          body: [
            'Alpaca is finer and warmer than virgin wool; price and care differ between the two.',
            'Always ask what you are buying.'
          ]
        },
        {
          id: 'piezas',
          eyebrow: 'What pieces',
          h2: 'From small to large',
          body: [
            'Hats, jumpers, scarves, blankets and ponchos come in different weights and prices.',
            'Small pieces are ideal to try without a big spend.'
          ]
        },
        {
          id: 'cuidado',
          eyebrow: 'Care',
          h2: 'Wash gently',
          body: [
            'Alpaca textiles are usually hand-washed in warm water with mild soap.',
            'Ask the vendor how to care for the piece you choose.'
          ]
        }
      ],
      faq: [
        ['How to tell alpaca from wool?', 'Alpaca is finer and warmer; the price is usually higher. Confirm the material with the vendor.'],
        ['What piece to buy first?', 'A hat or scarf: small, useful and easy to carry.'],
        ['Machine washable?', 'Better by hand in warm water with mild soap; ask the exact care of the piece.'],
        ['Worth comparing?', 'Yes, price varies by stall; compare before deciding.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── E. Lugares cercanos (P2) ─────────────────────────
  {
    slug: 'iglesia-san-pedro-cusco',
    slugEn: 'san-pedro-church-cusco',
    group: 'lugares',
    priority: 2,
    related: ['plazoleta-iglesia-san-pedro-cusco', 'barrio-san-pedro-cusco', 'horario-mercado-san-pedro'],
    es: {
      metaTitle: 'Iglesia de San Pedro en Cusco',
      metaDescription: 'La iglesia de San Pedro frente al mercado de Cusco: qué es, su historia colonial y cómo visitarla junto al barrio.',
      eyebrow: 'Lugares cercanos',
      h1: 'Iglesia de San Pedro en Cusco',
      lead: 'Frente al Mercado Central de San Pedro está la iglesia de San Pedro, una de las iglesias coloniales del barrio que da nombre a la plaza y al mercado.',
      updated: AS_OF,
      sections: [
        {
          id: 'que',
          eyebrow: 'Qué es',
          h2: 'La iglesia del barrio',
          body: [
            'La iglesia de San Pedro es un templo colonial del centro histórico, junto a la plazoleta que comparte su nombre.',
            'Su presencia es la razón por la que el mercado y la plaza se conocen como de San Pedro.'
          ]
        },
        {
          id: 'historia',
          eyebrow: 'Historia',
          h2: 'Del Cusco colonial',
          body: [
            'Como otras iglesias del centro, forma parte del patrimonio religioso colonial de Cusco, construido sobre la traza hispana.',
            'No la trates como museo del mercado: es un recinto de culto activo.'
          ]
        },
        {
          id: 'visita',
          eyebrow: 'Cómo visitarla',
          h2: 'Con respeto',
          body: [
            'Si entras, hazlo en silencio y respeta el horario de misa. La plazoleta afuera es el punto de encuentro del barrio.',
            'Combínala con el mercado: quedan uno frente al otro.'
          ]
        }
      ],
      faq: [
        ['¿La iglesia está junto al mercado?', 'Sí, frente al Mercado Central de San Pedro, en la plazoleta del mismo nombre.'],
        ['¿Se puede entrar?', 'Sí, en horario de culto y con respeto; es un templo activo, no un museo.'],
        ['¿Tiene entrada?', 'El templo suele recibir visitantes en misa; confirma el horario al llegar.'],
        ['¿Por qué se llama así el mercado?', 'Por la iglesia y la plazoleta de San Pedro que quedan frente al edificio.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs, SHARED_SOURCES.cultura]
    },
    en: {
      metaTitle: 'San Pedro Church in Cusco',
      metaDescription: 'The San Pedro church across from Cusco market: what it is, its colonial history and how to visit it with the district.',
      eyebrow: 'Nearby places',
      h1: 'San Pedro Church in Cusco',
      lead: 'Across from the Mercado Central de San Pedro stands the San Pedro church, a colonial church of the district that gives its name to the square and the market.',
      updated: AS_OF,
      sections: [
        {
          id: 'que',
          eyebrow: 'What it is',
          h2: 'The district church',
          body: [
            'San Pedro church is a colonial temple of the historic centre, next to the square that shares its name.',
            'Its presence is why the market and square are known as San Pedro.'
          ]
        },
        {
          id: 'historia',
          eyebrow: 'History',
          h2: 'From colonial Cusco',
          body: [
            'Like other centre churches, it is part of Cusco’s colonial religious heritage, built on the Spanish layout.',
            'Do not treat it as a museum of the market: it is an active place of worship.'
          ]
        },
        {
          id: 'visita',
          eyebrow: 'How to visit',
          h2: 'With respect',
          body: [
            'If you enter, do so quietly and respect mass times. The square outside is the district meeting point.',
            'Pair it with the market: they sit across from each other.'
          ]
        }
      ],
      faq: [
        ['Is the church next to the market?', 'Yes, across from the Mercado Central de San Pedro, on the square of the same name.'],
        ['Can you go in?', 'Yes, during worship and with respect; it is an active temple, not a museum.'],
        ['Is there an entrance fee?', 'The temple usually receives visitors at mass; confirm the schedule on arrival.'],
        ['Why is the market named that?', 'After the San Pedro church and square across from the building.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn, SHARED_SOURCES.cultura]
    }
  },
  {
    slug: 'estacion-tren-wanchaq-cusco',
    slugEn: 'wanchaq-train-station-cusco',
    group: 'lugares',
    priority: 2,
    related: ['como-llegar-mercado-san-pedro', 'mercado-san-pedro-cusco-desde-aeropuerto', 'barrio-san-pedro-cusco'],
    es: {
      metaTitle: 'Estación de tren Wanchaq en Cusco',
      metaDescription: 'La estación de tren Wanchaq de Cusco: qué rutas conecta, cómo llegar desde el Mercado San Pedro y consejos.',
      eyebrow: 'Lugares cercanos',
      h1: 'Estación de tren Wanchaq en Cusco',
      lead: 'La estación Wanchaq es la principal estación ferroviaria de Cusco y queda a una distancia manejable del Mercado San Pedro, por lo que muchos viajeros las combinan.',
      updated: AS_OF,
      sections: [
        {
          id: 'rutas',
          eyebrow: 'Qué conecta',
          h2: 'La puerta al tren',
          body: [
            'Desde Wanchaq salen los trenes que conectan Cusco con el valle Sagrado y la ruta a Machu Picchu.',
            'Es el punto de partida ferroviario para quien visita la zona arqueológica.'
          ]
        },
        {
          id: 'desde-mercado',
          eyebrow: 'Desde el mercado',
          h2: 'Corta distancia',
          body: [
            'El mercado y la estación quedan en la misma banda de la ciudad; un taxi corto o una caminata con equipaje ligero las une.',
            'Conviene confirmar el tiempo de traslado según el tráfico.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Llega con tiempo',
          body: [
            'Los trenes a Machu Picchu requieren documento y chequeo; ve con holgura desde el mercado.',
            'No dejes la compra de boletos para el último momento en temporada alta.'
          ]
        }
      ],
      faq: [
        ['¿La estación está cerca del mercado?', 'Sí, a una distancia manejable; muchos viajeros combinan ambas paradas.'],
        ['¿De allí salen trenes a Machu Picchu?', 'Wanchaq conecta con el valle Sagrado y la ruta a Machu Picchu; confirma la salida exacta.'],
        ['¿Cómo ir del mercado a la estación?', 'Taxi corto o caminata con equipaje ligero; confirma el tiempo según tráfico.'],
        ['¿Cuándo comprar boleto?', 'Con anticipación en temporada alta; los trenes requieren documento y chequeo.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Wanchaq train station in Cusco',
      metaDescription: 'Cusco’s Wanchaq train station: which routes it connects, how to get there from San Pedro Market and tips.',
      eyebrow: 'Nearby places',
      h1: 'Wanchaq train station in Cusco',
      lead: 'Wanchaq station is Cusco’s main railway station and a manageable distance from San Pedro Market, so many travellers combine the two.',
      updated: AS_OF,
      sections: [
        {
          id: 'rutas',
          eyebrow: 'What it connects',
          h2: 'The train gateway',
          body: [
            'From Wanchaq trains connect Cusco with the Sacred Valley and the route to Machu Picchu.',
            'It is the rail starting point for visiting the archaeological area.'
          ]
        },
        {
          id: 'desde-mercado',
          eyebrow: 'From the market',
          h2: 'Short distance',
          body: [
            'The market and station sit on the same side of town; a short taxi or a walk with light luggage links them.',
            'Confirm transfer time according to traffic.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Tips',
          h2: 'Arrive with time',
          body: [
            'Trains to Machu Picchu require ID and check-in; leave with margin from the market.',
            'Do not leave ticket buying to the last moment in high season.'
          ]
        }
      ],
      faq: [
        ['Is the station near the market?', 'Yes, a manageable distance; many travellers combine both stops.'],
        ['Do trains to Machu Picchu leave from there?', 'Wanchaq connects with the Sacred Valley and the Machu Picchu route; confirm the exact departure.'],
        ['How to get from the market to the station?', 'Short taxi or walk with light luggage; confirm time by traffic.'],
        ['When to buy a ticket?', 'In advance in high season; trains require ID and check-in.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'barrio-san-pedro-cusco',
    slugEn: 'san-pedro-district-cusco',
    group: 'lugares',
    priority: 2,
    related: ['iglesia-san-pedro-cusco', 'plazoleta-iglesia-san-pedro-cusco', 'horario-mercado-san-pedro'],
    es: {
      metaTitle: 'Barrio de San Pedro en Cusco',
      metaDescription: 'El barrio de San Pedro en Cusco: el mercado, la iglesia, la estación y por qué vale la pena recorrerlo.',
      eyebrow: 'Lugares cercanos',
      h1: 'Barrio de San Pedro en Cusco',
      lead: 'El barrio de San Pedro es el entorno del mercado: la plazoleta, la iglesia, la estación de tren y calles que unen el centro con el lado oeste de la ciudad.',
      updated: AS_OF,
      sections: [
        {
          id: 'entorno',
          eyebrow: 'El entorno',
          h2: 'Más que el mercado',
          body: [
            'El barrio reúne el Mercado Central, la iglesia y la plazoleta de San Pedro, y llega hasta zonas cercanas a la estación.',
            'Es un barrio vivo, con comercio diario y vida de vecindario.'
          ]
        },
        {
          id: 'caminar',
          eyebrow: 'Caminar el barrio',
          h2: 'Del centro al oeste',
          body: [
            'Desde la Plaza de Armas bajar al barrio de San Pedro es una caminata llana que cruza el casco antiguo.',
            'El mercado es el gran imán, pero las calles aledañas tienen también comercio y color.'
          ]
        },
        {
          id: 'combina',
          eyebrow: 'Cómo combinarlo',
          h2: 'Mercado y alrededores',
          body: [
            'Visita el mercado y da una vuelta por la plazoleta y la iglesia antes de seguir hacia el centro o la estación.',
            'Es una parada natural entre el tren y la Plaza de Armas.'
          ]
        }
      ],
      faq: [
        ['¿Qué hay en el barrio?', 'El Mercado Central, la iglesia y la plazoleta de San Pedro, y calles comerciales hacia la estación.'],
        ['¿Se puede caminar desde el centro?', 'Sí, es una bajada llana desde la Plaza de Armas hasta el barrio.'],
        ['¿Vale la pena recorrerlo?', 'Sí, como parada natural entre el tren, el mercado y el centro histórico.'],
        ['¿Es solo para compras?', 'No: también tiene vida de barrio, iglesia y plaza para descansar.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro district in Cusco',
      metaDescription: 'The San Pedro district in Cusco: the market, the church, the station and why it is worth walking.',
      eyebrow: 'Nearby places',
      h1: 'San Pedro district in Cusco',
      lead: 'The San Pedro district is the market’s setting: the square, the church, the train station and streets linking the centre with the west side of town.',
      updated: AS_OF,
      sections: [
        {
          id: 'entorno',
          eyebrow: 'The setting',
          h2: 'More than the market',
          body: [
            'The district gathers the Mercado Central, the San Pedro church and square, reaching areas near the station.',
            'It is a living district, with daily trade and neighbourhood life.'
          ]
        },
        {
          id: 'caminar',
          eyebrow: 'Walk the district',
          h2: 'From centre to west',
          body: [
            'From the Plaza de Armas down to San Pedro is a flat walk crossing the old town.',
            'The market is the big draw, but the side streets also have trade and colour.'
          ]
        },
        {
          id: 'combina',
          eyebrow: 'How to combine',
          h2: 'Market and surroundings',
          body: [
            'Visit the market and stroll the square and church before heading to the centre or station.',
            'It is a natural stop between the train and the Plaza de Armas.'
          ]
        }
      ],
      faq: [
        ['What is in the district?', 'The Mercado Central, the San Pedro church and square, and commercial streets toward the station.'],
        ['Can you walk from the centre?', 'Yes, it is a flat descent from the Plaza de Armas to the district.'],
        ['Is it worth walking?', 'Yes, as a natural stop between the train, the market and the historic centre.'],
        ['Is it only for shopping?', 'No: it also has neighbourhood life, a church and a square to rest.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── F. Rutas e itinerarios (P2) ─────────────────────────
  {
    slug: 'tour-mercado-san-pedro',
    slugEn: 'san-pedro-market-guided-tour',
    group: 'rutas',
    priority: 2,
    related: ['ruta-mercado-san-pedro-60-minutos', 'ruta-gastronomica-san-pedro-dos-horas', 'como-llegar-mercado-san-pedro'],
    es: {
      metaTitle: 'Visita guiada al Mercado San Pedro',
      metaDescription: 'Visitas guiadas y rutas de comida en el Mercado San Pedro de Cusco: qué incluyen, cómo elegir y qué esperar.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Visita guiada al Mercado San Pedro',
      lead: 'Una visita guiada o una ruta de comida puede ayudarte a entender el mercado y probar sin perderte. El costo y el enfoque dependen del prestador.',
      updated: AS_OF,
      sections: [
        {
          id: 'tipos',
          eyebrow: 'Tipos de tour',
          h2: 'Desde un recorrido a una ruta de comida',
          body: [
            'Hay recorridos generales del mercado y rutas de comida que incluyen degustaciones en puestos.',
            'El enfoque cambia: unos explican historia y otros se centran en probar.'
          ]
        },
        {
          id: 'elegir',
          eyebrow: 'Cómo elegir',
          h2: 'Prestador y precio',
          body: [
            'Compara qué incluye cada propuesta y confirma el precio antes de reservar.',
            'Un buen guía local explica productos, historia y da consejos de compra.'
          ]
        },
        {
          id: 'esperar',
          eyebrow: 'Qué esperar',
          h2: 'Tiempo y grupo',
          body: [
            'La mayoría dura entre 1 y 2 horas y se hacen a pie, dentro del recinto.',
            'Confirma si las degustaciones van incluidas o se pagan aparte en el puesto.'
          ]
        }
      ],
      faq: [
        ['¿Vale la pena un guía?', 'Sí si quieres contexto e historia; una ruta de comida ayuda a probar sin perderte.'],
        ['¿Qué incluye?', 'Depende del prestador: recorrido, historia y, a veces, degustaciones. Confirma antes.'],
        ['¿Cuánto cuesta?', 'Varía por prestador y enfoque; confírmalo antes de reservar, no damos cifras fijas.'],
        ['¿Cuánto dura?', 'La mayoría entre 1 y 2 horas, a pie dentro del mercado.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'Guided tour of San Pedro Market',
      metaDescription: 'Guided tours and food routes at San Pedro Market in Cusco: what they include, how to choose and what to expect.',
      eyebrow: 'Routes & itineraries',
      h1: 'Guided tour of San Pedro Market',
      lead: 'A guided tour or a food route can help you understand the market and taste without getting lost. Cost and focus depend on the provider.',
      updated: AS_OF,
      sections: [
        {
          id: 'tipos',
          eyebrow: 'Types of tour',
          h2: 'From a walk to a food route',
          body: [
            'There are general market walks and food routes that include tastings at stalls.',
            'The focus shifts: some explain history, others centre on tasting.'
          ]
        },
        {
          id: 'elegir',
          eyebrow: 'How to choose',
          h2: 'Provider and price',
          body: [
            'Compare what each proposal includes and confirm the price before booking.',
            'A good local guide explains products, history and gives buying tips.'
          ]
        },
        {
          id: 'esperar',
          eyebrow: 'What to expect',
          h2: 'Time and group',
          body: [
            'Most last 1–2 hours and are on foot, inside the building.',
            'Confirm whether tastings are included or paid separately at the stall.'
          ]
        }
      ],
      faq: [
        ['Is a guide worth it?', 'Yes if you want context and history; a food route helps you taste without getting lost.'],
        ['What is included?', 'Depends on the provider: walk, history and sometimes tastings. Confirm first.'],
        ['How much does it cost?', 'Varies by provider and focus; confirm before booking, no fixed figures from us.'],
        ['How long does it last?', 'Most 1–2 hours, on foot inside the market.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'ruta-mercado-san-pedro-tarde',
    slugEn: 'san-pedro-market-evening-visit',
    group: 'rutas',
    priority: 2,
    related: ['mejor-momento-visitar-mercado-san-pedro', 'horario-mercado-san-pedro', 'ruta-mercado-san-pedro-60-minutos'],
    es: {
      metaTitle: 'Visitar el Mercado San Pedro por la tarde',
      metaDescription: 'Cómo aprovechar una visita de tarde al Mercado San Pedro de Cusco: luz, calma y lo que sigue abierto.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Visitar el Mercado San Pedro por la tarde',
      lead: 'Una visita de tarde es más calmada que el mediodía, pero varios puestos ya cierran. Conviene ir con un plan de lo que quieres ver.',
      updated: AS_OF,
      sections: [
        {
          id: 'calma',
          eyebrow: 'Más calma',
          h2: 'Menos gente que al mediodía',
          body: [
            'Tras el pico del almuerzo, el mercado se relaja y es más cómodo recorrerlo.',
            'La luz de la tarde también da buenos tonos para fotografiar.'
          ]
        },
        {
          id: 'cierra',
          eyebrow: 'Lo que cierra',
          h2: 'No todo sigue abierto',
          body: [
            'Los sectores de abasto y cocinas preparadas cierran antes que los de artesanía.',
            'Si buscas comida, ve temprano en la tarde; para artesanía hay más margen.'
          ]
        },
        {
          id: 'luego',
          eyebrow: 'Qué hacer luego',
          h2: 'Hacia el centro',
          body: [
            'Al cerrar el mercado, la plazoleta y el paseo hacia la Plaza de Armas siguen invitando a caminar.',
            'Es una buena entrada a una tardecita en el centro histórico.'
          ]
        }
      ],
      faq: [
        ['¿Vale la pena ir por la tarde?', 'Sí para calma y fotos; menos gente que al mediodía.'],
        ['¿Qué cierran primero?', 'Abasto y cocinas preparadas cierran antes que la artesanía.'],
        ['¿Se puede comer tarde?', 'Sí, pero ve temprano en la tarde; varios puestos ya cierran al final del día.'],
        ['¿Qué hacer después?', 'Caminar hacia la Plaza de Armas; la tarde en el centro es agradable.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market evening visit',
      metaDescription: 'How to make the most of an afternoon visit to San Pedro Market in Cusco: light, calm and what stays open.',
      eyebrow: 'Routes & itineraries',
      h1: 'San Pedro Market evening visit',
      lead: 'An afternoon visit is calmer than midday, but several stalls have already closed. It helps to plan what you want to see.',
      updated: AS_OF,
      sections: [
        {
          id: 'calma',
          eyebrow: 'More calm',
          h2: 'Fewer people than midday',
          body: [
            'After the lunch peak the market relaxes and is more comfortable to walk.',
            'Afternoon light also gives good tones for photos.'
          ]
        },
        {
          id: 'cierra',
          eyebrow: 'What closes',
          h2: 'Not everything stays open',
          body: [
            'Produce and prepared-food sections close before crafts.',
            'If you want food, go early afternoon; crafts leave more margin.'
          ]
        },
        {
          id: 'luego',
          eyebrow: 'What next',
          h2: 'Toward the centre',
          body: [
            'As the market closes, the square and the walk to the Plaza de Armas still invite a stroll.',
            'It is a good entry to an evening in the historic centre.'
          ]
        }
      ],
      faq: [
        ['Is it worth going in the afternoon?', 'Yes for calm and photos; fewer people than midday.'],
        ['What closes first?', 'Produce and prepared food close before crafts.'],
        ['Can you eat late?', 'Yes, but go early afternoon; several stalls close by end of day.'],
        ['What to do after?', 'Walk toward the Plaza de Armas; evening in the centre is pleasant.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'ruta-mercado-san-pedro-lluvia',
    slugEn: 'san-pedro-market-rainy-day',
    group: 'rutas',
    priority: 2,
    related: ['como-llegar-mercado-san-pedro', 'mercado-san-pedro-seguridad', 'medio-dia-cusco-desde-san-pedro'],
    es: {
      metaTitle: 'Mercado San Pedro si llueve en Cusco',
      metaDescription: 'Por qué el Mercado San Pedro de Cusco es un buen plan de lluvia: techo cubierto, comida caliente y cómo llegar seco.',
      eyebrow: 'Rutas e itinerarios',
      h1: 'Mercado San Pedro si llueve en Cusco',
      lead: 'Cusco tiene tardes de lluvia, sobre todo en ciertos meses. El mercado, bajo un mismo techo amplio, es un buen plan cubierto para esos días.',
      updated: AS_OF,
      sections: [
        {
          id: 'techado',
          eyebrow: 'Bajo techo',
          h2: 'Recinto cubierto',
          body: [
            'El mercado se recorre bajo un mismo techo, así que la lluvia no interrumpe la visita.',
            'Es un refugio cómodo para mañanas o tardes húmedas.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'Comida caliente',
          h2: 'Consuelo de lluvia',
          body: [
            'Los desayunos y almuerzos preparados dan comida caliente justo cuando el clima aprieta.',
            'Un jugo caliente o un plato del día ayuda a entrar en calor.'
          ]
        },
        {
          id: 'llegar',
          eyebrow: 'Cómo llegar seco',
          h2: 'Del centro al mercado',
          body: [
            'Desde la Plaza de Armas la caminata es corta; lleva impermeable por si la lluvia te alcanza en el trayecto.',
            'Un taxi corto evita mojarte si llueve fuerte.'
          ]
        }
      ],
      faq: [
        ['¿El mercado es buen plan de lluvia?', 'Sí: se recorre bajo un mismo techo amplio y no interrumpe la lluvia.'],
        ['¿Hay comida caliente?', 'Sí, los desayunos y almuerzos preparados dan platos calientes.'],
        ['¿Cómo llegar sin mojarse?', 'Caminata corta desde el centro o taxi corto si llueve fuerte; lleva impermeable.'],
        ['¿Qué meses llueve más?', 'Cusco tiene temporada de lluvias; pregunta por las fechas al planificar tu viaje.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market if it rains in Cusco',
      metaDescription: 'Why San Pedro Market in Cusco is a good rainy-day plan: covered roof, hot food and how to arrive dry.',
      eyebrow: 'Routes & itineraries',
      h1: 'San Pedro Market if it rains in Cusco',
      lead: 'Cusco has rainy afternoons, especially in certain months. The market, under one wide roof, is a good covered plan for those days.',
      updated: AS_OF,
      sections: [
        {
          id: 'techado',
          eyebrow: 'Under roof',
          h2: 'Covered building',
          body: [
            'The market is walked under one roof, so rain does not interrupt the visit.',
            'It is a comfortable refuge for humid mornings or afternoons.'
          ]
        },
        {
          id: 'comida',
          eyebrow: 'Hot food',
          h2: 'Rainy comfort',
          body: [
            'Prepared breakfasts and lunches give hot food right when the weather bites.',
            'A hot juice or a set meal helps you warm up.'
          ]
        },
        {
          id: 'llegar',
          eyebrow: 'Arrive dry',
          h2: 'From centre to market',
          body: [
            'From the Plaza de Armas the walk is short; carry a raincoat in case rain catches you en route.',
            'A short taxi avoids getting wet if it pours.'
          ]
        }
      ],
      faq: [
        ['Is the market a good rainy-day plan?', 'Yes: it is walked under one wide roof and rain does not interrupt it.'],
        ['Is there hot food?', 'Yes, prepared breakfasts and lunches serve hot plates.'],
        ['How to arrive dry?', 'Short walk from the centre or short taxi if it pours; carry a raincoat.'],
        ['Which months rain most?', 'Cusco has a rainy season; ask for the dates when planning your trip.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  // ───────────────────────── G. P3 (long-tail) ─────────────────────────
  {
    slug: 'mapa-mercado-san-pedro-cusco',
    slugEn: 'san-pedro-market-cusco-map',
    group: 'visita',
    priority: 3,
    related: ['horario-mercado-san-pedro', 'como-llegar-mercado-san-pedro', 'plazoleta-iglesia-san-pedro-cusco', 'mercado-san-pedro-fotos-consejos'],
    es: {
      metaTitle: 'Mapa del Mercado San Pedro de Cusco',
      metaDescription: 'Cómo está distribuido el Mercado San Pedro de Cusco: pasillos, sectores y cómo orientarte dentro del recinto.',
      eyebrow: 'Planifica tu visita',
      h1: 'Mapa del Mercado San Pedro de Cusco',
      lead: 'El Mercado Central de San Pedro se organiza en pasillos largos bajo un mismo techo. Saber cómo se divide ayuda a recorrerlo sin dar vueltas.',
      updated: AS_OF,
      sections: [
        {
          id: 'distribucion',
          eyebrow: 'Cómo está distribuido',
          h2: 'Pasillos largos',
          body: [
            'El recinto se ordena en ejes de pasillos que cruzan la nave cubierta, con sectores de fruta, verduras, granos, carnes, pan y hierbas.',
            'Las cocinas preparadas suelen estar en un lateral, concentradas en el desayuno y el almuerzo.'
          ]
        },
        {
          id: 'ejes',
          eyebrow: 'Orientarse',
          h2: 'Entra y recorre',
          body: [
            'No hay un mapa único oficial del interior; la mejor guía es caminar despacio y leer los puestos.',
            'Si vas con guía o ruta de comida, el recorrido ya sigue un orden lógico.'
          ]
        },
        {
          id: 'fuera',
          eyebrow: 'Alrededores',
          h2: 'La plazoleta y el barrio',
          body: [
            'Frente al mercado está la plazoleta de San Pedro, con la iglesia y el punto de encuentro del barrio.',
            'Desde ahí, la caminata al centro histórico es llana y señalizada.'
          ]
        }
      ],
      faq: [
        ['¿El mercado tiene un mapa interior?', 'No hay un mapa oficial único; se recorre por pasillos bajo un mismo techo. Camina despacio y lee los puestos.'],
        ['¿Cómo están divididos los puestos?', 'Por tipo: fruta, verduras, granos, carnes, pan y hierbas, con las cocinas preparadas en un lateral.'],
        ['¿Dónde está la entrada?', 'El recinto tiene varios accesos; puedes entrar por cualquiera y recorrerlo a tu ritmo.'],
        ['¿Qué hay frente al mercado?', 'La plazoleta de San Pedro, con la iglesia y el punto de encuentro del barrio.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco map',
      metaDescription: 'How San Pedro Market in Cusco is laid out: aisles, sections and how to orient yourself inside the building.',
      eyebrow: 'Plan your visit',
      h1: 'San Pedro Market Cusco map',
      lead: 'The Mercado Central de San Pedro is organised in long aisles under one roof. Knowing how it is divided helps you walk it without going in circles.',
      updated: AS_OF,
      sections: [
        {
          id: 'distribucion',
          eyebrow: 'How it is laid out',
          h2: 'Long aisles',
          body: [
            'The building is arranged in aisle axes crossing the covered nave, with sections for fruit, vegetables, grains, meat, bread and herbs.',
            'The prepared-food stalls tend to be on one side, focused on breakfast and lunch.'
          ]
        },
        {
          id: 'ejes',
          eyebrow: 'Orienting',
          h2: 'Enter and walk',
          body: [
            'There is no single official interior map; the best guide is to walk slowly and read the stalls.',
            'If you go with a guide or food route, the walk already follows a logical order.'
          ]
        },
        {
          id: 'fuera',
          eyebrow: 'Surroundings',
          h2: 'The square and district',
          body: [
            'Across from the market is the San Pedro square, with the church and the district meeting point.',
            'From there, the walk to the historic centre is flat and signed.'
          ]
        }
      ],
      faq: [
        ['Does the market have an interior map?', 'No single official map; it is walked by aisles under one roof. Walk slowly and read the stalls.'],
        ['How are the stalls divided?', 'By type: fruit, vegetables, grains, meat, bread and herbs, with prepared food on one side.'],
        ['Where is the entrance?', 'The building has several accesses; you can enter any and walk at your pace.'],
        ['What is across from the market?', 'The San Pedro square, with the church and the district meeting point.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mercado-san-pedro-cusco-accesibilidad',
    slugEn: 'san-pedro-market-accessibility',
    group: 'visita',
    priority: 3,
    related: ['mercado-san-pedro-con-ninos', 'barrio-san-pedro-cusco', 'horario-mercado-san-pedro'],
    es: {
      metaTitle: 'Accesibilidad en el Mercado San Pedro de Cusco',
      metaDescription: 'Accesibilidad del Mercado San Pedro de Cusco: piso llano, sillas de ruedas, niños y consejos para visitar con tranquilidad.',
      eyebrow: 'Planifica tu visita',
      h1: 'Accesibilidad en el Mercado San Pedro de Cusco',
      lead: 'El mercado es un recinto de un solo nivel bajo un mismo techo, con piso llano en sus pasillos principales, aunque el bullicio y el tráfico de personas exigen calma.',
      updated: AS_OF,
      sections: [
        {
          id: 'nivel',
          eyebrow: 'Un solo nivel',
          h2: 'Piso llano',
          body: [
            'El mercado se recorre sin escaleras en su área principal; los pasillos son llanos y amplios.',
            'Las entradas suelen tener un pequeño desnivel o umbral; conviene ir con margen.'
          ]
        },
        {
          id: 'sillas',
          eyebrow: 'Sillas de ruedas',
          h2: 'Ancho de pasillo',
          body: [
            'Los pasillos principales tienen anchura para desplazarte, pero la afluencia de gente puede dificultar el paso a ratos.',
            'Visita en horas con menos gente (mañana temprano) para mayor comodidad.'
          ]
        },
        {
          id: 'tranquilo',
          eyebrow: 'Visitar con calma',
          h2: 'Con niños y movilidad reducida',
          body: [
            'Con niños o movilidad reducida, una vuelta corta y temprana es la opción más cómoda.',
            'Evita el pico del almuerzo, cuando los pasillos se llenan.'
          ]
        }
      ],
      faq: [
        ['¿El mercado es accesible en silla de ruedas?', 'El área principal es de un nivel y piso llano; los pasillos principales tienen anchura, aunque la gente puede dificultar el paso.'],
        ['¿Hay escaleras?', 'No en el área principal de recorrido; sí pequeños desniveles en algunas entradas.'],
        ['¿Qué hora es mejor para movilidad reducida?', 'La mañana temprano, cuando hay menos afluencia y los pasillos están más despejados.'],
        ['¿Se puede ir con cochecito?', 'Sí; el piso es llano, aunque hay que maniobrar entre la gente.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'San Pedro Market Cusco accessibility',
      metaDescription: 'Accessibility at San Pedro Market in Cusco: flat floor, wheelchairs, children and tips for a calm visit.',
      eyebrow: 'Plan your visit',
      h1: 'San Pedro Market Cusco accessibility',
      lead: 'The market is a single-level building under one roof, with a flat floor on its main aisles, though the buzz and foot traffic call for calm.',
      updated: AS_OF,
      sections: [
        {
          id: 'nivel',
          eyebrow: 'Single level',
          h2: 'Flat floor',
          body: [
            'The market is walked without stairs in its main area; the aisles are flat and wide.',
            'Entrances may have a small step or threshold; go with margin.'
          ]
        },
        {
          id: 'sillas',
          eyebrow: 'Wheelchairs',
          h2: 'Aisle width',
          body: [
            'The main aisles have width to move, but crowd flow can make passage harder at times.',
            'Visit in the less busy hours (early morning) for more comfort.'
          ]
        },
        {
          id: 'tranquilo',
          eyebrow: 'Calm visit',
          h2: 'With children and reduced mobility',
          body: [
            'With children or reduced mobility, a short, early round is the most comfortable option.',
            'Avoid the lunch peak, when aisles fill up.'
          ]
        }
      ],
      faq: [
        ['Is the market wheelchair accessible?', 'The main area is single level with a flat floor; main aisles have width, though people can block passage.'],
        ['Are there stairs?', 'Not in the main walking area; some entrances have small steps or thresholds.'],
        ['What time is best for reduced mobility?', 'Early morning, when there is less flow and aisles are clearer.'],
        ['Can I go with a stroller?', 'Yes; the floor is flat, though you must manoeuvre through people.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  },
  {
    slug: 'mercado-san-pedro-cusco-desde-aeropuerto',
    slugEn: 'san-pedro-market-from-cusco-airport',
    group: 'visita',
    priority: 3,
    related: ['como-llegar-mercado-san-pedro', 'estacion-tren-wanchaq-cusco', 'mercado-san-pedro-cusco-accesibilidad'],
    es: {
      metaTitle: 'Del aeropuerto al Mercado San Pedro de Cusco',
      metaDescription: 'Cómo ir del aeropuerto de Cusco al Mercado San Pedro: distancia, transporte y tiempo aproximado.',
      eyebrow: 'Planifica tu visita',
      h1: 'Del aeropuerto al Mercado San Pedro de Cusco',
      lead: 'El Aeropuerto Internacional Alejandro Velasco Astete queda en la misma ciudad que el mercado, del lado del centro histórico. El traslado es corto en vehículo, según el tráfico.',
      updated: AS_OF,
      sections: [
        {
          id: 'distancia',
          eyebrow: 'Distancia y lado',
          h2: 'Misma ciudad',
          body: [
            'El aeropuerto y el mercado están en Cusco, con el mercado del lado del centro histórico.',
            'La distancia es urbana: un trayecto en vehículo de varios minutos, no de horas.'
          ]
        },
        {
          id: 'transporte',
          eyebrow: 'Cómo ir',
          h2: 'Taxi o app',
          body: [
            'Lo más directo es un taxi o servicio de movilidad desde el aeropuerto hasta la plazoleta de San Pedro.',
            'Confirma el precio antes de subir y, si puedes, usa una app con tarifa conocida.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Consejos',
          h2: 'Al llegar a Cusco',
          body: [
            'Si recién aterrizas, recuerda la altura: haz el traslado tranquilo y deja el recorrido a pie para después.',
            'No cargues con todas las compras del mercado el mismo día de llegada.'
          ]
        }
      ],
      faq: [
        ['¿El mercado está lejos del aeropuerto?', 'No: están en la misma ciudad; el traslado en vehículo es corto, según el tráfico.'],
        ['¿Cómo ir del aeropuerto al mercado?', 'Taxi o app de movilidad hasta la plazoleta de San Pedro; confirma el precio antes.'],
        ['¿Cuánto tiempo toma?', 'Un trayecto de varios minutos en vehículo; el tráfico del centro puede alargarlo.'],
        ['¿Conviene ir el mismo día de llegada?', 'Puedes, pero por la altura conviene hacer el traslado tranquilo y dejar el recorrido a pie para después.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEs]
    },
    en: {
      metaTitle: 'From Cusco airport to San Pedro Market',
      metaDescription: 'How to get from Cusco airport to San Pedro Market: distance, transport and approximate time.',
      eyebrow: 'Plan your visit',
      h1: 'From Cusco airport to San Pedro Market',
      lead: 'The Alejandro Velasco Astete International Airport is in the same city as the market, on the historic-centre side. The transfer is a short vehicle ride, by traffic.',
      updated: AS_OF,
      sections: [
        {
          id: 'distancia',
          eyebrow: 'Distance and side',
          h2: 'Same city',
          body: [
            'The airport and market are both in Cusco, with the market on the historic-centre side.',
            'It is an urban distance: a vehicle ride of several minutes, not hours.'
          ]
        },
        {
          id: 'transporte',
          eyebrow: 'How to go',
          h2: 'Taxi or app',
          body: [
            'The most direct is a taxi or ride app from the airport to the San Pedro square.',
            'Confirm the price before getting in and, if you can, use an app with a known fare.'
          ]
        },
        {
          id: 'consejos',
          eyebrow: 'Tips',
          h2: 'On arriving in Cusco',
          body: [
            'If you just landed, mind the altitude: transfer calmly and save the walking tour for later.',
            'Do not carry all your market shopping on arrival day.'
          ]
        }
      ],
      faq: [
        ['Is the market far from the airport?', 'No: they are in the same city; the vehicle transfer is short, by traffic.'],
        ['How to get from the airport to the market?', 'Taxi or ride app to the San Pedro square; confirm the price first.'],
        ['How long does it take?', 'A vehicle ride of several minutes; centre traffic can lengthen it.'],
        ['Worth going on arrival day?', 'You can, but with altitude in mind, transfer calmly and save the walk for later.']
      ],
      sources: [SHARED_SOURCES.maps, SHARED_SOURCES.prompEn]
    }
  }
];

// ─────────────────────────────── helpers ───────────────────────────────

export function topicSlugs(): string[] {
  return TOPICS.map((t) => t.slug);
}

export function topicSlugsEn(): string[] {
  return TOPICS.map((t) => t.slugEn);
}

export function getTopic(locale: Locale, slug: string): Topic | undefined {
  return TOPICS.find((t) => (locale === 'es' ? t.slug === slug : t.slugEn === slug));
}

export function topicContent(locale: Locale, slug: string): TopicContent | undefined {
  const t = getTopic(locale, slug);
  return t ? t[locale] : undefined;
}

export function topicPath(locale: Locale, slug: string): string | undefined {
  const t = getTopic(locale, slug);
  if (!t) return undefined;
  return locale === 'es' ? `/${t.slug}/` : `/en/${t.slugEn}/`;
}

export function topicGroupLabel(group: TopicGroup, locale: Locale): string {
  return GROUP_LABELS[group][locale];
}

export function topicHreflangAlternates(slug: string, site: URL | undefined): { lang: string; href: string }[] {
  if (!site) return [];
  const t = TOPICS.find((x) => x.slug === slug);
  if (!t) return [];
  return [
    { lang: 'es', href: new URL(`/${t.slug}/`, site).toString() },
    { lang: 'en', href: new URL(`/en/${t.slugEn}/`, site).toString() },
    { lang: 'x-default', href: new URL(`/${t.slug}/`, site).toString() }
  ];
}

export function topicsByGroup(locale: Locale): { group: TopicGroup; label: string; items: { slug: string; path: string; h1: string }[] }[] {
  const order: TopicGroup[] = ['historia', 'comida', 'compras', 'lugares', 'rutas', 'visita'];
  return order
    .map((g) => {
      const items = TOPICS.filter((t) => t.group === g).map((t) => ({
        slug: locale === 'es' ? t.slug : t.slugEn,
        path: locale === 'es' ? `/${t.slug}/` : `/en/${t.slugEn}/`,
        h1: t[locale].h1
      }));
      return { group: g, label: GROUP_LABELS[g][locale], items };
    })
    .filter((g) => g.items.length > 0);
}
