$('#saldo').text(localStorage.getItem('saldo'));

$('button').click(function(){
  const page = $(this).data('page');
  const text = $(this).text();

  $('#mensaje').html(`<div class="alert alert-secondary mt-3">Redirigiendo a ${text}...</div>`);

  setTimeout(() => window.location.href = page, 1000);
});
