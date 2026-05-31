import { Router } from 'express';
import {
  getSpotifyPlaylists,
  getSpotifyPlaylistById,
  createSpotifyPlaylist,
  updateSpotifyPlaylist,
  deleteSpotifyPlaylist
} from '../controllers/spotify.controller.js';

const router = Router();

router.get('/', getSpotifyPlaylists);
router.get('/:id', getSpotifyPlaylistById);
router.post('/', createSpotifyPlaylist);
router.put('/:id', updateSpotifyPlaylist);
router.delete('/:id', deleteSpotifyPlaylist);

export default router;
