const pqrsList = [];
let nextId = 1;

function getAll() {
  return { message: 'Lista de PQRS obtenida exitosamente', data: pqrsList };
}

function getById(id) {
  const item = pqrsList.find(item => item.id === id);
  if (!item) return null;
  return { message: 'PQRS encontrada', data: item };
}

function create(data) {
  const newPqrs = {
    id: nextId++,
    tipo: data.tipo,
    descripcion: data.descripcion,
    solicitante: data.solicitante,
    fecha: new Date().toISOString()
  };
  pqrsList.push(newPqrs);
  return { message: 'PQRS creada exitosamente', data: newPqrs };
}

function update(id, data) {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return null;
  pqrsList[index] = {
    ...pqrsList[index],
    tipo: data.tipo || pqrsList[index].tipo,
    descripcion: data.descripcion || pqrsList[index].descripcion,
    solicitante: data.solicitante || pqrsList[index].solicitante
  };
  return { message: 'PQRS actualizada exitosamente', data: pqrsList[index] };
}

function remove(id) {
  const index = pqrsList.findIndex(item => item.id === id);
  if (index === -1) return false;
  pqrsList.splice(index, 1);
  return { message: 'PQRS eliminada exitosamente' };
}

export { getAll, getById, create, update, remove };
