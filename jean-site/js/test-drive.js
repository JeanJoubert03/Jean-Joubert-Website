// Jean Joubert · Book a Test Drive — vehicle picker + WhatsApp-routed form
(function(){
  "use strict";

  var VEHICLES = [
    { name: "Swift",          cat: "Hatchback" },
    { name: "Swift Sport",    cat: "Hot Hatch" },
    { name: "Baleno",         cat: "Hatchback" },
    { name: "Celerio",        cat: "City Car" },
    { name: "S-Presso",       cat: "Crossover" },
    { name: "Ignis",          cat: "Crossover" },
    { name: "Fronx",          cat: "SUV Coupe" },
    { name: "Grand Vitara",   cat: "SUV" },
    { name: "Jimny",          cat: "3-Door 4x4" },
    { name: "Jimny 5-Door",   cat: "5-Door 4x4" },
    { name: "Ciaz",           cat: "Sedan" },
    { name: "Dzire",          cat: "Sedan" },
    { name: "Ertiga",         cat: "MPV" },
    { name: "XL6",            cat: "Premium MPV" },
    { name: "Eeco",           cat: "Panel Van" },
    { name: "Super Carry",    cat: "Light Commercial" }
  ];

  var ICONS = {
    hatch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 16h1.2l1.6-4.8A2 2 0 0 1 7.2 9.8h9.6a2 2 0 0 1 1.9 1.4L20.3 16h1.2"/><rect x="2.5" y="16" width="19" height="3.2" rx="1"/><circle cx="7" cy="19.5" r="1.6"/><circle cx="17" cy="19.5" r="1.6"/></svg>',
    suv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 16.5h1l1.2-5.2A2.2 2.2 0 0 1 6.4 9.6h11.2a2.2 2.2 0 0 1 2.2 1.7l1.2 5.2h1"/><rect x="2" y="16.5" width="20" height="3.2" rx="1"/><circle cx="7" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M5 9.6h14"/></svg>',
    sedan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 16.2h1L5 12a2 2 0 0 1 1.8-1.4h3.3l1.3-2.4a1.6 1.6 0 0 1 1.4-.8h1.8a1.6 1.6 0 0 1 1.4.8l1.3 2.4h1.3A2 2 0 0 1 21 13l1 3.2h.5"/><rect x="2.5" y="16.2" width="19" height="3" rx="1"/><circle cx="7" cy="19.6" r="1.5"/><circle cx="17" cy="19.6" r="1.5"/></svg>',
    van: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="2.5" y="8.5" width="16" height="8" rx="1.4"/><path d="M18.5 11.5H21a1 1 0 0 1 1 1v2.5a1.5 1.5 0 0 1-1.5 1.5h-2"/><circle cx="7" cy="18.5" r="1.6"/><circle cx="17.5" cy="18.5" r="1.6"/><path d="M2.5 12.5h5"/></svg>'
  };
  function iconFor(cat){
    if(/SUV|4x4/.test(cat)) return ICONS.suv;
    if(/Sedan/.test(cat)) return ICONS.sedan;
    if(/MPV|Van|Commercial/.test(cat)) return ICONS.van;
    return ICONS.hatch;
  }

  var grid = document.getElementById('vehicleGrid');
  var select = document.getElementById('td-vehicle');
  if(!grid || !select) return;

  var frag = document.createDocumentFragment();
  VEHICLES.forEach(function(v, i){
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'vehicle-card';
    btn.setAttribute('data-vehicle', v.name);
    btn.innerHTML =
      '<span class="vc-check"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 20.6 7.4l-1.4-1.4z"/></svg></span>' +
      '<span class="vc-icon">' + iconFor(v.cat) + '</span>' +
      '<span class="vc-cat">' + v.cat + '</span>' +
      '<span class="vc-name">' + v.name + '</span>';
    frag.appendChild(btn);

    var opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = v.name + ' — ' + v.cat;
    select.appendChild(opt);
  });
  grid.appendChild(frag);

  grid.addEventListener('click', function(e){
    var card = e.target.closest('.vehicle-card');
    if(!card) return;
    var already = card.classList.contains('is-selected');
    grid.querySelectorAll('.vehicle-card.is-selected').forEach(function(c){ c.classList.remove('is-selected'); });
    if(!already){
      card.classList.add('is-selected');
      select.value = card.getAttribute('data-vehicle');
    } else {
      select.value = '';
    }
  });

  select.addEventListener('change', function(){
    grid.querySelectorAll('.vehicle-card').forEach(function(c){
      c.classList.toggle('is-selected', c.getAttribute('data-vehicle') === select.value);
    });
  });

  /* ---- form submit -> WhatsApp ---- */
  var form = document.getElementById('testDriveForm');
  if(!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var vehicle = select.value || 'Not sure yet';
    var name = document.getElementById('td-name').value.trim();
    var phone = document.getElementById('td-phone').value.trim();
    var date = document.getElementById('td-date').value;
    var time = document.getElementById('td-time').value;
    var tradein = document.getElementById('td-tradein').value;
    var message = document.getElementById('td-message').value.trim();

    var lines = [
      'Hi Jean, I\'d like to book a test drive.',
      'Vehicle: ' + vehicle,
      'Name: ' + (name || '—'),
      'Number: ' + (phone || '—')
    ];
    if(date){ lines.push('Preferred date: ' + date); }
    lines.push('Preferred time: ' + time);
    lines.push('Trade-in: ' + tradein);
    if(message){ lines.push('Notes: ' + message); }

    var text = encodeURIComponent(lines.join('\n'));
    window.open('https://wa.me/27606797169?text=' + text, '_blank', 'noopener');
  });
})();
