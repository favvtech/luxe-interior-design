/**
 * Portfolio type focus: Show goal statement and line-art icons for the selected portfolio type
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
      title: 'Residential Portfolio',
      statement: 'Explore our residential interior design projects showcasing luxury homes, apartments, and living spaces. Each project reflects the unique personality and lifestyle of our clients, combining comfort, functionality, and beautiful details. View our work below:',
      icons: [
        { icon: 'house', color: 'blue', title: 'Luxury Homes', desc: 'High end residences designed for sophisticated living' },
        { icon: 'sofa', color: 'orange', title: 'Living Rooms', desc: 'Elegant and inviting spaces for family and guests' },
        { icon: 'bed', color: 'purple', title: 'Master Suites', desc: 'Private retreats with custom furniture and finishes' },
        { icon: 'kitchen', color: 'green', title: 'Gourmet Kitchens', desc: 'Functional and stunning kitchens built for entertaining' },
        { icon: 'palette', color: 'pink', title: 'Personal Style', desc: 'Unique details and curated pieces that tell your story' },
        { icon: 'sparkle', color: 'grey', title: 'Fine Details', desc: 'Quality materials and thoughtful finishing touches' }
      ]
    },
    commercial: {
      title: 'Commercial Portfolio',
      statement: 'Discover our commercial interior design projects showcasing offices, workspaces, and corporate environments. From modern offices to retail stores, we create spaces that enhance productivity, showcase brand identity, and leave lasting impressions. View our work below:',
      icons: [
        { icon: 'office', color: 'blue', title: 'Corporate Offices', desc: 'Modern workplaces that inspire productivity and collaboration' },
        { icon: 'retail', color: 'orange', title: 'Retail Stores', desc: 'Customer focused spaces that enhance the shopping experience' },
        { icon: 'badge', color: 'grey', title: 'Brand Spaces', desc: 'Designs that reflect and strengthen company identity' },
        { icon: 'workspace', color: 'purple', title: 'Work Environments', desc: 'Functional layouts optimized for teams and workflow' },
        { icon: 'layout', color: 'green', title: 'Strategic Design', desc: 'Thoughtful planning that aligns with business goals' },
        { icon: 'handshake', color: 'pink', title: 'Professional Impact', desc: 'Reception and client areas that make strong first impressions' }
      ]
    },
    hospitality: {
      title: 'Hospitality Portfolio',
      statement: 'Browse our hospitality interior design projects showcasing hotels, restaurants, bars, and event spaces. We design environments that blend atmosphere, comfort, and style to ensure every visitor feels welcomed and inspired. View our work below:',
      icons: [
        { icon: 'building', color: 'blue', title: 'Boutique Hotels', desc: 'Welcoming accommodations with character and charm' },
        { icon: 'dining', color: 'orange', title: 'Fine Dining', desc: 'Restaurant spaces designed to enhance the culinary journey' },
        { icon: 'glass', color: 'purple', title: 'Bars & Lounges', desc: 'Social spaces with ambiance, style, and energy' },
        { icon: 'event', color: 'pink', title: 'Event Venues', desc: 'Versatile spaces for celebrations, conferences, and gatherings' },
        { icon: 'comfort', color: 'green', title: 'Guest Comfort', desc: 'Attention to lighting, acoustics, and seating for optimal experiences' },
        { icon: 'atmosphere', color: 'grey', title: 'Memorable Atmosphere', desc: 'Distinctive design that guests remember and return to' }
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
