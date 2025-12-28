/* API */
const API_URL = "https://providersmm.id/api/v2";
const API_KEY = "0e9cf2ac82fad4273d1ab13c1c534761";

/* ADMIN TOKEN */
const ADMIN_TOKEN = "MinnStore.id";
const isAdmin =
  new URLSearchParams(location.search).get("admin") === ADMIN_TOKEN;

/* ELEMENT */
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const saldoEl = document.getElementById("saldo");
const orderBtn = document.getElementById("orderBtn");
const depositBtn = document.getElementById("depositBtn");
const confirmTransferBtn = document.getElementById("confirmTransferBtn");
const service = document.getElementById("service");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const proofFile = document.getElementById("proofFile");
const paymentInfo = document.getElementById("paymentInfo");
const qrisImg = document.getElementById("qrisImg");

/* MENU */
menuBtn.onclick = e => {
  e.stopPropagation();
  sideMenu.classList.toggle("active");
};
document.onclick = e => {
  if(!sideMenu.contains(e.target) && !menuBtn.contains(e.target)){
    sideMenu.classList.remove("active");
  }
};

/* SALDO */
let saldo = 0;
function updateSaldo(){
  saldoEl.innerText = saldo.toLocaleString();
}
updateSaldo();

/* ORDER */
const pricePerK = 5000;
function updateOrder(){
  const q = Number(quantity.value);
  if(service.value && q > 0){
    totalPrice.innerText =
      (Math.ceil(q/1000)*pricePerK).toLocaleString();
    orderBtn.disabled = false;
  }else{
    totalPrice.innerText = "0";
    orderBtn.disabled = true;
  }
}
service.onchange = quantity.oninput = updateOrder;

/* DEPOSIT */
proofFile.onchange = ()=>{
  const ok = proofFile.files.length > 0;
  depositBtn.disabled = !ok;
  confirmTransferBtn.disabled = !ok;
};

depositBtn.onclick = ()=>{
  alert("Deposit dibuat, klik 'Saya sudah transfer'");
};

confirmTransferBtn.onclick = ()=>{
  const amt = Number(depositAmount.value);
  if(amt < 1.000) return alert("Minimal deposit 1.000");
  saldo += amt;
  updateSaldo();
  alert("Transfer terkirim (Pending)");
};

/* PAYMENT */
const DANA_NUMBER = "083843066892";
const GOPAY_NUMBER = "083843066892";

function resetPayment(){
  paymentInfo.style.display="none";
  qrisImg.style.display="none";
}

function showDana(){
  resetPayment();
  paymentInfo.innerHTML = "DANA<br>No: <b>"+DANA_NUMBER+"</b>";
  paymentInfo.style.display="block";
}

function showGopay(){
  resetPayment();
  paymentInfo.innerHTML = "GOPAY<br>No: <b>"+GOPAY_NUMBER+"</b>";
  paymentInfo.style.display="block";
}

function showQris(){
  resetPayment();
  qrisImg.style.display="block";
}

/* ADMIN */
if(isAdmin){
  document.getElementById("adminPanel").style.display="block";
}
function resetSaldo(){
  saldo = 0;
  updateSaldo();
}
function clearHistory(){
  document.getElementById("orderHistory").innerHTML = "";
}
function openTicket(){
  alert("Ticket terkirim ke admin");
}