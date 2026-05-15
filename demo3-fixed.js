"use strict";
// DEMO 3 FIXED: Proper ID typing prevents confusion
function createUserId(id) {
    return id;
}
function createProductId(id) {
    return id;
}
function createTenantId(id) {
    return id;
}
function deleteUser(userId, tenantId) {
    console.log(` Deleting user ${userId} from tenant ${tenantId}`);
}
function deleteProduct(productId, tenantId) {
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
