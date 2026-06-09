import { WHATSAPP_NUMBER } from '../data/products';

const formatText = (text: string) => encodeURIComponent(text.trim()).replace(/%20/g, '%20');

export const createWhatsAppLink = (message: string) => {
  const encoded = formatText(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
};

export const createProductWhatsAppLink = (productName: string) => {
  return createWhatsAppLink(`Hello LuxeWear Kenya, I am interested in ${productName}. Please share price and availability.`);
};

export const createContactWhatsAppLink = (name?: string, note?: string) => {
  const fields = [
    'Hello LuxeWear Kenya,',
    name ? `My name is ${name}.` : undefined,
    note ? `I would like to know more about: ${note}` : 'I would like to learn more about your collection.',
  ]
    .filter(Boolean)
    .join(' ');
  return createWhatsAppLink(fields);
};
