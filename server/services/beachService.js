export function getAll(spots) {
  return spots;
}

export function getById(id, spots) {
  return spots.find(s => s.id == id);
}
