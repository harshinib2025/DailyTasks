import College from './college.js';

export function createCollege(data) {
  return College.create(data);
}

export function findColleges() {
  return College.find();
}

export function findCollegeByEmail(email) {
  return College.findOne({ email: email.trim().toLowerCase() });
}

export function findCollegeById(id) {
  return College.findById(id);
}

export function updateCollege(id, updates) {
  return College.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  });
}

export function deleteCollege(id) {
  return College.findByIdAndDelete(id);
}