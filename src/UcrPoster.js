export class UcrPoster extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const imgSrc = this.getAttribute('img-src') || '';
    const topText = this.getAttribute('title-top') || 'LA SEDE';
    const bottomText = this.getAttribute('title-bottom') || 'TE ACOMPAÑA';

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          width: 100%;
          max-width: 500px;
          margin: 20px auto;
        }

        .poster {
          position: relative;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          background: #eee;
          /* Esto asegura que el poster tenga altura incluso si la imagen tarda en cargar */
          aspect-ratio: 16 / 10; 
        }

        .poster-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 20px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          z-index: 2;
        }

        .header { display: flex; gap: 8px; }

        .block {
          padding: 6px 12px;
          font-weight: 900;
          font-family: sans-serif;
          font-size: 14px;
          text-transform: uppercase;
        }

        .cyan { background: #4dcde0; color: #0c1a44; }
        .purple { background: #9244ac; color: white; transform: skew(-10deg); }

        .message-box {
          background: rgba(255, 255, 255, 0.9);
          padding: 15px;
          border-radius: 12px;
          max-width: 85%;
          backdrop-filter: blur(4px);
          color: #0c1a44;
          font-family: sans-serif;
        }
      </style>

      <div class="poster">
        <img src="${imgSrc}" class="poster-img" alt="Poster">
        <div class="overlay">
          <div class="header">
            <span class="block cyan">${topText}</span>
            <span class="block purple">${bottomText}</span>
          </div>
          <div class="message-box">
            <slot name="custom-message">
              <p style="margin:0; font-weight:bold">UCR</p>
              <h2 style="margin:0">Contenido del Poster</h2>
            </slot>
          </div>
        </div>
      </div>
    `;
  }
}
customElements.define('ucr-poster', UcrPoster);