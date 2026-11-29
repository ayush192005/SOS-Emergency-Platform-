
/* eslint-disable no-undef */

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed",
    });
  }

  try {
    const { name, phone, location } = req.body || {};

    if (!name || !phone || !location) {
      return res.status(400).json({
        success: false,
        message: "Name, phone and location are required.",
      });
    }

    // Validate phone number
    if (!/^\+[1-9]\d{7,14}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number. Use international format.",
      });
    }

    const { latitude, longitude } = location;

    if (
      !Number.isFinite(Number(latitude)) ||
      !Number.isFinite(Number(longitude))
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid location coordinates.",
      });
    }

    if (!process.env.OPENSMS_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "OpenSMS API key is not configured.",
      });
    }

    const mapsLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

    const message = `EMERGENCY ALERT!\n${name} needs help. Their current location is:\n${mapsLink}`;

    const response = await fetch(
      "https://opensms.dev/api/v1/messages",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENSMS_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to: phone,
          message,
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OpenSMS request failed:", response.status);

      return res.status(502).json({
        success: false,
        message: "OpenSMS could not accept the SMS request.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Emergency SMS request accepted by OpenSMS.",
      id: data.id,
      status: data.status,
    });

  } catch (error) {
    console.error("OpenSMS error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Unable to send emergency SMS.",
    });
  }
}
