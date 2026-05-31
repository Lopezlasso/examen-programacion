import mongoose from 'mongoose';
import Spotify from '../models/spotify.model.js';

const formatearErroresValidacion = (error) =>
  Object.values(error.errors).map((err) => err.message);

const responderErrorValidacion = (res, message, error) =>
  res.status(400).json({
    success: false,
    message,
    errors: formatearErroresValidacion(error)
  });

export const getSpotifyPlaylists = async (req, res) => {
  try {
    const playlists = await Spotify.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: playlists.length,
      data: playlists
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener las playlists',
      error: error.message
    });
  }
};

export const getSpotifyPlaylistById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const playlist = await Spotify.findById(id);

    if (!playlist) {
      return res.status(404).json({
        success: false,
        message: 'Playlist no encontrada'
      });
    }

    return res.status(200).json({
      success: true,
      data: playlist
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al obtener la playlist',
      error: error.message
    });
  }
};

export const createSpotifyPlaylist = async (req, res) => {
  try {
    const nuevaPlaylist = await Spotify.create(req.body);

    return res.status(201).json({
      success: true,
      message: 'Playlist creada correctamente',
      data: nuevaPlaylist
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return responderErrorValidacion(res, 'Error al crear la playlist', error);
    }

    return res.status(500).json({
      success: false,
      message: 'Error interno al crear la playlist',
      error: error.message
    });
  }
};

export const updateSpotifyPlaylist = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const playlistActualizada = await Spotify.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });

    if (!playlistActualizada) {
      return res.status(404).json({
        success: false,
        message: 'Playlist no encontrada'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Playlist actualizada correctamente',
      data: playlistActualizada
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return responderErrorValidacion(res, 'Error al actualizar la playlist', error);
    }

    return res.status(500).json({
      success: false,
      message: 'Error interno al actualizar la playlist',
      error: error.message
    });
  }
};

export const deleteSpotifyPlaylist = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido'
      });
    }

    const playlistEliminada = await Spotify.findByIdAndDelete(id);

    if (!playlistEliminada) {
      return res.status(404).json({
        success: false,
        message: 'Playlist no encontrada'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Playlist eliminada correctamente',
      data: playlistEliminada
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error al eliminar la playlist',
      error: error.message
    });
  }
};
