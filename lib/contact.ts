import contact from "@/content/contact.json";

export const whatsappUrl = `https://wa.me/${contact.whatsapp}`;

// "34646099821" -> "646 09 98 21"
export const whatsappDisplay = contact.whatsapp.replace(
  /^34(\d{3})(\d{2})(\d{2})(\d{2})$/,
  "$1 $2 $3 $4",
);
