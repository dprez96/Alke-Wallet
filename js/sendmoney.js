let contactos = JSON.parse(localStorage.getItem('contactos')) || [];
let saldo = parseInt(localStorage.getItem('saldo'));
let contactoSeleccionado = null;

$('#saldo').text(saldo);

function renderContactos(lista = contactos){
  $('#listaContactos').empty();
  lista.forEach((c,i)=>{
    $('#listaContactos').append(`
      <li class="list-group-item contacto" data-index="${i}">
        ${c.nombre} - ${c.alias}
      </li>
    `);
  });
}

renderContactos();

$('#mostrarForm').click(()=>$('#formContacto').slideDown());
$('#cancelar').click(()=>$('#formContacto').slideUp());

$('#guardarContacto').click(()=>{
  const nombre=$('#nombre').val(),
        cbu=$('#cbu').val(),
        alias=$('#alias').val(),
        banco=$('#banco').val();

  if(!nombre||!cbu||!alias||!banco){
    alert('Completa todos los campos');
    return;
  }

  if(cbu.length!==22 || isNaN(cbu)){
    alert('CBU inválido');
    return;
  }

  contactos.push({nombre,cbu,alias,banco});
  localStorage.setItem('contactos', JSON.stringify(contactos));

  renderContactos();
  $('#formContacto input').val('');
  $('#formContacto').slideUp();
});

$(document).on('click','.contacto',function(){
  $('.contacto').removeClass('active');
  $(this).addClass('active');

  contactoSeleccionado = contactos[$(this).data('index')];
  $('#seccionEnvio').slideDown();
});

$('#buscar').on('keyup',function(){
  const texto = $(this).val().toLowerCase();
  renderContactos(
    contactos.filter(c =>
      c.nombre.toLowerCase().includes(texto) ||
      c.alias.toLowerCase().includes(texto)
    )
  );
});

$('#btnEnviar').click(()=>{
  let monto = parseInt($('#monto').val());

  if(!monto || monto <= 0){
    $('#mensaje').html('<div class="alert alert-danger">Ingrese un monto válido</div>');
    return;
  }

  if(monto > saldo){
    $('#mensaje').html('<div class="alert alert-danger">Saldo insuficiente</div>');
    return;
  }

  // Descuento de saldo
  saldo -= monto;
  localStorage.setItem('saldo', saldo);

  // Guardar transacción
  let t = JSON.parse(localStorage.getItem('transacciones'));
  t.push({
    tipo: 'envio',
    monto: monto,
    destino: contactoSeleccionado.nombre
  });
  localStorage.setItem('transacciones', JSON.stringify(t));

  $('#mensaje').html(
    `<div class="alert alert-success">
      Envío de $${monto} realizado a ${contactoSeleccionado.nombre}
    </div>`
  );

  $('#saldo').text(saldo);
  $('#monto').val('');

  setTimeout(()=>window.location.href='menu.html',2000);
});
