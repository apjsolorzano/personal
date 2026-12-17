(() => {
  const button = document.querySelector('[data-economia-toggle]');
  if (!button) return;
  const panel = document.createElement('section');
  panel.id = 'economia-detalle'; panel.className = 'research-detail'; panel.hidden = true;
  panel.setAttribute('aria-label', 'Modelo económico');

  const table = (label, headers, rows) => {
    const wrap = document.createElement('div'); wrap.className = 'table-wrap'; wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', label);
    const element = document.createElement('table');
    const head = element.createTHead().insertRow();
    headers.forEach(text => { const th = document.createElement('th'); th.scope = 'col'; th.textContent = text; head.append(th); });
    const body = element.createTBody();
    rows.forEach(row => { const tr = body.insertRow(); row.forEach((value, index) => { const cell = document.createElement(index === 0 ? 'th' : 'td'); if (index === 0) cell.scope = 'row'; cell.textContent = value; tr.append(cell); }); });
    wrap.append(element); return wrap;
  };
  const summary = document.createElement('div'); summary.className = 'table-panel economic-summary';
  summary.innerHTML = '<div class="table-panel__head"><h3>Comparación económica · escenario base</h3><span class="status status--research">Estimaciones</span></div><p style="padding:0 1.25rem">Valores estimados antes de financiamiento e impuesto sobre la renta. La recuperación es simple: inversión dividida entre el flujo anual estimado.</p>';
  summary.append(table('Comparación económica', ['Indicador', 'Plaza comercial', '3 apartaestudios'], [
    ['Inversión inicial','$60,000','$65,000'], ['Unidades','5 locales y 1 terraza/bar','3 apartaestudios'], ['Parqueo','Sin parqueo','Primera planta'],
    ['Renta potencial mensual','$1,184.41','$1,020.00'], ['Ocupación estimada','5 de 6 espacios: 83.3 %','80 % de los días'],
    ['Ingreso mensual estimado','$1,059.49','$816.00'], ['Fondos para reparaciones y reposiciones','$92.97','$80.80'],
    ['Flujo mensual estimado','$966.52','$735.20'], ['Flujo anual estimado','$11,598.24','$8,822.40'],
    ['Rendimiento anual','19.3 %','13.6 %'], ['Recuperación simple','5.2 años','7.4 años']
  ]));
  panel.append(summary);
  const note = document.createElement('p'); note.className = 'progress-note'; note.style.marginBlock = '1rem';
  note.textContent = 'El escenario base de la plaza deja sin alquilar el local 6; el porcentaje de ocupación de los apartaestudios se mide por días y no es directamente comparable con el número de locales ocupados. El parqueo y los supuestos de costos requieren validación.';
  panel.append(note);
  const details = document.createElement('div'); details.className = 'economic-details';
  const add = (title, items, description) => {
    const d = document.createElement('details'); const sum = document.createElement('summary'); sum.textContent = title; d.append(sum);
    if (description) { const p = document.createElement('p'); p.textContent = description; d.append(p); }
    items.forEach(item => d.append(table(item.label, item.headers, item.rows))); details.append(d);
  };
  add('Inversión inicial · $60,000 plaza / $65,000 apartaestudios', [{label:'Inversión inicial',headers:['Partida','Plaza','Apartaestudios'],rows:[
    ['Construcción e instalaciones principales','$42,000','$45,000'],['Obras exteriores, conexiones y parqueo','$3,000','$4,500'],['Planos, ingeniería, estudio de suelo y gestiones','$4,000','$4,000'],['Cisterna y equipo básico','$2,000','$2,500'],['Publicidad y preparación inicial','$1,000','$1,000'],['Imprevistos','$8,000','$8,000'],['Total objetivo','$60,000','$65,000']
  ]}]);
  add('Renta mensual esperada · detalle por espacio', [
    {label:'Renta mensual esperada de la plaza',headers:['Espacio','Planta','Área de referencia','Renta estimada'],rows:[['Local 1','Baja','10.34 m²','$170.40'],['Local 2','Baja','10.34 m²','$170.40'],['Local 4','Alta','10.34 m²','$170.40'],['Local 5','Alta','10.34 m²','$170.40'],['Local 6','Alta','7.58 m²','$124.92'],['Local 3 · terraza/bar','Alta','22.93 m²','$377.89'],['Total potencial','','71.87 m²','$1,184.41']]},
    {label:'Renta mensual esperada de los apartaestudios',headers:['Unidad','Renta mensual estimada'],rows:[['Apartaestudio 1','$340'],['Apartaestudio 2','$340'],['Apartaestudio 3','$340'],['Total potencial','$1,020']]}
  ], 'La denominación terraza/bar corresponde al escenario proporcionado; el concepto del proyecto se contempla como terraza tipo café o club social.');
  add('Gastos mensuales · fondos y reservas', [{label:'Gastos mensuales',headers:['Concepto','Plaza','Apartaestudios'],rows:[['Limpieza y áreas comunes','$0.00','$0.00'],['Agua y electricidad','$0.00','$0.00'],['Fondo para reparaciones menores','$40.00','$40.00'],['Administración y comercialización','$0.00','$0.00'],['Reserva para reposiciones','$52.97','$40.80'],['Total mensual apartado','$92.97','$80.80']]}], 'Los importes de $0 son supuestos del escenario, no una confirmación de ausencia de gastos.');
  add('Flujo mensual · escenario base', [{label:'Flujo mensual escenario base',headers:['Concepto','Plaza','Apartaestudios'],rows:[['Renta potencial mensual','$1,184.41','$1,020.00'],['Ingreso no cobrado por desocupación','−$124.92','−$204.00'],['Ingreso estimado cobrado','$1,059.49','$816.00'],['Fondo para reparaciones','−$40.00','−$40.00'],['Reserva para reposiciones','−$52.97','−$40.80'],['Flujo mensual estimado','$966.52','$735.20'],['Flujo anual estimado','$11,598.24','$8,822.40']]}]);
  add('Escenarios · plaza comercial', [
    {label:'Escenarios de plaza comercial',headers:['Indicador','Pesimista','Base','Optimista'],rows:[['Inversión inicial','$60,000','$60,000','$60,000'],['Espacios alquilados','3 de 6','5 de 6','6 de 6'],['Ocupación','50 %','83.3 %','100 %'],['Ingreso mensual estimado','$511.20','$1,059.49','$1,184.41'],['Fondo para reparaciones','−$40.00','−$40.00','−$40.00'],['Reserva para reposiciones','−$25.56','−$52.97','−$59.22'],['Flujo mensual estimado','$445.64','$966.52','$1,085.19'],['Flujo anual estimado','$5,347.68','$11,598.24','$13,022.28'],['Rendimiento anual','8.9 %','19.3 %','21.7 %'],['Recuperación simple','11.2 años','5.2 años','4.6 años']]},
    {label:'Espacios alquilados por escenario',headers:['Escenario','Espacios alquilados'],rows:[['Pesimista','Locales 1, 2 y 4'],['Base','Locales 1, 2, 4 y 5, más el local 3 con barra'],['Optimista','Los cinco locales y el local 3 con barra']]}
  ]);
  add('Escenarios · apartaestudios', [{label:'Escenarios de apartaestudios',headers:['Indicador','Pesimista','Base','Optimista'],rows:[['Inversión inicial','$65,000','$65,000','$65,000'],['Renta mensual con los 3 ocupados','$1,020.00','$1,020.00','$1,020.00'],['Ocupación promedio por días','60 %','80 %','100 %'],['Ingreso mensual estimado','$612.00','$816.00','$1,020.00'],['Fondo para reparaciones','−$40.00','−$40.00','−$40.00'],['Reserva para reposiciones','−$30.60','−$40.80','−$51.00'],['Flujo mensual estimado','$541.40','$735.20','$929.00'],['Flujo anual estimado','$6,496.80','$8,822.40','$11,148.00'],['Rendimiento anual','10.0 %','13.6 %','17.2 %'],['Recuperación simple','10.0 años','7.4 años','5.8 años']]}]);
  add('Conclusión · escenario base', [{label:'Conclusión del escenario base',headers:['Resultado','Alternativa favorecida'],rows:[['Menor inversión inicial','Plaza, por $5,000'],['Mayor flujo mensual estimado','Plaza, por $231.32'],['Recuperación simple más rápida','Plaza, por aproximadamente 2.2 años'],['Compatibilidad de uso preliminar más clara','Apartaestudios; pendiente de confirmar condiciones y permisos']]}]);
  panel.append(details); button.closest('.research-grid').append(panel);
  button.addEventListener('click', () => { const expanded = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', String(!expanded)); panel.hidden = expanded; button.querySelector('[data-economia-label]').textContent = expanded ? 'Ver análisis' : 'Ocultar análisis'; });
})();
