import fetch from 'node-fetch';

const getBTCPrice = async (req, res) => {
    try {
        // const response = await fetch('https://api.pro.coins.ph/openapi/quote/v1/ticker/price?symbol=BTCPHP');
        // const data = await response.json();
        
        // res.json({ 
        //     price: data.price 
        // });

        // res.send(data.price);

        const r = await fetch("https://api.pro.coins.ph/openapi/quote/v1/ticker/price?symbol=BTCPHP");
        if (!r.ok) return res.status(502).type("text/plain").send("upstream error");

        const { price } = await r.json();
        // Plain number text response:
        res.set({
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-store"
        });
        res.send(String(price).trim());        
    } catch (error) {
        res.status(500).json({ 
            status: 'error',
            message: error.message 
        });
    }
};

export { getBTCPrice };