import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { sendEnquiryNotification } from "@/lib/enquiry.server";

const enquiryInput = z.object({
  name: z.string().trim().min(1).max(120),
  email: z
    .string()
    .trim()
    .max(200)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/),
  phone: z.string().trim().max(40).optional(),
  service: z.string().trim().max(160).optional(),
  message: z.string().trim().min(1).max(4000),
});

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator(enquiryInput)
  .handler(async ({ data }) => {
    const emailed = await sendEnquiryNotification(data);
    // No database here, so the email is the only record. Fail loudly so the form shows its fallback message.
    if (!emailed) throw new Error("Enquiry email could not be sent");
    return { ok: true };
  });
