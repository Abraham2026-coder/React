'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import styles from './styles.module.css';

const supabaseUrl = 'https://hofafzkolyngkqeqfrxg.supabase.co';
const supabasePubKey = 'sb_publishable_r0oNUsKsgzqbtca0RBcWTQ_ssgc9cVR';
const supabase = createClient(supabaseUrl, supabasePubKey);

function getLabel(balance) {
  if (balance >= 100) {
    return '💰 Rich';
  } else if (balance <= 20) {
    return '🪫 Low';
  } else {
    return '👍 OK';
  }
}

export default function PiggyBanks() {
  const [banks, setBanks] = useState({
    Maya: { balance: 50, last: 'No activity yet' },
    Leo: { balance: 120, last: 'No activity yet' },
    Zoe: { balance: 10, last: 'No activity yet' },
  });

  // TODO: Write a useEffect that:
  //   1. Subscribes to the Supabase channel "bank".
  //   2. Listens to TWO broadcast events: "deposit" and "withdraw".
  //      Both payloads have three fields: name, amount and note.
  //   3. On "deposit", ADDS amount to that kid's balance.
  //   4. On "withdraw", SUBTRACTS amount from that kid's balance,
  //      but ignores it if the kid doesn't have enough money.
  //   5. Sets that kid's "last" text to "+$20 Birthday money"
  //      for a deposit, or "-$15 Comic book" for a withdrawal.
  //   6. Ignores the event if the name isn't Maya, Leo or Zoe.
  //   7. Logs "Listening on channel 'bank'... 👂" when subscribed.
  //   8. Removes the channel when the component leaves the page.
  //
  // Test it from the Supabase UI: Realtime → Broadcast,
  // channel "bank", then send these one at a time:
  //   deposit  { "name": "Maya", "amount": 20, "note": "Birthday money" }
  //   withdraw { "name": "Leo",  "amount": 15, "note": "Comic book" }
  //   withdraw { "name": "Zoe",  "amount": 40, "note": "Headphones" }  ← ignored (not enough)
  //   deposit  { "name": "Sam",  "amount": 99, "note": "Lottery" }     ← ignored (unknown kid)
  //
  // Expected (still 3 cards, Maya and Leo changed):
  //   Maya   $70    👍 OK     +$20 Birthday money
  //   Leo    $105   💰 Rich   -$15 Comic book
  //   Zoe    $10    🪫 Low    No activity yet

  useEffect(()=>{
    //1.building/creating a chanel Bank
    const chanelBank = supabase.channel("Bank");

    // functions for boardcast
    function deposit(name, amount,note){
      if (name === "Maya" || name === "Leo" || name === "Zoe") {
        let balance = banks.name.balance;
        balance = balance + amount;
        note = `+${amount} Birthday money`;
        setBanks(prev =>[...prev,banks])
      }
    } 
    function withdraw(name, amount,note){
      if (name === "Maya" || name === "Leo" || name === "Zoe") {
        let balance = banks.name.balance;
        balance = balance - amount;
        note = `-${amount} Comic book`;
        setBanks(prev =>[...prev,banks])
      }
    } 


    //2.b  Listens to TWO broadcast events: "deposit" and "withdraw"
    chanelBank.on("broadcast", { event: "deposit"},deposit);
    chanelBank.on("broadcast", { event: "withdraw"},withdraw);

    chanelBank.subscribe((status, error) => {
            if (error) {
                console.log(error);
            }
            if (status === "SUBSCRIBED") {
                console.log("Listening on channel 'bank'... 👂");
            }
        })
        return () => {
            supabase.removeChannel(chanelBank);
        }
  },[])

  return (
    <div className={styles.cards}>
      {Object.entries(banks).map(([name, bank]) => (
        <div key={name} className={styles.card}>
          <p className={styles.name}>{name}</p>
          <p className={styles.balance}>${bank.balance}</p>
          <p className={styles.label}>{getLabel(bank.balance)}</p>
          <p className={styles.last}>{bank.last}</p>
        </div>
      ))}
    </div>
  );
}


