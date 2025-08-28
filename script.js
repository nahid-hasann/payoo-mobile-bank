document.getElementById('login-button').addEventListener('click', function(event){
    event.preventDefault()
    const mobileNumber = 123456789;
    const pinNumber = 1234;
    const mobileNumberValue = document.getElementById('mobile-number').value;
    const pinNumberValue = document.getElementById('pin-number').value;
    const mobileNumberValueConverted = parseInt(mobileNumberValue);
    const pinNumberValueConverted = parseInt(pinNumberValue);
    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
        window.location.href = './home.html';
    }
    else{
        alert('Invalid pin or number 🥹');
    }

});