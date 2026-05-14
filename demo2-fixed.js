"use strict";
// DEMO 2 FIXED: Proper state transitions
function submitOrder(draft) {
    return {
        state: 'submitted',
        id: `ORD-${Date.now()}`,
        data: draft.data
    };
}
function shipOrder(submitted) {
    return {
        state: 'shipped',
        id: submitted.id,
        tracking: `TRK-${Math.random().toString(36).substring(7)}`
    };
}
// CORRECT: Legal state transition flow
const draft = { state: 'draft', data: { item: 'laptop' } };
console.log('1. Draft order created');
const submitted = submitOrder(draft);
console.log('2. Order submitted:', submitted.id);
const shipped = shipOrder(submitted);
console.log('3. Order shipped', shipped.tracking);
console.log(' Legal state transition completed successfully');
console.log(' TypeScript prevented shipping a draft order at compile time');
