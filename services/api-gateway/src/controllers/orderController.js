import orderClient from "../clients/orderClient.js";

export const createOrder = (req, res) => { 
    const { userId, items, totalAmount } = req.body;
    
    if (!userId || !Array.isArray(items) || items.length === 0 || !totalAmount) { 
        return res.status(400).json({
      error: 'userId, totalAmount, and a non-empty items array are required',
    });
    }

    const payload = {
        user_id: userId,
        items: items.map((item) => ({
            product_id: item.productId || item.product_id,
            quantity: Number(item.quantity),
            price: Number(item.price),
        })),
        total_amount: Number(totalAmount),
    };

    orderClient.CreateOrder(payload, (err, response) => { 
        if (err) { 
            return res.status(500).json({ error: err.details || err.message });
        }
        return res.status(201).json(response);
    });
};

export const getOrder = (req, res) => { 
    const { orderId } = req.params;

    if (!orderId) { 
        return res.status(400).json({ error: 'userId is required' });
    }

    orderClient.getOrder({ order_id: orderId}, (err, response) => { 
        if (err) { 
            return res.status(500).json({ error: err.details || err.message });
        }
        return res.status(200).json(response);
    });
};