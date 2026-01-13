let transacciones = JSON.parse(localStorage.getItem('transacciones')) || [];

function getTipoTexto(tipo){
  return tipo === 'deposito' ? 'Depósito' : 'Envío de dinero';
}

function mostrarMovimientos(filtro = 'todos'){
  $('#listaMovimientos').empty();

  let filtradas = transacciones.filter(t => 
    filtro === 'todos' || t.tipo === filtro
  );

  if(filtradas.length === 0){
    $('#listaMovimientos').html(
      '<li class="list-group-item text-center text-muted">No hay movimientos</li>'
    );
    return;
  }

  filtradas.forEach(t => {
    let detalle = `
      <strong>${getTipoTexto(t.tipo)}</strong><br>
      Monto: $${t.monto}
    `;

    if(t.tipo === 'envio'){
      detalle += `<br>Destino: ${t.destino}`;
    }

    let badge = t.tipo === 'deposito'
      ? '<span class="badge bg-success">Depósito</span>'
      : '<span class="badge bg-warning text-dark">Envío</span>';

    $('#listaMovimientos').append(`
      <li class="list-group-item d-flex justify-content-between align-items-start">
        <div>${detalle}</div>
        ${badge}
      </li>
    `);
  });
}

mostrarMovimientos();

$('#filtro').change(function(){
  mostrarMovimientos($(this).val());
});
