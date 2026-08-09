const express = require('express');
const router = express.Router();

// POST /api/sms/send
// Hozircha haqiqiy SMS xizmatiga (Eskiz.uz va h.k.) ulanmagan.
// Faqat kelgan ma'lumotni tekshiradi va serverning tayyorligini tasdiqlaydi.
router.post('/send', (req, res) => {
  const { phone, message } = req.body;

  if (!phone || typeof phone !== 'string') {
    return res.status(400).json({
      success: false,
      error: "Telefon raqami kiritilmagan yoki noto'g'ri formatda."
    });
  }

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'SMS matni kiritilmagan.'
    });
  }

  const phonePattern = /^\+?[0-9\s\-]{7,15}$/;
  if (!phonePattern.test(phone)) {
    return res.status(400).json({
      success: false,
      error: "Telefon raqami formati noto'g'ri."
    });
  }

  // TODO: Keyingi bosqichda shu yerga Eskiz.uz (yoki boshqa SMS xizmati) API chaqiruvi qo'shiladi.
  console.log(`[TEST REJIM] SMS so'rovi qabul qilindi -> ${phone}: "${message}"`);

  return res.status(200).json({
    success: true,
    status: 'ready_to_send',
    message: 'Server SMS yuborishga tayyor. Haqiqiy SMS xizmati hali ulanmagan (test rejimi).',
    data: { phone, message }
  });
});

module.exports = router;
