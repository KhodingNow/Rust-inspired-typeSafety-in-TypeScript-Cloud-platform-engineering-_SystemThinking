// NEWTYPE PATTERN (ID CONFUSION Prevention)

// DEMO 3: Newtype pattern using branded types - PRECVENT iD Confusion

type UserId = string & { readonly __brand: unique symbol };
type ProductId = string & { readonly __brand: unique symbol };
type TenantId = string & { readonly __brand: unique symbol };

function createUserId(id: string): UserId {
    return id as UserId;
}

function createProductId(id: string): ProductId {
    return id as ProductId
}

function deleteUser(userId: UserId, tenentId: TenantId): void {
    console.log(` Deleting user ${userId} from tenant ${tenentId}`);
}

const userId = createUserId('user-123');
const productId = createProductId('prod-456');
const tenantId = 'acme-corp' as TenantId;

// BROKEN: This should FAIL - passing ProductId instead of UserId
// Uncomment to see compile error:
// deleteUser(productId, tenantId); // Type error!

console.log(' This code wld fail at compile time');
console.log(' Error: "Argument of type ProductId is not assignable to parameter of type UserId" ');
console.log(' This prevents accidentally deleting a user with a product ID ');
