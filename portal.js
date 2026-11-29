/* Formulario "Mantente en el portal".
   Pega aquí la dirección de tu formulario de Kit (https://app.kit.com/forms/NÚMERO/subscriptions)
   para que los correos se guarden. */
(function(){
  var PORTAL_FORM_URL='PEGA_AQUI_TU_URL_DE_KIT';
  var ready=/^https:\/\/app\.(kit|convertkit)\.com\/forms\/\d+\/subscriptions$/.test(PORTAL_FORM_URL);
  document.querySelectorAll('.portal-form, #portal-form').forEach(function(f){
    if(ready) f.action=PORTAL_FORM_URL;
    f.addEventListener('submit',function(e){
      if(!ready){e.preventDefault();console.warn('Portal: falta conectar el formulario — el correo no se guardó.');}
      var ok=f.querySelector('.portal-ok, #portal-ok'); if(ok) ok.hidden=false;
      var i=f.querySelector('input[type=email]'); if(i) i.value='';
    });
  });
})();
