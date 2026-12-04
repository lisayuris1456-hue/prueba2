document.addEventListener('DOMContentLoaded', () => {
  const btnModoDiscreto = document.getElementById('btnModoDiscreto');
  const btnToggleNightCard = document.getElementById('btnToggleNightCard');

  function actualizarModoDiscreto() {
    const estaActivo = document.body.classList.toggle('modo-discreto');

    if (btnModoDiscreto) {
      btnModoDiscreto.textContent = estaActivo ? 'Modo Nocturno: ON' : 'Modo Nocturno: OFF';
      btnModoDiscreto.setAttribute('aria-pressed', String(estaActivo));
    }

    if (btnToggleNightCard) {
      btnToggleNightCard.setAttribute('aria-pressed', String(estaActivo));
      btnToggleNightCard.textContent = estaActivo
        ? 'Desactivar Modo Nocturno en esta página'
        : 'Alternar Modo Nocturno en esta página';
    }
  }

  btnModoDiscreto?.addEventListener('click', actualizarModoDiscreto);
  btnToggleNightCard?.addEventListener('click', actualizarModoDiscreto);

  const navbar = document.querySelector('.navbar');
  const navToggle = document.getElementById('navToggle');
  const esPantallaChica = window.matchMedia('(max-width: 1024px)');

  function cambiarEstadoMenu(abierto) {
    if (!navbar || !navToggle) return;
    navbar.classList.toggle('nav-open', abierto);
    navToggle.setAttribute('aria-expanded', String(abierto));
    navToggle.setAttribute('aria-label', abierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
  }

  if (navbar && navToggle) {
    navToggle.addEventListener('click', () => {
      cambiarEstadoMenu(!navbar.classList.contains('nav-open'));
    });

    navbar.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (esPantallaChica.matches) cambiarEstadoMenu(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navbar.classList.contains('nav-open')) {
        cambiarEstadoMenu(false);
        navToggle.focus();
      }
    });

    esPantallaChica.addEventListener('change', (e) => {
      if (!e.matches) cambiarEstadoMenu(false);
    });
  }

  const rutasBase = {
    'miraflores-upc': {
      titulo: 'Av. Arequipa → Av. Angamos → Estación Auval Surco',
      minutos: 18,
      km: 7.8,
      segregada: 'Surtidores Libres · 6 Islas',
      detalle: 'Estación con 6 islas activas, calibración certificada por Osinergmin y tienda Auval Market.'
    },
    'miraflores-centro': {
      titulo: 'Av. Arequipa → Estación Auval Cercado (Av. Garcilaso)',
      minutos: 22,
      km: 7.1,
      segregada: 'Patio Amplio · Flotas y Autos',
      detalle: 'Acceso directo para vehículos particulares y flotas corporativas con facturación rápida.'
    },
    'miraflores-sanborja': {
      titulo: 'Av. Angamos → Estación Auval San Borja (Av. Aviación)',
      minutos: 14,
      km: 5.2,
      segregada: 'GLP / GNV sin cola',
      detalle: 'Compresores de alta presión para carga rápida de GNV y Gasohol Premium 95+.'
    },
    'sanisidro-upc': {
      titulo: 'Av. República de Panamá → Estación Auval Surco',
      minutos: 16,
      km: 6.9,
      segregada: 'Atención Express 24/7',
      detalle: 'Ruta fluida con acceso preferencial por pista lateral y pago sin contacto.'
    },
    'sanisidro-centro': {
      titulo: 'Av. Salaverry → Estación Auval Cercado (Av. Garcilaso)',
      minutos: 19,
      km: 6.1,
      segregada: '98% Disponibilidad en Pista',
      detalle: 'Surtidores de alto caudal para Diésel B5, Gasohol Regular y Premium.'
    },
    'sanisidro-sanborja': {
      titulo: 'Av. Javier Prado → Estación Auval San Borja',
      minutos: 11,
      km: 3.9,
      segregada: 'Surtidores Libres · 4 Islas',
      detalle: 'Estación céntrica con servicio de calibración digital de neumáticos.'
    },
    'pueblolibre-upc': {
      titulo: 'Av. Bolívar → Av. Javier Prado → Estación Auval Surco',
      minutos: 31,
      km: 11.4,
      segregada: 'Gasohol + Auval Market',
      detalle: 'Estación completa con minimarket 24h, lavado express y zona de descanso.'
    },
    'pueblolibre-centro': {
      titulo: 'Av. Brasil → Plaza Bolognesi → Estación Auval Cercado',
      minutos: 13,
      km: 4.5,
      segregada: 'Atención Inmediata',
      detalle: 'Ingreso rápido por Av. Garcilaso con despacho automatizado.'
    },
    'pueblolibre-sanborja': {
      titulo: 'Av. Mariátegui → Av. Canadá → Estación Auval San Borja',
      minutos: 23,
      km: 7.9,
      segregada: 'GLP / GNV Activo',
      detalle: 'Surtidores dobles de GLP automotriz y Gasohol aditivado.'
    }
  };

  const selectOrigen = document.getElementById('selectOrigen');
  const selectDestino = document.getElementById('selectDestino');
  const chkSegregada = document.getElementById('chkSegregada');
  const chkSombra = document.getElementById('chkSombra');
  const chkIluminacion = document.getElementById('chkIluminacion');
  const chkEvitarRiesgo = document.getElementById('chkEvitarRiesgo');

  function calcularRuta() {
    if (!selectOrigen || !selectDestino) return;

    const clave = `${selectOrigen.value}-${selectDestino.value}`;
    const base = rutasBase[clave] || rutasBase['miraflores-upc'];

    let minutosAjustados = base.minutos;
    let kmAjustados = base.km;
    const criterios = [];

    if (chkSegregada?.checked) {
      criterios.push('Gasohol Premium 95+');
    } else {
      minutosAjustados = Math.max(8, minutosAjustados - 1);
    }

    if (chkSombra?.checked) {
      criterios.push('surtidor GLP/GNV rápido');
    }

    if (chkIluminacion?.checked) {
      criterios.push('atención nocturna 24h');
    }

    if (chkEvitarRiesgo?.checked) {
      minutosAjustados += 2;
      kmAjustados = Number((kmAjustados + 0.3).toFixed(1));
      criterios.push('evitar horas punta');
    }

    const rutaTitulo = document.getElementById('rutaTitulo');
    const rutaTiempo = document.getElementById('rutaTiempo');
    const rutaDistancia = document.getElementById('rutaDistancia');
    const rutaBadge = document.getElementById('rutaBadge');
    const rutaDetalle = document.getElementById('rutaDetalle');

    if (rutaTitulo) rutaTitulo.textContent = base.titulo;
    if (rutaTiempo) rutaTiempo.textContent = `${minutosAjustados} min`;
    if (rutaDistancia) rutaDistancia.textContent = `${kmAjustados} km`;
    if (rutaBadge) {
      rutaBadge.textContent = chkSegregada?.checked === false
        ? 'Tarifa Estándar · Pista Libre'
        : base.segregada;
    }
    if (rutaDetalle) {
      const resumenFiltros = criterios.length ? criterios.join(', ') : 'sin preferencias extra';
      rutaDetalle.textContent = `${base.detalle} Servicios seleccionados: ${resumenFiltros}.`;
    }
  }

  [selectOrigen, selectDestino, chkSegregada, chkSombra, chkIluminacion, chkEvitarRiesgo]
    .filter(Boolean)
    .forEach((control) => control.addEventListener('change', calcularRuta));

  const btnDescargarOffline = document.getElementById('btnDescargarOffline');
  const offlineStatus = document.getElementById('offlineStatus');

  if (btnDescargarOffline && offlineStatus) {
    btnDescargarOffline.addEventListener('click', () => {
      const horaActual = new Date().toLocaleTimeString('es-PE', {
        hour: '2-digit',
        minute: '2-digit'
      });
      offlineStatus.textContent = `Cupón QR #AUVAL-${Math.floor(1000 + Math.random() * 9000)} guardado · Válido desde las ${horaActual}`;
      btnDescargarOffline.textContent = 'Cupón y Ruta Guardados';
    });
  }

  const botonesAlerta = document.querySelectorAll('.sim-btn');
  const monitorBadge = document.getElementById('monitorEstadoBadge');
  const monitorTimer = document.getElementById('monitorTimer');
  const monitorMensaje = document.getElementById('monitorMensaje');
  const hapticBar = document.getElementById('hapticBar');

  const escenarios = {
    giro: {
      claseBadge: 'badge badge-safe',
      estado: 'Placa detectada · Isla 2',
      tiempo: 'Respuesta: 0.3 s',
      mensaje: 'Vehículo identificado. Surtidor habilitado para Gasohol Premium 95+ con factura electrónica automática.'
    },
    bache: {
      claseBadge: 'badge badge-blue',
      estado: 'Asistencia en pista',
      tiempo: 'Respuesta: 0.5 s',
      mensaje: 'Operario Auval asignado para calibración de neumáticos (32 PSI) y revisión de niveles.'
    },
    bloqueo: {
      claseBadge: 'badge badge-danger',
      estado: 'Corte de Seguridad Activo',
      tiempo: 'Bloqueo: 0.1 s',
      mensaje: 'Válvula de seguridad GNV/GLP cerrada automáticamente. Protocolo preventivo activado en pista.'
    }
  };

  botonesAlerta.forEach((boton) => {
    boton.addEventListener('click', () => {
      botonesAlerta.forEach((b) => b.classList.remove('is-active'));
      boton.classList.add('is-active');

      if (hapticBar) {
        hapticBar.classList.remove('haptic-active');
        requestAnimationFrame(() => {
          hapticBar.classList.add('haptic-active');
        });
        setTimeout(() => hapticBar.classList.remove('haptic-active'), 1400);
      }

      const info = escenarios[boton.dataset.evento];
      if (!info || !monitorBadge || !monitorTimer || !monitorMensaje) return;

      monitorBadge.className = info.claseBadge;
      monitorBadge.textContent = info.estado;
      monitorTimer.textContent = info.tiempo;
      monitorMensaje.textContent = info.mensaje;
    });
  });

  const btnSOS = document.getElementById('btnSOS');
  const sosFeedback = document.getElementById('sosFeedback');
  let timerSOS = null;

  if (btnSOS && sosFeedback) {
    btnSOS.addEventListener('click', () => {
      if (timerSOS) clearInterval(timerSOS);

      let restante = 3;
      btnSOS.disabled = true;
      sosFeedback.textContent = `Despachando unidad de auxilio en ${restante} s...`;

      timerSOS = setInterval(() => {
        restante -= 1;
        if (restante > 0) {
          sosFeedback.textContent = `Despachando unidad de auxilio en ${restante} s...`;
        } else {
          clearInterval(timerSOS);
          timerSOS = null;
          sosFeedback.textContent = 'Auxilio Auval en camino: grúa y asistencia técnica asignadas a tu GPS.';
          btnSOS.disabled = false;
          btnSOS.textContent = 'Solicitar Auxilio de nuevo';
        }
      }, 1000);
    });
  }

  function escaparHTML(texto) {
    return String(texto ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  const botonesVoz = document.querySelectorAll('.voice-cmd');
  const feedComunidad = document.getElementById('feedComunidad');

  botonesVoz.forEach((boton) => {
    boton.addEventListener('click', () => {
      if (!feedComunidad) return;

      const esCritico = boton.dataset.tipo === 'danger';
      const descripcion = boton.dataset.texto || 'Reporte registrado en estación.';

      const articulo = document.createElement('article');
      articulo.className = `feed-item ${esCritico ? 'feed-danger' : 'feed-warn'}`;
      articulo.innerHTML = `
        <div>
          <span class="badge ${esCritico ? 'badge-danger' : 'badge-blue'}">En Vivo · Recién reportado</span>
          <p>${escaparHTML(descripcion)}</p>
        </div>
        <button type="button" class="btn-vote" data-votes="1">Confirmar (1)</button>
      `;

      feedComunidad.prepend(articulo);
    });
  });

  feedComunidad?.addEventListener('click', (e) => {
    const btnVotar = e.target.closest('.btn-vote');
    if (!btnVotar) return;

    const votosActuales = Number(btnVotar.dataset.votes || 0) + 1;
    btnVotar.dataset.votes = String(votosActuales);
    btnVotar.classList.add('is-voted');
    btnVotar.textContent = `Confirmar (${votosActuales})`;
  });

  const filtroParqueo = document.getElementById('filtroParqueo');
  const itemsParqueo = document.querySelectorAll('.parking-item');
  const parqueoFeedback = document.getElementById('parqueoFeedback');

  if (filtroParqueo) {
    filtroParqueo.addEventListener('change', () => {
      const seleccion = filtroParqueo.value;
      let visibles = 0;

      itemsParqueo.forEach((item) => {
        const categorias = item.dataset.categoria || '';
        const coincide = seleccion === 'todos' || categorias.includes(seleccion);
        item.style.display = coincide ? 'flex' : 'none';
        if (coincide) visibles += 1;
      });

      if (parqueoFeedback) {
        const etiqueta = filtroParqueo.options[filtroParqueo.selectedIndex]?.text || seleccion;
        parqueoFeedback.textContent = seleccion === 'todos'
          ? `${visibles} estaciones Grifo Auval disponibles.`
          : `${visibles} estación(es) con "${etiqueta}".`;
      }
    });
  }

  const btnExportarCSV = document.getElementById('btnExportarCSV');
  const exportFeedback = document.getElementById('exportFeedback');

  if (btnExportarCSV && exportFeedback) {
    btnExportarCSV.addEventListener('click', () => {
      const filas = [['Codigo', 'Sede / Avenida', 'Evento Operativo', 'Prioridad', 'Estado']];

      document.querySelectorAll('.data-table tbody tr').forEach((fila) => {
        const columnas = Array.from(fila.querySelectorAll('td')).map(
          (celda) => `"${celda.textContent.trim().replace(/"/g, '""')}"`
        );
        if (columnas.length) filas.push(columnas);
      });

      const contenidoCSV = filas.map((f) => f.join(',')).join('\n');
      const blob = new Blob([contenidoCSV], { type: 'text/csv;charset=utf-8;' });
      const urlDescarga = URL.createObjectURL(blob);

      const linkDescarga = document.createElement('a');
      linkDescarga.href = urlDescarga;
      linkDescarga.download = 'grifo_auval_reporte_estaciones.csv';
      document.body.appendChild(linkDescarga);
      linkDescarga.click();
      linkDescarga.remove();
      setTimeout(() => URL.revokeObjectURL(urlDescarga), 1000);

      exportFeedback.textContent = 'CSV descargado: grifo_auval_reporte_estaciones.csv';
    });
  }
});
