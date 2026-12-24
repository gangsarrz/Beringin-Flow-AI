import { Router, type Response } from "express";
import { authenticate, authorize } from "../../middlewares/auth";
import { z } from "zod";
import { parseWhatsappWithAi } from "../../integrations/aiService";

export const aiRouter = Router();

const parseSchema = z.object({
  sanitized_text: z.string().min(1, "Teks pesan WhatsApp tidak boleh kosong"),
});

aiRouter.post("/parse-whatsapp", authenticate, authorize("PEMILIK", "KASIR"), async (req, res: Response, next) => {
  try {
    const { sanitized_text } = parseSchema.parse(req.body);
    const result = await parseWhatsappWithAi(sanitized_text);
    res.json(result);
  } catch (err) {
    next(err);
  }
});
