
let user = {
    hobby: 'swiming',
    premium: true,
}

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

let keys = Object.keys(user);

for (let key of keys) {
    console.log(`${key}: ${user[key]}`);
}

let human = {
    name: 'Danylo',
    age: 15
}

function countProps(obj){
    let values = Object.values(obj);

    return values.length;
}

console.log(countProps(human));

let employees = {
    danylo: 27,
    petro: 9,
    oleg: 24
}

function findBestEmployee(employees){
    let keys = Object.keys(employees);
    let values = Object.values(employees);
    let max = Math.max(...values);
    
    for (let key of keys) {
        if (employees[key] === max) {
            return `${key}: ${employees[key]}`
        }
    }
}

console.log(findBestEmployee(employees));

let employeesSalary = {
    danylo: 40000,
    petro: 25000,
    oleg: 15000
}

function countTotalSalary(employees) {
    let values = Object.values(employees);
    let total = 0;

    for (let value of values) {
        total += value;
    }

    return total;
}

console.log(countTotalSalary(employeesSalary));

let people = [
    {name: 'danylo', age: 15, city: 'Lviv'},
    {name: 'petro', age: 13, city: 'kyiv'},
    {name: 'oleg', age: 14, city: 'Stryi'},
]

let values;

function getAllPropValues(arr, prop) {
    for (let item of arr) {
        if (prop === item.name) {
            values = Object.values(item);
        }
    }

    return values;

}

console.log(getAllPropValues(people,'danylo'));

let products = [
    {name: 'apple', price: 20, quantity: 5},
    {name: 'bananas', price: 30, quantity: 3},
    {name: 'melon', price: 50, quantity: 2},
    {name: 'kivi', price: 30, quantity: 3},
]

let total = 0;

function calculateTotalPrice(allProdcuts, productName){
    for (let item of allProdcuts) {
        if (item.name === productName) {
            total = item.price * item.quantity;
        }
    }

    return total;
}

console.log(calculateTotalPrice(products,'kivi'));

let input;
let message;

let account = {
    balance: 2450,
    user: 'Danylo2010',
    subscribe: false,
    deposit: function() {
        while (true) {
            input = prompt('вкажіть суму яку ви хочете поповнити на рахунок');
            
            if (input === null) {
                alert('скасовано користувачем');
                break;
            }

            input = Number(input);

            if (input <= 0 ) {
                alert('сума має бути більша за 0');
            }

            if (isNaN(input)) {
                alert('вкажіть число');
            }

            if (input > 0) {
                this.balance += input;
                return alert(`ваш рахунок поповнено на ${input} гривень, ваш баланс ${this.balance} гривень`);
            }
        }  
    },
    withdraw: function() {
        while (true) {
            input = prompt('вкажіть суму яку хочете зняти з вашого рахунку?');

            if (input === null) {
                alert('скасовано користувачем');
                break;
            }

            input = Number(input);

            if (input <= 0 ) {
                alert('сума має бути більша за 0');
            }

            if (isNaN(input)) {
                alert('вкажіть число');
            }

            if (input > this.balance) {
                alert('сума перевищує ваш баланс')
            }

            if (input > 0 && input <= this.balance) {
                this.balance -= input;
                return alert(`з вашого рахунку було знято ${input} гривень, на вашому рахунку залишилось ${this.balance} гривень`)
            }
        } 
    },
    paySubscribe: function() {

        while (true) {
            input = prompt('яку підписку ви хочете придбати, pro, pro plus, pro max');

            if (input === 'pro') {
                alert('ви вибрали pro. До сплати 200 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (this.balance >= 200) {
                    this.subscribe = 'pro';
                    this.balance -= 200;
                    return alert(`оплати пройшла, на рахунку залишилось ${this.balance} гривень`);
                }
                else if (this.balance < 200) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === 'pro plus') {
                alert('ви вибрали pro plus. До сплати 300 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (this.balance >= 300) {
                    this.subscribe = 'pro plus';
                    this.balance -= 300;
                    return alert(`оплати пройшла, на рахунку залишилось ${this.balance} гривень`);
                }
                else if (this.balance < 300) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === 'pro max') {
                alert('ви вибрали pro max. До сплати 450 гривень. Оплатити?');
                alert('ви дійсно хочете оплатити?');

                if (this.balance >= 450) {
                    this.subscribe = 'pro max';
                    this.balance -= 450;
                    return alert(`оплати пройшла, на рахунку залишилось ${this.balance} гривень`);
                }
                else if (this.balance < 450) {
                    return alert('на вашому рахунку не достатньо коштів');
                }
            }
            if (input === null) {
                return alert('скасовано користувачем')
            }
            else {
                alert('попробуйте ще раз');
            }
        }
    },
    selectOption: function() {
        message = confirm('ви хочете поповнити рахунок?');
        if (message) {
            this.deposit();
        }
        message = confirm('ви хочете зняти гроші з рахунку?');
        if (message) {
            this.withdraw();
        }
        message = confirm('ви хочете придбати підписку?');
        if (message) {
           this.paySubscribe();
        }
    }
}

account.selectOption();



