// DEMO 2: Type state pattern - PREVENTS illegal state transitions
type DraftOrder = { state: 'draft'; data: object};
type SubmittedOrder = { state: 'submitted'; id: string; data: object };
type ShippedOrder = { state: 'shipped'; id: string; tracking: string };

type Order = DraftOrder | SubmittedOrder | ShippedOrder;

// This function should ONLY work on SubmittedOrder
function shipOrder(order: SubmittedOrder): ShippedOrder {
    return {
        state: 'shipped',
        id: order.id,
        tracking: `TRK-${Math.random().toString(36).substring(7)}`
    }

}

// BROKEN: trying to ship a draft order (illegal state transition)
//const draftOrder: DraftOrder = { 'draft', data: { item: 'laptop'} };

// THIS WILL CAUSE A COMPILE TIME ERROR - uncomment to see
//const shipped = shipOrder(draftOrder);

console.log('  This code will fail bcs you cannot ship a draft order');
console.log(' Typescript would error...Argument if type DraftOrder is not assignable to type SubmittedOrder');
