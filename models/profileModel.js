let profiles = [
  {
    id: 1,
    name: 'Bakdaulet Bazarbayev',
    email: 'bakdaulet@example.com',
    professionalTitle: 'Software Engineering Student',
    biography: 'I am a software engineering student interested in backend development.'
  }
];

let nextId = 2;

function getAll() {
  return profiles;
}

function getById(id) {
  return profiles.find((profile) => profile.id === id);
}

function create(data) {
  const profile = { id: nextId++, ...data };
  profiles.push(profile);
  return profile;
}

function update(id, data) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) return null;

  profiles[index] = { ...profiles[index], ...data, id };
  return profiles[index];
}

function remove(id) {
  const index = profiles.findIndex((profile) => profile.id === id);
  if (index === -1) return null;

  return profiles.splice(index, 1)[0];
}

module.exports = { getAll, getById, create, update, remove };
