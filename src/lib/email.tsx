import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

export async function sendOrderConfirmation({
  to,
  name,
  orderId,
  items,
  total,
}: {
  to: string;
  name: string;
  orderId: number;
  items: OrderItem[];
  total: number;
}) {
  const itemsHtml = items
    .map(
      (item) =>
        `<tr>
          <td style="padding:8px 0;border-bottom:1px solid #f0e6d6">${item.name}</td>
          <td style="padding:8px 0;border-bottom:1px solid #f0e6d6;text-align:center">×${item.quantity}</td>
          <td style="padding:8px 0;border-bottom:1px solid #f0e6d6;text-align:right">£${(item.price * item.quantity).toFixed(2)}</td>
        </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:#fff;padding:32px">
      <h1 style="color:#b45309;font-size:24px;margin-bottom:4px">La Boulangerie</h1>
      <p style="color:#6b7280;margin-top:0">Order Confirmation</p>

      <h2 style="font-size:20px;color:#111">Thank you, ${name}!</h2>
      <p style="color:#374151">Your order <strong>#${orderId}</strong> has been received and is being prepared.</p>

      <table style="width:100%;border-collapse:collapse;margin:24px 0">
        <thead>
          <tr style="border-bottom:2px solid #b45309">
            <th style="text-align:left;padding-bottom:8px;color:#b45309">Item</th>
            <th style="text-align:center;padding-bottom:8px;color:#b45309">Qty</th>
            <th style="text-align:right;padding-bottom:8px;color:#b45309">Price</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
      </table>

      <div style="text-align:right;font-size:18px;font-weight:bold;color:#111;margin-bottom:32px">
        Total: £${total.toFixed(2)}
      </div>

      <p style="color:#6b7280;font-size:14px">
        If you have any questions, please reply to this email.
      </p>
      <p style="color:#6b7280;font-size:14px;margin-top:24px">
        © ${new Date().getFullYear()} La Boulangerie
      </p>
    </div>
  `;

  const to_list: string[] = [to];
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
  if (adminEmail) to_list.push(adminEmail);

  const result = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: to_list,
    subject: `Order Confirmed — La Boulangerie #${orderId}`,
    html,
  });

  if (result.error) {
    console.error(`[email] Failed to send order confirmation for order #${orderId}:`, result.error);
    throw new Error(`Resend error: ${result.error.message}`);
  }

  console.log(`[email] Order confirmation sent for order #${orderId} to ${to_list.join(", ")}`);
}
