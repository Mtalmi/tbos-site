/* TBOS sector edition: béton (concrete plants), English. Same structure as sectors/beton.js.
   Demo data is fictitious; amounts stay in MAD because the launch market is Morocco. */
(window.TBOS_SECTORS = window.TBOS_SECTORS || {}).beton = {
  tenant: 'Demo plant, Rabat',
  seo: {
    title: 'Concrete plant software in Morocco: deliveries, invoices, late payments | TBOS',
    description: 'Management software for ready-mix concrete plants in Morocco: every delivery invoiced, every late payment chased on WhatsApp, silos and payments in one place.'
  },
  hero: {
    video: { portrait: '/media/hero-portrait.mp4', std: '/media/hero-720.mp4', wide: '/media/hero-1080.mp4' },
    kick: 'Software for concrete plants',
    h1: 'Every delivery invoiced. Every late payment chased.',
    lead: 'From delivery note to payment, TBOS tracks every cubic metre and reminds your customers on WhatsApp, in your company\'s name.',
    live: 'A delivery tracked by TBOS',
    steps: [
      ['Delivery note', 'BL-DEMO-0974', '8 m³ · B25'],
      ['Invoice issued', 'All legal details', '6,360 MAD'],
      ['WhatsApp reminder', 'Sent on day 7', 'in your name'],
      ['Payment', 'Paid and reconciled', '0 MAD left']
    ]
  },
  tour: {
    eye: 'A day at your plant',
    h2: 'From mixer to bank, all in one place.',
    sub: 'Five moments of the day, one piece of software. Keep scrolling.'
  },
  chapters: [
    {r:'Orders', photo:'/media/ch1-cab', alt:'Mixer truck cab leaving the plant, with a phone and a delivery note on the dashboard', t:'Orders and delivery notes', h:'No delivery note forgotten.', p:'Every order becomes a delivery note, every delivery note becomes an invoice. Uninvoiced deliveries stay flagged until they are billed.', l:['Quotes, orders and deliveries linked','Today\'s deliveries on your phone','Alert on every uninvoiced delivery'],
     pane:`<div class="ph"><b>Delivery notes</b><span>Today, demo</span></div>
     <div class="kp"><div><small>Delivered</small><b data-c="14">0</b></div><div><small>m³ delivered</small><b data-c="110">0</b></div><div><small>To invoice</small><b data-c="3">0</b></div></div>
     <div class="tb"><div><span>Note</span><span>Customer</span><span>m³</span><span>Status</span></div>
     <div class="hl"><span class="m">BL-0974</span><span>Alpha BTP</span><span class="m">8</span><span><span class="tag g">Invoiced</span></span></div>
     <div><span class="m">BL-0975</span><span>Bêta Construction</span><span class="m">10</span><span><span class="tag g">Invoiced</span></span></div>
     <div><span class="m">BL-0976</span><span>Gamma Travaux</span><span class="m">6</span><span><span class="tag y">To invoice</span></span></div>
     <div><span class="m">BL-0977</span><span>Delta Promotion</span><span class="m">12</span><span><span class="tag y">On the road</span></span></div></div>`},
    {r:'Silos', photo:'/media/ch2-silos', alt:'Cement silos and conveyor at a concrete plant', t:'Production and silos', h:'Your silos under control.', p:'Mix designs, consumption and stock levels tracked day by day. TBOS warns you before you run out, not after.', l:['Mix designs and consumption per delivery','Silo and aggregate levels','Restocking alerts'],
     pane:`<div class="ph"><b>Stock and silos</b><span>Current level, demo</span></div>
     <div class="silos">${[['Cement 1',64],['Cement 2',18],['Sand 0/4',72],['Gravel 8/15',55]].map(s=>`<div class="silo"><div class="tank"><div class="lvl${s[1]<25?' low':''}" data-h="${s[1]}"></div></div><b>${s[1]} %</b><small>${s[0]}</small></div>`).join('')}</div>
     <p class="alert">Cement silo 2 is below 20 %. About one day of production left.</p>`},
    {r:'Invoices', photo:'/media/ch3-office', alt:'Plant office with an invoice and a glass of tea', t:'Complete invoices', h:'Invoices ready for your accountant.', p:'ICE, IF, RC and TP (Moroccan company IDs) checked on every invoice before it is issued, VAT calculated, credit notes instead of deletions.', l:['Mandatory details checked','Credit notes and full history','Export to your accounting'],
     pane:`<div class="inv"><div class="hd"><div><b>INVOICE FAC-DEMO-0412</b><div style="color:#565B63;margin-top:4px">Alpha BTP, Rabat</div></div><div style="text-align:right;color:#565B63">BL-0974<br>8 m³ B25</div></div>
     <div class="lines"><div><span>B25 concrete, 8 m³</span><span>5,300 MAD</span></div><div><span>VAT 20 %</span><span>1,060 MAD</span></div><div class="tot"><span>Total incl. VAT</span><span>6,360 MAD</span></div></div>
     <div class="chk"><span>ICE</span><span>IF</span><span>RC</span><span>TP</span></div></div>`},
    {r:'Reminders', photo:'/media/ch4-whatsapp', alt:'A driver\'s hand holding a phone with a WhatsApp conversation', t:'Reminders and WhatsApp', h:'Late payments chased on their own.', p:'Reminders at 7, 21 and 45 days, in your company\'s name. Drivers write on WhatsApp, even in Darija, and TBOS links their message to the right delivery note.', l:['Automatic reminders in steps','Driver messages linked to deliveries','Delivery notes and invoices sent on WhatsApp'],
     pane:`<div class="phone"><div class="bar2"><span>WhatsApp, TBOS</span><span style="color:#7E848C">demo</span></div><div class="msgs">
     <div class="bub a" style="transition-delay:.1s">Wselt l chantier, kanfrgh daba<small>Driver 3 · 10:42</small></div>
     <div class="bub sys" style="transition-delay:.6s">Linked to <span class="nw">BL-0974</span> · suggested status: Delivered</div>
     <div class="bub b" style="transition-delay:1.1s">Hello, your invoice <span class="nw">FAC-DEMO-0412</span> for 6,360 MAD is ready.<small>Your plant · 11:05</small></div>
     <div class="bub b" style="transition-delay:1.6s">Reminder: invoice <span class="nw">FAC-DEMO-0412</span> for 6,360 MAD has been due for 7 days. You can pay by bank transfer.<small>Day 7 · automatic reminder</small></div>
     <div class="bub sys" style="transition-delay:2.1s">Payment received · 6,360 MAD</div></div></div>`},
    {r:'Cash', photo:'/media/ch5-yard', alt:'Aerial view of a concrete plant and its mixer trucks', t:'Cash and margin', h:'What every cubic metre earns.', p:'Payments in, expenses and purchases in one place. You see your margin by mix and by customer, not just your revenue.', l:['Payments in and expenses','Margin by mix and by customer','Daily summary on your phone'],
     pane:`<div class="ph"><b>Cash</b><span>Last 12 months, demo</span></div>
     <div class="kp"><div><small>Collected this month</small><b data-c="1240" data-u=" k">0</b></div><div><small>Average margin</small><b data-c="23" data-u=" %">0</b></div><div><small>Days to pay</small><b data-c="38" data-u=" d">0</b></div></div>
     <div class="cash">${[52,58,49,63,70,66,74,61,78,82,76,90].map((v,i)=>`<i class="${i%5===2?'n':''}" data-h="${v}"></i>`).join('')}</div>
     <div class="legend"><span>Collected</span><span class="x">Late month</span></div>`}
  ],
  ask: [
    {q:'Which customer owes me the most this month?',
     a:'<b>Alpha BTP</b> owes you <b>48,200 MAD</b>, including 3 invoices more than 21 days late. A WhatsApp reminder is ready.',
     rows:[['Alpha BTP',48200,1],['Bêta Construction',31500,0],['Gamma Travaux',22800,0],['Delta Promotion',14600,0]],unit:' MAD',src:['FAC-DEMO-0412','FAC-DEMO-0398','FAC-DEMO-0377']},
    {q:'How many m³ did we deliver this week?',
     a:'<b>612 m³</b> delivered in 6 days, <b>41 %</b> of it B25. Saturday was your best day.',
     rows:[['Monday',88,0],['Tuesday',104,0],['Wednesday',96,0],['Thursday',92,0],['Friday',110,0],['Saturday',122,1]],unit:' m³',src:['76 delivery notes','6 days','2 mixes']},
    {q:'How are my silos doing?',
     a:'<b>Cement silo 2</b> is at <b>18 %</b>, about one day of production. Restocking is recommended.',
     rows:[['Cement 1',64,0],['Cement 2',18,1],['Sand 0/4',72,0],['Gravel 8/15',55,0]],unit:' %',src:['Today\'s stock','7-day consumption']}
  ],
  faq: [
    ['How much does it cost?','Essentiel is 1,990 MAD per month, Pro 4,990 MAD, excluding VAT, per plant with unlimited users. Groupe is quoted on request. The first 5 Founding Plants pay 799 MAD (Essentiel) or 1,200 MAD (Pro): price fixed for 3 years, no commitment, guided setup included. Each purchase order states the exact agreed price. Annual billing gives 2 months free, except with the founding offer.'],
    ['What if it breaks my operation?','We never switch off your current method. TBOS runs alongside it until you are comfortable, and we set it up with you on your real data. If you stop it, your operation runs exactly as before.'],
    ['My team won\'t use it.','That is why the setup is guided: we train your team on site, on your own deliveries (included for Founding Plants). It is in French and Arabic, on the phone. We start with the delivery note and add the rest once it has become a habit.'],
    ['We already run on Excel and WhatsApp.','That works until the day a delivery note goes missing or a customer disputes a volume. TBOS keeps it simple, but everything is connected: a delivery entered once becomes the invoice, the cash position and the proof.'],
    ['How long does it take to get started?','One day to set up and train your team. The "Getting started" checklist and training mode guide you after that.'],
    ['Where is our data hosted?','Your data is hosted in Paris, France. It stays confidential and you can export it at any time.'],
    ['Which languages does it support?','The app works in French and Arabic, and drivers can write on WhatsApp in Darija.'],
    ['Do we need to change our batching system?','No. TBOS runs alongside your batching system without changing it. With Pro, the plant link reads your batches: we check it with you during setup.'],
    ['Who is behind TBOS?','A team that designed and built TBOS in the USA, based on what it lived through at a concrete plant in Morocco. TBOS is published by KASOLIVING SARL, in Rabat.']
  ]
};
