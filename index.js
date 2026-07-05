class BankAccount {
   isFrozen = false
   isDeactivated = false
   isActive = null
   constructor(name, balance, accType) {
       this.name = name
       this.accNo = ''
       this.balance = balance
       this.generateAccountNo()
       this.accType = null
       this.isActive = true
       if (accType === 'savings' || 'current') {
           this.accType = accType
       }
   }
   generateAccountNo(){
       this.accNo = Math.random()
   }
   deactivateAccount(){
       this.isDeactivated = true
   }
   activateAccount(){
       //call bank auth
       this.isDeactivated = false
       if (this.isActive === false) {
           throw new Error("Account not active");
       }
       return "Active"
   }
   freezeAccount(){
       if (role === 'bank') {
           this.isFrozen = true
           return
       }
       throw new Error("Only the bank can freeze an account");
   }
   deposit(amount){
       if (!this.isFrozen) {
           this.balance += amount   
       }       
   }
   withdraw(amount){
       if (!this.isFrozen) {   
           if (amount < this.balance) {
               this.balance -= amount
               return
           }
       console.log(`Insufficient balance`)}
   }
   transfer(amount, recipient){
       if (!this.isFrozen) {
           if (amount < this.balance) {
               if (this.accType === 'current' || 'savings') {
               console.log(`Sufficient balance`)
               this.withdraw(amount)
               recipient.balance += amount
               return
           }
           throw new Error("Invalid account type");
           }       
       }  
   }
}
let feng = new BankAccount('feng', 5000, 'savings')
let henry = new BankAccount('henry', 5000, 'savings')

feng.deposit(2000)
henry.transfer(500, feng)

// console.log(banks)