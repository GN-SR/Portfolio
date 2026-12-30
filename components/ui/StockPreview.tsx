import {pharmacy} from "@/content/portfolio";

export default function StockPreview() {
  return <table>
    <caption>Illustrative preview · sample data</caption>
    <thead><tr><th>Item</th><th>Qty</th><th>Status</th></tr></thead>
    <tbody>{pharmacy.rows.map(([name,qty,status]) =>
      <tr key={name}><th scope="row">{name}</th><td>{qty}</td><td>{status}</td></tr>
    )}</tbody>
  </table>;
}
