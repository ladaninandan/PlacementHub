const StudentProfile = require('../Models/StudentProfile');

const CreateStudentProfile = async (req, res) => {
   try {
      const student = new StudentProfile(req.body);
      await student.save();
      res.status(201).json(student);
   } catch (error) {
      res.status(400).json({ error: error.message });
   }


}

module.exports = { CreateStudentProfile };

// // @desc    Get all students
// exports.getAllStudents = async (req, res) => {
//    try {
//       const students = await Student.find();
//       res.json(students);
//    } catch (error) {
//       res.status(500).json({ error: error.message });
//    }
// };

// // @desc    Get student by ID
// exports.getStudentById = async (req, res) => {
//    try {
//       const student = await Student.findById(req.params.id);
//       if (!student) return res.status(404).json({ message: 'Student not found' });
//       res.json(student);
//    } catch (error) {
//       res.status(500).json({ error: error.message });
//    }
// };

// // @desc    Update student
// exports.updateStudent = async (req, res) => {
//    try {
//       const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
//       if (!updated) return res.status(404).json({ message: 'Student not found' });
//       res.json(updated);
//    } catch (error) {
//       res.status(400).json({ error: error.message });
//    }
// };

// // @desc    Delete student
// exports.deleteStudent = async (req, res) => {
//    try {
//       const deleted = await Student.findByIdAndDelete(req.params.id);
//       if (!deleted) return res.status(404).json({ message: 'Student not found' });
//       res.json({ message: 'Student deleted successfully' });
//    } catch (error) {
//       res.status(500).json({ error: error.message });
//    }
// };
