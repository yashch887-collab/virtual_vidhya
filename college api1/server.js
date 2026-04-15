// import express from "express";
// import cors from "cors";
// import nodemailer from "nodemailer";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// /*
// ===================================
// SMTP TRANSPORTER
// ===================================
// */
// const transporter = nodemailer.createTransport({
//   host: process.env.SMTP_HOST,
//   port: Number(process.env.SMTP_PORT),

//   secure: false,

//   auth: {
//     user: process.env.SMTP_USER,
//     pass: process.env.SMTP_PASS,
//   },
// });

// /*
// ===================================
// POST API FOR LEADS
// ===================================
// */
// app.post("/api/leads", async (req, res) => {
//   try {
//     const {
//       full_name,
//       email,
//       phone,
//       course,
//       college_name,
//       college_id,
//     } = req.body;

//     /*
//     VALIDATION
//     */
//     if (
//       !full_name ||
//       !email ||
//       !phone ||
//       !course ||
//       !college_name ||
//       !college_id
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "All fields required",
//       });
//     }

//     /*
//     EMAIL TEMPLATE
//     */
//     const mailOptions = {
//       from: process.env.SMTP_USER,

//       to: process.env.OWNER_EMAIL,

//       subject: "🎓 New College Lead Received",

//       html: `
//         <h2>New Student Lead</h2>

//         <p><strong>Name:</strong> ${full_name}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone}</p>
//         <p><strong>Course:</strong> ${course}</p>

//         <hr />

//         <h3>College Details</h3>

//         <p><strong>College Name:</strong> ${college_name}</p>
//         <p><strong>College ID:</strong> ${college_id}</p>
//       `,
//     };

//     /*
//     SEND EMAIL
//     */
//     await transporter.sendMail(mailOptions);

//     return res.status(200).json({
//       success: true,
//       message: "Lead Sent Successfully",
//     });

//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//     });
//   }
// });

// /*
// ===================================
// START SERVER
// ===================================
// */
// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log(`🚀 Server running on port ${PORT}`);
// });



import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// ✅ CORS Enabled - Allows all cross-origin requests
app.use(cors({
  origin: "*",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());

/*
=========================
SMTP TRANSPORTER
=========================
*/

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/*
=========================
LEAD ROUTE
=========================
*/

app.post("/api/leads", async (req, res) => {
  try {
    const {
      full_name,
      email,
      phone,
      course,
      college_name,
      college_id,
    } = req.body;

    console.log("Lead Received:", req.body);

    /*
    =========================
    PROFESSIONAL HTML TEMPLATE
    =========================
    */

    const htmlTemplate = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Virtual Vidhya Lead</title>
    </head>

    <body style="margin:0;padding:0;background-color:#F1F5F9;">

      <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#F1F5F9">
        <tr>
          <td align="center" style="padding:20px 10px;">

            <table width="600" border="0" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;font-family:Arial,Helvetica,sans-serif;">

              <!-- HEADER -->
              <tr>
                <td align="center" bgcolor="#1A237E" style="padding:35px 20px;">
                  <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:bold;">
                    VIRTUAL VIDHYA
                  </h1>

                  <p style="margin:10px 0 0;color:#D6E4FF;font-size:14px;">
                    Advanced Educational Portal
                  </p>
                </td>
              </tr>

              <!-- BODY -->
              <tr>
                <td style="padding:40px 30px;">

                  <span style="
                    background:#FFF3E0;
                    color:#EF6C00;
                    padding:8px 18px;
                    font-size:12px;
                    font-weight:bold;
                    border-radius:30px;
                    display:inline-block;
                    margin-bottom:20px;
                  ">
                    NEW INQUIRY
                  </span>

                  <h2 style="
                    margin:0 0 30px;
                    color:#1A237E;
                    font-size:24px;
                    font-weight:bold;
                  ">
                    Counseling Application Received
                  </h2>

                  <table width="100%" border="0" cellspacing="0" cellpadding="0">

                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-size:14px;font-weight:bold;">
                        College Name
                      </td>

                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#FF6D00;font-size:15px;font-weight:bold;" align="right">
                        ${college_name}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-size:14px;font-weight:bold;">
                        Student Name
                      </td>

                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#1E293B;font-size:15px;" align="right">
                        ${full_name}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-size:14px;font-weight:bold;">
                        Email
                      </td>

                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#0D47A1;font-size:15px;" align="right">
                        ${email}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-size:14px;font-weight:bold;">
                        Phone
                      </td>

                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#1E293B;font-size:15px;" align="right">
                        ${phone}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#64748B;font-size:14px;font-weight:bold;">
                        Course
                      </td>

                      <td style="padding:12px 0;border-bottom:1px solid #E2E8F0;color:#1E293B;font-size:15px;" align="right">
                        ${course}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:12px 0;color:#64748B;font-size:14px;font-weight:bold;">
                        College ID
                      </td>

                      <td style="padding:12px 0;color:#1E293B;font-size:15px;" align="right">
                        ${college_id}
                      </td>
                    </tr>

                  </table>

                </td>
              </tr>

              <!-- FOOTER -->
              <tr>
                <td bgcolor="#F8FAFC" align="center" style="padding:25px 20px;">

                  <p style="margin:0;color:#64748B;font-size:13px;">
                    This is a system-generated notification for
                    <strong>Virtual Vidhya Admin</strong>
                  </p>

                  <p style="margin:8px 0 0;color:#94A3B8;font-size:12px;">
                    © 2026 Virtual Vidhya. All Rights Reserved.
                  </p>

                </td>
              </tr>

            </table>

          </td>
        </tr>
      </table>

    </body>
    </html>
    `;

    /*
    =========================
    MAIL OPTIONS
    =========================
    */

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.OWNER_EMAIL,
      subject: "🎓 New University (Query)",
      html: htmlTemplate,
    };

    /*
    =========================
    SEND EMAIL
    =========================
    */

    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      message: "Email Sent Successfully",
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Email Sending Failed",
    });
  }
});

/*
=========================
SERVER
=========================
*/

app.listen(3000, () => {
  console.log("🚀 Server running on port 3000");
});