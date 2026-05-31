const API_URL = '/api/spotify';

const playlistForm = document.getElementById('playlistForm');
const playlistId = document.getElementById('playlistId');
const nombrePlaylist = document.getElementById('nombrePlaylist');
const categoria = document.getElementById('categoria');
const generoPrincipal = document.getElementById('generoPrincipal');
const descripcion = document.getElementById('descripcion');
const cantidadCanciones = document.getElementById('cantidadCanciones');
const duracionMinutos = document.getElementById('duracionMinutos');
const seguidores = document.getElementById('seguidores');
const estado = document.getElementById('estado');
const enlaceSpotify = document.getElementById('enlaceSpotify');
const esPublica = document.getElementById('esPublica');
const playlistTableBody = document.getElementById('playlistTableBody');
const alerta = document.getElementById('alerta');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnGuardar = document.getElementById('btnGuardar');
const btnCancelar = document.getElementById('btnCancelar');
const btnRecargar = document.getElementById('btnRecargar');

let playlistsActuales = [];

const mostrarAlerta = (mensaje, tipo = 'success') => {
  alerta.className = `alert alert-${tipo}`;
  alerta.textContent = mensaje;

  setTimeout(() => {
    alerta.className = 'alert d-none';
    alerta.textContent = '';
  }, 3000);
};

const normalizarRespuesta = (resultado) => {
  if (Array.isArray(resultado)) return resultado;
  if (Array.isArray(resultado.data)) return resultado.data;
  return [];
};

const obtenerMensajeError = (resultado, textoBase) => {
  if (Array.isArray(resultado.errors)) {
    return resultado.errors.join(' ');
  }

  return resultado.message || textoBase;
};

const escaparHtml = (texto = '') =>
  String(texto)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');

const obtenerDatosFormulario = () => ({
  nombrePlaylist: nombrePlaylist.value.trim(),
  categoria: categoria.value.trim(),
  generoPrincipal: generoPrincipal.value.trim(),
  descripcion: descripcion.value.trim(),
  cantidadCanciones: Number(cantidadCanciones.value),
  duracionMinutos: Number(duracionMinutos.value),
  seguidores: Number(seguidores.value),
  estado: estado.value,
  enlaceSpotify: enlaceSpotify.value.trim(),
  esPublica: esPublica.checked
});

const limpiarFormulario = () => {
  playlistForm.reset();
  playlistId.value = '';
  esPublica.checked = true;
  tituloFormulario.textContent = 'Nueva playlist';
  btnGuardar.textContent = 'Guardar playlist';
};

const obtenerClaseEstado = (estadoPlaylist = '') => {
  const estadoNormalizado = estadoPlaylist.toLowerCase();

  if (estadoNormalizado === 'activa') return 'badge-activa';
  if (estadoNormalizado === 'en revision' || estadoNormalizado === 'pausada') return 'badge-revision';
  return 'badge-archivada';
};

const renderizarTabla = (playlists) => {
  if (playlists.length === 0) {
    playlistTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted">No hay playlists registradas.</td>
      </tr>
    `;
    return;
  }

  playlistTableBody.innerHTML = playlists.map((playlist) => `
    <tr>
      <td>
        <strong>${escaparHtml(playlist.nombrePlaylist)}</strong>
        <small class="table-description text-muted">${escaparHtml(playlist.descripcion)}</small>
      </td>
      <td>${escaparHtml(playlist.categoria)}</td>
      <td>${escaparHtml(playlist.generoPrincipal)}</td>
      <td>${playlist.cantidadCanciones}</td>
      <td>
        <span class="badge-status ${obtenerClaseEstado(playlist.estado)}">${escaparHtml(playlist.estado)}</span>
      </td>
      <td>
        <div class="d-flex gap-2 flex-wrap">
          <button class="btn btn-sm btn-outline-primary" type="button" data-action="editar" data-id="${playlist._id}">Editar</button>
          <button class="btn btn-sm btn-outline-danger" type="button" data-action="eliminar" data-id="${playlist._id}">Eliminar</button>
        </div>
      </td>
    </tr>
  `).join('');
};

const listarPlaylists = async () => {
  try {
    playlistTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-muted">Cargando playlists...</td>
      </tr>
    `;

    const respuesta = await fetch(API_URL);
    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(obtenerMensajeError(resultado, 'Error al cargar las playlists'));
    }

    playlistsActuales = normalizarRespuesta(resultado);
    renderizarTabla(playlistsActuales);
  } catch (error) {
    playlistTableBody.innerHTML = `
      <tr>
        <td colspan="6" class="text-center text-danger">Error al cargar datos.</td>
      </tr>
    `;
    mostrarAlerta(error.message, 'danger');
  }
};

const guardarPlaylist = async (event) => {
  event.preventDefault();

  const datos = obtenerDatosFormulario();
  const id = playlistId.value;
  const metodo = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  try {
    const respuesta = await fetch(url, {
      method: metodo,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(datos)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(obtenerMensajeError(resultado, 'Error al guardar la playlist'));
    }

    mostrarAlerta(id ? 'Playlist actualizada correctamente.' : 'Playlist creada correctamente.');
    limpiarFormulario();
    await listarPlaylists();
  } catch (error) {
    mostrarAlerta(error.message, 'danger');
  }
};

const editarPlaylist = (id) => {
  const playlist = playlistsActuales.find((item) => item._id === id);

  if (!playlist) {
    mostrarAlerta('No se encontro la playlist seleccionada.', 'warning');
    return;
  }

  playlistId.value = playlist._id;
  nombrePlaylist.value = playlist.nombrePlaylist;
  categoria.value = playlist.categoria;
  generoPrincipal.value = playlist.generoPrincipal;
  descripcion.value = playlist.descripcion;
  cantidadCanciones.value = playlist.cantidadCanciones;
  duracionMinutos.value = playlist.duracionMinutos;
  seguidores.value = playlist.seguidores;
  estado.value = ['Activa', 'En revision', 'Archivada'].includes(playlist.estado) ? playlist.estado : 'Activa';
  enlaceSpotify.value = playlist.enlaceSpotify;
  esPublica.checked = Boolean(playlist.esPublica);

  tituloFormulario.textContent = 'Editar playlist';
  btnGuardar.textContent = 'Actualizar playlist';
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const eliminarPlaylist = async (id) => {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(obtenerMensajeError(resultado, 'Error al eliminar la playlist'));
    }

    mostrarAlerta('Playlist eliminada correctamente.');
    await listarPlaylists();
  } catch (error) {
    mostrarAlerta(error.message, 'danger');
  }
};

playlistTableBody.addEventListener('click', (event) => {
  const boton = event.target.closest('button[data-action]');
  if (!boton) return;

  const { action, id } = boton.dataset;

  if (action === 'editar') {
    editarPlaylist(id);
  }

  if (action === 'eliminar') {
    eliminarPlaylist(id);
  }
});

playlistForm.addEventListener('submit', guardarPlaylist);
btnCancelar.addEventListener('click', limpiarFormulario);
btnRecargar.addEventListener('click', listarPlaylists);
document.addEventListener('DOMContentLoaded', listarPlaylists);
