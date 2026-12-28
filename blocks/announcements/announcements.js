export default function decorate(block) {
  // creating paragrapgh element
  const msg = document.createElement('p');
  msg.textContent = 'Free shipping on orders above 1999!'; // add announcement text
  msg.classList.add('announcement-message'); // Add a CSS class to the paragraph
  block.append(msg); // insert paragrapgh into the block
}
