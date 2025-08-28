// log out button 

document.getElementById('log-out-btn').addEventListener('click', function(event){
     window.location.href = "./index.html";
});

const transactionData = [];

// * 1 
function getInputValueNumber (id){
    return parseInt(document.getElementById(id).value);  
}
// * 2 
function innerTextKhetre(id){
    return parseInt(document.getElementById(id).innerText)
}
// * 3 
function handelar(id){

const forms = document.getElementsByClassName('form');
for(const form of forms){
    form.style.display = 'none';
 }
document.getElementById(id).style.display = 'block';

}

// * 4

function highlightButton(clickedButton) {
  const buttons = document.getElementsByClassName('forms-btn');
  for (const btn of buttons) {
    btn.classList.remove('border-[#0874f2]', 'bg-[#0874f20d]');
    btn.classList.add('border-[#e6e6e6]');
  }
  clickedButton.classList.remove('border-[#e6e6e6]');
  clickedButton.classList.add('border-[#0874f2]', 'bg-[#0874f20d]');
}


// * add money 

document.getElementById('add-money').addEventListener('click', function(event){
    event.preventDefault();
    const bank = document.getElementById('bank-name').value;
    const bankAccountNumber = getInputValueNumber('bank-account-number');
    const addAmount = getInputValueNumber('add-amount');
    if(addAmount <= 0){
        alert('Amount less then 0 taka');
        return;
    }
    const pinNumber = getInputValueNumber('pin-number');
    const availableBalanced = innerTextKhetre('available-blance');

    const bankname = 'Islamic bank';
    const accountNumber = 123456789;
    const pin = 1234;

    if(bank.toLowerCase() === bankname.toLowerCase() && bankAccountNumber === accountNumber && pin === pinNumber){
        const  totalNewAvailableBalanced = addAmount + availableBalanced;
        document.getElementById('available-blance').innerText = totalNewAvailableBalanced;

    }
    else{
        alert('sorry for that');
    }

   const data = {
    name : 'Add money',
    date : new Date().toLocaleTimeString()
   }
   transactionData.push(data);
})

// cash oust 

document.getElementById('withdrawal-money').addEventListener('click', function(event){
    event.preventDefault();
    
    const amount = getInputValueNumber('amount');
    const availableBalanced = innerTextKhetre('available-blance');
    const agentNumberr = getInputValueNumber('agent-number');
    const pinnumbercashout = getInputValueNumber('pin-number-cashout');

    const pinNumber = 1234;
    const agentNumber = 123456789;

    if(agentNumberr.length < 9){
        alert('opas Munnai vai 9 ta number den');
        return;
    }
   
    if(parseInt(agentNumberr) === agentNumber && pinnumbercashout === pinNumber){

        if(amount > availableBalanced){
            alert('amount greater than main blance 💁🏻');
            return;
        }

    const totalNewAvailableBalanced = availableBalanced - amount;
    document.getElementById('available-blance').innerText = totalNewAvailableBalanced;
    
    }
    else{
        alert('Sorry for that ');
    }

    const data = {
    name: "Cash Out",
    date: new Date().toLocaleTimeString()
   }
   transactionData.push(data);

})

// transfer money 

document.getElementById('transaction-button').addEventListener('click', function(event){
    event.preventDefault();
    const usedaccountNumber = getInputValueNumber('user-account-number');
    const availableBalanced = innerTextKhetre('available-blance');
    const amount = getInputValueNumber('amount-quantity');
    const pinNumber = getInputValueNumber('pin-numbers');
    

    const usedaccountNumbers = 123456789;
    const pinNumbers = 1234;

    if(usedaccountNumber === usedaccountNumbers && pinNumber === pinNumbers){
        const totalNewAvailableBalanced = availableBalanced - amount;
        document.getElementById('available-blance').innerText = totalNewAvailableBalanced;
    }
    else{
        alert("invalid user account number or pin number");
    }

    
})


document.getElementById('transaction-btn').addEventListener('click', function(event){
    const transactionContainer = document.getElementById('transaction-container');
    transactionContainer.innerText = "";
    for(const nahid of transactionData){
        const div = document.createElement("div");
        div.innerHTML = `
        
         <div class="flex gap-[20px] items-center bg-[#ffffff] p-[10px] rounded-lg mt-[10px]">
        <div class="w-[45px] h-[45px] bg-[#f2f2f2] rounded-[50px] flex justify-center items-center">
            <img class="h-[23px] w-[23px]" src="assets/wallet1.png" alt="">
        </div>
        <div class="flex gap-[150px] justify-center items-center">
            <div>
                <p class="text-[16px]">${nahid.name}</p>
                <p class="text-[12px]">${nahid.date}</p>
            </div>
            <div>
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </div>
        </div>
     </div>
        
        `

        transactionContainer.appendChild(div);
    }
});



const addMoneyButton = document.getElementById('add-money-btn');
const cashOutButton = document.getElementById('cash-out-btn');
const transferButton = document.getElementById('transfer-money');
const getBonusButton = document.getElementById('get-bonus-button-form');
const payBillButton = document.getElementById('pay-bill-btn');
const transactionButton = document.getElementById('transaction-btn');

addMoneyButton.addEventListener('click', function(){
  handelar('addmoney-form');
  highlightButton(this);  
})

cashOutButton.addEventListener('click', function(){
   handelar('cashout-form');
   highlightButton(this); 
})

transferButton.addEventListener('click', function(){
   
 handelar('transaction-form');
 highlightButton(this); 
 
})

getBonusButton.addEventListener('click', function(){
   
 handelar('get-bonus-form');
 highlightButton(this); 
 
})

payBillButton.addEventListener('click', function(){
   
 handelar('paybill-form');
 highlightButton(this); 
 
})

transactionButton.addEventListener('click', function(){
   
 handelar('transaction');
 highlightButton(this); 
 
})
