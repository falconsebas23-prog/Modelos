import * as pqrsModel from '../Models/pqrsmode.js';

function getAll(req, res) {
  try {
    const pqrs = pqrsModel.getAll();
    res.status(200).json(pqrs);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las PQRS' });
  }
}

function getById(req, res) {
  try {
    const id = parseInt(req.params.id);
    const pqrs = pqrsModel.getById(id);
    if (!pqrs) {
      return res.status(404).json({ message: 'PQRS no encontrada' });
    }
    res.status(200).json(pqrs);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la PQRS' });
  }
}

function create(req, res) {
  try {
    const { tipo, descripcion, solicitante } = req.body;
    if (!tipo || !descripcion || !solicitante) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }
    const newPqrs = pqrsModel.create({ tipo, descripcion, solicitante });
    res.status(201).json(newPqrs);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la PQRS' });
  }
}

function update(req, res) {
  try {
    const id = parseInt(req.params.id);
    const { tipo, descripcion, solicitante } = req.body;
    const updatedPqrs = pqrsModel.update(id, { tipo, descripcion, solicitante });
    if (!updatedPqrs) {
      return res.status(404).json({ message: 'PQRS no encontrada' });
    }
    res.status(200).json(updatedPqrs);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la PQRS' });
  }
}

function remove(req, res) {
  try {
    const id = parseInt(req.params.id);
    const deleted = pqrsModel.remove(id);
    if (!deleted) {
      return res.status(404).json({ message: 'PQRS no encontrada' });
    }
    res.status(200).json({ message: 'PQRS eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la PQRS' });
  }
}

export { getAll, getById, create, update, remove };
