// Sales and WhatsApp number shown in the company details (+963 965 445 580).
const WHATSAPP_NUMBER = "963965445580";

// `message` is the prefilled first message, so the team knows where the chat started.
export const whatsappHref = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
