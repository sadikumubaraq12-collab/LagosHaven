function openWhatsApp(message) {
  const cleanNumber = WHATSAPP_NUMBER.replace(/\D/g, "");
  const url = `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener");
}