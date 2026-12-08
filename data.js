const LOGI_DATA = {
  ranks: [
    { minXp: 0, name: "Practicante Logístico", icon: "📋" },
    { minXp: 150, name: "Analista Junior de Supply Chain", icon: "📊" },
    { minXp: 350, name: "Coordinador de Operaciones", icon: "🚚" },
    { minXp: 600, name: "Jefe de Abastecimiento y Distribución", icon: "🏭" },
    { minXp: 900, name: "Director de Cadena de Suministro (COO)", icon: "👑" }
  ],

  shopItems: [
    {
      id: "hint",
      name: "Pista del Director",
      icon: "💡",
      desc: "Revela la fórmula o criterio clave antes de tomar tu decisión.",
      price: 25
    },
    {
      id: "shield",
      name: "Escudo Anti-Error",
      icon: "🛡️",
      desc: "Protege tus vidas (❤️) si tomas una decisión subóptima en un reto.",
      price: 40
    },
    {
      id: "heart_refill",
      name: "Recarga de Vidas (+5 ❤️)",
      icon: "❤️",
      desc: "Recupera todas tus vidas de inmediato para seguir simulando.",
      price: 50,
      instant: true
    }
  ],

  badges: [
    { id: "first_step", icon: "🚀", name: "Primer Despacho", desc: "Completa tu primer nivel de simulación." },
    { id: "unit_1_master", icon: "📦", name: "Maestro del Abastecimiento", desc: "Completa toda la Unidad 1: Abastecimiento e Inventarios." },
    { id: "unit_2_master", icon: "🚢", name: "Estratega Multimodal", desc: "Completa toda la Unidad 2: Transporte y Fletes." },
    { id: "unit_3_master", icon: "🏭", name: "Rey del OTIF", desc: "Completa toda la Unidad 3: Distribución y Última Milla." },
    { id: "perfect_level", icon: "💎", name: "Cero Errores", desc: "Supera cualquier nivel con 100% de precisión." },
    { id: "streak_5", icon: "🔥", name: "Decisión Imparable", desc: "Alcanza un combo de 5 decisiones correctas seguidas." }
  ],

  studyGuide: [
    {
      title: "Punto de Reorden (ROP)",
      formula: "ROP = (d × L) + SS",
      desc: "d = demanda diaria promedio, L = Lead Time (días), SS = Stock de Seguridad. Indica el nivel exacto de inventario en que debes emitir una orden de compra."
    },
    {
      title: "Lote Económico de Pedido (EOQ)",
      formula: "EOQ = √((2 × D × S) / H)",
      desc: "D = demanda anual, S = costo fijo por ordenar, H = costo anual de mantener una unidad. Minimiza la suma de costos de pedido y almacenamiento."
    },
    {
      title: "Nivel de Servicio (OTIF)",
      formula: "OTIF = (Pedidos a tiempo y completos / Total) × 100",
      desc: "On-Time In-Full mide la confiabilidad real frente al cliente: entregar la cantidad exacta, sin daños y en la fecha prometida."
    },
    {
      title: "Matriz de Kraljic (Compras)",
      formula: "Eje X: Impacto Financiero | Eje Y: Riesgo de Suministro",
      desc: "Clasifica insumos en: Rutinarios (automatizar), Cuello de Botella (asegurar stock), Apalancados (licitar precio) y Estratégicos (alianzas a largo plazo)."
    },
    {
      title: "Factor de Estiba y Cubicaje",
      formula: "Peso Volumétrico (Aéreo) = (L × A × H cm) / 6000",
      desc: "El transportista cobra por el mayor entre peso real (kg) y peso volumétrico. Consolidar carga reduce el flete unitario."
    },
    {
      title: "Cross-Docking vs. Almacenaje",
      formula: "Tiempo en CD < 24 horas (sin put-away)",
      desc: "En Cross-Docking la mercancía pasa directo del andén de recepción al de despacho, eliminando costos de almacenamiento y acelerando el flujo."
    }
  ],

  units: [
    {
      id: "unit_1",
      cssClass: "unit-1",
      tag: "Unidad 1 • Abastecimiento e Inventarios",
      title: "Compras, Proveedores y Control de Stock",
      description: "Aplica Matriz de Kraljic, Punto de Reorden (ROP) y Lote Económico (EOQ).",
      levels: [
        {
          id: "u1_l1",
          icon: "🤝",
          title: "Selección de Proveedores",
          xpReward: 40,
          coinReward: 20,
          challenges: [
            {
              type: "choice",
              tag: "Abastecimiento",
              context: "🏢 <strong>Empresa:</strong> TechnoAndes S.A. Necesitas comprar microchips exclusivos (solo 2 fabricantes mundiales) que representan el 38% del costo del producto.",
              question: "Según la Matriz de Kraljic, ¿cómo debes clasificar y gestionar este insumo?",
              hint: "Evalúa dos dimensiones: alto impacto en resultados y alto riesgo de suministro.",
              options: [
                "Insumo Estratégico: establecer alianza a largo plazo y contratos colaborativos.",
                "Insumo Rutinario: usar subasta inversa cada mes para bajar 2% el precio.",
                "Insumo Apalancado: cambiar de proveedor cada semana según la oferta.",
                "Insumo Cuello de Botella: ignorar calidad y solo buscar el flete más barato."
              ],
              correct: 0,
              explanation: "Al tener alto impacto financiero y alto riesgo de suministro (pocos proveedores), es un artículo Estratégico. Requiere alianzas, contratos de largo plazo y gestión conjunta de riesgos.",
              kpis: ["Riesgo: -40%", "Continuidad: +99%"]
            },
            {
              type: "choice",
              tag: "Evaluación Multicriterio",
              context: "📋 <strong>Licitación de empaques:</strong><br>• Proveedor A: $1.00/u | Lead Time: 15 días | Calidad: 92%<br>• Proveedor B: $1.05/u | Lead Time: 4 días | Calidad: 99%<br>Un quiebre de stock cuesta $3,000/día.",
              question: "¿Qué decisión optimiza el Costo Total de Propiedad (TCO)?",
              hint: "No mires solo el precio unitario; considera el costo del riesgo de quiebre y la calidad.",
              options: [
                "Elegir al Proveedor A porque ahorra $0.05 por unidad.",
                "Elegir al Proveedor B: su Lead Time corto y 99% de calidad evitan quiebres costosos.",
                "Dividir 50/50 sin evaluar tiempos de entrega.",
                "Esperar 30 días más para buscar un tercer proveedor."
              ],
              correct: 1,
              explanation: "El Costo Total de Propiedad (TCO) supera al precio unitario. Con $3,000/día por quiebre de stock, un proveedor con 99% de calidad y 4 días de Lead Time reduce drásticamente el inventario de seguridad y las paradas de planta.",
              kpis: ["TCO: -18%", "OTIF: +7%"]
            },
            {
              type: "order",
              tag: "Proceso de Compras",
              context: "🔄 <strong>Flujo Procure-to-Pay (P2P):</strong> Debes estandarizar el proceso formal de abastecimiento en tu empresa.",
              question: "Ordena cronológicamente las etapas del ciclo de compras:",
              hint: "Todo inicia con una necesidad interna y termina cuando se verifica la factura y se paga.",
              items: [
                "1. Requisición interna del área usuaria",
                "2. Cotización y selección de proveedor",
                "3. Emisión de Orden de Compra (OC)",
                "4. Recepción física y control de calidad",
                "5. Conciliación 3-Way Match y pago"
              ],
              explanation: "El flujo estándar P2P garantiza control presupuestario y trazabilidad: Requisición → Selección → Orden de Compra → Recepción → 3-Way Match (OC + Guía + Factura).",
              kpis: ["Control Interno: 100%", "Errores Factura: -85%"]
            }
          ]
        },
        {
          id: "u1_l2",
          icon: "📉",
          title: "Punto de Reorden y Stock",
          xpReward: 45,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Cálculo ROP",
              context: "🏭 <strong>Planta Bebidas del Sur:</strong><br>• Demanda diaria promedio (d) = 120 botellas/día<br>• Lead Time del proveedor (L) = 5 días<br>• Stock de Seguridad (SS) = 150 botellas",
              question: "¿En qué nivel de inventario (Punto de Reorden) debes emitir el nuevo pedido?",
              hint: "Usa la fórmula: ROP = (d × L) + SS.",
              options: [
                "600 botellas",
                "750 botellas",
                "450 botellas",
                "900 botellas"
              ],
              correct: 1,
              explanation: "ROP = (120 × 5) + 150 = 600 + 150 = 750 botellas. Si pides con menos de 750 unidades, consumirás tu stock de seguridad o sufrirás quiebre de stock.",
              kpis: ["Quiebres: 0%", "Servicio: 98%"]
            },
            {
              type: "choice",
              tag: "Gestión de Stock de Seguridad",
              context: "⚠️ <strong>Alerta de Suministro:</strong> Tu proveedor habitual de harina reporta retrasos aduaneros frecuentes, elevando la variabilidad de su Lead Time de ±1 día a ±4 días.",
              question: "¿Qué ajuste inmediato debes realizar en tu política de inventario?",
              hint: "El Stock de Seguridad protege contra la variabilidad de la demanda y del Lead Time.",
              options: [
                "Reducir el Stock de Seguridad a cero para ahorrar espacio.",
                "Incrementar el Stock de Seguridad para absorber la mayor incertidumbre del Lead Time.",
                "Mantener exactamente el mismo ROP y esperar a que falte mercancía.",
                "Cambiar el método de valuación a PEPS."
              ],
              correct: 1,
              explanation: "A mayor desviación estándar del Lead Time o de la demanda, mayor debe ser el Stock de Seguridad (SS) para mantener el mismo nivel de servicio sin quiebres.",
              kpis: ["Nivel de Servicio: Protegido", "Riesgo Parada: Bajo"]
            },
            {
              type: "match",
              tag: "Clasificación ABC",
              context: "📊 <strong>Análisis de Pareto (80/20):</strong> Relaciona cada categoría ABC de inventario con su estrategia de control.",
              question: "Empareja cada clase de inventario con su política recomendada:",
              hint: "Los artículos A concentran ~80% del valor monetario con pocas referencias.",
              pairs: [
                { left: "Clase A (80% valor)", right: "Conteo cíclico frecuente y pronóstico estricto" },
                { left: "Clase B (15% valor)", right: "Revisión periódica moderada y ROP estándar" },
                { left: "Clase C (5% valor)", right: "Control simplificado y pedidos más espaciados" }
              ],
              explanation: "La clasificación ABC permite enfocar el esfuerzo del analista logístico donde está el mayor impacto financiero (Clase A) sin sobreadministrar artículos de bajo costo (Clase C).",
              kpis: ["Exactitud Inventario: +12%", "Horas Gestión: -25%"]
            }
          ]
        },
        {
          id: "u1_l3",
          icon: "📐",
          title: "Lote Económico (EOQ)",
          xpReward: 50,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Cálculo EOQ",
              context: "📦 <strong>Distribuidora Central:</strong><br>• Demanda anual (D) = 10,000 cajas<br>• Costo por ordenar (S) = $50 por pedido<br>• Costo de mantener anual (H) = $4 por caja",
              question: "¿Cuál es el Lote Económico de Pedido (EOQ) que minimiza el costo total?",
              hint: "EOQ = √((2 × D × S) / H). Calcula primero (2 × 10,000 × 50) / 4.",
              options: [
                "250 cajas",
                "500 cajas",
                "1,000 cajas",
                "125 cajas"
              ],
              correct: 1,
              explanation: "EOQ = √((2 × 10,000 × 50) / 4) = √(1,000,000 / 4) = √250,000 = 500 cajas. Con 500 cajas por pedido, el costo de ordenar iguala al costo de mantener.",
              kpis: ["Costo Inventario: Mínimo", "Pedidos/Año: 20"]
            },
            {
              type: "choice",
              tag: "Trade-off Logístico",
              context: "💡 <strong>Análisis de Costos:</strong> Un proveedor ofrece un descuento del 1% si duplicas el tamaño de tu lote EOQ, pero tu almacén ya está al 95% de ocupación y tendrías que alquilar espacio externo caro.",
              question: "¿Qué debes hacer como analista logístico?",
              hint: "Compara el ahorro del 1% en compra contra el incremento en el costo de almacenamiento (H).",
              options: [
                "Aceptar siempre cualquier descuento por volumen sin calcular costos de bodega.",
                "Evaluar el Costo Total (Compra + Ordenar + Mantener externo) antes de aceptar.",
                "Duplicar el lote y dejar las cajas a la intemperie.",
                "Cancelar la relación con el proveedor."
              ],
              correct: 1,
              explanation: "El modelo EOQ con descuentos por cantidad exige comparar el Costo Total Anual completo. Muchas veces un descuento pequeño (1%) se pierde por el alza en capital inmovilizado, merma y bodega externa.",
              kpis: ["Rentabilidad: Protegida", "Uso Bodega: Óptimo"]
            },
            {
              type: "choice",
              tag: "Efecto Látigo (Bullwhip)",
              context: "📈 <strong>Problema en Cadena:</strong> Las ventas finales al consumidor solo variaron ±5%, pero tus pedidos a fábrica oscilan ±45% cada mes por promociones y compras en pánico.",
              question: "¿Cómo se llama este fenómeno y cómo se mitiga?",
              hint: "Es un efecto clásico de amplificación de la variabilidad aguas arriba en la cadena.",
              options: [
                "Efecto Látigo (Bullwhip): se mitiga compartiendo datos POS en tiempo real y estabilizando precios.",
                "Cross-Docking: se mitiga comprando más camiones propios.",
                "Just-In-Time: se mitiga ocultando las ventas reales al proveedor.",
                "Factor de Estiba: se mitiga cambiando el tamaño de los pallets."
              ],
              correct: 0,
              explanation: "El Efecto Látigo (Bullwhip Effect) ocurre cuando pequeñas variaciones en la demanda final se amplifican hacia los proveedores. Se reduce con transparencia de información (CPFR/VMI) y lotes estables.",
              kpis: ["Sobrestock: -30%", "Estabilidad: +40%"]
            }
          ]
        },
        {
          id: "u1_l4",
          icon: "🏆",
          title: "Reto Jefe: Abastecimiento",
          xpReward: 70,
          coinReward: 40,
          challenges: [
            {
              type: "choice",
              tag: "Caso Integrador",
              context: "🚨 <strong>Crisis en Planta Automotriz:</strong> Un tornillo de $0.10 (Clase C, pero indispensable) tiene 2 días de stock restante y su Lead Time normal es de 7 días. Si para la línea de ensamblaje, se pierden $12,000 por hora.",
              question: "¿Cuál es la decisión ejecutiva correcta?",
              hint: "Calcula el costo de parar la línea vs. el costo de un flete expreso de emergencia.",
              options: [
                "Esperar 7 días por el pedido normal para no pagar flete aéreo.",
                "Autorizar compra/envío urgente inmediato (flete expreso) y luego revisar el ROP del artículo.",
                "Cambiar el tornillo por uno distinto sin aprobación de ingeniería.",
                "Culpar al área de ventas."
              ],
              correct: 1,
              explanation: "Aunque sea Clase C por valor unitario, es crítico para la continuidad. Pagar un envío expreso de $500 evita pérdidas de $12,000/hora. Luego se corrige la causa raíz ajustando su ROP y Stock de Seguridad.",
              kpis: ["Pérdida Evitada: $96k+", "Línea Activa: 100%"]
            },
            {
              type: "choice",
              tag: "Capital de Trabajo",
              context: "💰 <strong>Auditoría Financiera:</strong> Tu empresa tiene 95 días de inventario (DIO) mientras el promedio del sector es 40 días. Hay $800,000 inmovilizados en productos de lenta rotación.",
              question: "¿Qué plan de acción libera liquidez sin dañar el servicio de los productos estrella?",
              hint: "Diferencia entre inventario obsoleto/lento y productos Clase A de alta rotación.",
              options: [
                "Liquidar o promocionar el inventario lento/obsoleto y aplicar reposición ajustada solo a Clase A.",
                "Recortar 50% del stock de los productos más vendidos.",
                "Construir un almacén más grande.",
                "Dejar de emitir órdenes de compra durante 6 meses para todos los SKU."
              ],
              correct: 0,
              explanation: "Reducir el DIO requiere depurar obsoletos/lenta rotación (liberando caja) mientras se protege la disponibilidad de los SKU Clase A con pronósticos y ROP dinámicos.",
              kpis: ["Liquidez: +$350k", "DIO: -35 días"]
            }
          ]
        }
      ]
    },
    {
      id: "unit_2",
      cssClass: "unit-2",
      tag: "Unidad 2 • Transporte y Fletes",
      title: "Modos, Incoterms, Rutas y Cubicaje",
      description: "Optimiza fletes FTL/LTL, selecciona el modo adecuado y domina Incoterms.",
      levels: [
        {
          id: "u2_l1",
          icon: "✈️",
          title: "Modos de Transporte",
          xpReward: 45,
          coinReward: 20,
          challenges: [
            {
              type: "choice",
              tag: "Selección Modal",
              context: "🌸 <strong>Exportación de Flores Frescas:</strong> Debes enviar 4 toneladas desde Bogotá hacia Ámsterdam. La vida útil comercial es de 7 días.",
              question: "¿Qué modo de transporte es el indicado?",
              hint: "Productos perecederos de alto valor y vida útil corta requieren velocidad máxima.",
              options: [
                "Transporte Marítimo (22 días de tránsito).",
                "Transporte Aéreo refrigerado (1-2 días de tránsito).",
                "Transporte Ferroviario intercontinental.",
                "Barcaza fluvial."
              ],
              correct: 1,
              explanation: "Aunque el flete aéreo es más costoso por kg, es el único que preserva la vida útil de perecederos de alto valor como flores o vacunas en rutas intercontinentales.",
              kpis: ["Merma: <2%", "Frescura: 100%"]
            },
            {
              type: "choice",
              tag: "Carga Masiva",
              context: "🪨 <strong>Minería e Industria:</strong> Necesitas trasladar 8,000 toneladas de mineral de hierro a 450 km de distancia hasta el puerto, sin urgencia extrema de horas.",
              question: "¿Cuál es la alternativa más eficiente en costo por tonelada-km y huella de carbono?",
              hint: "Para grandes volúmenes a granel en distancias medias/largas terrestres, hay un modo rey.",
              options: [
                "250 camiones ligeros de 3.5 toneladas.",
                "Transporte Ferroviario de carga a granel.",
                "Avión carguero.",
                "Furgonetas de última milla."
              ],
              correct: 1,
              explanation: "El ferrocarril ofrece las mayores economías de escala terrestres para carga pesada a granel en distancias medias/largas, reduciendo drásticamente el costo por tonelada y las emisiones.",
              kpis: ["Costo/Ton: -55%", "CO2: -70%"]
            },
            {
              type: "match",
              tag: "Matriz Modal",
              context: "🌍 <strong>Comparativa de Modos:</strong> Relaciona cada modo con su característica principal.",
              question: "Conecta cada modo de transporte con su ventaja clave:",
              hint: "Piensa en capilaridad (puerta a puerta), costo de volumen global y velocidad.",
              pairs: [
                { left: "Carretero (Camión)", right: "Máxima flexibilidad y servicio puerta a puerta" },
                { left: "Marítimo (Buque)", right: "Menor costo unitario para comercio global" },
                { left: "Aéreo (Avión)", right: "Menor tiempo de tránsito para carga urgente" }
              ],
              explanation: "Ningún modo es mejor en todo: el carretero da capilaridad, el marítimo da economía de escala global y el aéreo da velocidad.",
              kpis: ["Criterio Modal: Dominado"]
            }
          ]
        },
        {
          id: "u2_l2",
          icon: "📜",
          title: "Incoterms 2020 Esenciales",
          xpReward: 50,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Comercio Exterior",
              context: "🚢 <strong>Importación desde China:</strong> Pactaste con tu proveedor chino en término <strong>FOB Shanghái</strong>. Lamentablemente, la grúa del puerto de Shanghái dejó caer el contenedor al mar antes de cruzar la borda del buque.",
              question: "¿Quién asume el riesgo de la pérdida en ese punto bajo FOB?",
              hint: "En FOB (Free On Board), el riesgo se transfiere cuando la mercancía está a bordo del buque.",
              options: [
                "El comprador (tu empresa), desde que salió de la fábrica.",
                "El vendedor (proveedor chino), porque aún no estaba a bordo del buque.",
                "La naviera paga automáticamente sin importar el Incoterm.",
                "La aduana del país de destino."
              ],
              correct: 1,
              explanation: "Bajo FOB (Incoterms 2020), el vendedor entrega la mercancía a bordo del buque designado en el puerto de embarque. Antes de estar a bordo, el riesgo sigue siendo del vendedor.",
              kpis: ["Riesgo Legal: Cubierto", "Ahorro: $45,000"]
            },
            {
              type: "choice",
              tag: "Comparación EXW vs DDP",
              context: "🛃 <strong>Nueva Exportación:</strong> Eres un exportador novato y un cliente en otro país te pide comprar bajo <strong>DDP (Delivered Duty Paid)</strong> en su bodega.",
              question: "¿Qué implicación crítica debes considerar antes de aceptar DDP?",
              hint: "DDP representa la máxima obligación para el vendedor, incluyendo aduanas e impuestos en destino.",
              options: [
                "Ninguna, en DDP el comprador hace todos los trámites aduaneros.",
                "El vendedor asume costos, transporte y formalidades/impuestos de importación en el país destino.",
                "DDP solo aplica si entregas en tu propia fábrica.",
                "DDP prohíbe usar seguro de carga."
              ],
              correct: 1,
              explanation: "DDP exige al vendedor despachar de importación y pagar aranceles/impuestos en el país del comprador. Si no tienes entidad fiscal o agente allá, puede ser muy riesgoso.",
              kpis: ["Cumplimiento Aduanero: Clave"]
            },
            {
              type: "choice",
              tag: "CIF vs FOB",
              context: "🛡️ <strong>Negociación Marítima:</strong> Quieres controlar el flete marítimo con tu propio freight forwarder para conseguir mejores tarifas, pero el proveedor te cotiza CIF.",
              question: "¿Qué Incoterm debes solicitar para tener el control del flete principal?",
              hint: "En CIF el vendedor contrata el flete y el seguro; en FOB lo contrata el comprador.",
              options: [
                "Solicitar cotización FOB (o FCA).",
                "Aceptar CIF, porque en CIF el comprador elige la naviera.",
                "Pedir DDP para pagar menos.",
                "Pedir EXW sin embalaje."
              ],
              correct: 0,
              explanation: "En FOB (o FCA para contenedores), el comprador contrata y controla el flete internacional principal, permitiendo consolidar carga y negociar tarifas propias.",
              kpis: ["Flete Marítimo: -14%", "Control: Alto"]
            }
          ]
        },
        {
          id: "u2_l3",
          icon: "📦",
          title: "Consolidación FTL vs LTL",
          xpReward: 50,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Optimización de Flete",
              context: "🚛 <strong>Despacho Nacional:</strong> Tienes 3 clientes en la misma ciudad destino. Cada envío individual (LTL - carga consolidada) cuesta $320 (total $960). Un camión completo (FTL) en ruta lechera cuesta $620.",
              question: "¿Qué estrategia de transporte debes elegir?",
              hint: "Compara 3 envíos LTL independientes vs. consolidar en 1 FTL con paradas.",
              options: [
                "Enviar 3 camiones LTL separados por $960.",
                "Consolidar los 3 pedidos en 1 camión FTL (Milk Run) por $620.",
                "Enviar todo por mensajería express aérea.",
                "Retener los pedidos 2 meses."
              ],
              correct: 1,
              explanation: "Consolidar en un FTL (ruta lechera / Milk Run) ahorra $340 (35% de reducción de flete) y reduce la manipulación intermedia, disminuyendo daños.",
              kpis: ["Flete: -35%", "Daños: -50%"]
            },
            {
              type: "choice",
              tag: "Cubicaje Aéreo",
              context: "📏 <strong>Cálculo de Tarifa Aérea:</strong> Envías cajas ligeras de almohadas. Peso real total: 120 kg. Volumen total: 1.5 m³ (1,500,000 cm³). Divisor volumétrico aéreo = 6,000 cm³/kg.",
              question: "¿Por cuántos kilogramos te cobrará la aerolínea (Peso Tasable)?",
              hint: "Peso Volumétrico = Volumen(cm³) / 6000. Se cobra el mayor entre peso real y volumétrico.",
              options: [
                "120 kg (peso real)",
                "250 kg (peso volumétrico)",
                "185 kg (promedio)",
                "60 kg"
              ],
              correct: 1,
              explanation: "Peso volumétrico = 1,500,000 / 6,000 = 250 kg. Como 250 kg > 120 kg reales, la aerolínea cobra por 250 kg. Empacar al vacío reduciría el volumen y el flete.",
              kpis: ["Precisión Tarifa: 100%"]
            }
          ]
        },
        {
          id: "u2_l4",
          icon: "🏁",
          title: "Reto Jefe: Transporte",
          xpReward: 75,
          coinReward: 40,
          challenges: [
            {
              type: "choice",
              tag: "Caso Integrador",
              context: "⚓ <strong>Congestión Portuaria:</strong> Tu contenedor con mercancía de temporada navideña lleva 10 días varado en puerto por huelga. Si llega 1 semana tarde, pierdes el 60% de la venta de temporada.",
              question: "¿Qué plan de contingencia logística ejecutas para tu siguiente lote urgente?",
              hint: "Considera transporte multimodal (Sea-Air) o desvío a puerto alterno + terrestre.",
              options: [
                "No hacer nada y esperar indefinidamente.",
                "Activar ruta alternativa (puerto secundario + terrestre o fracción aérea Sea-Air) para asegurar disponibilidad en tienda.",
                "Cambiar el empaque a color azul.",
                "Enviar por correo postal ordinario."
              ],
              correct: 1,
              explanation: "La resiliencia en transporte combina modos (Sea-Air o puerto alterno + camión) para salvar la ventana comercial cuando el costo de venta perdida supera el sobrecosto del flete.",
              kpis: ["Venta Salvada: 90%", "OTIF: Recuperado"]
            },
            {
              type: "order",
              tag: "Diseño de Rutas",
              context: "🗺️ <strong>Planificación de Despacho:</strong> Debes organizar la salida diaria de 15 camiones de reparto urbano.",
              question: "Ordena los pasos lógicos para optimizar el ruteo diario:",
              hint: "Primero consolidar pedidos y restricciones, luego asignar carga/vehículo y finalmente monitorear.",
              items: [
                "1. Consolidar pedidos por zona y ventana horaria",
                "2. Verificar capacidad de peso y volumen (cubicaje)",
                "3. Trazar secuencia óptima de paradas (VRP)",
                "4. Cargar vehículo en orden inverso a la entrega (LIFO)",
                "5. Monitorear GPS y confirmar entrega (POD)"
              ],
              explanation: "Cargar en orden inverso (lo último en entregarse va al fondo del camión) evita re-manipulación en cada parada y acelera el tiempo de descarga.",
              kpis: ["Km Recorridos: -18%", "Entregas/Día: +22%"]
            }
          ]
        }
      ]
    },
    {
      id: "unit_3",
      cssClass: "unit-3",
      tag: "Unidad 3 • Distribución y Última Milla",
      title: "Almacenes, Cross-Docking, OTIF e Inversa",
      description: "Diseña redes de distribución eficientes y eleva el nivel de servicio al cliente.",
      levels: [
        {
          id: "u3_l1",
          icon: "🏭",
          title: "Almacenaje y Cross-Docking",
          xpReward: 45,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Estrategia de CD",
              context: "🛒 <strong>Cadena de Supermercados:</strong> Recibes lácteos y frutas de 40 proveedores cada madrugada y debes distribuirlos ese mismo día a 60 tiendas sin guardar inventario.",
              question: "¿Qué operación logística es ideal para este Centro de Distribución?",
              hint: "No necesitas almacenar en racks; solo clasificar y despachar en menos de 24 horas.",
              options: [
                "Almacenaje tradicional en racks de doble profundidad por 30 días.",
                "Cross-Docking: recepción, clasificación por tienda y despacho inmediato.",
                "Almacenaje en bloque sin identificación.",
                "Envío directo de cada granja a las 60 tiendas en camiones medio vacíos."
              ],
              correct: 1,
              explanation: "El Cross-Docking elimina el almacenamiento intermedio (put-away), reduce costos de bodega, acelera la rotación de perecederos y consolida cargas hacia cada tienda.",
              kpis: ["Costo Bodega: -40%", "Frescura: +1 día"]
            },
            {
              type: "choice",
              tag: "Ubicación de Centro de Distribución",
              context: "📍 <strong>Expansión Nacional:</strong> El 75% de tu demanda está en la Región Norte, pero tu única fábrica está en el Sur (a 900 km). Los clientes exigen entregas en 24 horas.",
              question: "¿Qué diseño de red de distribución resuelve el problema?",
              hint: "Necesitas acercar el inventario terminado al centro de gravedad de la demanda.",
              options: [
                "Instalar un Centro de Distribución Regional en la Región Norte abastecido por FTL desde la fábrica.",
                "Seguir enviando paquetes individuales de 900 km por camión expreso.",
                "Pedirle a los clientes que esperen 5 días.",
                "Cerrar la fábrica del Sur mañana mismo."
              ],
              correct: 0,
              explanation: "Abastecer un CD Regional en el Norte mediante camiones completos (FTL) aprovecha economías de escala en el tramo largo y permite entregas rápidas (<24h) en última milla.",
              kpis: ["Tiempo Entrega: 24h", "Costo Distribución: -22%"]
            }
          ]
        },
        {
          id: "u3_l2",
          icon: "📋",
          title: "Picking, Packing y WMS",
          xpReward: 50,
          coinReward: 25,
          challenges: [
            {
              type: "choice",
              tag: "Productividad en Almacén",
              context: "⏱️ <strong>Diagnóstico de Bodega:</strong> El picking (preparación de pedidos) consume el 55% del costo operativo del almacén porque los operarios caminan kilómetros buscando productos de alta rotación al fondo.",
              question: "¿Qué mejora de Slotting (ubicación) tiene mayor impacto inmediato?",
              hint: "Ubica los productos según su frecuencia de salida (Curva ABC de rotación).",
              options: [
                "Colocar los productos Clase A (alta rotación) cerca de la zona de despacho y a altura ergonómica.",
                "Ordenar toda la bodega alfabéticamente por nombre de producto.",
                "Poner los productos más vendidos en el último piso del rack más lejano.",
                "Apagar las luces para ahorrar energía."
              ],
              correct: 0,
              explanation: "El Slotting basado en rotación (ABC) coloca los SKU más pedidos cerca de los andenes de salida, reduciendo hasta un 40% las distancias recorridas por los pickers.",
              kpis: ["Productividad Picking: +35%", "Fatiga: -30%"]
            },
            {
              type: "match",
              tag: "Operaciones de Almacén",
              context: "🏷️ <strong>Glosario WMS:</strong> Relaciona cada operación de almacén con su definición.",
              question: "Une cada término operativo con su función:",
              hint: "Put-away es guardar, Picking es recolectar y Packing es embalar.",
              pairs: [
                { left: "Put-away", right: "Traslado y ubicación de mercancía recibida al rack" },
                { left: "Picking", right: "Recolección de artículos según orden del cliente" },
                { left: "Packing", right: "Embalaje, etiquetado y protección para despacho" }
              ],
              explanation: "Un WMS (Warehouse Management System) dirige estas tres fases con escáneres RF/código de barras para lograr >99.5% de exactitud de inventario.",
              kpis: ["Errores Despacho: <0.5%"]
            }
          ]
        },
        {
          id: "u3_l3",
          icon: "🚚",
          title: "OTIF y Última Milla",
          xpReward: 55,
          coinReward: 30,
          challenges: [
            {
              type: "choice",
              tag: "Cálculo de KPI OTIF",
              context: "📊 <strong>Reporte Mensual E-commerce:</strong><br>• Total de pedidos del mes: 1,000<br>• Entregados a tiempo (On-Time): 920<br>• De esos 920, 40 llegaron con algún producto faltante o dañado.",
              question: "¿Cuál es el OTIF (On-Time In-Full) real del mes?",
              hint: "OTIF exige cumplir AMBAS condiciones simultáneamente: a tiempo Y completo/sin daños.",
              options: [
                "92.0%",
                "88.0%",
                "96.0%",
                "40.0%"
              ],
              correct: 1,
              explanation: "Solo 920 - 40 = 880 pedidos llegaron a tiempo Y completos. Por lo tanto, OTIF = 880 / 1,000 = 88.0%. Medirlos por separado suele maquillar fallas reales.",
              kpis: ["Visibilidad Real: 100%"]
            },
            {
              type: "choice",
              tag: "Última Milla Urbana",
              context: "🏙️ <strong>Problema de Entregas Fallidas:</strong> El 22% de tus entregas e-commerce fallan en el primer intento porque los clientes no están en casa durante horario laboral, duplicando tu costo de última milla.",
              question: "¿Qué solución reduce entregas fallidas y costo por paquete?",
              hint: "Piensa en puntos de conveniencia o ventanas horarias acordadas.",
              options: [
                "Implementar Lockers inteligentes / Puntos Pick-up y ventanas horarias confirmadas por WhatsApp.",
                "Dejar los paquetes en la calle sin firma.",
                "Intentar entregar 5 veces seguidas a la misma hora sin avisar.",
                "Cobrar el triple al cliente sin mejorar el servicio."
              ],
              correct: 0,
              explanation: "Los lockers/puntos de retiro (PUDO) y la confirmación dinámica de ventana horaria elevan la tasa de entrega al primer intento por encima del 95%, bajando el costo unitario.",
              kpis: ["Entrega 1er Intento: 96%", "Costo Milla: -24%"]
            }
          ]
        },
        {
          id: "u3_l4",
          icon: "♻️",
          title: "Reto Final: Logística Inversa",
          xpReward: 80,
          coinReward: 50,
          challenges: [
            {
              type: "choice",
              tag: "Logística Inversa",
              context: "♻️ <strong>Retorno de Productos:</strong> En moda e-commerce tienes un 18% de devoluciones. Actualmente las devoluciones tardan 20 días en volver al stock vendible y muchas pierden la temporada.",
              question: "¿Cómo optimizas la Logística Inversa?",
              hint: "La velocidad de inspección y clasificación (Gatekeeping) define cuánto valor recuperas.",
              options: [
                "Implementar triage rápido en punto de recepción para reintegrar prendas aptas en <48h.",
                "Acumular todas las devoluciones en un rincón hasta fin de año.",
                "Destruir todos los productos devueltos aunque estén nuevos.",
                "Prohibir devoluciones por ley."
              ],
              correct: 0,
              explanation: "En logística inversa, el tiempo es depreciación. Un proceso ágil de inspección y reingreso (reacondicionamiento, reventa o reciclaje) recupera hasta el 80% del valor del producto.",
              kpis: ["Valor Recuperado: +65%", "Tiempo Ciclo: -85%"]
            },
            {
              type: "choice",
              tag: "Decisión Estratégica COO",
              context: "👑 <strong>Simulación Final de Cadena Completa:</strong> Tienes presupuesto limitado para un solo proyecto este trimestre:<br>A) Mejorar exactitud de pronóstico y ROP.<br>B) Comprar sillas de lujo para la sala de juntas.<br>C) Pintar la fachada del almacén.",
              question: "¿Cuál proyecto genera el mayor impacto sistémico en toda la Supply Chain?",
              hint: "Mejores pronósticos y ROP reducen el efecto látigo, fletes urgentes y quiebres de stock.",
              options: [
                "Proyecto A: mejora compras, reduce inventario ocioso, estabiliza transporte y eleva el OTIF.",
                "Proyecto B: mejora la estética de reuniones.",
                "Proyecto C: no impacta los flujos ni costos logísticos.",
                "Ninguno, es mejor no invertir."
              ],
              correct: 0,
              explanation: "¡Felicidades! La planificación de la demanda y la política de inventarios (ROP/EOQ) son el corazón que sincroniza Abastecimiento, Transporte y Distribución.",
              kpis: ["OTIF Global: 98%", "Costo Total: -15%"]
            }
          ]
        }
      ]
    }
  ]
};
