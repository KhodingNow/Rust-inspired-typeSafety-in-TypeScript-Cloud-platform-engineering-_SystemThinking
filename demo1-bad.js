"use strict";
// NATIVE TypeScript - no Libs needed
// BAD: Missing the 'Failed' case - Typescript WILL scream.
function handlePayment(state) {
    switch (state.kind) {
        case 'Pending':
            return `Waiting for ${state.amount}`;
        case 'Processing':
            return `Processing ${state.txId}`;
        case 'Completed':
            return `Done at ${state.completedAt}`;
        // case 'Failed':
        //    return `Error: ${state.error}`;
    }
}
const payment = { kind: 'Pending', amount: 100 };
console.log(handlePayment(payment));
