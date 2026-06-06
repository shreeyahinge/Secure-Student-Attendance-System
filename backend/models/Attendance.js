const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  studentName: String,
  date: String,
  status: String,
  hash: String
});

module.exports = mongoose.model("Attendance", attendanceSchema);