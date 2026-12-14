/* LIARD · Manual en vivo — datos de ejemplo compartidos.
   Todo es ficticio: personas, empresas, correos (dominio .example), CUIT y montos.
   Las marcas de los componentes (Schneider, ABB, Siemens…) son solo ilustrativas. */
window.L = (function () {
  const user = { name: 'Martina Sosa', initials: 'MS', role: 'Ingeniero', email: 'martina.sosa@tablerosdelsur.example', cargo: 'Jefa de proyectos', phone: '+54 341 555 0142' };
  const org = { name: 'Tableros del Sur SA', initials: 'TS', kind: 'Empresa de tableros eléctricos', members: 5, cuit: '30-71234567-9', web: 'https://tablerosdelsur.example', province: 'Santa Fe', city: 'Rosario' };
  const supplierUser = { name: 'Rodrigo Medina', initials: 'RM', role: 'Proveedor', email: 'rodrigo.medina@electricapatagonica.example', cargo: 'Responsable comercial', phone: '+54 299 555 0188' };
  const supplierOrg = { name: 'Eléctrica Patagónica SRL', initials: 'EP', kind: 'Distribuidor de materiales eléctricos', cuit: '30-70987654-3', province: 'Neuquén', city: 'Neuquén' };
  const adminUser = { name: 'Lucía Ferraro', initials: 'LF', role: 'Ingeniero', email: 'lucia.ferraro@liard.example' };

  const members = [
    { name: 'Martina Sosa', initials: 'MS', email: 'martina.sosa@tablerosdelsur.example', role: 'Dueño', projects: 'Ve todos', last: 'recién', me: true },
    { name: 'Joaquín Benítez', initials: 'JB', email: 'joaquin.benitez@tablerosdelsur.example', role: 'Administrador', projects: 'Ve todos', last: '12 dic 2026, 18:40' },
    { name: 'Carla Domínguez', initials: 'CD', email: 'carla.dominguez@tablerosdelsur.example', role: 'Miembro', projects: 'Todos', last: '12 dic 2026, 09:15' },
    { name: 'Tomás Herrera', initials: 'TH', email: 'tomas.herrera@tablerosdelsur.example', role: 'Miembro', projects: '2 asignados', last: '10 dic 2026, 16:02' },
    { name: 'Sofía Quiroga', initials: 'SQ', email: 'sofia.quiroga@tablerosdelsur.example', role: 'Compras', projects: '1 asignado', last: '9 dic 2026, 11:27' },
  ];

  /* step: 1 Planos · 2 Revisión · 3 Armado del BOM · 4 Cotización · 5 Pedido · 6 Presupuesto */
  const projects = [
    { id: 'torre-a', name: 'Edificio Central Torre A', desc: 'TG y seccionales de un edificio de 12 pisos', step: 3, processed: 100, issue: '2 líneas sin especificación', plansReady: 5, plansTotal: 6, updated: '12/12/2026', owner: 'Martina Sosa' },
    { id: 'clinica', name: 'Clínica San Roque — Ampliación', desc: 'Tableros de quirófanos y servicios', step: 4, processed: 100, issue: 'Falta elegir proveedor en 4 líneas', plansReady: 3, plansTotal: 3, updated: '11/12/2026', owner: 'Joaquín Benítez' },
    { id: 'planta', name: 'Planta Envasadora Ruta 8', desc: 'CCM de líneas de envasado', step: 1, processed: 40, issue: '3 planos en proceso', plansReady: 2, plansTotal: 5, updated: '12/12/2026', owner: 'Carla Domínguez', processing: true },
    { id: 'escuela', name: 'Escuela Técnica N.º 4 — Talleres', desc: 'Tableros de talleres y aulas', step: 5, processed: 100, issue: '2 ofertas esperan tu decisión', plansReady: 4, plansTotal: 4, updated: '08/12/2026', owner: 'Martina Sosa' },
    { id: 'hotel', name: 'Hotel Costanera — Cocinas', desc: 'Tablero de cocina industrial', step: 6, processed: 100, issue: 'Presupuesto listo para exportar', plansReady: 1, plansTotal: 1, updated: '28/11/2026', owner: 'Tomás Herrera' },
  ];

  const plans = [
    { id: 'tg', file: 'TG-Principal.dxf', board: 'TG Principal', status: 'Revisado', comps: 142, reps: 1, updated: '10/12/2026 14:32' },
    { id: 'ts-serv', file: 'TS-Servicios.dxf', board: 'TS Servicios', status: 'Listo', comps: 96, reps: 1, updated: '10/12/2026 14:40', unresolved: 2 },
    { id: 'ts-coch', file: 'TS-Cocheras.dxf', board: 'TS Cocheras', status: 'Revisado', comps: 58, reps: 1, updated: '10/12/2026 14:51' },
    { id: 'ts-piso', file: 'TS-Piso-Tipo.dxf', board: 'TS Piso tipo', status: 'Revisado', comps: 37, reps: 12, updated: '10/12/2026 15:03' },
    { id: 'ts-bomb', file: 'TS-Bombas.dwg', board: 'TS Bombas', status: 'Listo', comps: 44, reps: 1, updated: '11/12/2026 09:12' },
    { id: 'ts-asc', file: 'TS-Ascensores.pdf', board: 'TS Ascensores', status: 'Error', comps: 0, reps: 1, updated: '11/12/2026 09:20', error: 'El análisis tardó más de lo permitido. El plano es muy grande: dividilo en tableros.' },
  ];

  /* Líneas del BOM del proyecto Edificio Central Torre A */
  const cats = ['Térmicas, diferenciales y sobretensiones', 'Contactores y guardamotores', 'Relés y temporizadores', 'Borneras y accesorios', 'Gabinetes', 'Fuentes y transformadores'];
  const bom = [
    { id: 1, cat: 0, base: 'Interruptor termomagnético', text: 'ITM 2x16A', spec: '2 polos · 16 A · curva C · 4,5 kA', qty: 24, brand: 'Schneider', gama: 'Acti9', boards: 'TS Piso tipo, TS Servicios', price: 28450 },
    { id: 2, cat: 0, base: 'Interruptor termomagnético', text: 'ITM 4x40A', spec: '4 polos · 40 A · curva C · 10 kA', qty: 6, brand: 'ABB', gama: 'S200', boards: 'TG Principal', price: 96300 },
    { id: 3, cat: 0, base: 'Interruptor diferencial', text: 'ID 2x25A 30mA', spec: '2 polos · 25 A · 30 mA · clase AC', qty: 12, brand: 'Schneider', gama: 'Acti9', boards: 'TS Piso tipo', price: 61800 },
    { id: 4, cat: 0, base: 'Interruptor diferencial', text: 'ID 4x40A', spec: '4 polos · 40 A · 30 mA · clase A', qty: 4, brand: 'Siemens', gama: '5SV', boards: 'TG Principal, TS Bombas', price: 142500 },
    { id: 5, cat: 0, base: 'Protector de sobretensión', text: 'DPS 4P', spec: '4 polos · 40 kA · tipo 2', qty: 2, brand: 'ABB', gama: 'OVR', boards: 'TG Principal', price: 187900 },
    { id: 6, cat: 0, base: 'Interruptor automático en caja moldeada', text: 'IA 3x160A', spec: '3 polos · 160 A · 36 kA', qty: 1, brand: 'Schneider', gama: 'Compact NSX', boards: 'TG Principal', price: 1265000, flag: 'Sin especificación de regulación' },
    { id: 7, cat: 1, base: 'Contactor', text: 'K 25A 220V', spec: '3 polos · 25 A · bobina 220 Vca', qty: 8, brand: 'Schneider', gama: 'TeSys D', boards: 'TS Bombas', price: 74200 },
    { id: 8, cat: 1, base: 'Contactor', text: 'K 9A 24Vcc', spec: '3 polos · 9 A · bobina 24 Vcc', qty: 6, brand: 'Siemens', gama: 'Sirius', boards: 'TS Ascensores', price: 58900 },
    { id: 9, cat: 1, base: 'Guardamotor', text: 'GM 6-10A', spec: 'Regulación 6–10 A', qty: 6, brand: 'Schneider', gama: 'TeSys GV2', boards: 'TS Bombas', price: 89600 },
    { id: 10, cat: 1, base: 'Relé térmico', text: 'RT 4-6A', spec: 'Regulación 4–6 A', qty: 4, brand: 'ABB', gama: 'TF42', boards: 'TS Bombas', price: 47300 },
    { id: 11, cat: 2, base: 'Relé auxiliar', text: 'RA 2C 24V', spec: '2 contactos · bobina 24 Vcc', qty: 10, brand: 'Finder', gama: 'Serie 40', boards: 'TS Servicios', price: 16800, flag: 'Sin especificación' },
    { id: 12, cat: 2, base: 'Temporizador', text: 'TEMP MF', spec: 'Multifunción · 24–240 V', qty: 3, brand: 'Siemens', gama: 'Sirius', boards: 'TS Servicios', price: 69500 },
    { id: 13, cat: 3, base: 'Bornera de paso', text: 'BORN 4mm', spec: '4 mm² · riel DIN', qty: 180, brand: 'Zoloda', gama: 'SK', boards: 'Todos los tableros', price: 1450 },
    { id: 14, cat: 3, base: 'Bornera de tierra', text: 'BORN PE 6mm', spec: '6 mm² · verde/amarillo', qty: 40, brand: 'Zoloda', gama: 'SKT', boards: 'Todos los tableros', price: 3900 },
    { id: 15, cat: 3, base: 'Riel DIN', text: 'RIEL DIN 35', spec: '35 mm · tira de 2 m', qty: 12, brand: 'Genrod', gama: '', boards: 'Todos los tableros', price: 7800 },
    { id: 16, cat: 4, base: 'Gabinete metálico', text: 'GAB 800x600x250', spec: '800 × 600 × 250 mm · IP65', qty: 3, brand: 'Genrod', gama: 'Serie 9000', boards: 'TG Principal, TS Bombas', price: 412000 },
    { id: 17, cat: 4, base: 'Gabinete modular', text: 'GAB 36M', spec: '36 módulos · embutir', qty: 13, brand: 'Schneider', gama: 'Kaedra', boards: 'TS Piso tipo, TS Servicios', price: 98400 },
    { id: 18, cat: 5, base: 'Fuente de alimentación', text: 'FUENTE 24V 5A', spec: '24 Vcc · 5 A · riel DIN', qty: 3, brand: 'Siemens', gama: 'SITOP', boards: 'TS Servicios, TS Ascensores', price: 152300 },
    { id: 19, cat: 5, base: 'Transformador de mando', text: 'TR 220/24 100VA', spec: '220/24 V · 100 VA', qty: 2, brand: 'WEG', gama: 'TM', boards: 'TS Bombas', price: 88700 },
  ];

  const suppliers = [
    { id: 'patagonica', name: 'Eléctrica Patagónica', short: 'Patagónica', lead: '1-3 días', city: 'Neuquén', factor: 1.00 },
    { id: 'litoral', name: 'Distribuidora Litoral', short: 'Litoral', lead: '2-5 días', city: 'Rosario', factor: 0.94 },
    { id: 'centro', name: 'Materiales del Centro', short: 'del Centro', lead: '7-20 días', city: 'Córdoba', factor: 0.89 },
    { id: 'andina', name: 'Electro Andina SRL', short: 'Andina', lead: '0-1 días', city: 'Mendoza', factor: 1.07 },
  ];
  /* Qué proveedor tiene cada línea (null = no la tiene en su catálogo vinculado) */
  const has = {
    patagonica: [1, 2, 3, 4, 5, 7, 9, 10, 11, 13, 14, 15, 17, 18],
    litoral: [1, 3, 4, 7, 8, 9, 12, 13, 14, 15, 16, 17, 19],
    centro: [1, 2, 3, 6, 7, 11, 13, 14, 16, 17],
    andina: [2, 4, 5, 6, 8, 10, 12, 18, 19],
  };
  function offer(lineId, supId) {
    const s = suppliers.find(x => x.id === supId); const l = bom.find(x => x.id === lineId);
    if (!s || !l || !has[supId].includes(lineId)) return null;
    const wobble = 1 + (((lineId * 7 + supId.length * 13) % 9) - 4) / 100;
    return Math.round(l.price * s.factor * wobble / 10) * 10;
  }

  const requests = [
    { id: 'OC-1042', client: 'Tableros del Sur SA', contact: 'Martina Sosa', project: 'Edificio Central Torre A', date: '12/12/2026', items: 3, total: 1564500, status: 'SENT', due: 'Respondé antes del 15/12' },
    { id: 'OC-1039', client: 'Montajes Cuyo SRL', contact: 'Andrés Lucero', project: 'Bodega Las Acacias', date: '11/12/2026', items: 14, total: 3482100, status: 'SENT', due: 'Respondé antes del 14/12' },
    { id: 'OC-1031', client: 'Ingeniería Paraná SA', contact: 'Valeria Ríos', project: 'Centro Comercial Costa', date: '09/12/2026', items: 9, total: 2214750, status: 'OFFERED' },
    { id: 'OC-1024', client: 'Tableros del Sur SA', contact: 'Martina Sosa', project: 'Escuela Técnica N.º 4 — Talleres', date: '05/12/2026', items: 11, total: 1984300, status: 'CONFIRMED' },
    { id: 'OC-1018', client: 'Obras Eléctricas Norte', contact: 'Gabriel Paz', project: 'Hospital Zonal — Guardia', date: '02/12/2026', items: 7, total: 874200, status: 'CONFIRMED' },
    { id: 'OC-1011', client: 'Montajes Cuyo SRL', contact: 'Andrés Lucero', project: 'Planta de Agua Este', date: '27/11/2026', items: 5, total: 642800, status: 'REJECTED', reason: 'El comprador eligió otro proveedor' },
  ];

  const catalog = [
    { code: 'PAT-00412', name: 'Interruptor termomagnético iC60N 2P 16A curva C', base: 'Interruptor termomagnético', brand: 'Schneider', gama: 'Acti9', price: 28450, cur: 'ARS', pub: true, link: 'ok', lead: 2 },
    { code: 'PAT-00418', name: 'Interruptor termomagnético S204 4P 40A curva C', base: 'Interruptor termomagnético', brand: 'ABB', gama: 'S200', price: 96300, cur: 'ARS', pub: true, link: 'ok', lead: 3 },
    { code: 'PAT-00502', name: 'Interruptor diferencial iID 2P 25A 30mA AC', base: 'Interruptor diferencial', brand: 'Schneider', gama: 'Acti9', price: 61800, cur: 'ARS', pub: true, link: 'ok', lead: 2 },
    { code: 'PAT-00517', name: 'Interruptor diferencial 5SV 4P 40A 30mA A', base: 'Interruptor diferencial', brand: 'Siemens', gama: '5SV', price: 142500, cur: 'ARS', pub: true, link: 'falta', missing: 'Clase', lead: 5 },
    { code: 'PAT-00601', name: 'Protector de sobretensión OVR T2 4L 40kA', base: 'Protector de sobretensión', brand: 'ABB', gama: 'OVR', price: 187900, cur: 'ARS', pub: true, link: 'ok', lead: 4 },
    { code: 'PAT-00710', name: 'Contactor TeSys D 25A bobina 220V', base: 'Contactor', brand: 'Schneider', gama: 'TeSys D', price: 74200, cur: 'ARS', pub: true, link: 'ok', lead: 2 },
    { code: 'PAT-00733', name: 'Guardamotor GV2ME 6-10A', base: 'Guardamotor', brand: 'Schneider', gama: 'TeSys GV2', price: 89600, cur: 'ARS', pub: true, link: 'ok', lead: 2 },
    { code: 'PAT-00740', name: 'Relé térmico TF42 4-6A', base: 'Relé térmico', brand: 'ABB', gama: 'TF42', price: 47300, cur: 'ARS', pub: true, link: 'falta', missing: 'Rango de regulación', lead: 6 },
    { code: 'PAT-00805', name: 'Relé auxiliar 40.52 2C 24Vcc', base: 'Relé auxiliar', brand: 'Finder', gama: 'Serie 40', price: 16800, cur: 'ARS', pub: true, link: 'ok', lead: 1 },
    { code: 'PAT-00911', name: 'Bornera de paso SK 4 mm²', base: 'Bornera de paso', brand: 'Zoloda', gama: 'SK', price: 1450, cur: 'ARS', pub: true, link: 'ok', lead: 1 },
    { code: 'PAT-00912', name: 'Bornera de tierra SKT 6 mm²', base: 'Bornera de tierra', brand: 'Zoloda', gama: 'SKT', price: 3900, cur: 'ARS', pub: true, link: 'ok', lead: 1 },
    { code: 'PAT-00950', name: 'Riel DIN 35 mm x 2 m', base: 'Riel DIN', brand: 'Genrod', gama: '', price: 7800, cur: 'ARS', pub: true, link: 'ok', lead: 1 },
    { code: 'PAT-01020', name: 'Gabinete Kaedra 36 módulos embutir', base: 'Gabinete modular', brand: 'Schneider', gama: 'Kaedra', price: 98400, cur: 'ARS', pub: true, link: 'ok', lead: 4 },
    { code: 'PAT-01104', name: 'Fuente SITOP 24V 5A', base: 'Fuente de alimentación', brand: 'Siemens', gama: 'SITOP', price: 152300, cur: 'ARS', pub: true, link: 'ok', lead: 3 },
    { code: 'PAT-01200', name: 'Cable unipolar 2,5 mm² rollo 100 m', base: '', brand: 'Genérico', gama: '', price: 64500, cur: 'ARS', pub: false, link: 'sin', lead: 1 },
    { code: 'PAT-01215', name: 'Precinto plástico 200 mm x100', base: '', brand: 'Genérico', gama: '', price: 5200, cur: 'ARS', pub: false, link: 'sin', lead: 1 },
  ];

  const tours = [
    { t: 'Proyectos', d: 'Tarjetas, recorrido y filtros', i: 'folder-kanban' },
    { t: 'Pantalla del proyecto', d: 'Etapas, tabla de referencia y planos', i: 'layers' },
    { t: 'Revisión de un plano', d: 'Visor CAD, detecciones y BOM del plano', i: 'scan' },
    { t: 'Armado del BOM', d: 'Identificar, alternativas y BOM final', i: 'list' },
    { t: 'Cotización', d: 'Matriz, asignación y envío', i: 'calc' },
  ];

  return { user, org, supplierUser, supplierOrg, adminUser, members, projects, plans, cats, bom, suppliers, has, offer, requests, catalog, tours };
})();
