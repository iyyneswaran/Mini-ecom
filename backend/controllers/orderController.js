const orderModel = require('../models/orderModel');

// Create order API - /api/v1/order
exports.createOrder = async (req, res, next) => {

    const cartItems = req.body;
    const amount = Number(cartItems.reduce((acc, item) => (item.product.price * item.qty + acc), 0)).toFixed(2);
    const status = 'Pending';;

    const order = await orderModel.create({ cartItems, amount, status })

    res.json({
        success: true,
        order
    })
};