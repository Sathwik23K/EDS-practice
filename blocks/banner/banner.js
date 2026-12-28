export default function decorate(block) {
  // 1. Read the rows authored in DA
  const rows = [...block.children];

  // 2. Extract the content from each row
  const data = {};

  rows.forEach((row) => {
    const cells = [...row.children];

    if (cells.length < 2) {
      return;
    }

    const key = cells[0].textContent.trim().toLowerCase();
    const value = cells[1];

    data[key] = value;
  });

  // 3. Validate required content
  if (!data.heading || !data.description) {
    return;
  }

  // 4. Create the banner content container
  const content = document.createElement('div');
  content.className = 'banner-content';

  // 5. Create the eyebrow text
  if (data.eyebrow) {
    const eyebrow = document.createElement('p');
    eyebrow.className = 'banner-eyebrow';
    eyebrow.textContent = data.eyebrow.textContent.trim();
    content.append(eyebrow);
  }

  // 6. Create the heading
  const heading = document.createElement('h1');
  heading.textContent = data.heading.textContent.trim();
  content.append(heading);

  // 7. Create the description
  const description = document.createElement('p');
  description.className = 'banner-description';
  description.textContent = data.description.textContent.trim();
  content.append(description);

  // 8. Create the CTA link
  if (data.cta) {
    const link = data.cta.querySelector('a');

    if (link) {
      link.classList.add('button', 'primary');
      content.append(link);
    }
  }

  // 9. Set the background image
  if (data.image) {
    const image = data.image.querySelector('img');

    if (image) {
      block.style.setProperty(
        '--banner-background-image',
        `url("${image.src}")`,
      );
    }
  }

  // 10. Replace the authored rows with the finished banner
  block.replaceChildren(content);
}
