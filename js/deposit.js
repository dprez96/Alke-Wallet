$('#saldo').text(localStorage.getItem('saldo'));

$('#depositForm').submit(function(e){
  e.preventDefault();

  let saldo = parseInt(localStorage.getItem('saldo'));
  let monto = parseInt($('#monto').val());

  saldo += monto;
  localStorage.setItem('saldo', saldo);

  let t = JSON.parse(localStorage.getItem('transacciones'));
  t.push({ tipo:'deposito', monto });
  localStorage.setItem('transacciones', JSON.stringify(t));

  $('#alert-container').html('<div class="alert alert-success">Depósito exitoso</div>');
  $('#leyenda').text(`Monto depositado: $${monto}`);

  setTimeout(() => window.location.href = 'menu.html', 2000);
});
