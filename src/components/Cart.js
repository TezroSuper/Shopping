export const Cart = (items = []) => `
  <div style="position:fixed; bottom:70px; right:20px; background:white; padding:15px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.2);">
    <h4>کارٹ (${items.length})</h4>
    <ul>
      ${items.map(item => `<li>${item.name}</li>`).join('')}
    </ul>
  </div>
`;
