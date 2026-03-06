function book(service){

document.getElementById("serviceName").value = service;

window.location.href = "#booking";

}

document.getElementById("bookingForm").addEventListener("submit", function(e){

e.preventDefault();

alert("Booking Submitted Successfully!");

});