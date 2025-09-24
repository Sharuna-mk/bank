function register() {

    window.location = "./register.html"
}

function login() {
    window.location = "./sign.html"
}

//register
function reg() {

    const bank = {
        acntnum: acnt.value,
        username: user.value,
        password: pass.value,
    }

    if (user.value == "" || acnt.value == "" || pass.value == "") {
        alert("Please enter all details")
    }
    else if (bank.acntnum in localStorage) {
        alert("user already registered")
    }
    else {
        localStorage.setItem(bank.acntnum, JSON.stringify(bank));
        alert("Registration completed")
        window.location = './sign.html'
    }

}

function sign() {
    window.location = './sign.html'
}


//sign
function log() {


    const bank = {
        acntnum: acnt.value,
        password: pass.value
    }

    if ((bank.acntnum && bank.password) in localStorage) {
        window.location = "./home.html";
        alert("Login successful")
    }
    else if (bank.acntnum == "" || bank.password == "") {
        result.innerHTML = `<p class="text-danger">Please enter valid username & password<p>`
    }
    else {
        result.innerHTML = `<p class="text-danger">Please enter valid username & password<p>`
    }
}

function signup(){
    window.location='./register.html'
}

//home
function deposit() {
    let amount = Number(amnt.value); 
    const acntnum = acnt.value;
    amount = Math.floor(amount);

    if (acntnum in localStorage) {
        const account = JSON.parse(localStorage.getItem(acntnum));
        account.balance = Number(account.balance) || 0; // ensure numeric balance

        if (amount <= 0) {
            alert("Please enter amount correctly");
        } else {
            account.balance += amount;
            localStorage.setItem(acntnum, JSON.stringify(account));
            alert("Amount added successfully");

            depres.innerHTML = `<p class="text-dark mt-3 fw-bold">
                                  Your current balance is ${account.balance}</p>`;
        }
    } else {
        alert("Please enter valid account number");
    }
}




function withdraw() {

    amount = withamnt.value;
    acntnum = withacnt.value;
    amount = Math.floor(amount)

    if (acntnum in localStorage) {

        account = JSON.parse(localStorage.getItem(acntnum))

        if (amount <= 0 && acntnum == account.acntnum) {
            alert("Please enter amount")
        }
        else if (amount > account.balance) {
            alert('insufficient funds....!')
        }

        else {

            alert(`bank balance before withdrawal : ${account.balance}`)
            alert(` withdrawal amount : ${amount}`)
            account.balance -= amount;
            alert(`Your amount is successfully withdrawn`)

            localStorage.setItem(acntnum, JSON.stringify(account))
            alert(`after withdrawal balance : ${account.balance} `)

            withres.innerHTML = `<p class="text-dark mt-3 fw-bold">
                              your current balance is ${account.balance}<p>`
        }

    }
    else {
        alert("please enter valid acnt no")
    }
}


function logout() {
    window.location = './index.html'
}