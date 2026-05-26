export const ProductCard = (p) => `
  <div class="card">
    <div style="font-size: 11px; color: #d93025; font-weight: bold; text-align: left;">-${p.discount}%</div>
    <div style="height: 80px; background: #fdfdfd; margin-bottom: 10px;">[Img]</div>
    <h4 style="margin: 5px 0; font-size: 14px;">${p.name}</h4>
    <p style="margin: 5px 0; font-weight: bold; color: #333;">PKR ${p.price}</p>
    <button>Add +</button>
  </div>
`;
