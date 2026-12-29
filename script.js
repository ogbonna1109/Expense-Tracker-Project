let income = 100000;

let expenses = [
  {
    category: "Food",
    amount: 10000
  },
  {
    category: "Transport",
    amount: 5000
  },
  {
    category: "Internet",
    amount: 5000
  }
];

function totalExpenses(expenses) {
  return expenses[0].amount + expenses[1].amount + expenses[2].amount;
}

function balance(income) {
  return income - totalExpenses(expenses);
}
const result = balance(income);

console.log(result);
