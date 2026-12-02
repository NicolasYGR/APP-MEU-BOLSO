export function formatCurrency(value) {
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));

  if (match) return `${match[3]}/${match[2]}/${match[1]}`;

  return new Date(value).toLocaleDateString('pt-BR');
}
