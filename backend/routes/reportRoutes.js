const express = require("express");
const crypto = require("crypto");
const Attendance = require("../models/Attendance");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Generate RSA-2048 keys
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048
});

router.get(
  "/generate",
  authMiddleware,
  roleMiddleware(["Admin"]),
  async (req, res) => {
    const records = await Attendance.find();

    const reportData = JSON.stringify(records);

    const encryptedReport = crypto.publicEncrypt(
      publicKey,
      Buffer.from(reportData)
    );

    const signature = crypto.sign(
      "sha256",
      Buffer.from(reportData),
      privateKey
    );

    res.json({
      message: "RSA-2048 encrypted report generated successfully",
      encryptedReport: encryptedReport.toString("base64"),
      digitalSignature: signature.toString("base64")
    });
  }
);

module.exports = router;