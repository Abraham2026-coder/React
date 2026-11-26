import PiggyBanks from './PiggyBanks';
import styles from './styles.module.css';

const examples = [
  {
    event: 'deposit',
    json: `{
  "name": "Maya",
  "amount": 20,
  "note": "Birthday money"
}`,
  },
  {
    event: 'withdraw',
    json: `{
  "name": "Leo",
  "amount": 15,
  "note": "Comic book"
}`,
  },
  {
    event: 'withdraw',
    json: `{
  "name": "Zoe",
  "amount": 40,
  "note": "Headphones"
}`,
  },
];

export default function PiggyBanksAssignment() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Assignment 4: Piggy Banks</h1>
      <p className={styles.description}>
        The <code>PiggyBanks</code> component listens to the Supabase
        channel <strong>bank</strong> and shows one card per kid. Send a{' '}
        <strong>deposit</strong> or <strong>withdraw</strong> broadcast from
        the Supabase UI and that kid&apos;s card should change. A kid who
        isn&apos;t on the board (like Sam) should be ignored, and so should
        a withdrawal bigger than the balance (like Zoe&apos;s below).
      </p>

      <div className={styles.examples}>
        {examples.map((example, index) => (
          <div key={index} className={styles.example}>
            <p className={styles.event}>
              Event: <strong>{example.event}</strong>
            </p>
            <pre className={styles.json}>{example.json}</pre>
          </div>
        ))}
      </div>

      <PiggyBanks />
    </div>
  );
}
