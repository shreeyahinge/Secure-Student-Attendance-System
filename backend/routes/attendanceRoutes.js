const express = require("express");
const crypto = require("crypto");
const Attendance = require("../models/Attendance");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

function createHash(studentName, date, status) {
  return crypto
    .createHash("sha256")
    .update(studentName + date + status)
    .digest("hex");
}

// Faculty/Admin can mark attendance
router.post(
  "/mark",
  authMiddleware,
  roleMiddleware(["Faculty", "Admin"]),
  async (req, res) => {
    const { studentName, date, status } = req.body;

    const hash = createHash(studentName, date, status);

    const attendance = new Attendance({
      studentName,
      date,
      status,
      hash
    });

    await attendance.save();

    res.json({ message: "Attendance marked securely", attendance });
  }
);

// Student/Faculty/Admin can view attendance
router.get(
  "/view",
  authMiddleware,
  roleMiddleware(["Student", "Faculty", "Admin"]),
  async (req, res) => {
    const records = await Attendance.find();
    res.json(records);
  }
);

// Only Admin can verify integrity
router.get(
  "/verify",
  authMiddleware,
  roleMiddleware(["Admin"]),
  async (req, res) => {
    const records = await Attendance.find();

    const checkedRecords = records.map((record) => {
      const newHash = createHash(record.studentName, record.date, record.status);

      return {
        _id: record._id,
        studentName: record.studentName,
        date: record.date,
        status: record.status,
        securityStatus:
          newHash === record.hash ? "SECURE/VALID" : "TAMPERED/INVALID"
      };
    });

    res.json(checkedRecords);
  }
);

module.exports = router;