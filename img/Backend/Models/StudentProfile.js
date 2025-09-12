const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema({
   name: {
      type: String,
      required: true
   },
   branch: {
      type: String,
      required: true
   },
   cgpa: {
      type: Number,
      required: true,
   },
   semester: {
      type: Number,
      required: true
   },
   percentage10: {
      type: Number,
      required: true,
      min: [1, 'percentage10 must be at least 1.0'],
      max: [100, 'percentage10 must not exceed 100.0'],
   },
   percentage12: {
      type: Number,
      min: [1, 'percentage12 must be at least 1.0'],
      max: [100, 'percentage12 must not exceed 100.0'],
   },
   diplomaCgpa: {
      type: Number,
      min: [1, 'CGPA must be at least 1.0'],
      max: [10, 'CGPA must not exceed 10.0'],
   },
   collegeEmail: {
      type: String,
      required: true,
      unique: true
   },
   personalEmail: {
      type: String,
      required: true,
      unique: true
   },
   phoneNumber: {
      type: String,
      required: true,
      unique: true
   },
   collegeId: {
      type: String,
      required: true,
      unique: true
   },
   placementStatus: { type: String }, // e.g., "in-process"

   birthDate: {
      type: Date,
      required: true
   },
   country: {
      type: String,
      required: true
   },
   state: {
      type: String,
      required: true
   },
   city: {
      type: String,
      required: true
   },
   district: {
      type: String,
      required: true
   },

   skills: [String], // Array of skills

   profileImageUri: {
      type: String,
      // required: true
   }, // URL or file path

   pdfFile: {
      name: { type: String },
      size: { type: Number },
      type: { type: String },
      uri: { type: String }, // path to the uploaded PDF file
   },
}, { timestamps: true });
module.exports = mongoose.model("StudentProfile", studentProfileSchema);