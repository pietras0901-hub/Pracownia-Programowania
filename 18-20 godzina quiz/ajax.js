// Zmienne globalne do śledzenia stanu żądania
// i funkcja wywołana do przetworzenia żądania
var ajaxreq=false, ajaxCallback;

//ajaxRequest: przygotowuje żądanie
function ajaxRequest(filename) {
  try {
    //nowsze przeglądarki
    ajaxreq = new XMLHttpRequest();
   } catch (error) {
     try {
     // IE5 i IE6
     ajaxreq = new ActiveXObject("Microsoft.XMLHTTP");
   } catch (error) {
     return false;
   }
  }
  ajaxreq.open("GET", filename);
  ajaxreq.onreadystatechange = ajaxResponse;
  ajaxreq.send(null);
  }

 // ajaxResponse: oczekuję na odpowiedź i wywołuję funkcję
 function ajaxResponse() {
 if (ajaxreq.readyState !=4) return;
 if (ajaxreq.status == 200) {
 //jeśli przetwarzanie żądania zakończyło się powodzeniem...
 if (ajaxCallback) ajaxCallback();
 } else alert("Obsługa żądania nie powiodła się: " + ajaxreq.statusText);
 return true;
}