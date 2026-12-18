
import { useState } from 'react';
import {
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import type { Expense } from '../types/Expense';

export default function ExpenseCalculator() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const startingBalance = 100000;

  const totalSpent = expenses.reduce(
    (total, expense) => total + expense.amount,
    0
  );

  const balance = startingBalance - totalSpent;

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => expense.amount))
      : 0;

  function addExpense() {
    const numericAmount = Number(amount);

    if (!amount.trim() || !description.trim() ||
        !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError('Enter a valid amount and description.');
      return;
    }

    if (numericAmount > balance) {
      setError('You do not have enough money for this expense.');
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      amount: numericAmount,
      description: description.trim(),
    };

    setExpenses((currentExpenses) => [
      newExpense,
      ...currentExpenses,
    ]);

    setAmount('');
    setDescription('');
    setError('');
  }

  function deleteExpense(id: string) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id)
    );
  }

  return (
    <FlatList
      style={styles.container}
      contentContainerStyle={styles.content}
      data={expenses}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <View>
          <Text style={styles.subtitle}>MANAGE YOUR MONEY</Text>
          <Text style={styles.title}>Expense Calculator</Text>

          <View style={styles.balanceCard}>
            <Text style={styles.balanceLabel}>Available Balance</Text>
            <Text style={styles.balance}>
              RWF {balance.toLocaleString()}
            </Text>
            <Text style={styles.starting}>
              Starting balance: RWF {startingBalance.toLocaleString()}
            </Text>
          </View>

          <View style={styles.summary}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Total Spent</Text>
              <Text style={styles.summaryValue}>
                {totalSpent.toLocaleString()} RWF
              </Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryLabel}>Highest Expense</Text>
              <Text style={styles.summaryValue}>
                {highestExpense.toLocaleString()} RWF
              </Text>
            </View>
          </View>

          <View style={styles.form}>
            <Text style={styles.sectionTitle}>Add New Expense</Text>

            <Text style={styles.label}>Amount (RWF)</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              keyboardType="decimal-pad"
              value={amount}
              onChangeText={setAmount}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              style={styles.input}
              placeholder="What did you spend on?"
              value={description}
              onChangeText={setDescription}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}

            <Pressable style={styles.addButton} onPress={addExpense}>
              <Text style={styles.addButtonText}>+ Add Expense</Text>
            </Pressable>
          </View>

          <Text style={styles.sectionTitle}>Recent Expenses</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.expenseCard}>
          <View style={styles.expenseDetails}>
            <Text style={styles.expenseName}>{item.description}</Text>
            <Text style={styles.expenseAmount}>
              - RWF {item.amount.toLocaleString()}
            </Text>
          </View>

          <Pressable onPress={() => deleteExpense(item.id)}>
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        </View>
      )}
      ListEmptyComponent={
        <Text style={styles.emptyText}>No expenses added yet.</Text>
      }
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F1FC',
  },
  content: {
    padding: 20,
    paddingTop: 35,
    paddingBottom: 40,
  },
  subtitle: {
    color: '#6C4AB6',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#252238',
    marginTop: 8,
    marginBottom: 20,
  },
  balanceCard: {
    backgroundColor: '#6C4AB6',
    padding: 22,
    borderRadius: 20,
    marginBottom: 16,
  },
  balanceLabel: {
    color: '#E8DFFF',
    fontSize: 14,
  },
  balance: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: 'bold',
    marginVertical: 12,
  },
  starting: {
    color: '#E8DFFF',
    fontSize: 12,
  },
  summary: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 15,
  },
  summaryLabel: {
    color: '#77718A',
    fontSize: 12,
  },
  summaryValue: {
    color: '#252238',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 8,
  },
  form: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 18,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#252238',
    marginBottom: 15,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#454052',
    marginBottom: 7,
  },
  input: {
    backgroundColor: '#F7F5FA',
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 14,
  },
  error: {
    color: '#C13E3E',
    fontSize: 13,
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: '#6C4AB6',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  expenseCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  expenseDetails: {
    flex: 1,
  },
  expenseName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#252238',
  },
  expenseAmount: {
    color: '#C13E3E',
    marginTop: 6,
    fontSize: 13,
  },
  deleteText: {
    color: '#C13E3E',
    fontWeight: 'bold',
    padding: 8,
  },
  emptyText: {
    color: '#77718A',
    textAlign: 'center',
    marginTop: 10,
  },
});
