import React from 'react'
import axios from 'axios'
import { Connection , Transaction , SystemProgram, PublicKey, LAMPORTS_PER_SOL} from '@solana/web3.js'

const connection = new Connection("https://solana-devnet.g.alchemy.com/v2/fAtl3pO50iUGJpoFpNaiX")
const fromPubkey = new PublicKey("DyamGECeRKooAzphaWgDnaMLJ25tH7np7cmpEJjs6chd")

const MakeTx = () => {

    async function sendSol(){
        const ix= SystemProgram.transfer({
            fromPubkey:fromPubkey,
            toPubkey:new PublicKey("DRcEZrKLyLcKA16i5RFqHv5U98cwhwfqQMnH1xT1PpRA"),
            lamports: 0.001 * LAMPORTS_PER_SOL

        })
        const tx = new Transaction().add(ix);
        

        const {blockHash} = await connection.getLatestBlockhash();
        tx.recentBlockhash = blockHash;
        tx.feePayer=fromPubkey;
        const serializedTx = tx.serialize({
            requireAllSignatures: false,
            verifySignatures: false,
        });

        await axios.post("http://localhost:3000/api/v1/txn/sign",{
            message: serializedTx,
            retry: false,
        })

    }
  return (
    <div>
        <input type='text' placeholder='address'></input>
        <input type='text' placeholder='amount'></input>
        <button onClick={sendSol}>Send sol</button>
    </div>
  )
}

export default MakeTx