/**
 * Decorate the accordion block
 * @param {Element} block The accordion block element
 */
export default function decorate(block) {
  // Convert block structure to accordion items
  const items = [...block.children];
  const accordionList = document.createElement('ul');
  accordionList.className = 'accordion-list';

  items.forEach((item, index) => {
    const [titleCell, contentCell] = item.children;
    
    // Create list item
    const li = document.createElement('li');
    li.className = 'accordion-item';

    // Create button for the title
    const button = document.createElement('button');
    button.className = 'accordion-title';
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-controls', `accordion-content-${index}`);
    button.id = `accordion-title-${index}`;

    // Move title content to button
    if (titleCell) {
      while (titleCell.firstChild) {
        button.append(titleCell.firstChild);
      }
    }

    // Create content panel
    const panel = document.createElement('div');
    panel.className = 'accordion-content';
    panel.id = `accordion-content-${index}`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', `accordion-title-${index}`);
    panel.hidden = true;

    // Move content to panel
    if (contentCell) {
      while (contentCell.firstChild) {
        panel.append(contentCell.firstChild);
      }
    }

    // Add click handler
    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      
      button.setAttribute('aria-expanded', !isExpanded);
      panel.hidden = isExpanded;
    });

    li.append(button, panel);
    accordionList.append(li);
  });

  block.replaceChildren(accordionList);
}
