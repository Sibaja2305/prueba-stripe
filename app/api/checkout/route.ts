import Stripe from "stripe";
import { NextResponse } from "next/server";
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST() {
    try{
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            payment_method_types: ["card"],
            line_items:[{
                price_data: {
                    currency: "usd",
                    product_data:{
                        name: "Hilux 2.8",
                    },
                    unit_amount: 2000,
                },
                quantity: 1,
            },
        ],
        success_url: "http://localhost:3000/success",
        cancel_url: "http://localhost:3000/cancel",
        });
         return NextResponse.json({ url: session.url });
    }catch(error){
        console.log(error);
    }
    
}