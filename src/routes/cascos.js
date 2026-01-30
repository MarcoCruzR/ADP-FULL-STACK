const express = require('express');
const router = express.Router();
const Casco = require('../models/casco');
const verificarToken = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const cascos = await Casco.find();
    res.json(cascos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener cascos' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const casco = await Casco.findById(req.params.id);
    if (!casco) return res.status(404).json({ mensaje: 'Casco no encontrado' });
    res.json(casco);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el casco' });
  }
});

router.post('/', verificarToken, async (req, res) => {
  try {
    const nuevoCasco = new Casco(req.body);
    await nuevoCasco.save();
    res.status(201).json(nuevoCasco);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al crear el casco' });
  }
});

router.put('/:id', verificarToken, async (req, res) => {
  try {
    const casco = await Casco.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!casco) return res.status(404).json({ mensaje: 'Casco no encontrado' });
    res.json(casco);
  } catch (error) {
    res.status(400).json({ mensaje: 'Error al actualizar el casco' });
  }
});

router.delete('/:id', verificarToken, async (req, res) => {
  try {
    const casco = await Casco.findByIdAndDelete(req.params.id);
    if (!casco) return res.status(404).json({ mensaje: 'Casco no encontrado' });
    res.json({ mensaje: 'Casco eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el casco' });
  }
});

module.exports = router;