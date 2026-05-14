// NATIVE TypeScript - no Libs needed

type PaymentState = 
| { kind: 'Pending'; amount: number }
| { kind: 'Processing'; txId: string }
| { kind: 'Completed'; completedAt: Date }
| { kind: 'Failed'; error: string};

// BAD: Missing the 'Failed' case - Typescript WILL scream.
function handlePayment(state: PaymentState): string {
    switch (state.kind) {
        case 'Pending':
            return `Waiting for ${state.amount}`;
        case 'Processing':
            return `Processing ${state.txId}`;
        case 'Completed':
            return `Done at ${state.completedAt}`;
       case 'Failed':
           return `Error: ${state.error}`;
    }
}

const payment: PaymentState = { kind: 'Pending', amount: 100 };
console.log(handlePayment(payment));