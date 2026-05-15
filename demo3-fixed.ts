// DEMO 3 FIXED: Proper ID typing prevents confusion

type UserId = string & { readonly __brand: unique symbol };
type ProductId = string & { readonly __brand: unique symbol };
type TenantId = string & { readonly __brand: unique symbol };

function createUserId(id: string): UserId {
    return id as UserId;
}

function createProductId(id: string): ProductId {
    return id as ProductId;
}

function createTenantId(id: string): TenantId {
    return id as TenantId;
}

function deleteUser(userId: UserId, tenantId: TenantId): void {
    console.log(` Deleting user ${userId} from tenant ${tenantId}`);

}

function deleteProduct(productId: ProductId, tenantId: TenantId): void {
    console.log(` Deleting product ${productId} from tenant ${tenantId}`);
}

// CORRECT: Using the right ID types
const userId = createUserId('user-123');
const productId = createProductId('prod-456');
const tenantId = createTenantId('acme-corp');

deleteUser(userId, tenantId); // Works - UserID expected
deleteProduct(productId, tenantId); // Works - ProductId expected

console.log('\n Type safety prevents ID confusion attacks');
console.log(' The following would cause compile errors');
console.log(' - deleteUser(productId, tenantId)');
console.log(' - deleteProduct(userId, tenantId)');
