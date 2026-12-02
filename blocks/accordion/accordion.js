/**
 * builds a card grid from one accordion content cell that holds several
 * food items authored as: picture, then its text (name/price/description).
 * each picture starts a new card; text between pictures becomes its body.
 */
function buildFoodCards(content) {
  const grid = document.createElement('div');
  grid.classList.add('food-cards');
  let card = null;
  let image = null;
  let body = null;
  const newCard = () => {
    card = document.createElement('div');
    card.classList.add('food-card');
    image = document.createElement('div');
    image.classList.add('food-card-image');
    body = document.createElement('div');
    body.classList.add('food-card-body');
    card.append(image, body);
    grid.append(card);
  };
  [...content.children].forEach((child) => {
    // a child that holds nothing but a picture starts a new food item
    const isImage = child.querySelector('picture') && !child.textContent.trim();
    if (isImage || !card) newCard();
    if (isImage) image.append(child);
    else body.append(child);
  });
  // drop paragraphs left empty by the move
  grid.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() && !p.querySelector('picture, img')) p.remove();
  });
  return grid;
}

export default function decorate(block) {
  // each row is one accordion item: first cell = title, second cell = content
  [...block.children].forEach((row) => {
    const title = row.firstElementChild;
    const content = row.lastElementChild;
    if (!title) return;
    title.classList.add('item-title');
    if (content && content !== title) {
      content.classList.add('item-content');
      const pictures = content.querySelectorAll('picture');
      if (pictures.length > 1) {
        // several food items in one category cell: render them as cards
        content.classList.add('has-items');
        content.prepend(buildFoodCards(content));
      } else if (pictures.length === 1) {
        // single item: split it, image left, text right
        content.classList.add('has-media');
        const imageCol = document.createElement('div');
        imageCol.classList.add('item-image');
        const textCol = document.createElement('div');
        textCol.classList.add('item-text');
        // move only the picture, so text sharing its paragraph stays behind
        imageCol.append(pictures[0]);
        content.prepend(imageCol);
        content.append(textCol);
        // move everything else into the text column
        [...content.children].forEach((child) => {
          if (child !== imageCol && child !== textCol) textCol.append(child);
        });
        // drop paragraphs left empty by the move
        content.querySelectorAll('p').forEach((p) => {
          if (!p.textContent.trim() && !p.querySelector('picture, img')) p.remove();
        });
      }
    }
    // toggle open/close on click
    title.addEventListener('click', () => {
      title.classList.toggle('open');
    });
  });
}
