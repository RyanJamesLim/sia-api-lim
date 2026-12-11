function validateCreateOrder(payload) {
    const errors = [];

    if (!payload.customerID) {
        errors.push('customerID is required');
    }

    if (!Array.isArray(payload.items) || payload.items.length == 0) {
        errors.push('customerID is required');
    }

    if (Array.isArray(payload.items)) {
        payload.items.forEach((item, index) => {
            if (!item.itemID) {
                errors.push(Item ${index + 1}: itemID is required);
            }

            if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
                errors.push(Item ${index + 1}: quantity must be positive);
            }
        });
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

module.exports = { validateCreateOrder };