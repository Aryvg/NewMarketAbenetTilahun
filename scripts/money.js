export function formatCurrency(priceCents){
  const dollar=(priceCents/100);
  return dollar.toLocaleString('en-US',
    {
      minimumFractionDigits:2,
      maximumFractionDigits:2
    }
  )
}