function norm(s) {
  return String(s || '').replace(/\s+/g, ' ').trim().toUpperCase()
    .replace(/[ÁÀÂÃ]/g, 'A').replace(/[ÉÊ]/g, 'E').replace(/Í/g, 'I')
    .replace(/[ÓÔÕ]/g, 'O').replace(/Ú/g, 'U').replace(/Ç/g, 'C');
}
var chave = norm(categoria) + '|' + norm(marca) + '|' + norm(variedade);
if (!CFG.DRY_RUN) duplicado.deleteRecord(); // só depois de reapontar
