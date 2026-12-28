export default function decorate(block) {
  // 1. Read and validate the authored rows from DA
  const rows = [...block.children];

  if (!rows.length) {
    return;
  }

  const tabs = rows
    .map((row) => {
      const cells = [...row.children];

      if (cells.length < 2) {
        return null;
      }

      return {
        title: cells[0].textContent.trim(),
        content: cells[1].innerHTML,
      };
    })
    .filter(Boolean);

  if (!tabs.length) {
    return;
  }

  // 2. Create the tab list and panels container
  const tabList = document.createElement('div');
  tabList.setAttribute('role', 'tablist');
  tabList.setAttribute('aria-label', 'Product information');

  const panelContainer = document.createElement('div');
  panelContainer.className = 'tabs-panels';

  // Unique IDs for each Tabs block on the page
  const blockId = `tabs-${Math.random().toString(36).slice(2, 9)}`;

  // 3. Create buttons and their corresponding content panels
  const buttons = [];
  const panels = [];

  tabs.forEach((tab, index) => {
    const tabId = `${blockId}-tab-${index}`;
    const panelId = `${blockId}-panel-${index}`;

    // Create tab button
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tab.title;
    button.id = tabId;

    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', panelId);
    button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');

    // Create associated content panel
    const panel = document.createElement('div');
    panel.id = panelId;
    panel.innerHTML = tab.content;

    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tabId);

    // Only the first panel is initially visible
    panel.hidden = index !== 0;

    // Add elements to their respective containers
    tabList.append(button);
    panelContainer.append(panel);

    buttons.push(button);
    panels.push(panel);
  });

  // 4. Function to activate a selected tab
  function activateTab(index) {
    buttons.forEach((button, i) => {
      const isSelected = i === index;

      button.setAttribute('aria-selected', String(isSelected));
      button.setAttribute('tabindex', isSelected ? '0' : '-1');

      panels[i].hidden = !isSelected;
    });

    buttons[index].focus();
  }

  // 5. Handle mouse clicks and keyboard navigation
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      activateTab(index);
    });

    button.addEventListener('keydown', (event) => {
      let newIndex = index;

      switch (event.key) {
        case 'ArrowRight':
          newIndex = (index + 1) % buttons.length;
          break;

        case 'ArrowLeft':
          newIndex = (index - 1 + buttons.length) % buttons.length;
          break;

        case 'Home':
          newIndex = 0;
          break;

        case 'End':
          newIndex = buttons.length - 1;
          break;

        default:
          return;
      }

      event.preventDefault();
      activateTab(newIndex);
    });
  });

  // 6. Replace the original authored rows with the finished Tabs UI
  block.replaceChildren(tabList, panelContainer);
}
