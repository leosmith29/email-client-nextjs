import nodemailer from "nodemailer";

/*
 Expected POST payload:
 {
   subject,
   email,            // comma separated list
   template,
   link,
   sendername,
   plaintext,
   mailtype,         // "html" or "plain"
   replyname,
   replyemail,
   smtpserver,
   smtpport,
   smtpsecurity,     // "none", "ssl", "tsl" (or "tls")
   smtpusername,
   smtppassword
 }
*/

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      subject = "",
      email = "",
      link = "",
      sendername = "",
      plaintext = "",
      mailtype = "html",
      replyname = "",
      replyemail = "",
      smtpserver,
      smtpport,
      smtpsecurity = "none",
      smtpusername,
      smtppassword,
    } = req.body || {};

    if (!smtpserver) return res.status(400).json({ error: "smtpserver is required" });
    if (!smtpport) return res.status(400).json({ error: "smtpport is required" });
    if (!email) return res.status(400).json({ error: "email is required" });

    const recipients = email
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (recipients.length === 0) return res.status(400).json({ error: "no recipients provided" });
    if (recipients.length > 100) return res.status(400).json({ error: "max 100 recipients allowed" });

    const portNum = parseInt(smtpport, 10) || (smtpsecurity === "ssl" ? 465 : 587);
    const secure = smtpsecurity === "ssl" || portNum === 465;

    const transportOptions = {
      host: smtpserver,
      port: portNum,
      secure,
    };

    if (smtpusername && smtppassword) {
      transportOptions.auth = {
        user: smtpusername,
        pass: smtppassword,
      };
    }

    if (smtpsecurity === "tsl" || smtpsecurity === "tls") {
      // require TLS (STARTTLS)
      transportOptions.requireTLS = true;
      // allow self-signed if needed (optional)
      transportOptions.tls = { rejectUnauthorized: false };
    }

    const transporter = nodemailer.createTransport(transportOptions);

    // Optional: verify connection before sending
    try {
      await transporter.verify();
    } catch (verifyErr) {
      // return verification error to caller
      return res.status(400).json({ error: "SMTP verify failed", details: verifyErr.message || verifyErr });
    }

    // Build message body
    let text = plaintext || "";
    let html = "";

    if (mailtype && mailtype.toLowerCase().includes("plain")) {
      // plain text only
      text = text || subject || " ";
    } else {
      // simple HTML template — replace with your template logic if needed
      const safeText = (plaintext && plaintext.replace(/\n/g, "<br/>")) || "";
      html = `
        <div>
          <h3>${subject || ""}</h3>
          <div>${safeText}</div>
          ${link ? `<p><a href="${link}">${link}</a></p>` : ""}
        </div>
      `;
      // set fallback text
      text = plaintext || subject || link || " ";
    }

    // Determine from address
    let fromAddress = smtpusername || replyemail || "";
    if (sendername && fromAddress) {
      fromAddress = `${sendername} <${fromAddress}>`;
    } else if (!fromAddress && sendername) {
      fromAddress = sendername;
    }

    const mailOptions = {
      from: fromAddress || undefined,
      to: recipients.join(","),
      subject: subject || "(no subject)",
      text,
      html: html || undefined,
      replyTo: replyemail || undefined,
    };

    const info = await transporter.sendMail(mailOptions);

    return res.status(200).json({
      ok: true,
      message: "Emails queued/sent",
      accepted: info.accepted || [],
      rejected: info.rejected || [],
      info,
    });
  } catch (err) {
    console.error("sendmail error:", err);
    return res.status(500).json({ error: "send failed", details: err.message || err });
  }
}