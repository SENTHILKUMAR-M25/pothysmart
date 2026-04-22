

import nodemailer from "nodemailer";

export const sendMail = async (to, subject, html) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASS,
      },
    tls: {
      rejectUnauthorized: false,
    },
    });

    await transporter.sendMail({
      from: `"Pothys Mart" <${process.env.EMAIL}>`,
      to,
      subject,
      html,
    });

  } catch (err) {
    console.log("MAIL ERROR:", err.message);
  }
};