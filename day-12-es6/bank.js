
class BankAccount {
    #balance;
    #transactions;

    static accountCounter = 1000;

    constructor(accountHolder, initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }

        this.accountHolder = accountHolder;
        this.accountNumber = BankAccount.generateAccountNumber();
        this.#balance = initialBalance;
        this.#transactions = [];

        this.#transactions.push(
            `Account opened with ₹${initialBalance}`
        );
    }

    deposit(amount) {
        if (amount <= 0) {
            console.log("Invalid deposit amount.");
            return;
        }

        this.#balance += amount;
        this.#transactions.push(`Deposited ₹${amount}`);

        console.log(`₹${amount} deposited successfully.`);
    }

    withdraw(amount) {
        if (amount <= 0) {
            console.log("Invalid withdrawal amount.");
            return;
        }

        if (amount > this.#balance) {
            console.log("Insufficient balance!");
            return;
        }

        this.#balance -= amount;
        this.#transactions.push(`Withdrawn ₹${amount}`);

        console.log(`₹${amount} withdrawn successfully.`);
    }

    getBalance() {
        return this.#balance;
    }

    getTransactionHistory() {
        return [...this.#transactions];
    }

    static generateAccountNumber() {
        this.accountCounter++;
        return `ACC${this.accountCounter}`;
    }
}


// Child class
class SavingsAccount extends BankAccount {

    constructor(accountHolder, initialBalance = 0) {
        super(accountHolder, initialBalance);
    }

    addInterest(rate) {
        if (rate < 0) {
            console.log("Invalid interest rate.");
            return;
        }

        const interest = this.getBalance() * rate / 100;

        this.deposit(interest);

        console.log(`Interest added: ₹${interest}`);
    }
}


// Normal Bank Account
const account = new BankAccount("Prachi", 5000);

console.log("Account Number:", account.accountNumber);

account.deposit(2000);
account.withdraw(1000);

console.log("Balance:", account.getBalance());

account.withdraw(10000);

console.log("Transaction History:");
console.log(account.getTransactionHistory());


// Savings Account
const savings = new SavingsAccount("Prachi", 10000);

console.log("\nSavings Account Number:", savings.accountNumber);

savings.addInterest(5);

console.log("Savings Balance:", savings.getBalance());


// Private field testing
console.log("\nPrivate Field Testing:");

console.log("Balance through method:", account.getBalance());

console.log("Direct balance access:", account.balance);

console.log("Transaction field:", account.transactions);
