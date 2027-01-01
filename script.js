let income = 100000;
let expenses = [
  {
    name: "food",
    amount: 10000,
  },
  {
    name: "Transport",
    amount: 5000
  },
  {
    name: "Internet",
    amount: 5000
  }
]

function totalExpenses(expenses) {
  return expenses[0].amount + expenses[1].amount + expenses[2].amount
};

console.log(totalExpenses);