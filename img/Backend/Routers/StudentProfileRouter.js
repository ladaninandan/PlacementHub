const express = require('express');
const router = express.Router();

const { CreateStudentProfile } = require('../Controllers/StudentProfile');

router.post('/', CreateStudentProfile);
// router.get('/', getAllStudents);
// router.get('/:id', getStudentById);
// router.put('/:id', updateStudent);
// router.delete('/:id', deleteStudent);

module.exports = router;
