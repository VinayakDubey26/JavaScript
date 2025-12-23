const personAccount = {
    firstName: "John"
    , lastName: "Doe",
    incomes: [30000],
    expenses: [15000],
    totalIncome:function () {
        return this.incomes.reduce((sum,income)=> sum + income.amount,0)
    },
    totalExpense:function(){
        return this.expenses.reduce((sum,expense)=> sum + expense.amount,0)
    },
    accountinfo:function(){
        return `${this.firtName} ${this.lastName}, Balance: ${this.accountBalance()}`
    },
    addIncome:function(desc, amount){
        this.income.push({desc,amount});
    },
    addExpense:function(desc, amount){
        this.expenses.push({desc,amount});
    },
    accountBalance:function(){
        return this.totalIncome() - this.totalExpense();
    }
} 
