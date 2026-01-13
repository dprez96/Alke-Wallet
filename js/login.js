$('#loginForm').submit(function(e){
  e.preventDefault();

  const email = $('#email').val();
  const pass = $('#password').val();

  if(email === 'daniel@admin.cl' && pass === '1234'){
    localStorage.setItem('saldo', 150000);
    localStorage.setItem('transacciones', JSON.stringify([]));
    localStorage.setItem('contactos', JSON.stringify([]));

    $('#alert-container').html('<div class="alert alert-success">Login exitoso</div>');

    setTimeout(() => window.location.href = 'menu.html', 1500);
  } else {
    $('#alert-container').html('<div class="alert alert-danger">Credenciales incorrectas</div>');
  }
});
