// one image in the content cell: image left, text right
function splitImageText(content, picture) {
  content.classList.add('has-media');
  const imageCol = document.createElement('div');
  imageCol.classList.add('item-image');
  const textCol = document.createElement('div');
  textCol.classList.add('item-text');
  // move only the picture, so text sharing its paragraph stays behind
  imageCol.append(picture);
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

// multiple images in the content cell: each image starts a food card,
// the paragraphs after it (until the next image) are that card's text
function buildFoodCards(content) {
  content.classList.add('food-menu');
  const cards = document.createElement('div');
  cards.classList.add('food-cards');
  let imageCol = null;
  let cardText = null;
  const startCard = () => {
    const card = document.createElement('div');
    card.classList.add('food-card');
    imageCol = document.createElement('div');
    imageCol.classList.add('food-card-image');
    cardText = document.createElement('div');
    cardText.classList.add('food-card-text');
    card.append(imageCol, cardText);
    cards.append(card);
  };
  [...content.children].forEach((el) => {
    const pic = el.matches('picture') ? el : el.querySelector('picture');
    if (!pic) {
      // text between cards belongs to the current card
      if (cardText) cardText.append(el);
      return;
    }
    startCard();
    imageCol.append(pic);
    // pull any text sharing elements with the picture into the card body,
    // unwrapping the now-empty containers
    let wrapper = pic.parentElement;
    while (wrapper && wrapper !== content) {
      const next = wrapper.parentElement;
      [...wrapper.childNodes].forEach((node) => {
        if (node !== pic) cardText.append(node);
      });
      wrapper.remove();
      wrapper = next;
    }
  });
  content.append(cards);
  content.querySelectorAll('p').forEach((p) => {
    if (!p.textContent.trim() && !p.querySelector('picture, img')) p.remove();
  });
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
        // food menu: grid of cards, one per image
        buildFoodCards(content);
      } else if (pictures.length === 1) {
        // single image: image left, text right
        splitImageText(content, pictures[0]);
      }
    }
    // toggle open/close on click
    title.addEventListener('click', () => {
      title.classList.toggle('open');
    });
  });
}
