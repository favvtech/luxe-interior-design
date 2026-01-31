/**
 * Service type focus: Show goal statement and line-art icons for the selected service type
 */
(function () {
  var focusSection = document.getElementById('type-focus-section');
  var focusTitle = document.getElementById('type-focus-title');
  var focusStatement = document.getElementById('type-focus-statement');
  var focusIcons = document.getElementById('type-focus-icons');

  if (!focusSection || !focusTitle || !focusStatement || !focusIcons) return;

  var icons = typeof TYPE_FOCUS_ICONS !== 'undefined' ? TYPE_FOCUS_ICONS : {};

  function getTypeFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var type = (params.get('type') || '').toLowerCase();
    if (type === 'residential' || type === 'commercial' || type === 'hospitality') return type;
    return 'residential';
  }

  var type = getTypeFromUrl();

  var typeFocusData = {
    residential: {
      title: 'Our Residential Interior Design Services',
      statement: 'Our residential interior design services focus on creating spaces that are personal, comfortable, and reflective of your lifestyle. Whether you need a full home renovation or a single room makeover, we understand the balance between aesthetics and functionality for your living spaces. Our services include:',
      icons: [
        { icon: 'house', color: 'blue', title: 'Luxury Homes', desc: 'Designing high end residences that blend elegance with everyday comfort' },
        { icon: 'sofa', color: 'orange', title: 'Living Spaces', desc: 'Creating inviting living rooms and family areas for relaxation and entertainment' },
        { icon: 'bed', color: 'purple', title: 'Bedrooms & Suites', desc: 'Crafting peaceful retreats with custom furnishings and personalized details' },
        { icon: 'kitchen', color: 'green', title: 'Kitchen Design', desc: 'Building functional and beautiful kitchens that inspire culinary creativity' },
        { icon: 'palette', color: 'pink', title: 'Custom Styling', desc: 'Curating furniture, art, and decor that reflects your unique personality' },
        { icon: 'sparkle', color: 'grey', title: 'Finishing Touches', desc: 'Selecting materials, fixtures, and details that elevate the entire space' }
      ]
    },
    commercial: {
      title: 'Our Commercial Interior Design Services',
      statement: 'Our commercial interior design services focus on creating spaces that are practical, attractive, and aligned with your business goals. Whether you need a new office layout or a renovation of your retail store, we understand the balance between aesthetics and functionality for commercial success. Our services include:',
      icons: [
        { icon: 'office', color: 'blue', title: 'Office Design', desc: 'Designing workplaces that promote productivity and comfort' },
        { icon: 'retail', color: 'orange', title: 'Retail Design', desc: 'Crafting retail spaces that enhance customer experience' },
        { icon: 'badge', color: 'grey', title: 'Branding & Identity', desc: 'Integrating your brand into the design for a cohesive and professional look' },
        { icon: 'workspace', color: 'purple', title: 'Workspaces', desc: 'Creating collaborative areas and meeting rooms that inspire innovation' },
        { icon: 'layout', color: 'green', title: 'Layout Planning', desc: 'Optimizing floor plans for workflow efficiency and employee wellbeing' },
        { icon: 'handshake', color: 'pink', title: 'Client Experience', desc: 'Designing reception and client facing areas that make lasting impressions' }
      ]
    },
    hospitality: {
      title: 'Our Hospitality Interior Design Services',
      statement: 'Our hospitality interior design services focus on creating spaces that deliver memorable guest experiences through thoughtful design. Whether you are opening a new hotel or refreshing a restaurant, we understand the balance between atmosphere, functionality, and guest satisfaction. Our services include:',
      icons: [
        { icon: 'building', color: 'blue', title: 'Hotel Design', desc: 'Creating welcoming lobbies, rooms, and suites that feel like home' },
        { icon: 'dining', color: 'orange', title: 'Restaurant Design', desc: 'Crafting dining spaces that enhance the culinary experience' },
        { icon: 'glass', color: 'purple', title: 'Bar & Lounge', desc: 'Designing social spaces with ambiance and style' },
        { icon: 'event', color: 'pink', title: 'Event Spaces', desc: 'Building versatile venues for weddings, conferences, and celebrations' },
        { icon: 'comfort', color: 'green', title: 'Guest Comfort', desc: 'Focusing on comfort, lighting, and acoustics for optimal experiences' },
        { icon: 'atmosphere', color: 'grey', title: 'Brand Atmosphere', desc: 'Integrating your hospitality brand identity into every design element' }
      ]
    }
  };

  var data = typeFocusData[type];
  if (!data) return;

  focusTitle.textContent = data.title;
  focusStatement.textContent = data.statement;

  focusIcons.innerHTML = '';
  data.icons.forEach(function (item) {
    var iconEl = document.createElement('div');
    iconEl.className = 'type-focus-icon';

    var circleEl = document.createElement('div');
    circleEl.className = 'type-focus-icon-circle ' + item.color;

    var symbolEl = document.createElement('div');
    symbolEl.className = 'type-focus-icon-symbol';
    if (icons[item.icon]) {
      symbolEl.innerHTML = icons[item.icon];
    }

    var titleEl = document.createElement('h3');
    titleEl.className = 'type-focus-icon-title';
    titleEl.textContent = item.title;

    var descEl = document.createElement('p');
    descEl.className = 'type-focus-icon-desc';
    descEl.textContent = item.desc;

    circleEl.appendChild(symbolEl);
    iconEl.appendChild(circleEl);
    iconEl.appendChild(titleEl);
    iconEl.appendChild(descEl);
    focusIcons.appendChild(iconEl);
  });
})();
